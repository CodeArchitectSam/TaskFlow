<?php

namespace App\Contracts\Repositories;

use App\Models\Project;
use Illuminate\Database\Eloquent\Collection;

interface ProjectRepositoryInterface
{
    public function getByUserId(int $userId): array;
    public function create(array $data): Project;
    public function update(int $projectId, array $data): Project;
    public function delete(int $projectId): void;
    public function getUserProjects(int $userId): Collection;
}
