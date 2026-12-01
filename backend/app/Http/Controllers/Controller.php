<?php

namespace App\Http\Controllers;

use App\Http\Requests\RestaurantRequest;
use App\Models\Restaurant;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use RuntimeException;
use Throwable;

abstract class Controller
{
    use AuthorizesRequests;

    protected function storeRestaurantImage(UploadedFile $file): string
    {
        $storedPath = $file->store('restaurants', 'public');
        if (! is_string($storedPath) || $storedPath === '') {
            throw new RuntimeException('Gagal menyimpan berkas gambar restoran ke storage.');
        }

        return $storedPath;
    }

    protected function deleteLocalRestaurantImage(?string $path): void
    {
        $trimmed = is_string($path) ? trim($path) : '';
        if (
            $trimmed === ''
            || preg_match('#^(https?://|/)#i', $trimmed)
            || str_starts_with($trimmed, 'assets/')
            || str_starts_with($trimmed, '../')
        ) {
            return;
        }

        $cleanPath = ltrim($trimmed, '/');
        if (str_starts_with($cleanPath, 'storage/')) {
            $cleanPath = substr($cleanPath, strlen('storage/'));
        }

        if ($cleanPath !== '') {
            Storage::disk('public')->delete($cleanPath);
        }
    }

    protected function createRestaurantFromRequest(RestaurantRequest $request): Restaurant
    {
        $payload = $request->validatedPayload();
        $uploadedPath = $request->hasFile('image')
            ? $this->storeRestaurantImage($request->file('image'))
            : null;

        if ($uploadedPath !== null) {
            $payload['image'] = $uploadedPath;
        }

        try {
            return Restaurant::create($payload);
        } catch (Throwable $e) {
            $this->deleteLocalRestaurantImage($uploadedPath);
            throw $e;
        }
    }

    protected function updateRestaurantFromRequest(RestaurantRequest $request, Restaurant $restaurant): void
    {
        $payload = $request->validatedPayload();
        $oldImagePath = $restaurant->image;
        $newImagePath = $request->hasFile('image')
            ? $this->storeRestaurantImage($request->file('image'))
            : null;

        if ($newImagePath !== null) {
            $payload['image'] = $newImagePath;
        }

        try {
            $restaurant->update($payload);
        } catch (Throwable $e) {
            $this->deleteLocalRestaurantImage($newImagePath);
            throw $e;
        }

        if ($newImagePath !== null && $oldImagePath !== $newImagePath) {
            $this->deleteLocalRestaurantImage($oldImagePath);
        }
    }

    protected function deleteRestaurantWithImage(Restaurant $restaurant): void
    {
        $oldImagePath = $restaurant->image;
        $restaurant->delete();
        $this->deleteLocalRestaurantImage($oldImagePath);
    }
}
