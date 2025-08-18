<?php

namespace App\Services;

use App\Contracts\Repositories\SubTaskRepositoryInterface;
use App\Contracts\Services\SubTaskPriorityServiceInterface;
use App\Contracts\Services\SubTaskServiceInterface;
use App\Http\Requests\SubTaskStoreRequest;
use App\Http\Requests\SubTaskUpdateRequest;
use App\Models\SubTask;
use Illuminate\Http\Request;

class SubTaskService implements SubTaskServiceInterface
{
    public function __construct(
        private SubTaskRepositoryInterface $subTaskRepository,
        private SubTaskPriorityServiceInterface $priorityService
    ) {
    }

    public function createSubTask(SubTaskStoreRequest $request): SubTask
    {
        $data = $request->validated();
        $subTask = $this->subTaskRepository->create($data);

        $this->priorityService->createPriority(
            $data['task_id'],
            $subTask->id
        );

        return $subTask;
    }

    public function updateSubTask(SubTaskUpdateRequest $request, int $id): SubTask
    {
        return $this->subTaskRepository->update($id, $request->validated());
    }

    public function reorderSubtasks(Request $request): void
    {
        $data = $request->validate([
            'task_id' => 'required|exists:tasks,id',
            'reordered_subtasks' => 'required|array',
        ]);

        $this->priorityService->reorderPriorities(
            $data['reordered_subtasks'],
            $data['task_id']
        );
    }
}
