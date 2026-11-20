<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('reservations', function (Blueprint $table): void {
            $table->id();
            $table->string('booking_code', 24)->unique();
            $table->string('access_token_hash', 64)->unique();
            $table->foreignId('restaurant_id')
                ->constrained('restaurants')
                ->restrictOnDelete();
            $table->foreignId('user_id')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();
            $table->string('guest_name', 100);
            $table->string('guest_phone', 30)->nullable();
            $table->string('guest_email', 160)->nullable();
            $table->date('reservation_date')->index();
            $table->string('reservation_time', 5);
            $table->string('party_size_code', 8);
            $table->string('notes', 500)->nullable();
            $table->string('status', 32)->default('pending')->index();
            $table->string('status_note', 255)->nullable();
            $table->string('idempotency_key', 64)->nullable();
            $table->timestamp('confirmed_at')->nullable();
            $table->timestamp('cancelled_at')->nullable();
            $table->string('cancelled_by', 32)->nullable();
            $table->string('cancellation_reason', 255)->nullable();
            $table->string('restaurant_name_snapshot', 160);
            $table->timestamps();

            $table->index(
                ['restaurant_id', 'reservation_date', 'status'],
                'reservations_rest_date_status_idx'
            );
            $table->unique(
                ['restaurant_id', 'idempotency_key'],
                'reservations_rest_idempotency_unique'
            );
            $table->index(
                ['restaurant_id', 'reservation_date', 'reservation_time', 'status'],
                'reservations_slot_lookup_idx'
            );
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reservations');
    }
};
