    <footer>
        <div class="container">
            <div class="grid grid-2">
                <!-- Left: Contact Form -->
                <div>
                    <h3 style="margin-bottom: 1.5rem;">Request Consultation</h3>
                    <div id="footerFormStatus" style="margin-bottom: 1rem; font-weight: 500; display: none;"></div>
                    <form id="footerContactForm" style="display: flex; flex-direction: column;">
                        <?php $csrf_token = generate_csrf_token(); ?>
                        <input type="hidden" name="csrf_token" value="<?= htmlspecialchars($csrf_token) ?>">
                        <input type="text" name="name" class="form-input" placeholder="Your Name" required>
                        <input type="email" name="email" class="form-input" placeholder="Your Email" required>
                        <input type="text" name="subject" class="form-input" placeholder="Subject" required>
                        <textarea name="message" rows="4" class="form-input" placeholder="How can we help you?" required></textarea>
                        <button type="submit" class="btn btn-primary" style="align-self: flex-start;">Send Message</button>
                    </form>
                </div>
                
                <!-- Right: Contact Info & Map -->
                <div>
                    <h3 style="margin-bottom: 1.5rem;">Contact Information</h3>
                    <div style="background: var(--bg-light-dark); height: 200px; border-radius: 4px; display: flex; align-items: center; justify-content: center; margin-bottom: 1.5rem;">
                        [ Google Map Placeholder ]
                    </div>
                    <div class="contact-info">
                        <div class="contact-item">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                            <span>(555) 123-4567</span>
                        </div>
                        <div class="contact-item">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                            <span>info@buildcorp.example.com</span>
                        </div>
                        <div class="contact-item">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                            <span>123 Builder Way, Construct City, ST 12345</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="footer-bottom">
                <p>&copy; <?= date('Y') ?> BuildCorp. All rights reserved.</p>
                <p style="margin-top: 10px;">
                    <a href="privacy.php">Privacy Policy</a> &nbsp;|&nbsp; 
                    <a href="terms.php">Terms & Conditions</a> &nbsp;|&nbsp;
                    <a href="faq.php">FAQ</a> &nbsp;|&nbsp;
                    <a href="admin/login.php" style="color: var(--text-grey);">Admin Login</a>
                </p>
            </div>
        </div>
    </footer>
    
    <script>
    if(document.getElementById('footerContactForm')) {
        document.getElementById('footerContactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const statusDiv = document.getElementById('footerFormStatus');
            statusDiv.style.display = 'block';
            statusDiv.style.color = 'var(--primary-accent)';
            statusDiv.innerText = 'Sending...';

            const formData = new FormData(this);

            fetch('process_contact.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    statusDiv.style.color = '#4ade80'; // Success green for dark mode
                    statusDiv.innerText = data.message;
                    this.reset();
                } else {
                    statusDiv.style.color = '#ef4444'; // Error red for dark mode
                    statusDiv.innerText = data.message;
                }
            })
            .catch(() => {
                statusDiv.style.color = '#ef4444';
                statusDiv.innerText = 'An error occurred while sending the message.';
            });
        });
    }
    </script>
</body>
</html>
