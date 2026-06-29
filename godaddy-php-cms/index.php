<?php 
$page_title = "BuildCorp | Premier Commercial Construction & Land Development";
$page_desc = "BuildCorp Construction delivers premier commercial construction, end-to-end project management, and land development services with a legacy of excellence for over 20 years.";
$page_keywords = "commercial construction, land development, site preparation, buildcorp, local builders, general contracting";
require_once 'includes/header.php'; 
$data = get_page_data('home');
$services = get_page_data('services'); // Load services for the grid
$portfolio = get_page_data('portfolio'); // Load portfolio for the gallery
$faq_data = get_page_data('faq'); // Load FAQ
?>

<!-- Section 2: Hero (High Impact) -->
<section class="hero">
    <div class="container">
        <h1>
            <?php
                // Emphasize the word "Future" in orange if it exists in the title
                $title = $data['hero_title'] ?? 'Building the Future';
                $title = str_ireplace('Future', '<span>Future</span>', htmlspecialchars($title));
                echo $title;
            ?>
        </h1>
        <p><?= htmlspecialchars($data['hero_subtitle'] ?? 'Premier construction services.') ?></p>
        
        <div class="hero-btns">
            <a href="contact.php" class="btn btn-primary">Request Consultation</a>
            <a href="services.php" class="btn btn-outline">View Our Services</a>
        </div>
        
        <!-- Stats Row -->
        <div class="stats-row">
            <div class="stat-item">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                <h3>20+</h3>
                <p>Years Experience</p>
            </div>
            <div class="stat-item">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                <h3>100%</h3>
                <p>Client Focused</p>
            </div>
            <div class="stat-item">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                <h3>350+</h3>
                <p>Projects Completed</p>
            </div>
            <div class="stat-item">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                <h3>Award</h3>
                <p>Winning Quality</p>
            </div>
        </div>
    </div>
</section>

<!-- Section 3: Services Section (Grid Layout) -->
<section class="section-padding">
    <div class="container">
        <h2 class="text-center" style="margin-bottom: 3rem;">Our Expertise</h2>
        <div class="grid grid-3">
            <?php if(!empty($services['services']) && is_array($services['services'])): ?>
                <?php $count = 0; foreach($services['services'] as $service): if($count++ >= 3) break; ?>
                    <div class="service-card">
                        <img src="https://images.unsplash.com/photo-1541888086425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="<?= htmlspecialchars($service['title'] ?? 'Construction Service') ?> - BuildCorp" loading="lazy">
                        <div class="service-card-body">
                            <h3><?= htmlspecialchars($service['title'] ?? '') ?></h3>
                            <p><?= htmlspecialchars(substr($service['description'] ?? '', 0, 100)) ?>...</p>
                            <a href="services.php" class="learn-more">Learn More &rarr;</a>
                        </div>
                    </div>
                <?php endforeach; ?>
            <?php endif; ?>
        </div>
    </div>
</section>

<!-- Section 4: Our Process (Timeline) -->
<section class="section-padding" style="background: var(--bg-card);">
    <div class="container">
        <h2 class="text-center">Our Process</h2>
        <div class="process-timeline">
            <div class="process-step">
                <div class="step-number">01</div>
                <h4>Consultation</h4>
                <p style="font-size: 0.9rem; margin-top: 0.5rem;">Understanding your vision and requirements.</p>
            </div>
            <div class="process-step">
                <div class="step-number">02</div>
                <h4>Planning</h4>
                <p style="font-size: 0.9rem; margin-top: 0.5rem;">Detailed blueprints and timeline creation.</p>
            </div>
            <div class="process-step">
                <div class="step-number">03</div>
                <h4>Execution</h4>
                <p style="font-size: 0.9rem; margin-top: 0.5rem;">Quality construction phase begins.</p>
            </div>
            <div class="process-step">
                <div class="step-number">04</div>
                <h4>Delivery</h4>
                <p style="font-size: 0.9rem; margin-top: 0.5rem;">Final walk-through and project handover.</p>
            </div>
        </div>
    </div>
</section>

<!-- Section 5: Why Choose Us -->
<section class="section-padding">
    <div class="container">
        <h2 class="text-center" style="margin-bottom: 3rem;">Why Choose BuildCorp</h2>
        <div class="grid grid-4">
            <div class="feature-box">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                <h4>Unmatched Quality</h4>
                <p style="font-size: 0.9rem;">We use premium materials and rigorous QA.</p>
            </div>
            <div class="feature-box">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <h4>On-Time Delivery</h4>
                <p style="font-size: 0.9rem;">Strict adherence to our project timelines.</p>
            </div>
            <div class="feature-box">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                <h4>Expert Team</h4>
                <p style="font-size: 0.9rem;">Decades of combined engineering experience.</p>
            </div>
            <div class="feature-box">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                <h4>Innovative Solutions</h4>
                <p style="font-size: 0.9rem;">Leveraging modern construction tech.</p>
            </div>
        </div>
    </div>
</section>

<!-- Section 6: Projects Gallery -->
<section style="background: var(--bg-card); padding: 4rem 0;">
    <h2 class="text-center" style="margin-bottom: 2rem;">Recent Work</h2>
    <div class="portfolio-grid">
        <?php if(!empty($portfolio['projects']) && is_array($portfolio['projects'])): ?>
            <?php $count = 0; foreach($portfolio['projects'] as $project): if($count++ >= 4) break; ?>
                <div class="portfolio-item">
                    <img src="<?= htmlspecialchars($project['image'] ?? '') ?>" alt="<?= htmlspecialchars($project['title'] ?? 'Construction Project') ?> - BuildCorp" loading="lazy">
                </div>
            <?php endforeach; ?>
        <?php endif; ?>
    </div>
</section>

<!-- Section 7: FAQ & Testimonial -->
<section class="section-padding">
    <div class="container">
        <div class="grid grid-2" style="align-items: flex-start;">
            <!-- Testimonial -->
            <div class="testimonial">
                <div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <p>"BuildCorp delivered our commercial facility ahead of schedule and with zero safety incidents. Their attention to detail and proactive communication is completely unmatched in the industry."</p>
                <h4 style="color: var(--primary-accent);">- Michael Vance, CEO</h4>
            </div>
            
            <!-- Dark Accordion FAQ -->
            <div>
                <h3 style="margin-bottom: 1.5rem;">Frequently Asked Questions</h3>
                <?php if(!empty($faq_data['faqs']) && is_array($faq_data['faqs'])): ?>
                    <?php $count = 0; foreach($faq_data['faqs'] as $faq): if($count++ >= 3) break; ?>
                        <details>
                            <summary><?= htmlspecialchars($faq['question'] ?? '') ?></summary>
                            <p><?= htmlspecialchars($faq['answer'] ?? '') ?></p>
                        </details>
                    <?php endforeach; ?>
                <?php endif; ?>
            </div>
        </div>
    </div>
</section>

<?php 
// Section 8 is handled by footer.php which includes the split contact layout
require_once 'includes/footer.php'; 
?>
