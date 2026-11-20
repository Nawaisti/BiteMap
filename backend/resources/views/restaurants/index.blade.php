@extends('layouts.app')

@section('title', 'Restaurants — BiteMap Management')

@section('content')
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px; margin-bottom: 20px;">
    <div>
        <h1 style="margin: 0; font-size: 1.65rem;">Malang Restaurant Directory</h1>
        <p style="margin: 4px 0 0; color: var(--muted); font-size: 0.92rem;">
            Database-backed Week 9 &amp; 10 management console ({{ $restaurants->count() }} {{ $restaurants->count() === 1 ? 'record' : 'records' }}).
        </p>
    </div>
    @can('create', \App\Models\Restaurant::class)
        <a href="{{ route('restaurants.create') }}" class="btn btn-primary">+ Create Restaurant</a>
    @endcan
</div>

<section class="card" style="margin-bottom: 20px;">
    <form method="GET" action="{{ route('restaurants.index') }}" style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end;">
        <div class="field" style="flex: 2 1 240px; margin-bottom: 0;">
            <label for="q">Search name, cuisine, address, or menu</label>
            <input id="q" name="q" type="text" value="{{ $search }}" placeholder="Search e.g. Ramen, Bandung, Ijen...">
        </div>
        <div class="field" style="flex: 1 1 180px; margin-bottom: 0;">
            <label for="category">Category</label>
            <select id="category" name="category">
                <option value="">All Categories</option>
                @foreach ($categories as $cat)
                    <option value="{{ $cat }}" @selected($selectedCategory === $cat)>{{ $cat }}</option>
                @endforeach
            </select>
        </div>
        <div style="display: flex; gap: 8px;">
            <button type="submit" class="btn btn-primary">Filter</button>
            @if ($search !== '' || $selectedCategory !== '')
                <a href="{{ route('restaurants.index') }}" class="btn btn-secondary">Reset</a>
            @endif
        </div>
    </form>
</section>

<section class="card">
    @if ($restaurants->isEmpty())
        <p style="margin: 8px 0; color: var(--muted);">No restaurants match your current filter.</p>
    @else
        <div class="table-wrap">
            <table>
                <thead>
                    <tr>
                        <th>Atlas Stop</th>
                        <th>Name &amp; Slug</th>
                        <th>Category / Cuisine</th>
                        <th>Status</th>
                        <th>Rating</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($restaurants as $restaurant)
                        @php $status = $restaurant->todayStatus(); @endphp
                        <tr>
                            <td>
                                @if ($restaurant->atlasStopCode())
                                    <span class="badge badge-stop">{{ $restaurant->atlasStopCode() }}</span>
                                @else
                                    <span class="badge badge-closed">#{{ $restaurant->id }}</span>
                                @endif
                            </td>
                            <td>
                                <div style="font-weight: 600;">
                                    <a href="{{ route('restaurants.show', $restaurant) }}" style="text-decoration: none;">
                                        {{ $restaurant->name }}
                                    </a>
                                </div>
                                <div class="hint"><code>{{ $restaurant->slug }}</code></div>
                                <div class="hint">{{ $restaurant->location }}</div>
                            </td>
                            <td>
                                <div>{{ $restaurant->category }}</div>
                                @if ($restaurant->cuisine)
                                    <div class="hint">{{ $restaurant->cuisine }}</div>
                                @endif
                            </td>
                            <td>
                                <span class="badge {{ $status['is_open'] ? 'badge-open' : 'badge-closed' }}">
                                    {{ $status['label'] }}
                                </span>
                                <div class="hint">{{ $restaurant->reservation_enabled ? 'Reservations On' : 'Walk-in / No Reserve' }}</div>
                            </td>
                            <td>
                                {{ $restaurant->rating !== null ? number_format($restaurant->rating, 1) . ' ★' : 'Unrated' }}
                                @if ($restaurant->distance !== null)
                                    <div class="hint">{{ number_format($restaurant->distance, 1) }} km</div>
                                @endif
                            </td>
                            <td>
                                <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                                    <a href="{{ route('restaurants.show', $restaurant) }}" class="btn btn-secondary btn-sm">View</a>
                                    @can('update', $restaurant)
                                        <a href="{{ route('restaurants.edit', $restaurant) }}" class="btn btn-secondary btn-sm">Edit</a>
                                    @endcan
                                    @can('delete', $restaurant)
                                        <form method="POST"
                                              action="{{ route('restaurants.destroy', $restaurant) }}"
                                              onsubmit="return confirm({{ \Illuminate\Support\Js::from('Delete ' . $restaurant->name . ' permanently?') }});">
                                            @csrf
                                            @method('DELETE')
                                            <button type="submit" class="btn btn-danger btn-sm">Delete</button>
                                        </form>
                                    @endcan
                                </div>
                            </td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    @endif
</section>
@endsection
