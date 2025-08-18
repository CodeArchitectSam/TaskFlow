<?php

namespace App\Services;

use App\Contracts\Repositories\ProjectRepositoryInterface;
use App\Contracts\Repositories\TaskRepositoryInterface;
use App\Contracts\Services\TaskPriorityServiceInterface;
use App\Contracts\Services\TaskServiceInterface;
use App\Http\Requests\TaskRequest;
use App\Models\Task;
use Carbon\Carbon;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

class TaskService implements TaskServiceInterface
{
    protected int $rowsPerPage = 10;

    public function __construct(
        private TaskRepositoryInterface $taskRepository,
        private ProjectRepositoryInterface $projectRepository,
        private TaskPriorityServiceInterface $priorityService
    ) {
    }

    public function getProjectsAll(): Collection
    {
        $projects = $this->projectRepository->getUserProjects(auth()->id());

        return $projects->map(function ($project) {
            return [
                'id' => (string)$project->id,
                'name' => $project->name,
                'tasksInProgressCount' => $this->taskRepository->countInProgressTasks($project->id),
            ];
        });
    }

    public function getProjectsWithTasks(): Collection
    {
        $projects = $this->projectRepository->getUserProjects(auth()->id());

        return $projects->map(function ($project) {
            return [
                'id' => (string)$project->id,
                'name' => $project->name,
                'description' => $project->description,
                'ongoing_tasks' => $this->getPaginatedTasks($project->id, 'in_progress'),
                'completed_tasks' => $this->getPaginatedTasks($project->id, 'completed'),
            ];
        });
    }

    public function getTaskList(int $projectId, string $status, int $page): LengthAwarePaginator
    {
        $tasks = $this->taskRepository->getByProjectAndStatus($projectId, $status, $this->rowsPerPage, $page);

        return $tasks->setCollection(
            $tasks->getCollection()->map(function ($task) {
                return $this->formatTask($task);
            })
        );
    }

    public function createTask(TaskRequest $request): Task
    {
        $data = $request->validated();
        $data['status'] = $data['status'] ?? 'in_progress';

        $task = $this->taskRepository->create($data);
        $this->priorityService->createPriority($task->id, $request->project_id);

        return $task;
    }

    public function updateTask(TaskRequest $request, int $id): Task
    {
        return $this->taskRepository->update($id, $request->validated());
    }

    public function deleteTask(int $id): void
    {
        $this->taskRepository->delete($id);
    }

    public function reorderTask(int $projectId, int $taskId, string $direction, string $status): void
    {
        $this->priorityService->reorderPriorities($projectId, $taskId, $direction, $status);
    }

    public function getTaskWithSubtasks(int $id): ?Task
    {
        return $this->taskRepository->findWithSubtasks($id);
    }

    public function getTaskTimeLogs(int $taskId): array
    {
        $timeLogs = $this->taskRepository->getTimeLogs($taskId);

        return $timeLogs->map(function ($timeLog) {
            return [
                'id' => (string)$timeLog->id,
                'task' => $timeLog->task?->title,
                'subTask' => $timeLog->subTask?->title,
                'date' => $timeLog->start_time ? Carbon::parse($timeLog->start_time)->format('Y-m-d') : null,
                'startTime' => $timeLog->start_time ? Carbon::parse($timeLog->start_time)->format('H:i:s') : null,
                'endTime' => $timeLog->end_time ? Carbon::parse($timeLog->end_time)->format('H:i:s') : null,
            ];
        })->toArray();
    }

    private function getPaginatedTasks(int $projectId, string $status): LengthAwarePaginator
    {
        $tasks = $this->taskRepository->getByProjectAndStatus($projectId, $status, $this->rowsPerPage);

        return $tasks->setCollection(
            $tasks->getCollection()->map(function ($task) {
                return $this->formatTask($task);
            })
        );
    }

    private function formatTask(Task $task): array
    {
        return [
            'id' => (string)$task->id,
            'projectId' => (string)$task->project_id,
            'title' => $task->title,
            'description' => $task->description,
            'status' => $task->status,
            'start_date' => $task->start_date ? Carbon::parse($task->start_date)->format('Y-m-d') : null,
            'end_date' => $task->end_date ? Carbon::parse($task->end_date)->format('Y-m-d') : null,
            'hours_logged_today' => $task->hours_logged_today ?? 0,
            'subTasks' => $task->subtasks->map(function ($subtask) {
                return [
                    'id' => (string)$subtask->id,
                    'title' => $subtask->title,
                    'description' => $subtask->description,
                    'timeLogs' => $subtask->timeLogs->map(function ($timeLog) {
                        $duration = $timeLog->end_time
                            ? Carbon::parse($timeLog->start_time)->diffInHours($timeLog->end_time) : null;
                        return [
                            'id' => (string)$timeLog->id,
                            'start_time' => $timeLog->start_time ? Carbon::parse($timeLog->start_time)->format('Y-m-d H:i:s') : null,
                            'end_time' => $timeLog->end_time ? Carbon::parse($timeLog->end_time)->format('Y-m-d H:i:s') : null,
                            'duration' => $duration ? number_format($duration, 2) : null
                        ];
                    })->toArray()
                ];
            })->toArray()
        ];
    }
}
