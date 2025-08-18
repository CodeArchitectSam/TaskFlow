<?php

namespace App\Contracts\Services;

interface SubTaskPriorityServiceInterface
{
    public function createPriority(int $taskId, int $subTaskId): void;
    public function reorderPriorities(array $reorderedSubtasks, int $taskId): void;
    public function getMaxPriority(int $taskId): int;
}