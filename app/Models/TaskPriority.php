<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TaskPriority extends Model
{
    protected $table = 'task_priorities';
    protected $fillable = ['project_id', 'task_id', 'priority'];
    public $incrementing = false;
    public $timestamps = false;

    public function task()
    {
        return $this->belongsTo(Task::class);
    }

    public function project()
    {
        return $this->belongsTo(Project::class);
    }
}
