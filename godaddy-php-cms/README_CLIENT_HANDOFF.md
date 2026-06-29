# Client Handoff: GoDaddy PHP CMS Website

Welcome to your new Custom PHP Website. It has been built specifically for high performance, top-tier security, and easy deployment on GoDaddy Shared Hosting without needing any database setup.

## 1. How to Deploy to GoDaddy

Deploying this website is as simple as drag-and-drop.

1. Log in to your **GoDaddy** account.
2. Open the **cPanel Admin** or **File Manager** for your hosting plan.
3. Navigate to your `public_html` folder (or the root folder for your domain).
4. Select all the files inside the `godaddy-php-cms` folder, zip them (optional for faster upload), and upload them directly into `public_html`. If you uploaded a zip, extract it right there in `public_html`.
5. Your website is now live!

## 2. How to Access the Admin Panel

You have a built-in, secure dashboard to edit your website's content (Home, About, Services, Portfolio, FAQ) without touching the code.

1. Navigate to your website's admin page: `yourwebsite.com/admin/login.php` (or `yourwebsite.com/admin/` if your server supports directory indexes).
2. Log in using the default credentials:
   - **Username:** `admin`
   - **Password:** `password123`
3. Click "Edit Content" on any page card to securely edit the data. Ensure you do not delete the surrounding quotes (`"`) or brackets (`{ }`) around the text.

## 3. Security Warning: Change Your Password

> [!WARNING]
> **Important Security Step:** The default password (`password123`) is currently hardcoded in your `admin/login.php` file using a securely generated hash. 
> 
> **You MUST change this immediately after your first login.**
> To do this:
> 1. Run a script or find a secure tool to generate a PHP `PASSWORD_DEFAULT` hash for your new password.
> 2. Open `admin/login.php` in your GoDaddy File Manager.
> 3. Locate the `$stored_hash` variable near the top and replace its value with your new hash string.

## 4. Contact Form Configuration
The contact form uses native PHP `mail()` and will work out of the box on GoDaddy. Ensure you open `process_contact.php` and update the `$to` variable to your actual business receiving email address.

*If you have any questions or need further customizations, just ask!*
