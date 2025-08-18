<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Project extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'description',
        'user_id',
    ];

    protected $appends = [
        'task_count',
        'sub_task_count',
        'hours_logged',
        'hours_logged_today',
    ];

    public function tasks()
    {
        return $this->hasMany(Task::class);
    }

    public function subTasks()
    {
        return $this->hasManyThrough(SubTask::class, Task::class);
    }

    public function timeLogs()
    {
        return $this->hasManyThrough(TimeLog::class, Task::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function taskPriorities(): HasMany
    {
        return $this->hasMany(TaskPriority::class);
    }

    public function tasksWithPriority()
    {
        return $this->tasks()
            ->select('tasks.*', 'task_priorities.priority')
            ->join('task_priorities', 'tasks.id', '=', 'task_priorities.task_id')
            ->orderBy('task_priorities.priority', 'desc');
    }

    public function getTaskCountAttribute()
    {
        return $this->tasks()->count();
    }

    public function getSubTaskCountAttribute()
    {
        return $this->subTasks()->count();
    }

    public function getHoursLoggedAttribute()
    {
        $totalSeconds = $this->timeLogs()
            ->whereNotNull('start_time')
            ->whereNotNull('end_time')
            ->selectRaw('SUM(TIMESTAMPDIFF(SECOND, start_time, end_time)) as total_seconds')
            ->value('total_seconds') ?? 0;

        if ($totalSeconds <= 0) {
            return '00:00';
        }

        $hours = floor($totalSeconds / 3600);
        $minutes = floor(($totalSeconds % 3600) / 60);

        return sprintf('%02d:%02d', $hours, $minutes);
    }

    public function getHoursLoggedTodayAttribute()
    {
        $totalSeconds = $this->timeLogs()
            ->whereNotNull('start_time')
            ->whereNotNull('end_time')
            ->whereDate('time_logs.created_at', today())
            ->selectRaw('SUM(TIMESTAMPDIFF(SECOND, start_time, end_time)) as total_seconds')
            ->value('total_seconds') ?? 0;

        if ($totalSeconds <= 0) {
            return '00:00';
        }

        $hours = floor($totalSeconds / 3600);
        $minutes = floor(($totalSeconds % 3600) / 60);

        return sprintf('%02d:%02d', $hours, $minutes);
    }

    public function scopeActive($query)
    {
        return $query->whereHas('tasks', function ($query) {
            $query->where('status', '=', 'in_progress');
        });
    }
}
