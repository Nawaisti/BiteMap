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
        $this->authorize('viewAny', Restaurant::class);

        $search = trim((string) $request->query('q', ''));
        $category = trim((string) $request->query('category', ''));

        $user = $request->user();
        $scopedRestaurantId = ($user !== null && $user->isStaff())
            ? ($user->restaurant_id ?? -1)
            : null;

        $restaurants = Restaurant::filterForDiscovery([
            'q' => $search,
            'category' => $category,
            'sort' => 'Recommended',
        ], $scopedRestaurantId);

        $categoriesQuery = Restaurant::query()
            ->select('category')
            ->distinct()
            ->orderBy('category');
        if ($scopedRestaurantId !== null) {
            $categoriesQuery->where('id', $scopedRestaurantId);
        }
        $categories = $categoriesQuery->pluck('category');

        return view('restaurants.index', [
            'restaurants' => $restaurants,
            'categories' => $categories,
            'search' => $search,
            'selectedCategory' => $category,
        ]);
    }

    public function create(): View
    {
        $this->authorize('create', Restaurant::class);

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
        $this->authorize('create', Restaurant::class);

        $restaurant = $this->createRestaurantFromRequest($request);

        return redirect()
            ->route('restaurants.index')
            ->with('success', "Restoran \"{$restaurant->name}\" berhasil ditambahkan.");
    }

    public function show(Restaurant $restaurant): View
    {
        $this->authorize('view', $restaurant);

        return view('restaurants.show', [
            'restaurant' => $restaurant,
            'todayStatus' => $restaurant->todayStatus(),
        ]);
    }

    public function edit(Restaurant $restaurant): View
    {
        $this->authorize('update', $restaurant);

        return view('restaurants.edit', [
            'restaurant' => $restaurant,
        ]);
    }

    public function update(RestaurantRequest $request, Restaurant $restaurant): RedirectResponse
    {
        $this->authorize('update', $restaurant);

        $this->updateRestaurantFromRequest($request, $restaurant);

        return redirect()
            ->route('restaurants.index')
            ->with('success', "Restoran \"{$restaurant->name}\" berhasil diperbarui.");
    }

    public function destroy(Restaurant $restaurant): RedirectResponse
    {
        $this->authorize('delete', $restaurant);

        $name = $restaurant->name;
        $this->deleteRestaurantWithImage($restaurant);

        return redirect()
            ->route('restaurants.index')
            ->with('success', "Restoran \"{$name}\" berhasil dihapus.");
    }
}
