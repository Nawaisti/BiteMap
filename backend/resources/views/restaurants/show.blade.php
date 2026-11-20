@extends('layouts.app')

@section('title', $restaurant->name . ' — BiteMap Management')

@section('content')
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 14px; margin-bottom: 18px;">
    <div>
        <div style="display: flex; gap: 8px; align-items: center; margin-bottom: 6px;">
            @if ($restaurant->atlasStopCode())
                <span class="badge badge-stop">{{ $restaurant->atlasStopCode() }} &middot; {{ strtoupper($restaurant->district()) }}</span>
            @endif
            <span class="badge {{ $todayStatus['is_open'] ? 'badge-open' : 'badge-closed' }}">
                {{ $todayStatus['label'] }} ({{ $todayStatus['day'] }})
            </span>
        </div>
        <h1 style="margin: 0; font-size: 1.65rem;">{{ $restaurant->name }}</h1>
        <p style="margin: 4px 0 0; color: var(--muted); font-size: 0.9rem;">
            {{ $restaurant->category }} @if($restaurant->cuisine) &bull; {{ $restaurant->cuisine }} @endif
        </p>
    </div>
    <div style="display: flex; gap: 8px;">
        @can('update', $restaurant)
            <a href="{{ route('restaurants.edit', $restaurant) }}" class="btn btn-primary">Edit</a>
        @endcan
        <a href="{{ route('restaurants.index') }}" class="btn btn-secondary">Back</a>
        @can('delete', $restaurant)
            <form method="POST"
                  action="{{ route('restaurants.destroy', $restaurant) }}"
                  onsubmit="return confirm({{ \Illuminate\Support\Js::from('Delete ' . $restaurant->name . ' permanently?') }});">
                @csrf
                @method('DELETE')
                <button type="submit" class="btn btn-danger">Delete</button>
            </form>
        @endcan
    </div>
</div>

<div class="grid-2" style="margin-bottom: 18px;">
    <section class="card">
        <h2 style="margin-top: 0; font-size: 1.05rem;">Core Location &amp; Metadata</h2>
        <p style="margin: 0 0 8px;"><strong>Slug:</strong> <code>{{ $restaurant->slug }}</code> (DB ID #{{ $restaurant->id }})</p>
        <p style="margin: 0 0 8px;"><strong>Address:</strong> {{ $restaurant->location }}</p>
        <p style="margin: 0 0 8px;"><strong>Coordinates:</strong> {{ $restaurant->latitude }}, {{ $restaurant->longitude }}</p>
        <p style="margin: 0 0 8px;"><strong>Phone:</strong> {{ $restaurant->phone ?? '—' }}</p>
        <p style="margin: 0 0 8px;"><strong>Rating / Distance:</strong> {{ $restaurant->rating ?? '—' }} ★ &bull; {{ $restaurant->distance !== null ? $restaurant->distance . ' km' : '—' }}</p>
        <p style="margin: 0 0 8px;"><strong>Reservations:</strong> {{ $restaurant->reservation_enabled ? 'Enabled' : 'Disabled' }}</p>
        <p style="margin: 0;"><strong>Description:</strong> {{ $restaurant->description ?? '—' }}</p>
    </section>

    <section class="card">
        <h2 style="margin-top: 0; font-size: 1.05rem;">Operating Hours</h2>
        @if (empty($restaurant->hours))
            <p class="hint">No schedule stored.</p>
        @else
            <table>
                <tbody>
                    @foreach ($restaurant->hours as $day => $range)
                        <tr>
                            <th style="width: 130px;">{{ $day }}</th>
                            <td>{{ $range }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        @endif
    </section>
</div>

<section class="card">
    <h2 style="margin-top: 0; font-size: 1.05rem;">Structured Media &amp; Menu Summary</h2>
    <p style="margin: 0 0 8px;"><strong>Hero Image:</strong> <code>{{ $restaurant->hero_image ?? '—' }}</code></p>
    <p style="margin: 0 0 8px;"><strong>Gallery Photos:</strong> {{ count($restaurant->gallery ?? []) }} items</p>
    <p style="margin: 0 0 8px;"><strong>Menu Categories:</strong> {{ count($restaurant->menu ?? []) }} categories</p>
    <p style="margin: 0;"><strong>External Links:</strong> {{ count($restaurant->external_links ?? []) }} links</p>
</section>
@endsection
