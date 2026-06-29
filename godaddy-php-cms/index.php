<?php 
$page_title = "Home - BuildCorp Construction";
require_once 'includes/header.php'; 
$data = get_page_data('home');
?>

<section class="hero">
    <div class="container">
        <h1><?= htmlspecialchars($data['hero_title'] ?? 'Building the Future') ?></h1>
        <p style="font-size: 1.2rem; max-width: 800px; margin: 1rem auto 2rem;">
            <?= htmlspecialchars($data['hero_subtitle'] ?? 'Premier construction services.') ?>
        </p>
        <a href="projects.php" class="btn">Our Projects</a>
        <a href="contact.php" class="btn" style="background: transparent; border: 2px solid white; margin-left: 10px;">Contact Us</a>
    </div>
</section>

<section class="section-padding">
    <div class="container text-center">
        <h2>About Us</h2>
        <p style="max-width: 800px; margin: 0 auto;"><?= htmlspecialchars($data['about_summary'] ?? '') ?></p>
    </div>
</section>

<section class="section-padding" style="background: var(--bg-white);">
    <div class="container">
        <h2 class="text-center">Our Core Services</h2>
        <div class="grid grid-3" style="margin-top: 2rem;">
            <div class="card">
                <h3>Commercial Construction</h3>
                <p>State-of-the-art office buildings and retail spaces built to your exact specifications.</p>
            </div>
            <div class="card">
                <h3>Land Development</h3>
                <p>Transforming raw land into thriving residential and commercial communities.</p>
            </div>
            <div class="card">
                <h3>Project Management</h3>
                <p>End-to-end management ensuring your project is delivered on time and within budget.</p>
            </div>
        </div>
    </div>
</section>

<?php require_once 'includes/footer.php'; ?>
