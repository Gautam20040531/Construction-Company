<?php require_once 'functions.php'; ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= htmlspecialchars($page_title ?? 'BuildCorp | Premier Commercial Construction & Land Development') ?></title>
    <meta name="description" content="<?= htmlspecialchars($page_desc ?? 'BuildCorp Construction is a premier construction and land development company specializing in commercial building, project management, and site development.') ?>">
    <meta name="keywords" content="<?= htmlspecialchars($page_keywords ?? 'construction, land development, building, commercial construction, project management, general contractor') ?>">
    <meta name="author" content="BuildCorp Construction">
    <meta name="robots" content="index, follow">
    <link rel="stylesheet" href="assets/css/style.css">

    <!-- Local Business Schema Markup -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "HomeAndConstructionBusiness",
      "name": "BuildCorp Construction",
      "image": "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      "@id": "https://www.buildcorp-construction.example.com/#organization",
      "url": "https://www.buildcorp-construction.example.com",
      "telephone": "(555) 123-4567",
      "priceRange": "$$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "123 Builder Way",
        "addressLocality": "Construct City",
        "addressRegion": "ST",
        "postalCode": "12345",
        "addressCountry": "US"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 40.7128,
        "longitude": -74.0060
      },
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday"
        ],
        "opens": "08:00",
        "closes": "17:00"
      }
    }
    </script>
</head>
<body>
    <nav class="navbar">
        <div class="container">
            <a href="index.php" class="logo">Build<span>Corp</span></a>
            <div class="nav-links" id="navLinks">
                <a href="index.php">Home</a>
                <a href="about.php">About Us</a>
                <a href="services.php">Services</a>
                <a href="projects.php">Projects</a>
                <a href="contact.php" class="btn btn-primary" style="padding: 8px 20px; font-size: 0.9rem;">Request Consultation</a>
            </div>
            <div class="mobile-menu-btn" onclick="document.getElementById('navLinks').classList.toggle('active')">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            </div>
        </div>
    </nav>
