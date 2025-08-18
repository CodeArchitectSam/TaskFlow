<?php

namespace App\Http\Controllers;

use App\Contracts\Services\SubTaskServiceInterface;
use App\Http\Requests\SubTaskStoreRequest;
use App\Http\Requests\SubTaskUpdateRequest;
use Illuminate\Http\Request;

class SubTaskController extends Controller
{
    public function __construct(
        private SubTaskServiceInterface $subTaskService
    ) {
    }

    public function store(SubTaskStoreRequest $request)
    {
        try {
            $this->subTaskService->createSubTask($request);
            return redirect()->route('tasks.show', $request->task_id)
                ->with('success', 'Sub Task created successfully.');
        } catch (\Exception $e) {
            return redirect()->back()
                ->with('error', 'Error creating Sub Task: ' . $e->getMessage());
        }
    }

    public function update(SubTaskUpdateRequest $request, $id)
    {
        try {
            $this->subTaskService->updateSubTask($request, $id);
            return redirect()->back()
                ->with('success', 'Sub Task updated successfully.');
        } catch (\Exception $e) {
            return redirect()->back()
                ->with('error', 'Error updating Sub Task: ' . $e->getMessage());
        }
    }

    public function reorder(Request $request)
    {
        try {
            $this->subTaskService->reorderSubtasks($request);
            return redirect()->back()
                ->with('success', 'Task order updated!');
        } catch (\Exception $e) {
            return redirect()->back()
                ->with('error', 'Error reordering subtasks: ' . $e->getMessage());
        }
    }
}
