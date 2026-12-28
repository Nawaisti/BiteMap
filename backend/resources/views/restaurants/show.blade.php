@extends('layouts.app')

@section('title', $restaurant->name . ' — Manajemen BiteMap')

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
            <a href="{{ route('restaurants.edit', $restaurant) }}" class="btn btn-primary">Ubah</a>
        @endcan
        <a href="{{ route('restaurants.index') }}" class="btn btn-secondary">Kembali</a>
        @can('delete', $restaurant)
            <form method="POST"
                  action="{{ route('restaurants.destroy', $restaurant) }}"
                  onsubmit="return confirm({{ \Illuminate\Support\Js::from('Hapus restoran ' . $restaurant->name . ' secara permanen?') }});">
                @csrf
                @method('DELETE')
                <button type="submit" class="btn btn-danger">Hapus</button>
            </form>
        @endcan
    </div>
</div>

<section class="card" style="margin-bottom: 18px;">
    <h2 style="margin-top: 0; font-size: 1.05rem;">Foto Utama Restoran</h2>
    @if ($restaurant->image)
        @php
            $fallbackHeroUrl = $restaurant->hero_image ? url('/../' . ltrim((string) $restaurant->hero_image, '/')) : '';
        @endphp
        <img src="{{ asset('storage/' . $restaurant->image) }}"
             alt="{{ $restaurant->name }}"
             @if ($fallbackHeroUrl !== '') data-fallback="{{ $fallbackHeroUrl }}" onerror="if(this.dataset.fallback){this.src=this.dataset.fallback;this.removeAttribute('data-fallback');}" @endif
             style="width: 100%; max-width: 480px; max-height: 300px; object-fit: cover; border-radius: 12px; border: 1px solid var(--border); display: block; margin-bottom: 10px;">
        <p class="hint" style="margin: 0;">Berkas tersimpan: <code>{{ $restaurant->image }}</code></p>
    @elseif ($restaurant->image_url)
        <img src="{{ $restaurant->image_url }}"
             alt="{{ $restaurant->name }}"
             style="width: 100%; max-width: 480px; max-height: 300px; object-fit: cover; border-radius: 12px; border: 1px solid var(--border); display: block; margin-bottom: 10px;">
        <p class="hint" style="margin: 0;">Menampilkan gambar bawaan (<code>{{ $restaurant->hero_image }}</code>). Unggah foto melalui halaman ubah jika ingin menggantinya.</p>
    @else
        <div style="max-width: 480px; height: 180px; border-radius: 12px; border: 1px dashed var(--border); background: var(--cream); color: var(--muted); display: flex; align-items: center; justify-content: center; text-align: center; padding: 16px;">
            Belum ada foto restoran yang diunggah.
        </div>
    @endif
</section>

<div class="grid-2" style="margin-bottom: 18px;">
    <section class="card">
        <h2 style="margin-top: 0; font-size: 1.05rem;">Lokasi &amp; Metadata Utama</h2>
        <p style="margin: 0 0 8px;"><strong>Slug:</strong> <code>{{ $restaurant->slug }}</code> (ID DB #{{ $restaurant->id }})</p>
        <p style="margin: 0 0 8px;"><strong>Alamat:</strong> {{ $restaurant->location }}</p>
        <p style="margin: 0 0 8px;"><strong>Koordinat:</strong> {{ $restaurant->latitude }}, {{ $restaurant->longitude }}</p>
        <p style="margin: 0 0 8px;"><strong>Telepon:</strong> {{ $restaurant->phone ?? '—' }}</p>
        <p style="margin: 0 0 8px;"><strong>Rating / Jarak:</strong> {{ $restaurant->rating ?? '—' }} ★ &bull; {{ $restaurant->distance !== null ? $restaurant->distance . ' km' : '—' }}</p>
        <p style="margin: 0 0 8px;"><strong>Reservasi Meja:</strong> {{ $restaurant->reservation_enabled ? 'Aktif' : 'Nonaktif' }}</p>
        <p style="margin: 0;"><strong>Deskripsi:</strong> {{ $restaurant->description ?? '—' }}</p>
    </section>

    <section class="card">
        <h2 style="margin-top: 0; font-size: 1.05rem;">Jam Operasional</h2>
        @if (empty($restaurant->hours))
            <p class="hint">Belum ada jadwal operasional.</p>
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
    <h2 style="margin-top: 0; font-size: 1.05rem;">Media Terstruktur &amp; Ringkasan Menu</h2>
    <p style="margin: 0 0 8px;"><strong>Path Foto Unggahan:</strong> <code>{{ $restaurant->image ?? '—' }}</code></p>
    <p style="margin: 0 0 8px;"><strong>Path Hero Image Legacy:</strong> <code>{{ $restaurant->hero_image ?? '—' }}</code></p>
    <p style="margin: 0 0 8px;"><strong>Foto Galeri:</strong> {{ count($restaurant->gallery ?? []) }} item</p>
    <p style="margin: 0 0 8px;"><strong>Kategori Menu:</strong> {{ count($restaurant->menu ?? []) }} kategori</p>
    <p style="margin: 0;"><strong>Tautan Eksternal:</strong> {{ count($restaurant->external_links ?? []) }} tautan</p>
</section>
@endsection
