# Mosaic Services LLC - Website Admin Guide

## Quick Access

**Admin Dashboard:** http://localhost/mosaic-services/admin
**Password:** mosaic2024admin

## Main Features Overview

### 1. Project Gallery Management
- Upload before/after photos
- Add project descriptions
- Categorize work (repairs, installation, painting, etc.)
- Projects appear automatically on gallery page

### 2. Contact Form Management
- View all customer inquiries
- Export contact data for follow-up
- Track response status

### 3. Client Testimonials
- Display customer reviews with star ratings
- Auto-rotating carousel on homepage
- Manage testimonial visibility

## Daily Tasks

### Adding New Projects
1. Go to Admin Dashboard
2. Click "Upload New Project"
3. Fill in:
   - Project title (e.g., "Kitchen Cabinet Refinishing")
   - Description (2-3 sentences about the work)
   - Category (select from dropdown)
   - Before photo (required)
   - After photo (required)
4. Click "Upload Project"

### Managing Contact Submissions
1. Go to Admin Dashboard
2. View "Recent Contacts" section
3. Click on any submission to see details
4. Follow up with customers via phone/email

### Adding Testimonials
1. Go to Admin Dashboard
2. Click "Add Testimonial"
3. Enter:
   - Customer name
   - Location (city, state)
   - Review text
   - Star rating (1-5)
   - Project type
4. Save testimonial

## Website Sections

### Homepage
- Hero section with company info
- Service highlights
- Client testimonials carousel
- Service areas map

### Services Page
- Detailed service descriptions
- Pricing information
- Before/after examples

### Gallery Page
- All project photos
- Filter by category
- Lightbox image viewing

### Contact Page
- Contact form
- Business information
- Service area map

## Troubleshooting

### Common Issues

**"Page not loading"**
- Check if Apache and MySQL are running in XAMPP
- Restart XAMPP services if needed

**"Images not showing"**
- Verify images are in /images/ directory
- Check file permissions
- Ensure proper file formats (JPG, PNG)

**"Admin login not working"**
- Default password: mosaic2024admin
- Check if database is connected
- Verify user table exists

**"Contact form not working"**
- Check database connection
- Verify contact_submissions table exists
- Check PHP error logs

### File Locations
- Website files: `C:\xampp\htdocs\mosaic-services\`
- Uploaded images: `C:\xampp\htdocs\mosaic-services\uploads\`
- Background image: `C:\xampp\htdocs\mosaic-services\images\background.png`
- Database: accessible via phpMyAdmin

## Maintenance Tasks

### Weekly
- Review and respond to contact submissions
- Add new project photos if available
- Check website functionality

### Monthly
- Backup database via phpMyAdmin
- Update testimonials with recent client feedback
- Review and update service descriptions

### As Needed
- Add new service categories
- Update business information
- Change admin password

## Content Guidelines

### Project Descriptions
- Keep concise (2-3 sentences)
- Focus on results and benefits
- Include specific details (e.g., "refinished 12 cabinet doors")

### Testimonial Guidelines
- Use real customer names (with permission)
- Include specific project details
- Focus on quality and professionalism

### Photo Guidelines
- High resolution (minimum 800px wide)
- Good lighting
- Clear before/after comparison
- Professional appearance

## Security Best Practices

### Password Management
- Change default admin password immediately
- Use strong passwords (12+ characters)
- Don't share login credentials

### File Uploads
- Only upload necessary files
- Check file sizes (keep under 5MB)
- Use appropriate file formats

### Regular Backups
- Export database monthly
- Save uploaded files to external storage
- Keep backup of website files

## Getting Help

### Technical Issues
1. Check Apache/MySQL status in XAMPP
2. Review error logs in XAMPP directory
3. Verify database connection in phpMyAdmin
4. Test website functionality step by step

### Content Questions
- Follow established formatting for consistency
- Use professional language throughout
- Focus on customer benefits and results

### Emergency Contacts
- Keep backup of all login credentials
- Document any custom changes made
- Maintain list of essential file locations

## Quick Reference

### Important URLs
- Website: http://localhost/mosaic-services/
- Admin: http://localhost/mosaic-services/admin
- Database: http://localhost/phpmyadmin/
- File Manager: C:\xampp\htdocs\mosaic-services\

### Key Files
- Main config: `api/config.php`
- Upload handler: `api/upload.php`
- Gallery API: `api/gallery.php`
- Contact API: `api/contact.php`
- Testimonials API: `api/testimonials.php`

### Database Tables
- `users` - Admin login credentials
- `contact_submissions` - Customer inquiries
- `gallery_projects` - Project photos and details
- `testimonials` - Client reviews and ratings

Remember: Always test changes on a staging environment before applying to live website.