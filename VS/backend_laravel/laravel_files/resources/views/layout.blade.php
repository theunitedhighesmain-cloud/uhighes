<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>@yield('title', 'THE UNITED HIGHES')</title>
  <link href="https://cdn.tailwindcss.com" rel="stylesheet">
  <style>
    .glass{background:linear-gradient(180deg, rgba(255,255,255,0.7), rgba(248,252,251,0.9));backdrop-filter:blur(6px);border-radius:12px;padding:16px}
  </style>
</head>
<body class="bg-slate-50 text-slate-900">
  <header class="p-4 bg-white shadow-sm">
    <div class="max-w-6xl mx-auto flex justify-between items-center">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 bg-teal-500 rounded-md"></div>
        <div>
          <div class="font-semibold">THE UNITED HIGHES (PVT) LTD</div>
          <div class="text-xs text-slate-500">Support Portal</div>
        </div>
      </div>
      <nav>
        <a href="/file-complaint" class="text-sm mr-4">File Complaint</a>
        <a href="/complaint-status" class="text-sm">Track</a>
      </nav>
    </div>
  </header>

  <main class="max-w-6xl mx-auto p-6">
    @yield('content')
  </main>

  <footer class="max-w-6xl mx-auto p-6 text-sm text-slate-600">
    © THE UNITED HIGHES (PVT) LTD — <a href="/legal/terms.html">Terms</a> · <a href="/legal/privacy.html">Privacy</a>
  </footer>
</body>
</html>
