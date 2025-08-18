<?php

namespace App\Services;

use App\Contracts\Repositories\TaskPriorityRepositoryInterface;
use App\Contracts\Services\TaskPriorityServiceInterface;

class TaskPriorityService implements TaskPriorityServiceInterface
{
    public function __construct(
        private TaskPriorityRepositoryInterface $repository
    ) {
    }

    public function createPriority(int $taskId, int $projectId): void
    {
        $this->repository->create([
            'task_id' => $taskId,
            'project_id' => $projectId,
            'priority' => $this->getMaxPriority($projectId) + 1,
        ]);
    }

    public function reorderPriorities(int $projectId, int $taskId, string $direction, string $status): void
    {
        $comparison = $direction === 'up' ? '>' : '<';
        $order = $direction === 'up' ? 'asc' : 'desc';

        $taskPriority = $this->repository->findByTaskAndProject($taskId, $projectId);
        $nextTaskPriority = $this->repository->findNextPriority(
            $projectId,
            $taskPriority->priority,
            $comparison,
            $order,
            $status
        );

        if ($nextTaskPriority) {
            $this->repository->swapPriorities(
                $projectId,
                $taskId,
                $taskPriority->priority,
                $nextTaskPriority->task_id,
                $nextTaskPriority->priority
            );
        }
    }

    public function getMaxPriority(int $projectId): int
    {
        return $this->repository->getMaxPriority($projectId);
    }
}
