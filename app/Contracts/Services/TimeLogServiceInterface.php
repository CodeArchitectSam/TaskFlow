<?php

namespace App\Contracts\Services;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;

interface TimeLogServiceInterface
{
    public function storeTimeLog(array $data): RedirectResponse;
    public function getTimeLogsByTask(int $taskId): JsonResponse;
}
