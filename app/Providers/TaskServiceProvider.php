<?php

namespace App\Providers;

use App\Contracts\Repositories\{
    ProjectRepositoryInterface,
    TaskPriorityRepositoryInterface,
    TaskRepositoryInterface
};
use App\Contracts\Services\{
    TaskPriorityServiceInterface,
    TaskServiceInterface
};
use App\Repositories\{
    ProjectRepository,
    TaskPriorityRepository,
    TaskRepository
};
use App\Services\{
    TaskPriorityService,
    TaskService
};
use Illuminate\Support\ServiceProvider;

class TaskServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        // Repositories
        $this->app->bind(TaskRepositoryInterface::class, TaskRepository::class);
        $this->app->bind(TaskPriorityRepositoryInterface::class, TaskPriorityRepository::class);
        $this->app->bind(ProjectRepositoryInterface::class, ProjectRepository::class);

        // Services
        $this->app->bind(TaskServiceInterface::class, function ($app) {
            return new TaskService(
                $app->make(TaskRepositoryInterface::class),
                $app->make(ProjectRepositoryInterface::class),
                $app->make(TaskPriorityServiceInterface::class)
            );
        });

        $this->app->bind(TaskPriorityServiceInterface::class, TaskPriorityService::class);
    }

    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        //
    }
}
