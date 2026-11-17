<?php

namespace App\Http\Controllers;

use App\Http\Requests\RestaurantRequest;
use App\Models\Restaurant;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\View\View;

class RestaurantController extends Controller
{
    public function index(Request $request): View
    {
        $search = trim((string) $request->query('q', ''));
        $category = trim((string) $request->query('category', ''));

        $restaurants = Restaurant::filterForDiscovery([
            'q' => $search,
            'category' => $category,
            'sort' => 'Recommended',
        ]);

        $categories = Restaurant::query()
            ->select('category')
            ->distinct()
            ->orderBy('category')
            ->pluck('category');

        return view('restaurants.index', [
            'restaurants' => $restaurants,
            'categories' => $categories,
            'search' => $search,
            'selectedCategory' => $category,
        ]);
    }

    public function create(): View
    {
        $restaurant = new Restaurant([
            'reservation_enabled' => false,
            'hours' => [
                'Monday' => '10:00 – 22:00',
                'Tuesday' => '10:00 – 22:00',
                'Wednesday' => '10:00 – 22:00',
                'Thursday' => '10:00 – 22:00',
                'Friday' => '10:00 – 22:00',
                'Saturday' => '10:00 – 22:00',
                'Sunday' => '10:00 – 22:00',
            ],
            'gallery' => [],
            'menu' => [],
            'external_links' => [],
        ]);

        return view('restaurants.create', [
            'restaurant' => $restaurant,
        ]);
    }

    public function store(RestaurantRequest $request): RedirectResponse
    {
        $restaurant = Restaurant::create($request->validatedPayload());

        return redirect()
            ->route('restaurants.index')
            ->with('success', "Restaurant \"{$restaurant->name}\" created successfully.");
    }

    public function show(Restaurant $restaurant): View
    {
        return view('restaurants.show', [
            'restaurant' => $restaurant,
            'todayStatus' => $restaurant->todayStatus(),
        ]);
    }

    public function edit(Restaurant $restaurant): View
    {
        return view('restaurants.edit', [
            'restaurant' => $restaurant,
        ]);
    }

    public function update(RestaurantRequest $request, Restaurant $restaurant): RedirectResponse
    {
        $restaurant->update($request->validatedPayload());

        return redirect()
            ->route('restaurants.index')
            ->with('success', "Restaurant \"{$restaurant->name}\" updated successfully.");
    }

    public function destroy(Restaurant $restaurant): RedirectResponse
    {
        $name = $restaurant->name;
        $restaurant->delete();

        return redirect()
            ->route('restaurants.index')
            ->with('success', "Restaurant \"{$name}\" deleted successfully.");
    }
}
