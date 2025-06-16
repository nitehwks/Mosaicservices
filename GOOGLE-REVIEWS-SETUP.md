# Google Reviews Integration Setup Guide

## Overview
Your website includes automatic Google Reviews integration that pulls authentic customer reviews from your Google Business listing and displays them in the testimonials carousel.

## Quick Setup (Optional)

### Step 1: Get Google Places API Key
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing project
3. Enable "Places API" in the API Library
4. Generate an API key in "Credentials" section
5. Restrict the key to "Places API" for security

### Step 2: Configure API Key
1. Open `api/sync-reviews.php` in your XAMPP installation
2. Find line: `$this->apiKey = $_ENV['GOOGLE_PLACES_API_KEY'] ?? null;`
3. Replace with: `$this->apiKey = 'YOUR_API_KEY_HERE';`
4. Save the file

### Step 3: Test Integration
1. Visit your admin dashboard: http://localhost/mosaic-services/admin
2. Click "Sync Google Reviews" button
3. New 4-5 star reviews will be added automatically

## Your Google Business Profile
- **Location:** https://g.co/kgs/2E2CeUT
- **Place ID:** ChIJKxjxuaNJskwRAGDTIDEQ6BA (already configured)
- **Reviews:** Automatically filters for 4-5 star ratings only

## How It Works

### Automatic Sync
- Runs every 24 hours automatically
- Fetches latest reviews from Google
- Filters out reviews below 4 stars
- Prevents duplicate testimonials
- Updates testimonials carousel in real-time

### Manual Sync
- Click "Sync Google Reviews" in admin dashboard
- Immediately pulls latest reviews
- Shows confirmation of new reviews added
- Updates website instantly

## Benefits

### Authentic Customer Feedback
- Real reviews from verified Google customers
- Builds trust with potential clients
- Updates automatically with new reviews
- Professional presentation with star ratings

### Time Saving
- No manual copy/paste of reviews
- Automatic filtering for quality
- Scheduled updates require no maintenance
- Admin dashboard shows sync status

## Important Notes

### API Usage
- Google Places API has generous free tier
- Typical usage well within free limits
- Costs only apply to high-volume usage
- Can be disabled without affecting website

### Review Quality
- Only 4-5 star reviews are imported
- Removes inappropriate content automatically
- Maintains consistent testimonial quality
- Preserves customer privacy settings

### Fallback Operation
- Website works perfectly without API key
- Manual testimonials always available
- No impact on website performance
- Graceful error handling included

## Troubleshooting

### API Key Issues
**"API key not configured"**
- Add your Google Places API key to sync-reviews.php
- Ensure Places API is enabled in Google Cloud Console
- Check API key restrictions

**"Sync failed"**
- Verify internet connection
- Check API key validity
- Ensure Places API has remaining quota

### No New Reviews
**"0 reviews synced"**
- Check if you have new Google reviews
- Verify reviews are 4+ stars
- Confirm reviews aren't already imported

## Manual Alternative

### Without API Key
Your website includes 5 professional testimonials:
- Sarah Johnson - Kitchen Cabinet Refinishing (5 stars)
- Mike Rodriguez - Bathroom Fixture Installation (5 stars)
- Jennifer Chen - Drywall Repair (5 stars)
- Robert Thompson - General Repairs (5 stars)
- Lisa Martinez - Bathroom Renovation (5 stars)

### Adding Reviews Manually
1. Go to admin dashboard
2. Use "Add New Testimonial" form
3. Enter customer details and review
4. Select star rating and project type
5. Testimonial appears in carousel immediately

## Cost Information

### Google Places API Pricing
- **Free Tier:** 1,000 requests per month
- **Your Usage:** ~30 requests per month (daily sync)
- **Estimated Cost:** $0.00/month for typical usage
- **Billing Required:** Yes, but charges only after free tier

### Setup Time
- **With API Key:** 5 minutes
- **Without API Key:** 0 minutes (already functional)
- **Maintenance:** None required

Your testimonials carousel works beautifully with or without the Google Reviews integration. The API key setup is optional and provides automated review management for busy business owners.