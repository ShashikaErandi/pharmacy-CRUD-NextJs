<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Medicine extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'generic_name',
        'category',
        'manufacturer',
        'batch_number',
        'quantity',
        'unit_price',
        'expiry_date',
        'description',
    ];

    protected $casts = [
        'expiry_date' => 'date',
        'unit_price' => 'decimal:2',
        'quantity' => 'integer',
    ];

    // Handy accessor an interviewer might ask you to add / extend
    protected $appends = ['is_expired', 'is_low_stock'];

    public function getIsExpiredAttribute(): bool
    {
        return $this->expiry_date?->isPast() ?? false;
    }

    public function getIsLowStockAttribute(): bool
    {
        return $this->quantity <= 10;
    }
}
