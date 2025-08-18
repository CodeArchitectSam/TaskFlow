<?php

namespace App\Contracts\Repositories;

use App\Models\Task;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

interface TaskRepositoryInterface
{
    public function create(array $data): Task;
    public function update(int $id, array $data): Task;
    public function delete(int $id): void;
    public function find(int $id): ?Task;
    public function findWithSubtasks(int $id): ?Task;
    public function getByProjectAndStatus(int $projectId, string $status, int $perPage, int $page = 1): LengthAwarePaginator;
    public function countInProgressTasks(int $projectId): int;
    public function getTimeLogs(int $taskId);
}
