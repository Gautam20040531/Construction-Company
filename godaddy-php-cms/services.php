<?php 
$page_title = "Our Services | BuildCorp Construction";
$page_desc = "Discover our comprehensive range of services including General Contracting, Design-Build, Site Preparation, and Custom Renovations.";
$page_keywords = "general contractor services, site preparation, custom renovations, design build construction";
require_once 'includes/header.php'; 
$data = get_page_data('services');
?>

<section class="hero" style="padding: 60px 0;">
    <div class="container">
        <h1><?= htmlspecialchars($data['hero_title'] ?? 'Our Services') ?></h1>
        <p style="font-size: 1.2rem; max-width: 800px; margin: 1rem auto 0;">
            <?= htmlspecialchars($data['hero_subtitle'] ?? '') ?>
        </p>
    </div>
</section>

<section class="section-padding" style="background: var(--bg-white);">
    <div class="container">
        <div class="grid grid-2">
            <?php if(!empty($data['services']) && is_array($data['services'])): ?>
                <?php foreach($data['services'] as $service): ?>
                    <div class="card" style="display: flex; gap: 1.5rem; align-items: flex-start;">
                        <div style="color: var(--secondary-color); min-width: 48px;">
                            <?= $service['icon_svg'] ?? '' // Intentionally rendering SVG raw if trusted, or ideally sanitize it. ?>
                        </div>
                        <div>
                            <h3 style="margin-bottom: 0.5rem;"><?= htmlspecialchars($service['title'] ?? '') ?></h3>
                            <p><?= htmlspecialchars($service['description'] ?? '') ?></p>
                        </div>
                    </div>
                <?php endforeach; ?>
            <?php endif; ?>
        </div>
    </div>
</section>

<section class="section-padding text-center">
    <div class="container">
        <h2>Ready to start your next project?</h2>
        <p style="margin-bottom: 2rem;">Contact us today to discuss your vision.</p>
        <a href="contact.php" class="btn">Get a Quote</a>
    </div>
</section>

<?php require_once 'includes/footer.php'; ?>
