<?php

use App\Enums\UserRole;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations without destroying existing users or sessions.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table): void {
            $table->string('role', 32)
                ->default(UserRole::Customer->value)
                ->index()
                ->after('password');

            $table->foreignId('restaurant_id')
                ->nullable()
                ->after('role')
                ->constrained('restaurants')
                ->nullOnDelete();
        });
    }

    /**
     * Reverse the migrations cleanly across MariaDB and SQLite.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table): void {
            $table->dropConstrainedForeignId('restaurant_id');
            $table->dropIndex(['role']);
            $table->dropColumn('role');
        });
    }
};
