<?php
require_once '../includes/functions.php';

if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    header('Location: login.php');
    exit;
}

$pages = ['home', 'about', 'services', 'portfolio', 'faq'];
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>CMS Dashboard</title>
    <link rel="stylesheet" href="../assets/css/style.css">
</head>
<body style="background: var(--bg-main);">
    <div class="navbar" style="background: var(--primary-color); color: white;">
        <div class="container" style="display: flex; justify-content: space-between; padding: 1rem 0;">
            <h2>BuildCorp CMS</h2>
            <a href="logout.php" style="color: var(--secondary-color);">Logout</a>
        </div>
    </div>
    
    <div class="container" style="margin-top: 2rem;">
        <h2>Select a Page to Edit</h2>
        <div class="grid grid-3" style="margin-top: 1rem;">
            <?php foreach($pages as $page): ?>
                <div class="card text-center">
                    <h3 style="text-transform: capitalize;"><?= $page ?></h3>
                    <a href="edit.php?page=<?= $page ?>" class="btn">Edit Content</a>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</body>
</html>
