<?php

namespace App\Repositories;

use App\Contracts\Repositories\ProjectRepositoryInterface;
use App\Models\Project;
use Illuminate\Database\Eloquent\Collection;

class ProjectRepository implements ProjectRepositoryInterface
{
    public function getByUserId(int $userId): array
    {
        return Project::where('user_id', $userId)
            ->orderBy('created_at', 'desc')
            ->get()
            ->toArray();
    }

    public function create(array $data): Project
    {
        return Project::create($data);
    }

    public function update(int $projectId, array $data): Project
    {
        $project = Project::findOrFail($projectId);
        $project->update($data);
        return $project;
    }

    public function delete(int $projectId): void
    {
        $project = Project::findOrFail($projectId);
        $project->tasks()->delete();
        $project->subtasks()->delete();
        $project->delete();
    }

    public function getUserProjects(int $userId): Collection
    {
        return Project::where('user_id', $userId)->get();
    }
}
