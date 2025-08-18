<?php

namespace App\Repositories;

use App\Contracts\Repositories\TaskRepositoryInterface;
use App\Models\Task;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class TaskRepository implements TaskRepositoryInterface
{
    public function create(array $data): Task
    {
        return Task::create($data);
    }

    public function update(int $id, array $data): Task
    {
        $task = Task::findOrFail($id);
        $task->update($data);
        return $task;
    }

    public function delete(int $id): void
    {
        $task = Task::findOrFail($id);
        $task->subtasks()->delete();
        $task->delete();
    }

    public function find(int $id): ?Task
    {
        return Task::find($id);
    }

    public function findWithSubtasks(int $id): ?Task
    {
        return Task::with(['subtasks' => function ($query) {
            $query->join('sub_task_priorities', 'sub_tasks.id', '=', 'sub_task_priorities.sub_task_id')
                ->orderBy('sub_task_priorities.priority', 'desc')
                ->select('sub_tasks.*');
        }])->find($id);
    }

    public function getByProjectAndStatus(int $projectId, string $status, int $perPage, int $page = 1): LengthAwarePaginator
    {
        $query = Task::with('subtasks')
            ->join('task_priorities', 'tasks.id', '=', 'task_priorities.task_id')
            ->where('tasks.project_id', $projectId);

        if ($status === 'completed') {
            $query->where('tasks.status', $status);
        } else {
            $query->where('tasks.status', '!=', 'completed');
        }

        return $query->orderBy('task_priorities.priority', 'desc')
            ->paginate($perPage, ['tasks.*'], 'page', $page);
    }

    public function countInProgressTasks(int $projectId): int
    {
        return Task::where('project_id', $projectId)
            ->where('status', 'in_progress')
            ->count();
    }

    public function getTimeLogs(int $taskId)
    {
        return Task::find($taskId)
            ->timeLogs()
            ->orderBy('start_time', 'desc')
            ->get();
    }
}
