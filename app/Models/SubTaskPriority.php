<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SubTaskPriority extends Model
{
    protected $table = 'sub_task_priorities';
    protected $fillable = ['task_id', 'sub_task_id', 'priority'];
    public $incrementing = false;
    public $timestamps = false;

    public function subtask()
    {
        return $this->belongsTo(SubTask::class);
    }

    public function task()
    {
        return $this->belongsTo(Task::class);
    }
}
