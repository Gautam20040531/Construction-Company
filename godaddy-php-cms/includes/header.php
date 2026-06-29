<?php require_once 'functions.php'; ?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="keywords" content="construction, land development, building, commercial construction, project management">
    <meta name="author" content="BuildCorp Construction">
    <meta name="robots" content="index, follow">
    <title><?= htmlspecialchars($page_title ?? 'Construction Co.') ?></title>
    <meta name="description" content="<?= htmlspecialchars($page_desc ?? 'Professional Construction Services') ?>">
    <link rel="stylesheet" href="assets/css/style.css">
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
                <a href="contact.php" class="btn btn-primary" style="padding: 8px 20px; font-size: 0.9rem; border: none;">Contact Us</a>
            </div>
            <div class="mobile-menu-btn" onclick="document.getElementById('navLinks').classList.toggle('active')">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
            </div>
        </div>
    </nav>
