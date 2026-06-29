<?php 
$page_title = "About Us | BuildCorp Construction";
$page_desc = "Learn about BuildCorp Construction's 20-year legacy of excellence, our core values, and our expert engineering team building sustainable communities.";
$page_keywords = "buildcorp team, construction history, builder core values, about construction company";
require_once 'includes/header.php'; 
$data = get_page_data('about');
?>

<section class="hero" style="padding: 60px 0;">
    <div class="container">
        <h1><?= htmlspecialchars($data['hero_title'] ?? 'About Us') ?></h1>
        <p style="font-size: 1.2rem; max-width: 800px; margin: 1rem auto 0;">
            <?= htmlspecialchars($data['hero_subtitle'] ?? '') ?>
        </p>
    </div>
</section>

<section class="section-padding">
    <div class="container">
        <div class="grid grid-2" style="align-items: center;">
            <div>
                <h2><?= htmlspecialchars($data['history_heading'] ?? 'Our History') ?></h2>
                <p><?= htmlspecialchars($data['history_text'] ?? '') ?></p>
            </div>
            <div>
                <?php if(!empty($data['history_image'])): ?>
                    <img src="<?= htmlspecialchars($data['history_image']) ?>" alt="BuildCorp Construction History and Corporate Legacy" loading="lazy" style="width: 100%; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                <?php endif; ?>
            </div>
        </div>
    </div>
</section>

<section class="section-padding" style="background: var(--bg-white);">
    <div class="container">
        <h2 class="text-center">Our Core Values</h2>
        <div class="grid grid-3" style="margin-top: 2rem;">
            <?php if(!empty($data['core_values']) && is_array($data['core_values'])): ?>
                <?php foreach($data['core_values'] as $value): ?>
                    <div class="card text-center" style="border-top: 4px solid var(--secondary-color);">
                        <h3><?= htmlspecialchars($value['title'] ?? '') ?></h3>
                        <p><?= htmlspecialchars($value['description'] ?? '') ?></p>
                    </div>
                <?php endforeach; ?>
            <?php endif; ?>
        </div>
    </div>
</section>

<section class="section-padding">
    <div class="container">
        <h2 class="text-center">Meet Our Team</h2>
        <div class="grid grid-2" style="margin-top: 2rem;">
            <?php if(!empty($data['team']) && is_array($data['team'])): ?>
                <?php foreach($data['team'] as $member): ?>
                    <div class="card">
                        <h3 style="margin-bottom: 0.5rem;"><?= htmlspecialchars($member['name'] ?? '') ?></h3>
                        <p style="color: var(--secondary-color); font-weight: bold; margin-bottom: 1rem;"><?= htmlspecialchars($member['role'] ?? '') ?></p>
                        <p><?= htmlspecialchars($member['bio'] ?? '') ?></p>
                    </div>
                <?php endforeach; ?>
            <?php endif; ?>
        </div>
    </div>
</section>

<?php require_once 'includes/footer.php'; ?>
