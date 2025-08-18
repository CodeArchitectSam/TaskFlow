<?php

namespace App\Repositories;

use App\Contracts\Repositories\SubTaskPriorityRepositoryInterface;
use App\Models\SubTaskPriority;
use Illuminate\Support\Facades\DB;

class SubTaskPriorityRepository implements SubTaskPriorityRepositoryInterface
{
    public function create(array $data): void
    {
        SubTaskPriority::create($data);
    }

    public function bulkUpdatePriorities(int $taskId, string $cases, string $subtaskIds): void
    {
        DB::update("
            UPDATE sub_task_priorities
            SET priority = CASE {$cases} END
            WHERE task_id = ? 
            AND sub_task_id IN ({$subtaskIds})
        ", [$taskId]);
    }

    public function getMaxPriority(int $taskId): int
    {
        return SubTaskPriority::where('task_id', $taskId)->max('priority') ?? 0;
    }
}
