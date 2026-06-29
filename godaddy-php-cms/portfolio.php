<?php 
$page_title = "Featured Projects | BuildCorp Construction";
$page_desc = "Explore our portfolio of completed projects including commercial high-rises, residential developments, and custom industrial facilities.";
$page_keywords = "commercial builders portfolio, construction project gallery, land development projects";
require_once 'includes/header.php'; 
$data = get_page_data('portfolio');
?>

<section class="hero" style="padding: 60px 0;">
    <div class="container">
        <h1><?= htmlspecialchars($data['hero_title'] ?? 'Our Portfolio') ?></h1>
        <p style="font-size: 1.2rem; max-width: 800px; margin: 1rem auto 0;">
            <?= htmlspecialchars($data['hero_subtitle'] ?? '') ?>
        </p>
    </div>
</section>

<section class="section-padding">
    <div class="container">
        <div class="grid grid-3">
            <?php if(!empty($data['projects']) && is_array($data['projects'])): ?>
                <?php foreach($data['projects'] as $project): ?>
                    <div class="card" style="padding: 0; overflow: hidden;">
                        <img src="<?= htmlspecialchars($project['image'] ?? '') ?>" alt="<?= htmlspecialchars($project['title'] ?? 'Construction Project') ?> - <?= htmlspecialchars($project['category'] ?? 'BuildCorp') ?> - BuildCorp" loading="lazy" style="width: 100%; height: 250px; object-fit: cover; display: block;">
                        <div style="padding: 1.5rem;">
                            <h3 style="margin-bottom: 0.5rem;"><?= htmlspecialchars($project['title'] ?? '') ?></h3>
                            <p style="color: var(--text-light); font-weight: bold;"><?= htmlspecialchars($project['category'] ?? '') ?></p>
                        </div>
                    </div>
                <?php endforeach; ?>
            <?php endif; ?>
        </div>
    </div>
</section>

<?php require_once 'includes/footer.php'; ?>
