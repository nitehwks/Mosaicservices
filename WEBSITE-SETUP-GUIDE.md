# Mosaic Services LLC - Complete Website Setup Guide

## Overview
Your professional website includes a dynamic testimonials carousel, Google Reviews integration, project gallery, and admin dashboard for easy content management.

## Quick Setup (5 Minutes)

### Step 1: Install XAMPP
1. Download XAMPP from https://www.apachefriends.org/
2. Install with default settings
3. Start Apache and MySQL services

### Step 2: Deploy Website
1. Double-click `xampp-complete-deploy.bat`
2. Wait for "DEPLOYMENT COMPLETE!" message
3. Open phpMyAdmin (http://localhost/phpmyadmin)
4. Import `database_setup.sql` file

### Step 3: Access Your Website
- **Website:** http://localhost/mosaic-services
- **Admin Panel:** http://localhost/mosaic-services/admin
- **Password:** mosaic2024admin

## Key Features

### 🔄 Dynamic Testimonials Carousel
- Automatically rotates customer reviews every 5 seconds
- Shows 5-star ratings with visual stars
- Includes client names and project types
- Smooth transitions and manual navigation

### 📱 Google Reviews Integration
- Automatically fetches reviews from your Google Business listing
- Filters for 4-5 star reviews only
- Prevents duplicate testimonials
- Updates daily automatically

### 🖼️ Project Gallery
- Before/after photo comparisons
- Category filtering (repairs, installation, painting)
- Professional lightbox viewing
- Easy admin upload system

### 📊 Admin Dashboard
- Upload new projects with photos
- Add customer testimonials manually
- Sync Google Reviews with one click
- View all contact form submissions

## Daily Management

### Adding New Project Photos
1. Go to Admin Dashboard
2. Click "Upload New Project"
3. Enter project details
4. Upload before/after photos
5. Select category and save

### Managing Customer Testimonials
1. Add testimonials manually in admin panel
2. Click "Sync Google Reviews" for automatic updates
3. All testimonials appear in homepage carousel
4. Edit visibility as needed

### Responding to Contact Forms
1. Check admin dashboard for new submissions
2. Customer details automatically saved
3. Follow up via phone or email
4. Track response status

## Technical Details

### Database Tables
- `testimonials` - Customer reviews and ratings
- `gallery_projects` - Before/after photos with descriptions
- `contact_submissions` - Customer inquiry forms
- `users` - Admin login credentials

### Security Features
- Password-protected admin access
- SQL injection protection
- XSS prevention
- Secure file upload handling

### Performance Optimizations
- Optimized image loading
- Efficient database queries
- CDN-ready static files
- Mobile-responsive design

## Troubleshooting

### Website Not Loading
1. Verify Apache service is running in XAMPP
2. Check if files are in C:\xampp\htdocs\mosaic-services\
3. Clear browser cache and refresh

### Admin Panel Login Issues
- Default password: mosaic2024admin
- Check MySQL service is running
- Verify database connection in phpMyAdmin

### Images Not Displaying
- Ensure images are in /images/ directory
- Check file permissions
- Use JPG or PNG formats only

### Google Reviews Not Syncing
- Requires Google Places API key (optional)
- Contact support for API setup
- Manual testimonials work without API

## Customization Options

### Changing Company Information
1. Edit contact details in admin panel
2. Update service descriptions
3. Modify homepage content
4. Add new service categories

### Visual Customization
- Background image: Replace /images/background.png
- Color scheme: Modify CSS files
- Logo: Update header logo image
- Layout: Adjust responsive breakpoints

### Adding New Features
- Extra testimonial fields
- Additional project categories
- Custom contact form fields
- Social media integration

## Backup Procedures

### Weekly Backup
1. Export database via phpMyAdmin
2. Copy uploaded images folder
3. Save to external drive
4. Test backup restoration

### Monthly Maintenance
- Update customer testimonials
- Review and respond to contacts
- Add new project photos
- Check website performance

## Contact Support

### For Technical Issues
1. Check XAMPP service status
2. Review error logs
3. Verify database connectivity
4. Test individual components

### For Content Updates
- Follow admin panel procedures
- Use professional language
- Maintain consistent formatting
- Focus on customer benefits

## File Structure
```
mosaic-services/
├── index.html (main website)
├── admin/ (admin dashboard)
├── api/ (PHP backend)
├── images/ (photos and graphics)
├── uploads/ (user uploaded files)
└── database_setup.sql
```

## Important Notes

- Always backup before making changes
- Test new features in staging environment
- Keep admin credentials secure
- Monitor website performance regularly
- Update content frequently for best SEO results

Your website is now ready for professional use with all modern features including dynamic testimonials, Google Reviews integration, and comprehensive admin management capabilities.