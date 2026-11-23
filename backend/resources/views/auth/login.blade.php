@extends('layouts.app')

@section('title', 'Sign In — BiteMap Management')

@section('content')
<div style="max-width: 440px; margin: 28px auto;">
    <section class="card">
        <h1 style="margin: 0 0 6px; font-size: 1.45rem;">Management Sign In</h1>
        <p style="margin: 0 0 18px; color: var(--muted); font-size: 0.9rem;">
            Sign in with your authorized Staff or Admin account to manage restaurant records.
        </p>

        @if (session('status'))
            <div class="alert alert-success" role="status">{{ session('status') }}</div>
        @endif

        <form method="POST" action="{{ route('login.attempt') }}">
            @csrf
            <div class="field">
                <label for="email">Email Address</label>
                <input id="email" name="email" type="email" value="{{ old('email') }}" required autocomplete="email">
            </div>

            <div class="field">
                <label for="password">Password</label>
                <input id="password" name="password" type="password" required autocomplete="current-password">
            </div>

            @php
                $frontendHomeUrl = trim((string) config('bitemap.frontend_home_url', ''));
                if ($frontendHomeUrl !== '') {
                    $cleanFrontendBase = preg_replace('/[?#].*$/', '', $frontendHomeUrl);
                    $cleanFrontendBase = preg_replace('#/index\.(?:php|html)$#i', '', (string) $cleanFrontendBase);
                    $customerPortalUrl = rtrim((string) $cleanFrontendBase, '/') . '/pages/login.html';
                } else {
                    $customerPortalUrl = url('/../pages/login.html');
                }
            @endphp

            <div style="display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-top: 12px;">
                <button type="submit" class="btn btn-primary">Sign In</button>
                <a href="{{ $customerPortalUrl }}" class="hint">Customer Portal</a>
            </div>
        </form>
    </section>
</div>
@endsection
