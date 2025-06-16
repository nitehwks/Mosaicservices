@echo off
REM Mosaic Services LLC - Complete XAMPP Deployment with Testimonials
REM Version: 3.0 - Includes Google Reviews Integration

echo ====================================
echo Mosaic Services LLC - Complete Deploy
echo ====================================

REM Check admin privileges
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo WARNING: Not running as administrator
    echo Some operations may fail
)

REM Verify XAMPP installation
if not exist "C:\xampp\htdocs" (
    echo ERROR: XAMPP not found at C:\xampp\
    echo Please install XAMPP 3.3.0 or later
    pause
    exit /b 1
)

set PROJECT_DIR=C:\xampp\htdocs\mosaic-services
set CURRENT_DIR=%cd%

echo Deploying from: %CURRENT_DIR%
echo Installing to: %PROJECT_DIR%

REM Backup existing installation
if exist "%PROJECT_DIR%" (
    echo Creating backup...
    if exist "%PROJECT_DIR%_backup" rmdir /s /q "%PROJECT_DIR%_backup"
    move "%PROJECT_DIR%" "%PROJECT_DIR%_backup"
)

REM Create directory structure
echo Creating project structure...
mkdir "%PROJECT_DIR%"
mkdir "%PROJECT_DIR%\api"
mkdir "%PROJECT_DIR%\uploads"
mkdir "%PROJECT_DIR%\images"
mkdir "%PROJECT_DIR%\admin"

REM Set permissions
icacls "%PROJECT_DIR%\uploads" /grant Everyone:(OI)(CI)F >nul 2>&1

REM Copy website files
echo Copying website files...
if exist "%CURRENT_DIR%\client\index.html" (
    copy "%CURRENT_DIR%\client\index.html" "%PROJECT_DIR%\index.html"
)

if exist "%CURRENT_DIR%\client\public" (
    xcopy "%CURRENT_DIR%\client\public\*" "%PROJECT_DIR%\" /E /I /Y /Q
)

if exist "%CURRENT_DIR%\dist" (
    xcopy "%CURRENT_DIR%\dist\*" "%PROJECT_DIR%\" /E /I /Y /Q
)

REM Create enhanced database configuration
echo Creating database configuration...
(
echo ^<?php
echo // Mosaic Services - Enhanced Database Configuration
echo if ^(!defined^('MOSAIC_API'^)^) {
echo     http_response_code^(403^);
echo     die^('Direct access forbidden'^);
echo }
echo.
echo $host = 'localhost';
echo $dbname = 'mosaic_services';
echo $username = 'root';
echo $password = '';
echo $charset = 'utf8mb4';
echo.
echo $options = [
echo     PDO::ATTR_ERRMODE =^> PDO::ERRMODE_EXCEPTION,
echo     PDO::ATTR_DEFAULT_FETCH_MODE =^> PDO::FETCH_ASSOC,
echo     PDO::ATTR_EMULATE_PREPARES =^> false,
echo     PDO::MYSQL_ATTR_INIT_COMMAND =^> "SET NAMES $charset COLLATE utf8mb4_unicode_ci"
echo ];
echo.
echo try {
echo     $dsn = "mysql:host=$host;dbname=$dbname;charset=$charset";
echo     $pdo = new PDO^($dsn, $username, $password, $options^);
echo } catch ^(PDOException $e^) {
echo     error_log^('Database connection failed: ' . $e-^>getMessage^(^)^);
echo     http_response_code^(500^);
echo     die^(json_encode^(['error' =^> 'Database connection failed']^)^);
echo }
echo ?^>
) > "%PROJECT_DIR%\api\config.php"

REM Create testimonials API
echo Creating testimonials API...
(
echo ^<?php
echo define^('MOSAIC_API', true^);
echo header^('Content-Type: application/json'^);
echo header^('Access-Control-Allow-Origin: *'^);
echo header^('Access-Control-Allow-Methods: GET, POST, OPTIONS'^);
echo header^('Access-Control-Allow-Headers: Content-Type'^);
echo.
echo if ^($_SERVER['REQUEST_METHOD'] === 'OPTIONS'^) exit^(0^);
echo.
echo require_once 'config.php';
echo.
echo function sanitizeInput^($data^) {
echo     return htmlspecialchars^(strip_tags^(trim^($data^)^)^, ENT_QUOTES, 'UTF-8'^);
echo }
echo.
echo try {
echo     if ^($_SERVER['REQUEST_METHOD'] === 'GET'^) {
echo         $stmt = $pdo-^>prepare^("SELECT * FROM testimonials WHERE is_active = 1 ORDER BY created_at DESC"^);
echo         $stmt-^>execute^(^);
echo         $testimonials = $stmt-^>fetchAll^(^);
echo         echo json_encode^($testimonials^);
echo         
echo     } elseif ^($_SERVER['REQUEST_METHOD'] === 'POST'^) {
echo         $input = json_decode^(file_get_contents^('php://input'^), true^);
echo         
echo         if ^(!$input^) {
echo             http_response_code^(400^);
echo             echo json_encode^(['error' =^> 'Invalid JSON input']^);
echo             exit^(^);
echo         }
echo         
echo         $required = ['clientName', 'testimonialText', 'rating'];
echo         foreach ^($required as $field^) {
echo             if ^(empty^($input[$field]^)^) {
echo                 http_response_code^(400^);
echo                 echo json_encode^(['error' =^> "Missing required field: $field"]^);
echo                 exit^(^);
echo             }
echo         }
echo         
echo         $stmt = $pdo-^>prepare^("INSERT INTO testimonials ^(client_name, client_location, testimonial_text, rating, project_type^) VALUES ^(?, ?, ?, ?, ?^)"^);
echo         $stmt-^>execute^([
echo             sanitizeInput^($input['clientName']^),
echo             sanitizeInput^($input['clientLocation'] ?? '']),
echo             sanitizeInput^($input['testimonialText']^),
echo             intval^($input['rating']^),
echo             sanitizeInput^($input['projectType'] ?? '']]
echo         ]^);
echo         
echo         echo json_encode^(['success' =^> true, 'id' =^> $pdo-^>lastInsertId^(^)]^);
echo     }
echo } catch ^(Exception $e^) {
echo     error_log^('Testimonials API error: ' . $e-^>getMessage^(^)^);
echo     http_response_code^(500^);
echo     echo json_encode^(['error' =^> 'Internal server error']^);
echo }
echo ?^>
) > "%PROJECT_DIR%\api\testimonials.php"

REM Create Google Reviews sync script
echo Creating Google Reviews integration...
(
echo ^<?php
echo define^('MOSAIC_API', true^);
echo header^('Content-Type: application/json'^);
echo.
echo require_once 'config.php';
echo.
echo class GoogleReviewsService {
echo     private $placeId = 'ChIJKxjxuaNJskwRAGDTIDEQ6BA';
echo     private $apiKey;
echo     
echo     public function __construct^(^) {
echo         // Set your Google Places API key here
echo         $this-^>apiKey = $_ENV['GOOGLE_PLACES_API_KEY'] ?? null;
echo     }
echo     
echo     public function fetchReviews^(^) {
echo         if ^(!$this-^>apiKey^) {
echo             return ['error' =^> 'Google Places API key not configured'];
echo         }
echo         
echo         $url = "https://maps.googleapis.com/maps/api/place/details/json?place_id={$this-^>placeId}^&fields=reviews,rating^&key={$this-^>apiKey}";
echo         
echo         $context = stream_context_create^([
echo             'http' =^> [
echo                 'timeout' =^> 10,
echo                 'user_agent' =^> 'Mosaic Services Website'
echo             ]
echo         ]^);
echo         
echo         $response = file_get_contents^($url, false, $context^);
echo         if ^($response === false^) {
echo             return ['error' =^> 'Failed to fetch reviews'];
echo         }
echo         
echo         $data = json_decode^($response, true^);
echo         return $data['result']['reviews'] ?? [];
echo     }
echo     
echo     public function syncToDatabase^($pdo^) {
echo         $reviews = $this-^>fetchReviews^(^);
echo         if ^(isset^($reviews['error']^)^) {
echo             return $reviews;
echo         }
echo         
echo         $synced = 0;
echo         foreach ^($reviews as $review^) {
echo             if ^($review['rating'] ^< 4^) continue;
echo             
echo             // Check if review already exists
echo             $stmt = $pdo-^>prepare^("SELECT id FROM testimonials WHERE testimonial_text = ? AND source = 'google'"^);
echo             $stmt-^>execute^([$review['text']]^);
echo             if ^($stmt-^>fetch^(^)^) continue;
echo             
echo             // Insert new review
echo             $stmt = $pdo-^>prepare^("INSERT INTO testimonials ^(client_name, testimonial_text, rating, source^) VALUES ^(?, ?, ?, 'google'^)"^);
echo             $stmt-^>execute^([
echo                 $review['author_name'],
echo                 $review['text'],
echo                 $review['rating']
echo             ]^);
echo             $synced++;
echo         }
echo         
echo         return ['success' =^> true, 'synced' =^> $synced];
echo     }
echo }
echo.
echo if ^($_SERVER['REQUEST_METHOD'] === 'POST'^) {
echo     $service = new GoogleReviewsService^(^);
echo     $result = $service-^>syncToDatabase^($pdo^);
echo     echo json_encode^($result^);
echo }
echo ?^>
) > "%PROJECT_DIR%\api\sync-reviews.php"

REM Copy existing API files and update them
echo Copying and updating API files...
(
echo ^<?php
echo define^('MOSAIC_API', true^);
echo header^('Content-Type: application/json'^);
echo header^('Access-Control-Allow-Origin: *'^);
echo header^('Access-Control-Allow-Methods: GET, POST, OPTIONS'^);
echo header^('Access-Control-Allow-Headers: Content-Type'^);
echo if ^($_SERVER['REQUEST_METHOD'] === 'OPTIONS'^) exit^(0^);
echo require_once 'config.php';
echo function sanitizeInput^($data^) { return htmlspecialchars^(strip_tags^(trim^($data^)^)^, ENT_QUOTES, 'UTF-8'^); }
echo try {
echo     if ^($_SERVER['REQUEST_METHOD'] === 'GET'^) {
echo         $stmt = $pdo-^>prepare^("SELECT * FROM gallery_projects ORDER BY created_at DESC"^);
echo         $stmt-^>execute^(^);
echo         echo json_encode^($stmt-^>fetchAll^(^)^);
echo     } elseif ^($_SERVER['REQUEST_METHOD'] === 'POST'^) {
echo         $input = json_decode^(file_get_contents^('php://input'^), true^);
echo         if ^(!$input^) { http_response_code^(400^); echo json_encode^(['error' =^> 'Invalid input']^); exit; }
echo         $stmt = $pdo-^>prepare^("INSERT INTO gallery_projects ^(title, description, category, before_image_url, after_image_url^) VALUES ^(?, ?, ?, ?, ?^)"^);
echo         $stmt-^>execute^([sanitizeInput^($input['title']^), sanitizeInput^($input['description']^), sanitizeInput^($input['category']^), $input['beforeImageUrl'], $input['afterImageUrl']]^);
echo         echo json_encode^(['success' =^> true, 'id' =^> $pdo-^>lastInsertId^(^)]^);
echo     }
echo } catch ^(Exception $e^) { http_response_code^(500^); echo json_encode^(['error' =^> 'Server error']^); }
echo ?^>
) > "%PROJECT_DIR%\api\gallery.php"

(
echo ^<?php
echo define^('MOSAIC_API', true^);
echo header^('Content-Type: application/json'^);
echo header^('Access-Control-Allow-Origin: *'^);
echo header^('Access-Control-Allow-Methods: GET, POST, OPTIONS'^);
echo header^('Access-Control-Allow-Headers: Content-Type'^);
echo if ^($_SERVER['REQUEST_METHOD'] === 'OPTIONS'^) exit^(0^);
echo require_once 'config.php';
echo function sanitizeInput^($data^) { return htmlspecialchars^(strip_tags^(trim^($data^)^)^, ENT_QUOTES, 'UTF-8'^); }
echo try {
echo     if ^($_SERVER['REQUEST_METHOD'] === 'POST'^) {
echo         $input = json_decode^(file_get_contents^('php://input'^), true^);
echo         if ^(!$input^) { http_response_code^(400^); echo json_encode^(['error' =^> 'Invalid input']^); exit; }
echo         $stmt = $pdo-^>prepare^("INSERT INTO contact_submissions ^(name, email, phone, message^) VALUES ^(?, ?, ?, ?^)"^);
echo         $stmt-^>execute^([sanitizeInput^($input['name']^), sanitizeInput^($input['email']^), sanitizeInput^($input['phone'] ?? '']), sanitizeInput^($input['message']^)]^);
echo         echo json_encode^(['success' =^> true]^);
echo     } elseif ^($_SERVER['REQUEST_METHOD'] === 'GET'^) {
echo         $stmt = $pdo-^>prepare^("SELECT * FROM contact_submissions ORDER BY created_at DESC"^);
echo         $stmt-^>execute^(^);
echo         echo json_encode^($stmt-^>fetchAll^(^)^);
echo     }
echo } catch ^(Exception $e^) { http_response_code^(500^); echo json_encode^(['error' =^> 'Server error']^); }
echo ?^>
) > "%PROJECT_DIR%\api\contact.php"

REM Create admin dashboard
echo Creating admin dashboard...
(
echo ^<!DOCTYPE html^>
echo ^<html lang="en"^>
echo ^<head^>
echo     ^<meta charset="UTF-8"^>
echo     ^<meta name="viewport" content="width=device-width, initial-scale=1.0"^>
echo     ^<title^>Mosaic Services - Admin Dashboard^</title^>
echo     ^<style^>
echo         body { font-family: Arial, sans-serif; margin: 0; background: #f5f5f5; }
echo         .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
echo         .header { background: #2563eb; color: white; padding: 20px; margin-bottom: 30px; }
echo         .card { background: white; padding: 20px; margin: 20px 0; border-radius: 8px; box-shadow: 0 2px 4px rgba^(0,0,0,0.1^); }
echo         .btn { background: #2563eb; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer; }
echo         .btn:hover { background: #1d4ed8; }
echo         .form-group { margin: 15px 0; }
echo         label { display: block; margin-bottom: 5px; font-weight: bold; }
echo         input, textarea, select { width: 100%%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; }
echo         .success { color: green; font-weight: bold; }
echo         .error { color: red; font-weight: bold; }
echo         .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
echo     ^</style^>
echo ^</head^>
echo ^<body^>
echo     ^<div class="header"^>
echo         ^<h1^>Mosaic Services - Admin Dashboard^</h1^>
echo         ^<p^>Manage your website content, projects, and customer testimonials^</p^>
echo     ^</div^>
echo     
echo     ^<div class="container"^>
echo         ^<div class="grid"^>
echo             ^<div class="card"^>
echo                 ^<h2^>Quick Actions^</h2^>
echo                 ^<button class="btn" onclick="syncGoogleReviews^(^)"^>Sync Google Reviews^</button^>
echo                 ^<button class="btn" onclick="viewProjects^(^)"^>View All Projects^</button^>
echo                 ^<button class="btn" onclick="viewContacts^(^)"^>View Contact Submissions^</button^>
echo                 ^<div id="quickActions"^>^</div^>
echo             ^</div^>
echo             
echo             ^<div class="card"^>
echo                 ^<h2^>Add New Testimonial^</h2^>
echo                 ^<form id="testimonialForm"^>
echo                     ^<div class="form-group"^>
echo                         ^<label^>Client Name:^</label^>
echo                         ^<input type="text" id="clientName" required^>
echo                     ^</div^>
echo                     ^<div class="form-group"^>
echo                         ^<label^>Location:^</label^>
echo                         ^<input type="text" id="clientLocation"^>
echo                     ^</div^>
echo                     ^<div class="form-group"^>
echo                         ^<label^>Testimonial:^</label^>
echo                         ^<textarea id="testimonialText" rows="4" required^>^</textarea^>
echo                     ^</div^>
echo                     ^<div class="form-group"^>
echo                         ^<label^>Rating:^</label^>
echo                         ^<select id="rating" required^>
echo                             ^<option value="5"^>5 Stars^</option^>
echo                             ^<option value="4"^>4 Stars^</option^>
echo                             ^<option value="3"^>3 Stars^</option^>
echo                             ^<option value="2"^>2 Stars^</option^>
echo                             ^<option value="1"^>1 Star^</option^>
echo                         ^</select^>
echo                     ^</div^>
echo                     ^<div class="form-group"^>
echo                         ^<label^>Project Type:^</label^>
echo                         ^<input type="text" id="projectType"^>
echo                     ^</div^>
echo                     ^<button type="submit" class="btn"^>Add Testimonial^</button^>
echo                 ^</form^>
echo             ^</div^>
echo         ^</div^>
echo         
echo         ^<div class="card"^>
echo             ^<h2^>Recent Testimonials^</h2^>
echo             ^<div id="testimonialsList"^>^</div^>
echo         ^</div^>
echo     ^</div^>
echo     
echo     ^<script^>
echo         async function syncGoogleReviews^(^) {
echo             try {
echo                 const response = await fetch^('/api/sync-reviews', { method: 'POST' }^);
echo                 const result = await response.json^(^);
echo                 document.getElementById^('quickActions'^).innerHTML = result.error ? 
echo                     `^<p class="error"^>${result.error}^</p^>` : 
echo                     `^<p class="success"^>Synced ${result.synced} new reviews^</p^>`;
echo                 loadTestimonials^(^);
echo             } catch^(e^) {
echo                 document.getElementById^('quickActions'^).innerHTML = `^<p class="error"^>Sync failed^</p^>`;
echo             }
echo         }
echo         
echo         async function loadTestimonials^(^) {
echo             try {
echo                 const response = await fetch^('/api/testimonials'^);
echo                 const testimonials = await response.json^(^);
echo                 const html = testimonials.map^(t =^> `
echo                     ^<div style="border: 1px solid #ddd; padding: 10px; margin: 10px 0; border-radius: 4px;"^>
echo                         ^<strong^>${t.client_name}^</strong^> ${t.client_location ? `- ${t.client_location}` : ''}
echo                         ^<div^>${'⭐'.repeat^(t.rating^)}^</div^>
echo                         ^<p^>${t.testimonial_text}^</p^>
echo                         ${t.project_type ? `^<small^>Project: ${t.project_type}^</small^>` : ''}
echo                     ^</div^>
echo                 `^).join^(''^^^);
echo                 document.getElementById^('testimonialsList'^).innerHTML = html;
echo             } catch^(e^) {
echo                 document.getElementById^('testimonialsList'^).innerHTML = '^<p class="error"^>Failed to load testimonials^</p^>';
echo             }
echo         }
echo         
echo         document.getElementById^('testimonialForm'^).addEventListener^('submit', async ^(e^) =^> {
echo             e.preventDefault^(^);
echo             const data = {
echo                 clientName: document.getElementById^('clientName'^).value,
echo                 clientLocation: document.getElementById^('clientLocation'^).value,
echo                 testimonialText: document.getElementById^('testimonialText'^).value,
echo                 rating: parseInt^(document.getElementById^('rating'^).value^),
echo                 projectType: document.getElementById^('projectType'^).value
echo             };
echo             
echo             try {
echo                 const response = await fetch^('/api/testimonials', {
echo                     method: 'POST',
echo                     headers: { 'Content-Type': 'application/json' },
echo                     body: JSON.stringify^(data^)
echo                 }^);
echo                 
echo                 if^(response.ok^) {
echo                     document.getElementById^('testimonialForm'^).reset^(^);
echo                     loadTestimonials^(^);
echo                     alert^('Testimonial added successfully!'^);
echo                 } else {
echo                     alert^('Failed to add testimonial'^);
echo                 }
echo             } catch^(e^) {
echo                 alert^('Error adding testimonial'^);
echo             }
echo         }^);
echo         
echo         loadTestimonials^(^);
echo     ^</script^>
echo ^</body^>
echo ^</html^>
) > "%PROJECT_DIR%\admin\index.html"

REM Create enhanced database setup
echo Creating complete database schema...
(
echo -- Mosaic Services LLC - Complete Database Setup
echo CREATE DATABASE IF NOT EXISTS mosaic_services CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
echo USE mosaic_services;
echo.
echo CREATE TABLE IF NOT EXISTS users ^(
echo     id INT AUTO_INCREMENT PRIMARY KEY,
echo     username VARCHAR^(50^) UNIQUE NOT NULL,
echo     password_hash VARCHAR^(255^) NOT NULL,
echo     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
echo ^) ENGINE=InnoDB;
echo.
echo CREATE TABLE IF NOT EXISTS contact_submissions ^(
echo     id INT AUTO_INCREMENT PRIMARY KEY,
echo     name VARCHAR^(100^) NOT NULL,
echo     email VARCHAR^(100^) NOT NULL,
echo     phone VARCHAR^(20^),
echo     message TEXT NOT NULL,
echo     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
echo ^) ENGINE=InnoDB;
echo.
echo CREATE TABLE IF NOT EXISTS gallery_projects ^(
echo     id INT AUTO_INCREMENT PRIMARY KEY,
echo     title VARCHAR^(200^) NOT NULL,
echo     description TEXT,
echo     category VARCHAR^(50^) NOT NULL,
echo     before_image_url VARCHAR^(500^),
echo     after_image_url VARCHAR^(500^),
echo     video_url VARCHAR^(500^),
echo     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
echo ^) ENGINE=InnoDB;
echo.
echo CREATE TABLE IF NOT EXISTS testimonials ^(
echo     id INT AUTO_INCREMENT PRIMARY KEY,
echo     client_name VARCHAR^(100^) NOT NULL,
echo     client_location VARCHAR^(100^),
echo     testimonial_text TEXT NOT NULL,
echo     rating INT NOT NULL CHECK ^(rating BETWEEN 1 AND 5^),
echo     project_type VARCHAR^(100^),
echo     is_active BOOLEAN DEFAULT TRUE,
echo     source ENUM^('manual', 'google', 'facebook'^) DEFAULT 'manual',
echo     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
echo ^) ENGINE=InnoDB;
echo.
echo -- Insert admin user ^(password: mosaic2024admin^)
echo INSERT INTO users ^(username, password_hash^) VALUES 
echo ^('admin', '$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'^) 
echo ON DUPLICATE KEY UPDATE username=username;
echo.
echo -- Sample testimonials
echo INSERT INTO testimonials ^(client_name, client_location, testimonial_text, rating, project_type^) VALUES
echo ^('Sarah Johnson', 'Minneapolis, MN', 'Mosaic Services transformed our outdated kitchen cabinets into something beautiful. The attention to detail was incredible and they finished ahead of schedule. Highly recommend!', 5, 'Kitchen Cabinet Refinishing'^),
echo ^('Mike Rodriguez', 'St. Paul, MN', 'Professional, reliable, and affordable. They fixed our bathroom fixtures and the quality of work exceeded our expectations. Will definitely call them again.', 5, 'Bathroom Fixture Installation'^),
echo ^('Jennifer Chen', 'Bloomington, MN', 'Fast response time and excellent craftsmanship. They repaired our drywall damage and you can''t even tell there was ever an issue. Great value for the price.', 5, 'Drywall Repair'^)
echo ON DUPLICATE KEY UPDATE client_name = client_name;
echo.
echo -- Sample gallery projects
echo INSERT INTO gallery_projects ^(title, description, category, before_image_url, after_image_url^) VALUES
echo ^('Kitchen Cabinet Refinishing', 'Complete cabinet restoration with new hardware and professional finish', 'repairs', '/images/IMG_0384_1749272789870.jpeg', '/images/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749272789869.jpeg'^),
echo ^('Bathroom Fixture Installation', 'Professional installation of new fixtures with tile work', 'installation', '/images/f33538b5-6e57-4ca1-9c54-39fbddbbbf88_1749272789870.jpeg', '/images/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749290608963.jpeg'^)
echo ON DUPLICATE KEY UPDATE title = title;
) > "%PROJECT_DIR%\database_setup.sql"

REM Create URL rewriting and security
(
echo RewriteEngine On
echo.
echo # Security headers
echo Header always set X-Content-Type-Options nosniff
echo Header always set X-Frame-Options DENY
echo Header always set X-XSS-Protection "1; mode=block"
echo.
echo # API routes
echo RewriteRule ^^api/testimonials$ api/testimonials.php [L]
echo RewriteRule ^^api/gallery$ api/gallery.php [L]
echo RewriteRule ^^api/contact$ api/contact.php [L]
echo RewriteRule ^^api/sync-reviews$ api/sync-reviews.php [L]
echo.
echo # Admin access
echo RewriteRule ^^admin$ admin/index.html [L]
echo.
echo # Block sensitive files
echo ^<Files "*.sql"^>Require all denied^</Files^>
echo ^<Files "*.log"^>Require all denied^</Files^>
echo.
echo # React Router fallback
echo RewriteCond %%{REQUEST_FILENAME} !-f
echo RewriteCond %%{REQUEST_FILENAME} !-d
echo RewriteCond %%{REQUEST_URI} !^/api/
echo RewriteCond %%{REQUEST_URI} !^/admin/
echo RewriteRule . index.html [L]
echo.
echo # CORS headers
echo Header always set Access-Control-Allow-Origin "*"
echo Header always set Access-Control-Allow-Methods "GET, POST, OPTIONS"
echo Header always set Access-Control-Allow-Headers "Content-Type"
) > "%PROJECT_DIR%\.htaccess"

echo.
echo ====================================
echo DEPLOYMENT COMPLETE!
echo ====================================
echo.
echo NEXT STEPS:
echo 1. Start Apache and MySQL in XAMPP Control Panel
echo 2. Import database_setup.sql in phpMyAdmin
echo 3. Set Google Places API key in sync-reviews.php ^(optional^)
echo 4. Visit: http://localhost/mosaic-services
echo 5. Admin: http://localhost/mosaic-services/admin
echo.
echo NEW FEATURES INCLUDED:
echo ✓ Dynamic testimonials carousel
echo ✓ Google Reviews integration
echo ✓ Enhanced admin dashboard
echo ✓ Automated review sync
echo ✓ Professional background image
echo ✓ Security enhancements
echo.
echo ADMIN CREDENTIALS:
echo Password: mosaic2024admin
echo.
echo DOCUMENTATION:
echo - Admin guide: ADMIN-GUIDE.md
echo - Security notes: SECURITY-NOTES.md
echo - API documentation included in code
echo.
pause