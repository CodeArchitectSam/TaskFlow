<?php

namespace App\Providers;

use App\Contracts\Services\TimeLogServiceInterface;
use App\Services\TimeLog\TimeLogService;
use Illuminate\Support\ServiceProvider;

class TimeLogServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        $this->app->bind(TimeLogServiceInterface::class, TimeLogService::class);
    }

    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        //
    }
}
