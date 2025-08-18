<?php

namespace App\Http\Controllers;

use App\Contracts\Services\ProjectServiceInterface;
use App\Http\Requests\ProjectRequest;
use Inertia\Inertia;

class ProjectController extends Controller
{
    public function __construct(
        private ProjectServiceInterface $projectService
    ) {
    }

    public function index()
    {
        return Inertia::render('projects/index', [
            'projects' => $this->projectService->getUserProjects(auth()->id()),
            'flash' => [
                'success' => session('success'),
                'error' => session('error'),
            ],
        ]);
    }

    public function store(ProjectRequest $request)
    {
        $validated = $request->validated();

        $this->projectService->createProject([
            ...$validated,
            'user_id' => auth()->id(),
        ]);

        return redirect()
            ->route('projects.index')
            ->with('success', 'Project created successfully.');
    }

    public function update(ProjectRequest $request, $id)
    {
        $validated = $request->validated();

        $this->projectService->updateProject($id, $validated);

        return redirect()
            ->route('projects.index')
            ->with('success', 'Project updated successfully.');
    }

    public function destroy($id)
    {
        $this->projectService->deleteProject($id);

        return redirect()
            ->route('projects.index')
            ->with('success', 'Project deleted successfully.');
    }
}
