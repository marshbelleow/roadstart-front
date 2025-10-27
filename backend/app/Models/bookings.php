<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class bookings extends Model
{
    use HasFactory;

    protected $table = 'bookings';

    protected $fillable = [
        'school_name',
        'first_name',
        'last_name',
        'email',
        'dob',
        'phone',
        'lesson_type',
        'vehicle_type',
        'license_code',
        'lesson_details',
        'notes',
        'status',
    ];

    protected $casts = [
        'lesson_details' => 'array',
        'dob' => 'date',
    ];
}
