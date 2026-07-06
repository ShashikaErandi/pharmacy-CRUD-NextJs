<?php

namespace App\Providers;

use App\Events\MedicineCreated;
use App\Listeners\LogNewMedicineListener;
use Illuminate\Foundation\Support\Providers\EventServiceProvider as ServiceProvider;

class EventServiceProvider extends ServiceProvider
{
    protected $listen = [
        MedicineCreated::class => [
            LogNewMedicineListener::class,
        ],
    ];

    public function boot(): void
    {
        //
    }
}
