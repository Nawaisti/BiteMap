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

        // Legacy query-string single lookup (?id=<slug|numeric>)
        $lookupId = trim((string) $request->query('id', ''));
        if ($lookupId !== '') {
            $restaurant = Restaurant::findByIdentifier($lookupId);
            if ($restaurant === null) {
                return self::notFoundResponse($lookupId);
            }

            return $this->show($restaurant);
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
        $this->authorize('create', Restaurant::class);

        $restaurant = $this->createRestaurantFromRequest($request);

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
        $this->authorize('update', $restaurant);

        $this->updateRestaurantFromRequest($request, $restaurant);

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
        $this->authorize('delete', $restaurant);

        $deletedId = $restaurant->id;
        $deletedSlug = $restaurant->slug;
        $this->deleteRestaurantWithImage($restaurant);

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
            [
                'id' => 'loc-malang-city',
                'name' => 'Malang',
                'label' => 'Malang, East Java',
                'formatted' => 'Malang',
                'address_line1' => 'Kota Malang',
                'address_line2' => 'Jawa Timur, Indonesia',
                'city' => 'Malang',
                'state' => 'Jawa Timur',
                'postcode' => '65111',
                'lat' => -7.9666,
                'lon' => 112.6326,
            ],
            [
                'id' => 'loc-soekarno-hatta',
                'name' => 'Soekarno Hatta (Suhat), Malang',
                'label' => 'Jl. Soekarno Hatta, Lowokwaru, Malang',
                'formatted' => 'Soekarno Hatta, Malang',
                'address_line1' => 'Jl. Soekarno Hatta (Suhat)',
                'address_line2' => 'Lowokwaru, Kota Malang, Jawa Timur 65141',
                'city' => 'Malang',
                'state' => 'Jawa Timur',
                'postcode' => '65141',
                'lat' => -7.9438,
                'lon' => 112.6152,
            ],
            [
                'id' => 'loc-ijen',
                'name' => 'Ijen Boulevard, Malang',
                'label' => 'Jl. Besar Ijen, Klojen, Malang',
                'formatted' => 'Ijen, Malang',
                'address_line1' => 'Jl. Besar Ijen',
                'address_line2' => 'Klojen, Kota Malang, Jawa Timur 65119',
                'city' => 'Malang',
                'state' => 'Jawa Timur',
                'postcode' => '65119',
                'lat' => -7.9698,
                'lon' => 112.6253,
            ],
            [
                'id' => 'loc-bandung-street',
                'name' => 'Jl. Bandung, Malang',
                'label' => 'Jl. Bandung, Penanggungan, Klojen, Malang',
                'formatted' => 'Jl. Bandung, Malang',
                'address_line1' => 'Jl. Bandung',
                'address_line2' => 'Klojen, Kota Malang, Jawa Timur 65113',
                'city' => 'Malang',
                'state' => 'Jawa Timur',
                'postcode' => '65113',
                'lat' => -7.9614,
                'lon' => 112.6219,
            ],
            [
                'id' => 'loc-klojen',
                'name' => 'Klojen, Malang',
                'label' => 'Kec. Klojen, Kota Malang, East Java',
                'formatted' => 'Klojen, Malang',
                'address_line1' => 'Kecamatan Klojen',
                'address_line2' => 'Kota Malang, Jawa Timur',
                'city' => 'Malang',
                'state' => 'Jawa Timur',
                'postcode' => '65111',
                'lat' => -7.9730,
                'lon' => 112.6280,
            ],
            [
                'id' => 'loc-lowokwaru',
                'name' => 'Lowokwaru, Malang',
                'label' => 'Kec. Lowokwaru, Kota Malang, East Java',
                'formatted' => 'Lowokwaru, Malang',
                'address_line1' => 'Kecamatan Lowokwaru',
                'address_line2' => 'Kota Malang, Jawa Timur',
                'city' => 'Malang',
                'state' => 'Jawa Timur',
                'postcode' => '65141',
                'lat' => -7.9450,
                'lon' => 112.6150,
            ],
        ];

        $matched = array_values(array_filter(
            $locations,
            static fn (array $loc): bool => $query === ''
                || str_contains(
                    strtolower($loc['name'] . ' ' . $loc['label'] . ' ' . $loc['address_line1'] . ' ' . $loc['address_line2']),
                    $query
                )
        ));

        return response()->json([
            'status' => 'success',
            'source' => 'BiteMap Location Autocomplete API',
            'count' => count($matched),
            'results' => $matched,
        ], 200);
    }
}
