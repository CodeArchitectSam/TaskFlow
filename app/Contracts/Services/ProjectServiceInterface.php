<?php

namespace App\Contracts\Services;

use App\Models\Project;

interface ProjectServiceInterface
{
    public function getUserProjects(int $userId): array;
    public function createProject(array $data): Project;
    public function updateProject(int $projectId, array $data): Project;
    public function deleteProject(int $projectId): void;
}
