<?php

namespace App\Repositories;

use App\Contracts\Repositories\SubTaskRepositoryInterface;
use App\Models\SubTask;

class SubTaskRepository implements SubTaskRepositoryInterface
{
    public function create(array $data): SubTask
    {
        return SubTask::create($data);
    }

    public function update(int $id, array $data): SubTask
    {
        $subTask = SubTask::findOrFail($id);
        $subTask->update($data);
        return $subTask;
    }

    public function find(int $id): ?SubTask
    {
        return SubTask::find($id);
    }
}
