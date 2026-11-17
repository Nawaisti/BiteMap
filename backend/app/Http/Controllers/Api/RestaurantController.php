<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\RestaurantRequest;
use App\Models\Restaurant;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class RestaurantController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $simulateError = filter_var($request->query('simulate_error', false), FILTER_VALIDATE_BOOLEAN);
        if ($simulateError) {
            return response()->json([
                'status' => 'error',
                'code' => 'SERVICE_TEMPORARILY_UNAVAILABLE',
                'message' => 'Simulated API service interruption (HTTP 503) for error-handling verification.',
                'timestamp' => gmdate('c'),
            ], 503);
        }

        if ($request->has('autocomplete')) {
            return $this->autocompleteResponse((string) $request->query('autocomplete', ''));
        }

        $restaurants = Restaurant::filterForDiscovery($request->query());
        $data = $restaurants->map(
            static fn (Restaurant $restaurant): array => $restaurant->toLegacyApiArray()
        )->values();

        return response()->json([
            'status' => 'success',
            'source' => 'BiteMap Laravel REST API v1',
            'timestamp' => gmdate('c'),
            'count' => $data->count(),
            'filters' => [
                'q' => trim((string) $request->query('q', '')),
                'category' => trim((string) $request->query('category', '')),
                'cuisine' => trim((string) $request->query('cuisine', '')),
                'min_rating' => is_numeric($request->query('rating')) ? (float) $request->query('rating') : null,
                'max_distance_km' => is_numeric($request->query('distance')) ? (float) $request->query('distance') : null,
                'open_now' => filter_var($request->query('open_now', false), FILTER_VALIDATE_BOOLEAN),
                'sort' => trim((string) $request->query('sort', 'Recommended')) ?: 'Recommended',
            ],
            'data' => $data,
        ], 200);
    }

    public function show(Restaurant $restaurant): JsonResponse
    {
        return response()->json([
            'status' => 'success',
            'source' => 'BiteMap Laravel REST API v1',
            'timestamp' => gmdate('c'),
            'data' => $restaurant->toLegacyApiArray(),
        ], 200);
    }

    public function store(RestaurantRequest $request): JsonResponse
    {
        $restaurant = Restaurant::create($request->validatedPayload());

        return response()->json([
            'status' => 'success',
            'source' => 'BiteMap Laravel REST API v1',
            'message' => 'Restaurant created successfully.',
            'timestamp' => gmdate('c'),
            'data' => $restaurant->fresh()->toLegacyApiArray(),
        ], 201);
    }

    public function update(RestaurantRequest $request, Restaurant $restaurant): JsonResponse
    {
        $restaurant->update($request->validatedPayload());

        return response()->json([
            'status' => 'success',
            'source' => 'BiteMap Laravel REST API v1',
            'message' => 'Restaurant updated successfully.',
            'timestamp' => gmdate('c'),
            'data' => $restaurant->fresh()->toLegacyApiArray(),
        ], 200);
    }

    public function destroy(Restaurant $restaurant): JsonResponse
    {
        $deletedId = $restaurant->id;
        $deletedSlug = $restaurant->slug;
        $restaurant->delete();

        return response()->json([
            'status' => 'success',
            'source' => 'BiteMap Laravel REST API v1',
            'message' => 'Restaurant deleted successfully.',
            'timestamp' => gmdate('c'),
            'deleted_id' => $deletedId,
            'deleted_slug' => $deletedSlug,
        ], 200);
    }

    public static function notFoundResponse(string $identifier = ''): JsonResponse
    {
        $suffix = $identifier !== '' ? " with identifier '{$identifier}'" : '';

        return response()->json([
            'status' => 'error',
            'code' => 'RESTAURANT_NOT_FOUND',
            'message' => "No restaurant found{$suffix}.",
            'timestamp' => gmdate('c'),
        ], 404);
    }

    private function autocompleteResponse(string $rawQuery): JsonResponse
    {
        $query = strtolower(trim($rawQuery));
        $locations = [
            ['id' => 'loc-malang-city', 'name' => 'Malang', 'label' => 'Malang, East Java', 'lat' => -7.9666, 'lon' => 112.6326],
            ['id' => 'loc-soekarno-hatta', 'name' => 'Soekarno Hatta (Suhat), Malang', 'label' => 'Jl. Soekarno Hatta, Lowokwaru, Malang', 'lat' => -7.9438, 'lon' => 112.6152],
            ['id' => 'loc-ijen', 'name' => 'Ijen Boulevard, Malang', 'label' => 'Jl. Besar Ijen, Klojen, Malang', 'lat' => -7.9698, 'lon' => 112.6253],
            ['id' => 'loc-bandung-street', 'name' => 'Jl. Bandung, Malang', 'label' => 'Jl. Bandung, Penanggungan, Klojen, Malang', 'lat' => -7.9614, 'lon' => 112.6219],
            ['id' => 'loc-klojen', 'name' => 'Klojen, Malang', 'label' => 'Kec. Klojen, Kota Malang, East Java', 'lat' => -7.9730, 'lon' => 112.6280],
            ['id' => 'loc-lowokwaru', 'name' => 'Lowokwaru, Malang', 'label' => 'Kec. Lowokwaru, Kota Malang, East Java', 'lat' => -7.9450, 'lon' => 112.6150],
        ];

        $matched = array_values(array_filter(
            $locations,
            static fn (array $loc): bool => $query === '' || str_contains(strtolower($loc['name'] . ' ' . $loc['label']), $query)
        ));

        return response()->json([
            'status' => 'success',
            'source' => 'BiteMap Location Autocomplete API',
            'count' => count($matched),
            'results' => $matched,
        ], 200);
    }
}
