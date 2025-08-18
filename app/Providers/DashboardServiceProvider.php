<?php

namespace App\Providers;

use App\Services\DashboardService;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\ServiceProvider;

class DashboardServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        $this->app->bind(DashboardService::class, function ($app) {
            $user = Auth::user();

            if (!$user) {
                throw new \RuntimeException('DashboardService requires an authenticated user');
            }

            return new DashboardService($user);
        });
    }

    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        //
    }
}
