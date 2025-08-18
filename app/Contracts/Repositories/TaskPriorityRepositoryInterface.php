<?php

namespace App\Contracts\Repositories;

use App\Models\TaskPriority;

interface TaskPriorityRepositoryInterface
{
    public function create(array $data): void;
    public function findByTaskAndProject(int $taskId, int $projectId): ?TaskPriority;
    public function findNextPriority(int $projectId, int $priority, string $comparison, string $order, string $status): ?TaskPriority;
    public function swapPriorities(int $projectId, int $taskId1, int $priority1, int $taskId2, int $priority2): void;
    public function getMaxPriority(int $projectId): int;
}
