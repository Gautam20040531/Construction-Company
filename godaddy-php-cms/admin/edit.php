<?php
require_once '../includes/functions.php';

if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    header('Location: login.php');
    exit;
}

$page = $_GET['page'] ?? '';
$allowed_pages = ['home', 'about', 'services', 'portfolio', 'faq'];

if (!in_array($page, $allowed_pages)) {
    die("Invalid page.");
}

$file_path = __DIR__ . "/../data/{$page}.json";
$message = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $submitted_token = $_POST['csrf_token'] ?? '';
    if (!verify_csrf_token($submitted_token)) {
        $message = "Security token validation failed.";
    } else {
        $json_data = $_POST['json_data'] ?? '';
        
        // Validate JSON
        $decoded = json_decode($json_data, true);
        if (json_last_error() === JSON_ERROR_NONE) {
            // Securely save with LOCK_EX to prevent concurrent write collisions
            if (file_put_contents($file_path, json_encode($decoded, JSON_PRETTY_PRINT), LOCK_EX) !== false) {
                $message = "Content updated successfully!";
            } else {
                $message = "Failed to write to file. Please check file permissions.";
            }
        } else {
            $message = "Invalid JSON format. Please ensure your syntax is correct.";
        }
    }
}

$current_content = file_exists($file_path) ? file_get_contents($file_path) : '{}';
$csrf_token = generate_csrf_token();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Edit <?= htmlspecialchars(ucfirst($page)) ?></title>
    <link rel="stylesheet" href="../assets/css/style.css">
    <style>
        textarea { width: 100%; height: 500px; font-family: monospace; padding: 10px; border: 1px solid #ccc; border-radius: 4px; }
        .alert { padding: 15px; margin-bottom: 20px; border: 1px solid transparent; border-radius: 4px; }
        .alert-info { color: #31708f; background-color: #d9edf7; border-color: #bce8f1; }
    </style>
</head>
<body style="background: var(--bg-main);">
    <div class="navbar" style="background: var(--primary-color); color: white;">
        <div class="container" style="display: flex; justify-content: space-between; padding: 1rem 0;">
            <h2>BuildCorp CMS - Editing <?= htmlspecialchars(ucfirst($page)) ?></h2>
            <div>
                <a href="index.php" style="color: white; margin-right: 15px;">&larr; Back to Dashboard</a>
                <a href="logout.php" style="color: var(--secondary-color);">Logout</a>
            </div>
        </div>
    </div>
    
    <div class="container" style="margin-top: 2rem;">
        <?php if ($message): ?>
            <div class="alert alert-info"><?= htmlspecialchars($message) ?></div>
        <?php endif; ?>
        
        <form method="POST">
            <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf_token) ?>">
            <p style="margin-bottom: 10px;">Carefully edit the JSON content below. Do not remove essential keys.</p>
            <textarea name="json_data" required><?= htmlspecialchars($current_content) ?></textarea>
            <br><br>
            <button type="submit" class="btn">Save Changes</button>
        </form>
    </div>
</body>
</html>
