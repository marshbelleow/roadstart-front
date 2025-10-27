<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use Illuminate\Http\Request;

class BookingController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'school_name' => 'required|string|max:255',
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|email',
            'dob' => 'nullable|date',
            'phone' => 'required|string|max:15',
            'lesson_type' => 'required|string',
            'vehicle_type' => 'nullable|string',
            'license_code' => 'nullable|string',
            'lesson_details' => 'nullable|array',
            'notes' => 'nullable|string',
            'status' => 'nullable|string',
        ]);

        $booking = Booking::create($validated);

        return response()->json([
            'message' => 'Booking successfully created.',
            'booking' => $booking,
        ]);
    }

    public function index()
    {
        return response()->json(Booking::latest()->get());
    }
}
