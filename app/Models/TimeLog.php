<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TimeLog extends Model
{
    /** @use HasFactory<\Database\Factories\TimeLogFactory> */
    use HasFactory;

    protected $fillable = [
        'task_id',
        'sub_task_id',
        'start_time',
        'end_time',
    ];

    public function task()
    {
        return $this->belongsTo(Task::class);
    }

    public function subTask()
    {
        return $this->belongsTo(SubTask::class);
    }
}
