<?php

namespace App\Services;

use App\Contracts\Services\TimeLogServiceInterface;
use App\Models\TimeLog;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;

class TimeLogService implements TimeLogServiceInterface
{
    public function storeTimeLog(array $data): RedirectResponse
    {
        $this->createTimeLog($data);

        return redirect()->back()->with([
            'success' => 'Time Log created successfully.',
        ]);
    }

    public function getTimeLogsByTask(int $taskId): JsonResponse
    {
        $timeLogs = $this->fetchTimeLogsByTask($taskId);

        return response()->json($timeLogs);
    }

    protected function createTimeLog(array $data): TimeLog
    {
        return TimeLog::create([
            'task_id' => $data['task_id'] ?? null,
            'sub_task_id' => $data['sub_task_id'] ?? null,
            'start_time' => $data['start_time'],
            'end_time' => $data['end_time'],
        ]);
    }

    protected function fetchTimeLogsByTask(int $taskId)
    {
        return TimeLog::where('task_id', $taskId)->get();
    }
}
