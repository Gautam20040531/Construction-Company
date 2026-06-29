# Client Handoff: GoDaddy PHP CMS Website

Welcome to your new Custom PHP Website. It has been built specifically for high performance and easy deployment on GoDaddy Shared Hosting without needing any database setup.

## How to Deploy to GoDaddy

1. Log in to your GoDaddy account.
2. Open the **cPanel Admin** or **File Manager** for your hosting plan.
3. Navigate to your `public_html` folder (or the root folder for your domain).
4. Upload all the files inside the `godaddy-php-cms` folder directly into `public_html`.
5. Your website is now live!

## How to Update Content

The website uses a flat-file JSON structure to store content, meaning you don't need a database like MySQL.

### Option 1: Manual Edit (Advanced)
You can directly edit the text by opening the files in the `/data` folder (e.g., `data/home.json`). Just change the text within the quotes and save.

### Option 2: CMS Admin Dashboard (Recommended)
1. Go to `yourwebsite.com/admin/login.php`.
2. Login with the credentials:
   - **Username:** admin
   - **Password:** password123 (You should change this in `admin/login.php`).
3. Use the dashboard to easily update text on your pages.

## Contact Form
The contact form uses native PHP `mail()`. It will work out of the box on GoDaddy. Ensure you update the recipient email address in `contact.php` to your actual business email.

*If you have any questions or need further customizations, just ask!*
