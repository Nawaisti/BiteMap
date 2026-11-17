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
        Schema::create('restaurants', function (Blueprint $table): void {
            $table->id();
            $table->string('slug', 120)->unique();
            $table->unsignedInteger('atlas_stop_order')->nullable()->index();
            $table->string('name', 160);
            $table->string('category', 80)->index();
            $table->string('cuisine', 120)->nullable();
            $table->decimal('rating', 3, 1)->nullable()->index();
            $table->decimal('distance', 6, 2)->nullable();
            $table->text('description')->nullable();
            $table->string('location', 255);
            $table->decimal('latitude', 10, 7);
            $table->decimal('longitude', 10, 7);
            $table->string('phone', 60)->nullable();
            $table->string('website', 255)->nullable();
            $table->string('external_menu_url', 255)->nullable();
            $table->string('maps_url', 255)->nullable();
            $table->string('instagram_url', 255)->nullable();
            $table->string('hero_image', 255)->nullable();
            $table->boolean('reservation_enabled')->default(false);
            $table->json('hours')->nullable();
            $table->json('gallery')->nullable();
            $table->json('menu')->nullable();
            $table->json('external_links')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('restaurants');
    }
};
