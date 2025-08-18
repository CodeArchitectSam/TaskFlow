<?php

namespace App\Http\Controllers;

use App\Contracts\Services\TaskServiceInterface;
use App\Http\Requests\TaskRequest;
use Inertia\Inertia;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    public function __construct(
        private TaskServiceInterface $taskService
    ) {
    }

    public function index(Request $request)
    {
        if (session()->has('projectsAll')) {
            $projectsAll = session('projectsAll');
            session()->forget('projectsAll');
        } else {
            $projectsAll = $this->taskService->getProjectsAll();
        }

        return Inertia::render('tasks/index', [
            'projectsAll' => $projectsAll,
            'activeProjectId' => $request->query('project_id', 0),
            'flash' => [
                'success' => session('success'),
                'error' => session('error'),
            ]
        ]);
    }

    public function list(Request $request)
    {
        $validated = $request->validate([
            'project_id' => ['required', 'exists:projects,id'],
            'status' => ['required', 'string'],
            'page' => ['required', 'integer'],
        ]);

        $tasks = $this->taskService->getTaskList(
            $validated['project_id'],
            $validated['status'],
            $validated['page']
        );

        return response()->json(['tasks' => $tasks]);
    }

    public function create()
    {
        return Inertia::render('tasks/create', [
            'projects' => auth()->user()->projects()->get(),
        ]);
    }

    public function store(TaskRequest $request)
    {
        try {
            $this->taskService->createTask($request);
            return redirect()->route('tasks.index')
                ->with('success', 'Task created successfully.');
        } catch (\Exception $e) {
            return redirect()->back()
                ->with('error', 'Error creating task: ' . $e->getMessage());
        }
    }

    public function show($id)
    {
        $task = $this->taskService->getTaskWithSubtasks($id);
        $projectsAll = $this->taskService->getProjectsAll();

        return Inertia::render('tasks/show', [
            'projectsAll' => $projectsAll,
            'task' => $task,
            'flash' => [
                'success' => session('success'),
                'error' => session('error'),
            ]
        ]);
    }

    public function update(TaskRequest $request, $id)
    {
        try {
            $this->taskService->updateTask($request, $id);
            return redirect()->back()
                ->with('success', 'Task updated successfully.');
        } catch (\Exception $e) {
            return redirect()->back()
                ->with('error', 'Error updating task: ' . $e->getMessage());
        }
    }

    public function destroy($id)
    {
        try {
            $this->taskService->deleteTask($id);
            return redirect()->route('tasks.index')
                ->with([
                    'success' => 'Task deleted successfully.',
                    'projectsAll' => $this->taskService->getProjectsAll(),
                ]);
        } catch (\Exception $e) {
            return redirect()->back()
                ->with('error', 'Error deleting task: ' . $e->getMessage());
        }
    }

    public function reorder(Request $request)
    {
        try {
            $this->taskService->reorderTask(
                $request->project_id,
                $request->task_id,
                $request->direction,
                $request->status
            );
            return redirect()->back()
                ->with('success', 'Task order updated!');
        } catch (\Exception $e) {
            return redirect()->back()
                ->with('error', 'Error reordering task: ' . $e->getMessage());
        }
    }

    public function getTimelogs(Request $request)
    {
        $timeLogs = $this->taskService->getTaskTimeLogs($request->task);
        return response()->json($timeLogs);
    }
}
