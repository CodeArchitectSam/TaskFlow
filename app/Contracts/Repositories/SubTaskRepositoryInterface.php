<?php

namespace App\Contracts\Repositories;

use App\Models\SubTask;

interface SubTaskRepositoryInterface
{
    public function create(array $data): SubTask;
    public function update(int $id, array $data): SubTask;
    public function find(int $id): ?SubTask;
}
