<?php 
$page_title = "Contact Us | BuildCorp Construction";
$page_desc = "Get in touch with BuildCorp Construction. Contact our office for contracting quotes, consultations, or general inquiries.";
$page_keywords = "contact builders, construction quote, construct city general contractor, buildcorp telephone";
require_once 'includes/header.php'; 
$csrf_token = generate_csrf_token();
?>

<section class="hero" style="padding: 60px 0;">
    <div class="container">
        <h1>Contact Us</h1>
        <p style="font-size: 1.2rem; max-width: 800px; margin: 1rem auto 0;">
            We'd love to hear from you. Reach out to discuss your next project.
        </p>
    </div>
</section>

<section class="section-padding">
    <div class="container">
        <div class="grid grid-2">
            <div class="card">
                <h2>Send us a Message</h2>
                <div id="formStatus" style="margin-bottom: 1rem; font-weight: bold; padding: 10px; display: none;"></div>
                <form id="contactForm" style="display: flex; flex-direction: column; gap: 1rem;">
                    <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf_token) ?>">
                    <div>
                        <label for="name" style="display: block; margin-bottom: 0.5rem; font-weight: bold;">Name</label>
                        <input type="text" id="name" name="name" required style="width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 4px;">
                    </div>
                    <div>
                        <label for="email" style="display: block; margin-bottom: 0.5rem; font-weight: bold;">Email</label>
                        <input type="email" id="email" name="email" required style="width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 4px;">
                    </div>
                    <div>
                        <label for="subject" style="display: block; margin-bottom: 0.5rem; font-weight: bold;">Subject</label>
                        <input type="text" id="subject" name="subject" required style="width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 4px;">
                    </div>
                    <div>
                        <label for="message" style="display: block; margin-bottom: 0.5rem; font-weight: bold;">Message</label>
                        <textarea id="message" name="message" rows="5" required style="width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 4px;"></textarea>
                    </div>
                    <button type="submit" class="btn">Send Message</button>
                </form>
            </div>
            
            <div>
                <h2 style="margin-bottom: 1.5rem;">Our Office</h2>
                <p><strong>Address:</strong> 123 Builder Way, Construct City, ST 12345</p>
                <p><strong>Phone:</strong> (555) 123-4567</p>
                <p style="margin-bottom: 2rem;"><strong>Email:</strong> info@buildcorp.example.com</p>
                
                <div style="background: #e5e7eb; width: 100%; height: 350px; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: var(--text-light); box-shadow: inset 0 2px 4px rgba(0,0,0,0.1);">
                    [ Google Map Placeholder ]
                </div>
            </div>
        </div>
    </div>
</section>

<script>
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const statusDiv = document.getElementById('formStatus');
    statusDiv.style.display = 'block';
    statusDiv.style.backgroundColor = '#e0f2fe';
    statusDiv.style.color = '#0369a1';
    statusDiv.innerText = 'Sending...';

    const formData = new FormData(this);

    fetch('process_contact.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            statusDiv.style.backgroundColor = '#dcfce7';
            statusDiv.style.color = '#15803d';
            statusDiv.innerText = data.message;
            this.reset();
        } else {
            statusDiv.style.backgroundColor = '#fee2e2';
            statusDiv.style.color = '#b91c1c';
            statusDiv.innerText = data.message;
        }
    })
    .catch(error => {
        statusDiv.style.backgroundColor = '#fee2e2';
        statusDiv.style.color = '#b91c1c';
        statusDiv.innerText = 'An error occurred while sending the message.';
    });
});
</script>

<?php require_once 'includes/footer.php'; ?>
