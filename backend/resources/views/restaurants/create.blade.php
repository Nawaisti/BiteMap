@extends('layouts.app')

@section('title', 'Tambah Restoran — Manajemen BiteMap')

@section('content')
<div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 18px;">
    <div>
        <h1 style="margin: 0; font-size: 1.55rem;">
            Tambah Restoran
            <span style="font-size: 0.85rem; font-weight: 500; color: var(--muted);">— Create Restaurant</span>
        </h1>
        <p style="margin: 4px 0 0; color: var(--muted); font-size: 0.9rem;">Tambahkan destinasi kuliner baru ke basis data MariaDB BiteMap.</p>
    </div>
    <a href="{{ route('restaurants.index') }}" class="btn btn-secondary">Kembali ke Direktori</a>
</div>

<section class="card">
    <form method="POST" action="{{ route('restaurants.store') }}" enctype="multipart/form-data">
        @csrf
        @include('restaurants._form')
        <div style="display: flex; gap: 10px; margin-top: 10px;">
            <button type="submit" class="btn btn-primary">Simpan Restoran</button>
            <a href="{{ route('restaurants.index') }}" class="btn btn-secondary">Batal</a>
        </div>
    </form>
</section>
@endsection
