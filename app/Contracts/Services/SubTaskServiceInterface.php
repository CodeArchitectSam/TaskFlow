<?php

namespace App\Contracts\Services;

use App\Http\Requests\SubTaskStoreRequest;
use App\Http\Requests\SubTaskUpdateRequest;
use App\Models\SubTask;
use Illuminate\Http\Request;

interface SubTaskServiceInterface
{
    public function createSubTask(SubTaskStoreRequest $request): SubTask;
    public function updateSubTask(SubTaskUpdateRequest $request, int $id): SubTask;
    public function reorderSubtasks(Request $request): void;
}