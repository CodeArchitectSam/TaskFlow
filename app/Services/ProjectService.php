<?php

namespace App\Services;

use App\Contracts\Repositories\ProjectRepositoryInterface;
use App\Contracts\Services\ProjectServiceInterface;
use App\Models\Project;

class ProjectService implements ProjectServiceInterface
{
    public function __construct(
        private ProjectRepositoryInterface $projectRepository
    ) {
    }

    public function getUserProjects(int $userId): array
    {
        return $this->projectRepository->getByUserId($userId);
    }

    public function createProject(array $data): Project
    {
        return $this->projectRepository->create($data);
    }

    public function updateProject(int $projectId, array $data): Project
    {
        return $this->projectRepository->update($projectId, $data);
    }

    public function deleteProject(int $projectId): void
    {
        $this->projectRepository->delete($projectId);
    }
}
