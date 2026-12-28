@extends('layouts.app')

@section('title', 'Daftar Restoran — Manajemen BiteMap')

@section('content')
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px; margin-bottom: 20px;">
    <div>
        <h1 style="margin: 0; font-size: 1.65rem;">Direktori Restoran Malang</h1>
        <p style="margin: 4px 0 0; color: var(--muted); font-size: 0.92rem;">
            Konsol manajemen restoran berbasis basis data ({{ $restaurants->count() }} data restoran).
        </p>
    </div>
    @can('create', \App\Models\Restaurant::class)
        <a href="{{ route('restaurants.create') }}" class="btn btn-primary">+ Tambah Restoran</a>
    @endcan
</div>

<section class="card" style="margin-bottom: 20px;">
    <form method="GET" action="{{ route('restaurants.index') }}" style="display: flex; flex-wrap: wrap; gap: 12px; align-items: flex-end;">
        <div class="field" style="flex: 2 1 240px; margin-bottom: 0;">
            <label for="q">Cari nama, kuliner, alamat, atau menu</label>
            <input id="q" name="q" type="text" value="{{ $search }}" placeholder="Contoh: Ramen, Bandung, Ijen...">
        </div>
        <div class="field" style="flex: 1 1 180px; margin-bottom: 0;">
            <label for="category">Kategori</label>
            <select id="category" name="category">
                <option value="">Semua Kategori</option>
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
        <p style="margin: 8px 0; color: var(--muted);">Tidak ada restoran yang cocok dengan filter saat ini.</p>
    @else
        <div class="table-wrap">
            <table>
                <thead>
                    <tr>
                        <th>Foto</th>
                        <th>Atlas Stop</th>
                        <th>Nama &amp; Slug</th>
                        <th>Kategori / Kuliner</th>
                        <th>Status</th>
                        <th>Rating</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($restaurants as $restaurant)
                        @php $status = $restaurant->todayStatus(); @endphp
                        <tr>
                            <td>
                                @if ($restaurant->image)
                                    @php
                                        $fallbackHeroUrl = $restaurant->hero_image ? url('/../' . ltrim((string) $restaurant->hero_image, '/')) : '';
                                    @endphp
                                    <img src="{{ asset('storage/' . $restaurant->image) }}"
                                         alt="{{ $restaurant->name }}"
                                         @if ($fallbackHeroUrl !== '') data-fallback="{{ $fallbackHeroUrl }}" onerror="if(this.dataset.fallback){this.src=this.dataset.fallback;this.removeAttribute('data-fallback');}" @endif
                                         style="width: 72px; height: 52px; object-fit: cover; border-radius: 8px; border: 1px solid var(--border); display: block;">
                                @elseif ($restaurant->image_url)
                                    <img src="{{ $restaurant->image_url }}"
                                         alt="{{ $restaurant->name }}"
                                         style="width: 72px; height: 52px; object-fit: cover; border-radius: 8px; border: 1px solid var(--border); display: block;">
                                @else
                                    <div style="width: 72px; height: 52px; border-radius: 8px; border: 1px dashed var(--border); background: var(--cream); color: var(--muted); font-size: 0.7rem; display: flex; align-items: center; justify-content: center; text-align: center; padding: 4px;">
                                        Belum ada foto
                                    </div>
                                @endif
                            </td>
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
                                <div class="hint">{{ $restaurant->reservation_enabled ? 'Reservasi Aktif' : 'Walk-in / Tanpa Reservasi' }}</div>
                            </td>
                            <td>
                                {{ $restaurant->rating !== null ? number_format($restaurant->rating, 1) . ' ★' : 'Belum dinilai' }}
                                @if ($restaurant->distance !== null)
                                    <div class="hint">{{ number_format($restaurant->distance, 1) }} km</div>
                                @endif
                            </td>
                            <td>
                                <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                                    <a href="{{ route('restaurants.show', $restaurant) }}" class="btn btn-secondary btn-sm">Lihat</a>
                                    @can('update', $restaurant)
                                        <a href="{{ route('restaurants.edit', $restaurant) }}" class="btn btn-secondary btn-sm">Ubah</a>
                                    @endcan
                                    @can('delete', $restaurant)
                                        <form method="POST"
                                              action="{{ route('restaurants.destroy', $restaurant) }}"
                                              onsubmit="return confirm({{ \Illuminate\Support\Js::from('Hapus restoran ' . $restaurant->name . ' secara permanen?') }});">
                                            @csrf
                                            @method('DELETE')
                                            <button type="submit" class="btn btn-danger btn-sm">Hapus</button>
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
