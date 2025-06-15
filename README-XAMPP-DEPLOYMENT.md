# Mosaic Services LLC - XAMPP Deployment Guide

## Quick Deployment

### Option 1: Automated Deployment
1. Run `xampp-deploy.bat` from this directory
2. Follow the on-screen instructions
3. Import `database_setup.sql` in phpMyAdmin
4. Visit http://localhost/mosaic-services

### Option 2: Manual Deployment
1. Copy all project files to `C:\xampp\htdocs\mosaic-services\`
2. Import the database schema (see Database Setup below)
3. Configure Apache mod_rewrite
4. Start Apache and MySQL services

## Requirements

- **XAMPP 3.3.0** or later installed on Windows 10
- **Apache** with mod_rewrite enabled
- **MySQL 5.7+** or MariaDB
- **PHP 7.4+** with PDO extension

## Database Setup

### Automatic Setup
The deployment script creates `database_setup.sql` with all required tables and sample data.

### Manual Setup
1. Open phpMyAdmin: http://localhost/phpmyadmin
2. Create database: `mosaic_services`
3. Import the SQL file or run these commands:

```sql
CREATE DATABASE mosaic_services;
USE mosaic_services;

-- Users table for admin authentication
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contact form submissions
CREATE TABLE contact_submissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Gallery projects with before/after photos
CREATE TABLE gallery_projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL,
    before_image_url VARCHAR(500),
    after_image_url VARCHAR(500),
    video_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Default admin user (password: mosaic2024admin)
INSERT INTO users (username, password_hash) VALUES 
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');
```

## File Structure

After deployment, your XAMPP directory will contain:

```
C:\xampp\htdocs\mosaic-services\
├── index.html                 # Main website page
├── assets/                    # CSS, JavaScript, fonts
├── images/                    # Background and gallery images
├── uploads/                   # User-uploaded content
├── api/                       # PHP backend endpoints
│   ├── config.php            # Database connection
│   ├── gallery.php           # Gallery CRUD operations
│   ├── contact.php           # Contact form handler
│   └── upload.php            # File upload handler
├── database_setup.sql        # Database schema and data
├── .htaccess                 # URL rewriting rules
└── README.md                 # This file
```

## API Endpoints

The website includes these PHP API endpoints:

- **GET /api/gallery** - Retrieve all gallery projects
- **POST /api/gallery** - Create new gallery project
- **GET /api/contact** - Retrieve contact submissions (admin only)
- **POST /api/contact** - Submit contact form
- **POST /api/upload** - Handle file uploads

## Admin Features

### Access
- **URL:** http://localhost/mosaic-services/admin
- **Password:** `mosaic2024admin`

### Capabilities
- Upload new project photos (before/after)
- Add project descriptions and categories
- View contact form submissions
- Manage gallery content

## Website Features

- **Professional Design:** Stone entrance background with responsive layout
- **Gallery System:** Before/after project photos with categories
- **Contact Form:** Direct submission to database with validation
- **Mobile Responsive:** Optimized for all screen sizes
- **SEO Optimized:** Proper meta tags and semantic HTML

## Troubleshooting

### Apache Configuration
Ensure mod_rewrite is enabled in `httpd.conf`:
```apache
LoadModule rewrite_module modules/mod_rewrite.so
```

### File Permissions
The uploads directory must be writable:
```batch
icacls "C:\xampp\htdocs\mosaic-services\uploads" /grant Everyone:F
```

### Database Connection Issues
1. Verify MySQL is running in XAMPP Control Panel
2. Check database credentials in `api/config.php`
3. Ensure `mosaic_services` database exists

### URL Rewriting Problems
1. Check if `.htaccess` exists in the root directory
2. Verify Apache AllowOverride is set to All
3. Test with direct PHP file access: `/api/gallery.php`

### Image Display Issues
1. Verify images are in the correct `/images/` directory
2. Check file permissions on image files
3. Confirm paths in database match actual file locations

## Support

For technical support or customization requests:
- Review Apache error logs: `C:\xampp\apache\logs\error.log`
- Check PHP error logs in XAMPP Control Panel
- Test API endpoints directly via browser or Postman

## Security Notes

- Change default admin password after deployment
- Configure proper file upload restrictions
- Enable HTTPS for production use
- Regularly backup the database

## Version Information

- **Project Version:** 1.0
- **Compatible XAMPP:** 3.3.0+
- **PHP Version:** 7.4+
- **Database:** MySQL 5.7+ / MariaDB 10.3+