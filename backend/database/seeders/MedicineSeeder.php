<?php

namespace Database\Seeders;

use App\Models\Medicine;
use Illuminate\Database\Seeder;

class MedicineSeeder extends Seeder
{
    public function run(): void
    {
        $medicines = [
            [
                'name' => 'Panadol',
                'generic_name' => 'Paracetamol',
                'category' => 'Painkiller',
                'manufacturer' => 'GSK',
                'batch_number' => 'PAN-2024-001',
                'quantity' => 150,
                'unit_price' => 5.50,
                'expiry_date' => now()->addYear(),
                'description' => 'Used to relieve mild to moderate pain and fever.',
            ],
            [
                'name' => 'Amoxil',
                'generic_name' => 'Amoxicillin',
                'category' => 'Antibiotic',
                'manufacturer' => 'GlaxoSmithKline',
                'batch_number' => 'AMX-2024-002',
                'quantity' => 8,
                'unit_price' => 12.00,
                'expiry_date' => now()->addMonths(6),
                'description' => 'Broad-spectrum antibiotic for bacterial infections.',
            ],
            [
                'name' => 'Betadine',
                'generic_name' => 'Povidone-Iodine',
                'category' => 'Antiseptic',
                'manufacturer' => 'Mundipharma',
                'batch_number' => 'BET-2023-014',
                'quantity' => 40,
                'unit_price' => 8.75,
                'expiry_date' => now()->subMonth(),
                'description' => 'Topical antiseptic for wound cleaning.',
            ],
            [
                'name' => 'Zyrtec',
                'generic_name' => 'Cetirizine',
                'category' => 'Antihistamine',
                'manufacturer' => 'UCB',
                'batch_number' => 'ZYR-2024-009',
                'quantity' => 60,
                'unit_price' => 6.25,
                'expiry_date' => now()->addYears(2),
                'description' => 'Relieves allergy symptoms such as sneezing and itching.',
            ],
        ];

        foreach ($medicines as $medicine) {
            Medicine::create($medicine);
        }
    }
}
