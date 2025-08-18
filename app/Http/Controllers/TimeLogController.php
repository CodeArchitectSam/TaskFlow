<?php

namespace App\Http\Controllers;

use App\Http\Requests\TimeLogStoreRequest;
use App\Services\TimeLogService;
use Illuminate\Http\Request;

class TimeLogController extends Controller
{
    private TimeLogService $timeLogService;

    public function __construct(TimeLogService $timeLogService)
    {
        $this->timeLogService = $timeLogService;
    }

    public function store(TimeLogStoreRequest $request)
    {
        return $this->timeLogService->storeTimeLog($request->validated());
    }

    public function getTimeLogByTask(Request $request)
    {
        return $this->timeLogService->getTimeLogsByTask($request->task_id);
    }
}
