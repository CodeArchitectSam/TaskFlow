<?php

namespace App\Contracts\Services;

use App\Http\Requests\TaskRequest;
use App\Models\Task;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;

interface TaskServiceInterface
{
    public function getProjectsAll(): Collection;
    public function getProjectsWithTasks(): Collection;
    public function getTaskList(int $projectId, string $status, int $page): LengthAwarePaginator;
    public function createTask(TaskRequest $request): Task;
    public function updateTask(TaskRequest $request, int $id): Task;
    public function deleteTask(int $id): void;
    public function reorderTask(int $projectId, int $taskId, string $direction, string $status): void;
    public function getTaskWithSubtasks(int $id): ?Task;
    public function getTaskTimeLogs(int $taskId): array;
}
