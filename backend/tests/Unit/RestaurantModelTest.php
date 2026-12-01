<?php

namespace Tests\Unit;

use App\Models\Restaurant;
use DateTime;
use DateTimeZone;
use Tests\TestCase;

class RestaurantModelTest extends TestCase
{
    public function test_fillable_and_casts_are_configured_explicitly(): void
    {
        $model = new Restaurant();

        $this->assertContains('slug', $model->getFillable());
        $this->assertContains('atlas_stop_order', $model->getFillable());
        $this->assertContains('image', $model->getFillable());
        $this->assertContains('reservation_enabled', $model->getFillable());
        $this->assertContains('hours', $model->getFillable());
        $this->assertContains('menu', $model->getFillable());

        $casts = $model->getCasts();
        $this->assertSame('float', $casts['latitude']);
        $this->assertSame('float', $casts['longitude']);
        $this->assertSame('float', $casts['rating']);
        $this->assertSame('boolean', $casts['reservation_enabled']);
        $this->assertSame('array', $casts['hours']);
        $this->assertSame('array', $casts['gallery']);
        $this->assertSame('array', $casts['menu']);
        $this->assertSame('array', $casts['external_links']);
    }

    public function test_domain_helpers_compute_stop_code_district_and_open_hours(): void
    {
        $okiru = new Restaurant([
            'slug' => 'okiru-ramen',
            'atlas_stop_order' => 1,
            'name' => 'Okiru Ramen',
            'category' => 'Asian Food',
            'location' => 'Jl. Bandung No. 5, Penanggungan, Kec. Klojen, Kota Malang, Jawa Timur 65113',
            'hours' => ['Monday' => '10:00 – 22:00'],
        ]);

        $this->assertSame('STOP 01', $okiru->atlasStopCode());
        $this->assertSame('Klojen', $okiru->district());
        $this->assertTrue($okiru->isOpenNow(new DateTime('2026-11-16 14:30:00', new DateTimeZone('Asia/Jakarta'))));
        $this->assertFalse($okiru->isOpenNow(new DateTime('2026-11-16 23:00:00', new DateTimeZone('Asia/Jakarta'))));

        $bk = new Restaurant([
            'slug' => 'burger-king-ijen-besar-malang',
            'atlas_stop_order' => 3,
            'hours' => ['Monday' => '00:00 – 24:00'],
        ]);

        $this->assertTrue($bk->is24Hours('Monday'));
        $this->assertTrue($bk->isOpenNow(new DateTime('2026-11-16 03:15:00', new DateTimeZone('Asia/Jakarta'))));
    }

    public function test_image_url_accessor_handles_storage_absolute_and_fallback_paths(): void
    {
        $uploaded = new Restaurant([
            'slug' => 'uploaded-spot',
            'image' => 'restaurants/sample-cover.jpg',
            'hero_image' => 'assets/restaurants/okiru-ramen/source/legacy.png',
        ]);
        $this->assertSame(asset('storage/restaurants/sample-cover.jpg'), $uploaded->image_url);

        $absolute = new Restaurant([
            'slug' => 'cdn-spot',
            'image' => 'https://cdn.example.com/restaurants/photo.webp',
        ]);
        $this->assertSame('https://cdn.example.com/restaurants/photo.webp', $absolute->image_url);

        $fallbackLegacy = new Restaurant([
            'slug' => 'okiru-ramen',
            'hero_image' => 'assets/restaurants/okiru-ramen/source/Screenshot.png',
        ]);
        $this->assertStringContainsString('assets/restaurants/okiru-ramen/source/Screenshot.png', (string) $fallbackLegacy->image_url);

        $empty = new Restaurant(['slug' => 'no-image']);
        $this->assertNull($empty->image_url);
    }
}
