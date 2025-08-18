<?php

namespace App\Http\Controllers;

use App\Services\DashboardService;
use Carbon\Carbon;
use Illuminate\Support\Facades\Auth;

class DashboardController extends Controller
{
    public function __construct(
        private DashboardService $dashboardService
    ) {
    }
    
    public function index()
    {
        $user = Auth::user();
        $now = Carbon::now();
        $sevenDaysAgo = $now->copy()->subDays(7)->startOfDay();
        $startOfMonth = $now->copy()->startOfMonth();

        return inertia('dashboard/index', [
            'user' => $user->only(['id', 'name', 'email']),
            'taskStatusData' => $this->dashboardService->getTaskStatusData(),
            'timeLogData' => $this->dashboardService->getTimeLogData($startOfMonth),
            'hoursPerTaskLastWeek' => $this->dashboardService->getHoursPerTask($sevenDaysAgo),
            'projects' => $this->dashboardService->getProjectsData(),
            'tasksToBeCompletedSoon' => $this->dashboardService->getTasksToBeCompletedSoon(),
            'stats' => $this->dashboardService->getSummaryStats()
        ]);
    }
}
