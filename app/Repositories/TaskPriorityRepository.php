<?php

namespace App\Repositories;

use App\Contracts\Repositories\TaskPriorityRepositoryInterface;
use App\Models\TaskPriority;
use Illuminate\Support\Facades\DB;

class TaskPriorityRepository implements TaskPriorityRepositoryInterface
{
    public function create(array $data): void
    {
        TaskPriority::create($data);
    }

    public function findByTaskAndProject(int $taskId, int $projectId): ?TaskPriority
    {
        return TaskPriority::where('project_id', $projectId)
            ->where('task_id', $taskId)
            ->first();
    }

    public function findNextPriority(int $projectId, int $priority, string $comparison, string $order, string $status): ?TaskPriority
    {
        return TaskPriority::select('task_priorities.*', 'tasks.id', 'tasks.title')
            ->where('task_priorities.project_id', $projectId)
            ->join('tasks', 'task_priorities.task_id', '=', 'tasks.id')
            ->where('task_priorities.priority', $comparison, $priority)
            ->where(function ($query) use ($status) {
                if ($status === 'completed') {
                    $query->where('tasks.status', $status);
                } else {
                    $query->where('tasks.status', '!=', 'completed');
                }
            })
            ->orderBy('task_priorities.priority', $order)
            ->first();
    }

    public function swapPriorities(int $projectId, int $taskId1, int $priority1, int $taskId2, int $priority2): void
    {
        DB::transaction(function () use ($projectId, $taskId1, $priority1, $taskId2, $priority2) {
            TaskPriority::where('project_id', $projectId)
                ->where('task_id', $taskId1)
                ->update(['priority' => $priority2]);

            TaskPriority::where('project_id', $projectId)
                ->where('task_id', $taskId2)
                ->update(['priority' => $priority1]);
        });
    }

    public function getMaxPriority(int $projectId): int
    {
        return TaskPriority::where('project_id', $projectId)->max('priority') ?? 0;
    }
}
