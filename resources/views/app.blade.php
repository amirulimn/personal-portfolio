<!DOCTYPE html>
<html lang="en">

<head>
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <!-- Basic Configuration -->
    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">


    <!-- Primary SEO Metadata -->
    <title>Amirul Iman | Personal Portfolio</title>

    <meta name="title"
          content="Amirul Iman | Personal Portfolio">

    <meta name="description"
          content="Explore Amirul Iman's personal portfolio featuring projects in artificial intelligence, software development, machine learning, data analytics and software quality assurance.">

    <meta name="author"
          content="Amirul Iman Bin Azmawi">

    <meta name="robots"
          content="index, follow">

    <link rel="canonical" href="{{ url('/') }}">


      <!-- Favicon -->
      <link rel="icon"
            type="image/svg+xml"
            href="{{ asset('favicon.svg') }}">

    <!-- Open Graph Metadata -->
    <!-- LinkedIn, Facebook, WhatsApp, Telegram, Discord -->

    <meta property="og:type"
          content="website">

    <meta property="og:site_name"
          content="Meol.">

    <meta property="og:title"
          content="Amirul Iman | Personal Portfolio">

    <meta property="og:description"
          content="Computer Science (Artificial Intelligence) Graduate. Explore my projects, professional experience, academic achievements and technical skills.">

    <meta property="og:url"
          content="{{ url('/') }}">

    <meta property="og:image"
          content="{{ asset('images/og-preview.png') }}">

    <meta property="og:image:type"
          content="image/png">

    <meta property="og:image:width"
          content="1200">

    <meta property="og:image:height"
          content="630">

    <meta property="og:image:alt"
          content="Amirul Iman Personal Portfolio">

    <meta property="og:locale"
          content="en_MY">


    <!-- Additional Twitter / X Compatibility -->
    <meta name="twitter:card"
          content="summary_large_image">


    <!-- Theme Detection -->
    <script>
        (() => {
            let theme;

            try {
                theme = localStorage.getItem('portfolio-theme');
            } catch {}

            if (theme !== 'light' && theme !== 'dark') {
                theme = window.matchMedia(
                    '(prefers-color-scheme: dark)'
                ).matches ? 'dark' : 'light';
            }

            document.documentElement.classList.toggle(
                'dark',
                theme === 'dark'
            );

            document.documentElement.dataset.theme = theme;

            document.documentElement.style.colorScheme = theme;
        })();
    </script>


    <!-- Laravel Vite & React -->
    @viteReactRefresh

    @vite([
        'resources/css/app.css',
        'resources/js/app.jsx'
    ])

</head>

<body>

    <div id="root"></div>

</body>

</html>