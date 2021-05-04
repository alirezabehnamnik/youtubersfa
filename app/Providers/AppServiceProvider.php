<?php

namespace App\Providers;

use App\Models\Settings;

use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     *
     * @return void
     */
    public function register()
    {
        //
    }

    /**
     * Bootstrap any application services.
     *
     * @return void
     */
    public function boot()
    {
      view()->composer('layouts.app', function ($view) {
        $data = Settings::first();
        $view->with('data', $data);
      });
      view()->composer('layouts.profile', function ($view) {
        $data = Settings::first();
        $view->with('data', $data);
      });
    }
}
