@extends('layouts.app')

@section('title', 'Ubah ' . $restaurant->name . ' — Manajemen BiteMap')

@section('content')
<div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 18px;">
    <div>
        <h1 style="margin: 0; font-size: 1.55rem;">Ubah {{ $restaurant->name }}</h1>
        <p style="margin: 4px 0 0; color: var(--muted); font-size: 0.9rem;">
            Slug: <code>{{ $restaurant->slug }}</code> (ID DB #{{ $restaurant->id }})
        </p>
    </div>
    <a href="{{ route('restaurants.index') }}" class="btn btn-secondary">Kembali ke Direktori</a>
</div>

<section class="card">
    <form method="POST" action="{{ route('restaurants.update', $restaurant) }}" enctype="multipart/form-data">
        @csrf
        @method('PUT')
        @include('restaurants._form')
        <div style="display: flex; gap: 10px; margin-top: 10px;">
            <button type="submit" class="btn btn-primary">Perbarui Restoran</button>
            <a href="{{ route('restaurants.show', $restaurant) }}" class="btn btn-secondary">Lihat Detail</a>
        </div>
    </form>
</section>
@endsection
