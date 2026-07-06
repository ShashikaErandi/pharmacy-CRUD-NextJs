<?php

namespace App\Http\Controllers\Api;

use App\Events\MedicineCreated;
use App\Http\Controllers\Controller;
use App\Models\Medicine;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\Rule;

class MedicineController extends Controller
{
    /**
     * GET /api/medicines
     * Supports ?search=paracetamol&category=Painkiller
     */
    public function index(Request $request): JsonResponse
    {
        $query = Medicine::query();

        if ($search = $request->query('search')) {
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('generic_name', 'like', "%{$search}%")
                  ->orWhere('batch_number', 'like', "%{$search}%");
            });
        }

        if ($category = $request->query('category')) {
            $query->where('category', $category);
        }

        $medicines = $query->orderBy('name')->paginate(10);

        return response()->json($medicines);
    }

    /**
     * POST /api/medicines
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $this->validateData($request);

        $medicine = Medicine::create($validated);

        // Fires a queued listener (LogNewMedicineListener) instead of doing
        // side-effect work inline — keeps the response fast.
        event(new MedicineCreated($medicine));

        return response()->json($medicine, 201);
    }

    /**
     * GET /api/medicines/{medicine}
     */
    public function show(Medicine $medicine): JsonResponse
    {
        return response()->json($medicine);
    }

    /**
     * PUT/PATCH /api/medicines/{medicine}
     */
    public function update(Request $request, Medicine $medicine): JsonResponse
    {
        $validated = $this->validateData($request, $medicine->id);

        $medicine->update($validated);

        return response()->json($medicine);
    }

    /**
     * DELETE /api/medicines/{medicine}
     */
    public function destroy(Medicine $medicine): JsonResponse
    {
        $medicine->delete();

        return response()->json(['message' => 'Medicine deleted successfully']);
    }

    private function validateData(Request $request, ?int $ignoreId = null): array
    {
        return $request->validate([
            'name' => 'required|string|max:255',
            'generic_name' => 'nullable|string|max:255',
            'category' => 'required|string|max:100',
            'manufacturer' => 'nullable|string|max:255',
            'batch_number' => [
                'required',
                'string',
                'max:100',
                Rule::unique('medicines', 'batch_number')->ignore($ignoreId),
            ],
            'quantity' => 'required|integer|min:0',
            'unit_price' => 'required|numeric|min:0',
            'expiry_date' => 'required|date',
            'description' => 'nullable|string',
        ]);
    }
}
