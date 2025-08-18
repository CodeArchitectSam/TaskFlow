<?php

namespace App\Contracts\Repositories;

interface SubTaskPriorityRepositoryInterface
{
    public function create(array $data): void;
    public function bulkUpdatePriorities(int $taskId, string $cases, string $subtaskIds): void;
    public function getMaxPriority(int $taskId): int;
}
