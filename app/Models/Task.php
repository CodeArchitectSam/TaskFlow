<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Task extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'description',
        'project_id',
        'status',
        'start_date',
        'end_date',
    ];

    protected $appends = ['hours_logged', 'hours_logged_today', 'sub_task_count'];

    public function project()
    {
        return $this->belongsTo(Project::class);
    }

    public function subTasks()
    {
        return $this->hasMany(SubTask::class);
    }

    public function timeLogs()
    {
        return $this->hasMany(TimeLog::class);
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
        $today = now()->format('Y-m-d');

        $totalSeconds = $this->timeLogs()
            ->whereDate('start_time', $today)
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

    public function priority(): HasOne
    {
        return $this->hasOne(TaskPriority::class);
    }

    public function getSubTaskCountAttribute()
    {
        return $this->subTasks()->count();
    }

    public function scopeAuthUser($query)
    {
        return $query->whereHas('project', function ($q) {
            $q->where('user_id', auth()->id());
        });
    }

    public static function withoutAppendsStatic(callable $callback)
    {
        $original = (new static)->getAppends();
        (new static)->setAppends([]);

        $result = $callback();

        (new static)->setAppends($original);
        return $result;
    }
}
