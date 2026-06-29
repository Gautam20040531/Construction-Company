<?php 
$page_title = "Frequently Asked Questions | BuildCorp Construction";
$page_desc = "Find answers to frequently asked questions about BuildCorp's commercial contracting, project timelines, and development solutions.";
$page_keywords = "construction FAQ, building services answers, contractor questions";
require_once 'includes/header.php'; 
$data = get_page_data('faq');
?>

<style>
details {
    background: var(--bg-white);
    padding: 1.5rem;
    border-radius: 8px;
    margin-bottom: 1rem;
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    cursor: pointer;
}
details summary {
    font-family: var(--font-main);
    font-weight: bold;
    font-size: 1.2rem;
    color: var(--primary-color);
    list-style: none; /* Hide default arrow */
    position: relative;
    padding-right: 20px;
}
details summary::-webkit-details-marker {
    display: none;
}
details summary::after {
    content: '+';
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    font-size: 1.5rem;
    color: var(--secondary-color);
}
details[open] summary::after {
    content: '-';
}
details p {
    margin-top: 1rem;
    color: var(--text-light);
    line-height: 1.6;
}
</style>

<section class="hero" style="padding: 60px 0;">
    <div class="container">
        <h1><?= htmlspecialchars($data['hero_title'] ?? 'FAQ') ?></h1>
        <p style="font-size: 1.2rem; max-width: 800px; margin: 1rem auto 0;">
            <?= htmlspecialchars($data['hero_subtitle'] ?? '') ?>
        </p>
    </div>
</section>

<section class="section-padding">
    <div class="container" style="max-width: 800px;">
        <?php if(!empty($data['faqs']) && is_array($data['faqs'])): ?>
            <?php foreach($data['faqs'] as $faq): ?>
                <details>
                    <summary><?= htmlspecialchars($faq['question'] ?? '') ?></summary>
                    <p><?= htmlspecialchars($faq['answer'] ?? '') ?></p>
                </details>
            <?php endforeach; ?>
        <?php else: ?>
            <p class="text-center">No FAQs available at this time.</p>
        <?php endif; ?>
    </div>
</section>

<?php require_once 'includes/footer.php'; ?>
