<?php

namespace App\Contracts\Services;

interface TaskPriorityServiceInterface
{
    public function createPriority(int $taskId, int $projectId): void;
    public function reorderPriorities(int $projectId, int $taskId, string $direction, string $status): void;
    public function getMaxPriority(int $projectId): int;
}
