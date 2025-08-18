<?php

namespace App\Providers;

use App\Contracts\Repositories\SubTaskPriorityRepositoryInterface;
use App\Contracts\Repositories\SubTaskRepositoryInterface;
use App\Contracts\Services\SubTaskPriorityServiceInterface;
use App\Contracts\Services\SubTaskServiceInterface;
use App\Repositories\SubTaskPriorityRepository;
use App\Repositories\SubTaskRepository;
use App\Services\SubTaskPriorityService;
use App\Services\SubTaskService;
use Illuminate\Support\ServiceProvider;

class SubTaskServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        $this->app->bind(
            SubTaskRepositoryInterface::class,
            SubTaskRepository::class
        );

        $this->app->bind(
            SubTaskPriorityRepositoryInterface::class,
            SubTaskPriorityRepository::class
        );

        $this->app->bind(SubTaskServiceInterface::class, function ($app) {
            return new SubTaskService(
                $app->make(SubTaskRepositoryInterface::class),
                $app->make(SubTaskPriorityServiceInterface::class)
            );
        });

        $this->app->bind(
            SubTaskPriorityServiceInterface::class,
            SubTaskPriorityService::class
        );
    }

    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        //
    }
}
