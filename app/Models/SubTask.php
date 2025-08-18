<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SubTask extends Model
{
    /** @use HasFactory<\Database\Factories\SubTaskFactory> */
    use HasFactory;

    protected $fillable = [
        'title',
        'task_id',
        'completed',
    ];

    protected $appends = ['hours_logged', 'hours_logged_today'];

    public function task()
    {
        return $this->belongsTo(Task::class);
    }

    public function timeLogs()
    {
        return $this->hasMany(TimeLog::class);
    }

    public function priority()
    {
        return $this->hasOne(SubTaskPriority::class, 'sub_task_id');
    }

    public function getHoursLoggedAttribute()
    {
        $duration = $this->timeLogs()
            ->get()
            ->sum(function ($log) {
                if ($log->start_time && $log->end_time) {
                    return Carbon::parse($log->start_time)->diffInHours(Carbon::parse($log->end_time));
                }
                return 0;
            });

        if ($duration) {
            $wholeHours = floor($duration);
            $decimalPart = $duration - $wholeHours;
            $minutes = round($decimalPart * 60);
        }

        return $duration ? (($wholeHours < 10 ? '0' . $wholeHours : $wholeHours) . ':' . ($minutes < 10 ? '0' . $minutes : $minutes)) : "00:00";
    }

    public function getHoursLoggedTodayAttribute()
    {
        $today = now()->format('Y-m-d');

        $duration = $this->timeLogs()
            ->whereDate('start_time', $today)
            ->get()
            ->sum(function ($log) {
                if ($log->end_time) {
                    return Carbon::parse($log->start_time)->diffInHours(Carbon::parse($log->end_time));
                }
                return 0;
            });

        if ($duration) {
            $wholeHours = floor($duration);
            $decimalPart = $duration - $wholeHours;
            $minutes = round($decimalPart * 60);
        }

        return $duration ? (($wholeHours < 10 ? '0' . $wholeHours : $wholeHours) . ':' . ($minutes < 10 ? '0' . $minutes : $minutes)) : "00:00";
    }
}
