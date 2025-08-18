<?php

namespace App\Services;

use App\Contracts\Repositories\SubTaskPriorityRepositoryInterface;
use App\Contracts\Services\SubTaskPriorityServiceInterface;

class SubTaskPriorityService implements SubTaskPriorityServiceInterface
{
    public function __construct(
        private SubTaskPriorityRepositoryInterface $repository
    ) {
    }

    public function createPriority(int $taskId, int $subTaskId): void
    {
        $this->repository->create([
            'task_id' => $taskId,
            'sub_task_id' => $subTaskId,
            'priority' => $this->getMaxPriority($taskId) + 1,
        ]);
    }

    public function reorderPriorities(array $reorderedSubtasks, int $taskId): void
    {
        if (empty($reorderedSubtasks)) {
            throw new \InvalidArgumentException('No subtasks to reorder');
        }

        $cases = [];
        $priority = count($reorderedSubtasks);

        foreach ($reorderedSubtasks as $subtaskId) {
            $cases[] = "WHEN sub_task_id = {$subtaskId} THEN {$priority}";
            $priority--;
        }

        $this->repository->bulkUpdatePriorities(
            $taskId,
            implode(' ', $cases),
            implode(',', $reorderedSubtasks)
        );
    }

    public function getMaxPriority(int $taskId): int
    {
        return $this->repository->getMaxPriority($taskId);
    }
}
