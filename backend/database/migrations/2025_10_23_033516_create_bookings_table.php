<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            $table->string('school_name');
            $table->string('first_name');
            $table->string('last_name');
            $table->string('email');
            $table->date('dob')->nullable();
            $table->string('phone');
            $table->string('lesson_type');
            $table->string('vehicle_type')->nullable();
            $table->string('license_code')->nullable();

            // JSON for detailed booking info (package, date, etc.)
            $table->json('lesson_details')->nullable();

            // optional notes
            $table->text('notes')->nullable();

            // Booking status: Upcoming / Completed / Cancelled
            $table->string('status')->default('Upcoming');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};
