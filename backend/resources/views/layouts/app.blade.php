<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>@yield('title', 'Restaurant Management — BiteMap')</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        :root {
            --cream: #F7F3EA;
            --charcoal: #24211D;
            --terracotta: #C85C3A;
            --terracotta-dark: #A94A2C;
            --olive: #6F8064;
            --white: #FFFFFF;
            --border: #E5DEC9;
            --muted: #6C655B;
            --danger: #B42318;
            --danger-bg: #FEF3F2;
        }
        * { box-sizing: border-box; }
        body {
            margin: 0;
            font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            background: var(--cream);
            color: var(--charcoal);
            line-height: 1.5;
        }
        a { color: inherit; }
        .topbar {
            background: var(--charcoal);
            color: var(--cream);
            border-bottom: 3px solid var(--terracotta);
        }
        .topbar-inner {
            max-width: 1120px;
            margin: 0 auto;
            padding: 16px 20px;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
        }
        .brand {
            display: flex;
            align-items: center;
            gap: 10px;
            text-decoration: none;
            font-weight: 700;
            font-size: 1.05rem;
        }
        .brand-mark {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 32px;
            height: 32px;
            border-radius: 8px;
            background: var(--terracotta);
            color: var(--white);
            font-size: 0.9rem;
        }
        .nav-links {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            align-items: center;
            font-size: 0.875rem;
        }
        .nav-links a {
            text-decoration: none;
            padding: 6px 12px;
            border-radius: 999px;
            border: 1px solid rgba(247, 243, 234, 0.25);
        }
        .nav-links a:hover {
            background: rgba(247, 243, 234, 0.12);
        }
        .container {
            max-width: 1120px;
            margin: 0 auto;
            padding: 28px 20px 56px;
        }
        .card {
            background: var(--white);
            border: 1px solid var(--border);
            border-radius: 16px;
            padding: 22px;
            box-shadow: 0 2px 10px rgba(36, 33, 29, 0.04);
        }
        .alert {
            padding: 12px 16px;
            border-radius: 12px;
            margin-bottom: 18px;
            font-size: 0.9rem;
            border: 1px solid transparent;
        }
        .alert-success {
            background: #EDF3EA;
            border-color: var(--olive);
            color: #2E3D27;
        }
        .alert-error {
            background: var(--danger-bg);
            border-color: #FDA29B;
            color: var(--danger);
        }
        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 6px;
            padding: 9px 16px;
            border-radius: 10px;
            border: 1px solid transparent;
            font-family: inherit;
            font-size: 0.875rem;
            font-weight: 600;
            cursor: pointer;
            text-decoration: none;
            line-height: 1.25;
        }
        .btn-primary { background: var(--terracotta); color: var(--white); }
        .btn-primary:hover { background: var(--terracotta-dark); }
        .btn-secondary { background: var(--cream); color: var(--charcoal); border-color: var(--border); }
        .btn-secondary:hover { background: #EDE6D6; }
        .btn-danger { background: var(--danger-bg); color: var(--danger); border-color: #FDA29B; }
        .btn-danger:hover { background: #FEE4E2; }
        .btn-sm { padding: 6px 11px; font-size: 0.8rem; border-radius: 8px; }
        .badge {
            display: inline-block;
            padding: 3px 10px;
            border-radius: 999px;
            font-size: 0.75rem;
            font-weight: 600;
        }
        .badge-stop { background: var(--charcoal); color: var(--cream); letter-spacing: 0.04em; }
        .badge-open { background: #EDF3EA; color: #2E3D27; border: 1px solid var(--olive); }
        .badge-closed { background: #F1ECE1; color: var(--muted); border: 1px solid var(--border); }
        .grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
        .field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 14px; }
        .field label { font-size: 0.85rem; font-weight: 600; }
        .field input, .field textarea, .field select {
            width: 100%;
            padding: 9px 12px;
            border-radius: 10px;
            border: 1px solid #D3C8B2;
            font-family: inherit;
            font-size: 0.9rem;
            background: var(--white);
            color: var(--charcoal);
        }
        .field textarea.mono { font-family: ui-monospace, SFMono-Regular, Consolas, monospace; font-size: 0.82rem; }
        .field-error { color: var(--danger); font-size: 0.8rem; }
        .hint { color: var(--muted); font-size: 0.78rem; }
        table { width: 100%; border-collapse: collapse; }
        th, td { text-align: left; padding: 12px 10px; border-bottom: 1px solid var(--border); vertical-align: top; font-size: 0.88rem; }
        th { font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--muted); }
        @media (max-width: 760px) {
            .grid-2, .grid-3 { grid-template-columns: minmax(0, 1fr); }
            .table-wrap { overflow-x: auto; }
        }
    </style>
</head>
<body>
    <header class="topbar">
        <div class="topbar-inner">
            <a href="{{ route('restaurants.index') }}" class="brand">
                <span class="brand-mark">BM</span>
                <span>BiteMap &middot; Restaurant Atlas Admin</span>
            </a>
            <nav class="nav-links" aria-label="Laravel Management Navigation">
                @auth
                    <a href="{{ route('restaurants.index') }}">Restaurants</a>
                    @can('create', \App\Models\Restaurant::class)
                        <a href="{{ route('restaurants.create') }}">+ Add Restaurant</a>
                    @endcan
                    <a href="{{ url('/api/restaurants') }}" target="_blank" rel="noopener">REST API JSON</a>
                    <span class="badge badge-open">{{ auth()->user()->name }} ({{ auth()->user()->resolvedRole()->label() }})</span>
                    <form method="POST" action="{{ route('logout') }}" style="display: inline; margin: 0;">
                        @csrf
                        <button type="submit" class="btn btn-secondary btn-sm">Sign Out</button>
                    </form>
                @else
                    <a href="{{ route('login') }}">Sign In</a>
                    <a href="{{ url('/api/restaurants') }}" target="_blank" rel="noopener">REST API JSON</a>
                @endauth
                <a href="{{ config('bitemap.frontend_home_url') ?: url('/../index.php') }}">Legacy BiteMap Home</a>
            </nav>
        </div>
    </header>

    <main class="container">
        @if (session('success'))
            <div class="alert alert-success" role="status">{{ session('success') }}</div>
        @endif

        @if ($errors->any())
            <div class="alert alert-error" role="alert">
                <strong>Please fix the following validation errors:</strong>
                <ul style="margin: 6px 0 0 18px; padding: 0;">
                    @foreach ($errors->all() as $error)
                        <li>{{ $error }}</li>
                    @endforeach
                </ul>
            </div>
        @endif

        @yield('content')
    </main>
</body>
</html>
