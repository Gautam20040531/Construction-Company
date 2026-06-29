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
                <a href="contact.php">Contact</a>
            </div>
            <div class="mobile-menu-btn" onclick="document.getElementById('navLinks').classList.toggle('active')">
                &#9776;
            </div>
        </div>
    </nav>
