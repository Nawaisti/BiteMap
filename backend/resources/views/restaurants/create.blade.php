@extends('layouts.app')

@section('title', 'Create Restaurant — BiteMap Management')

@section('content')
<div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 18px;">
    <div>
        <h1 style="margin: 0; font-size: 1.55rem;">Create Restaurant</h1>
        <p style="margin: 4px 0 0; color: var(--muted); font-size: 0.9rem;">Add a new culinary spot to the BiteMap MariaDB database.</p>
    </div>
    <a href="{{ route('restaurants.index') }}" class="btn btn-secondary">Back to Directory</a>
</div>

<section class="card">
    <form method="POST" action="{{ route('restaurants.store') }}">
        @csrf
        @include('restaurants._form')
        <div style="display: flex; gap: 10px; margin-top: 10px;">
            <button type="submit" class="btn btn-primary">Save Restaurant</button>
            <a href="{{ route('restaurants.index') }}" class="btn btn-secondary">Cancel</a>
        </div>
    </form>
</section>
@endsection
