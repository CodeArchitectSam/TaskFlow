<?php

namespace App\Services;

use App\Models\Project;
use App\Models\Task;
use App\Models\TimeLog;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class DashboardService
{
    private $user;
    private $now;

    public function __construct($user)
    {
        $this->user = $user;
        $this->now = Carbon::now();
    }

    public function getTaskStatusData()
    {
        $counts = $this->getTaskStatusCounts();
        return $this->formatTaskStatusData($counts);
    }

    public function getTaskStatusCounts()
    {
        return Task::select('status', DB::raw('count(*) as count'))
            ->join('projects', 'tasks.project_id', '=', 'projects.id')
            ->where('projects.user_id', $this->user->id)
            ->whereIn('status', ['in_progress', 'completed'])
            ->groupBy('status')
            ->pluck('count', 'status')
            ->toArray();
    }

    public function formatTaskStatusData(array $counts)
    {
        return [
            ['name' => 'In Progress', 'value' => $counts['in_progress'] ?? 0],
            ['name' => 'Completed', 'value' => $counts['completed'] ?? 0]
        ];
    }

    public function getTimeLogData(Carbon $startOfMonth)
    {
        $logs = $this->getTimeLogsBetween($startOfMonth->copy()->subMonth(), $this->now->copy()->endOfDay());

        return [
            'timeLogDataCurrentMonth' => $this->getCurrentMonthTimeLogData($logs, $startOfMonth),
            'totalHoursCurrentMonth' => $this->calculateCurrentMonthTotalHours($logs, $startOfMonth),
            'totalHoursPreviousMonth' => $this->calculatePreviousMonthTotalHours($logs, $startOfMonth),
            'startOfMonth' => $startOfMonth->format('d M Y'),
            'now' => $this->now->format('d M Y')
        ];
    }

    public function getTimeLogsBetween(Carbon $startDate, Carbon $endDate)
    {
        return TimeLog::select(
            DB::raw('DATE(start_time) as date'),
            DB::raw('SUM(TIMESTAMPDIFF(SECOND, start_time, end_time)/3600) as hours')
        )
            ->join('tasks', 'time_logs.task_id', '=', 'tasks.id')
            ->join('projects', 'tasks.project_id', '=', 'projects.id')
            ->where('projects.user_id', $this->user->id)
            ->whereNotNull('end_time')
            ->whereBetween('start_time', [$startDate, $endDate])
            ->groupBy('date')
            ->orderBy('date')
            ->get()
            ->keyBy('date');
    }

    public function getCurrentMonthTimeLogData($logs, Carbon $startOfMonth)
    {
        $data = [];
        $daysInMonth = $startOfMonth->diffInDays($this->now) + 1;

        for ($i = 1; $i <= $daysInMonth; $i++) {
            $date = $this->now->copy()->subDays($daysInMonth - $i)->format('Y-m-d');
            $data[] = [
                'day' => $this->now->copy()->subDays($daysInMonth - $i)->format('d'),
                'date' => $date,
                'hours' => round($logs[$date]->hours ?? 0, 2)
            ];
        }

        return $data;
    }

    public function calculateCurrentMonthTotalHours($logs, Carbon $startOfMonth)
    {
        $total = 0;
        $daysInMonth = $startOfMonth->diffInDays($this->now) + 1;

        for ($i = 1; $i <= $daysInMonth; $i++) {
            $date = $this->now->copy()->subDays($daysInMonth - $i)->format('Y-m-d');
            $total += $logs[$date]->hours ?? 0;
        }

        return round($total, 2);
    }

    public function calculatePreviousMonthTotalHours($logs, Carbon $startOfMonth)
    {
        $total = 0;
        $startOfPreviousMonth = $startOfMonth->copy()->subMonth();
        $daysInPreviousMonth = $startOfPreviousMonth->diffInDays($startOfMonth);

        for ($i = 1; $i <= $daysInPreviousMonth; $i++) {
            $date = $startOfPreviousMonth->copy()->addDays($i - 1)->format('Y-m-d');
            $total += $logs[$date]->hours ?? 0;
        }

        return round($total, 2);
    }

    public function getHoursPerTask(Carbon $sevenDaysAgo)
    {
        $tasks = $this->getTasksWithLoggedHours($sevenDaysAgo);
        return $this->formatTasksWithHours($tasks);
    }

    public function getTasksWithLoggedHours(Carbon $sevenDaysAgo)
    {
        return Task::select(
            'tasks.id',
            'tasks.title',
            DB::raw('COALESCE(SUM(TIMESTAMPDIFF(SECOND, time_logs.start_time, time_logs.end_time)/3600), 0) AS total_hours')
        )
            ->leftJoin('time_logs', function ($join) use ($sevenDaysAgo) {
                $join->on('time_logs.task_id', '=', 'tasks.id')
                    ->where('time_logs.start_time', '>=', $sevenDaysAgo);
            })
            ->authUser()
            ->groupBy('tasks.id', 'tasks.title')
            ->orderByDesc('total_hours')
            ->limit(10)
            ->get();
    }

    public function formatTasksWithHours($tasks)
    {
        return $tasks->map(function ($task) {
            return [
                'id' => $task->id,
                'task' => $task->title,
                'hours' => round($task->total_hours, 1)
            ];
        })->toArray();
    }

    public function getProjectsData()
    {
        $projects = $this->getProjectsWithCounts();
        return $this->formatProjectsData($projects);
    }

    public function getProjectsWithCounts()
    {
        return Project::withCount(['tasks', 'subTasks'])
            ->where('user_id', $this->user->id)
            ->get();
    }

    public function formatProjectsData($projects)
    {
        return $projects->map(function ($project) {
            $completedTasks = $project->tasks()->where('status', 'completed')->count();
            $totalTasks = $project->tasks_count;

            return [
                'id' => $project->id,
                'name' => $project->name,
                'tasks' => $totalTasks,
                'subtasks' => $project->sub_tasks_count,
                'progress' => $totalTasks > 0 ? round(($completedTasks / $totalTasks) * 100, 2) : 0,
            ];
        });
    }

    public function getTasksToBeCompletedSoon()
    {
        $tasks = $this->getUpcomingTasks();
        return $this->formatUpcomingTasks($tasks);
    }

    public function getUpcomingTasks()
    {
        return Task::with(['project' => function ($query) {
            $query->select('id', 'name');
        }])
            ->select('tasks.id', 'tasks.title', 'tasks.end_date', 'tasks.status', 'tasks.project_id')
            ->authUser()
            ->where('end_date', '>=', $this->now)
            ->where('status', '!=', 'completed')
            ->orderBy('end_date')
            ->limit(5)
            ->get();
    }

    public function formatUpcomingTasks($tasks)
    {
        return $tasks->map(function ($task) {
            return [
                'id' => $task->id,
                'title' => $task->title,
                'project' => $task->project->name ?? 'No Project',
                'due' => $task->end_date ? Carbon::parse($task->end_date)->format('Y-m-d') : null,
                'status' => ucfirst(str_replace('_', ' ', $task->status))
            ];
        });
    }

    public function getSummaryStats()
    {
        return [
            'active_projects' => $this->getActiveProjectsCount(),
            'total_tasks' => $this->getTotalTasksCount(),
            'overdue_tasks' => $this->getOverdueTasksCount(),
            'tasks_attended_today' => $this->getTasksAttendedTodayCount(),
            'tasks_to_be_attended_today' => $this->getTasksToBeAttendedTodayCount()
        ];
    }

    public function getActiveProjectsCount()
    {
        return Project::where('user_id', $this->user->id)
            ->active()
            ->count();
    }

    public function getTotalTasksCount()
    {
        return Task::authUser()->count();
    }

    public function getOverdueTasksCount()
    {
        return Task::authUser()
            ->where('end_date', '<', $this->now)
            ->where('status', '!=', 'completed')
            ->count();
    }

    public function getTasksAttendedTodayCount()
    {
        return Task::authUser()
            ->whereHas('timeLogs', function ($query) {
                $query->whereDate('start_time', $this->now);
            })->count();
    }

    public function getTasksToBeAttendedTodayCount()
    {
        return Task::authUser()
            ->where(function ($query) {
                $query->whereNull('start_date')
                    ->orWhere('start_date', '<=', $this->now);
            })
            ->where(function ($query) {
                $query->whereNull('end_date')
                    ->orWhere('end_date', '>=', $this->now);
            })
            ->count();
    }
}
