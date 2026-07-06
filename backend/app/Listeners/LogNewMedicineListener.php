<?php

namespace App\Listeners;

use App\Events\MedicineCreated;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\Log;

/**
 * Runs on the queue (implements ShouldQueue) instead of blocking the HTTP
 * response — a common pattern for anything "side effect"-y: alerts, emails,
 * syncing to another system, etc.
 *
 * For real low-stock alerts you'd swap the Log::info() call for a
 * Notification::send(...) to pharmacists/admins.
 */
class LogNewMedicineListener implements ShouldQueue
{
    public function handle(MedicineCreated $event): void
    {
        Log::info("New medicine added: {$event->medicine->name} (batch {$event->medicine->batch_number})");

        if ($event->medicine->is_low_stock) {
            Log::warning("Heads up: {$event->medicine->name} was added with low stock ({$event->medicine->quantity} units).");
        }
    }
}
