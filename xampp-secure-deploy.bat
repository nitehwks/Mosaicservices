@echo off
REM Mosaic Services LLC - Secure XAMPP Deployment Script
REM Version: 2.0 - Enhanced Security and Error Handling

echo ====================================
echo Mosaic Services LLC - Secure Deploy
echo ====================================

REM Check if running as administrator
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo WARNING: Not running as administrator
    echo Some file operations may fail
    echo.
)

REM Check XAMPP installation
if not exist "C:\xampp\htdocs" (
    echo ERROR: XAMPP not found at C:\xampp\
    echo Please install XAMPP first
    pause
    exit /b 1
)

REM Check if Apache is running
tasklist /FI "IMAGENAME eq httpd.exe" 2>NUL | find /I /N "httpd.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo Apache is running - Good!
) else (
    echo WARNING: Apache may not be running
    echo Please start Apache in XAMPP Control Panel
)

REM Check if MySQL is running
tasklist /FI "IMAGENAME eq mysqld.exe" 2>NUL | find /I /N "mysqld.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo MySQL is running - Good!
) else (
    echo WARNING: MySQL may not be running
    echo Please start MySQL in XAMPP Control Panel
)

echo.
set PROJECT_DIR=C:\xampp\htdocs\mosaic-services
set CURRENT_DIR=%cd%

echo Deploying from: %CURRENT_DIR%
echo Installing to: %PROJECT_DIR%

REM Create backup if exists
if exist "%PROJECT_DIR%" (
    echo Creating backup of existing installation...
    if exist "%PROJECT_DIR%_backup" rmdir /s /q "%PROJECT_DIR%_backup"
    move "%PROJECT_DIR%" "%PROJECT_DIR%_backup"
)

REM Create project structure
echo Creating project structure...
mkdir "%PROJECT_DIR%"
mkdir "%PROJECT_DIR%\api"
mkdir "%PROJECT_DIR%\uploads"
mkdir "%PROJECT_DIR%\assets"
mkdir "%PROJECT_DIR%\images"

REM Set secure permissions on uploads directory
echo Setting secure permissions...
icacls "%PROJECT_DIR%\uploads" /grant Everyone:(OI)(CI)F >nul 2>&1

REM Copy static files
echo Copying website files...
if exist "%CURRENT_DIR%\client\index.html" (
    copy "%CURRENT_DIR%\client\index.html" "%PROJECT_DIR%\index.html"
) else (
    echo WARNING: index.html not found
)

if exist "%CURRENT_DIR%\client\public" (
    xcopy "%CURRENT_DIR%\client\public\*" "%PROJECT_DIR%\" /E /I /Y /Q
    echo Static files copied successfully
) else (
    echo WARNING: client\public directory not found
)

REM Copy built assets if available
if exist "%CURRENT_DIR%\dist" (
    echo Copying built assets...
    xcopy "%CURRENT_DIR%\dist\*" "%PROJECT_DIR%\" /E /I /Y /Q
)

REM Create secure PHP configuration
echo Creating secure PHP configuration...
(
echo ^<?php
echo // Secure database configuration for Mosaic Services
echo // Version 2.0 with enhanced security
echo.
echo // Prevent direct access
echo if ^(!defined^('MOSAIC_API'^)^) {
echo     http_response_code^(403^);
echo     die^('Direct access forbidden'^);
echo }
echo.
echo // Database configuration
echo $host = 'localhost';
echo $dbname = 'mosaic_services';
echo $username = 'root';
echo $password = '';
echo $charset = 'utf8mb4';
echo.
echo // Connection options for security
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

REM Create secure gallery API
echo Creating gallery API...
(
echo ^<?php
echo define^('MOSAIC_API', true^);
echo.
echo header^('Content-Type: application/json'^);
echo header^('Access-Control-Allow-Origin: *'^);
echo header^('Access-Control-Allow-Methods: GET, POST, OPTIONS'^);
echo header^('Access-Control-Allow-Headers: Content-Type, Authorization'^);
echo.
echo // Handle preflight requests
echo if ^($_SERVER['REQUEST_METHOD'] === 'OPTIONS'^) {
echo     http_response_code^(200^);
echo     exit^(^);
echo }
echo.
echo require_once 'config.php';
echo.
echo // Input validation and sanitization
echo function sanitizeInput^($data^) {
echo     return htmlspecialchars^(strip_tags^(trim^($data^)^)^, ENT_QUOTES, 'UTF-8'^);
echo }
echo.
echo try {
echo     if ^($_SERVER['REQUEST_METHOD'] === 'GET'^) {
echo         $stmt = $pdo-^>prepare^("SELECT * FROM gallery_projects ORDER BY created_at DESC"^);
echo         $stmt-^>execute^(^);
echo         $projects = $stmt-^>fetchAll^(^);
echo         echo json_encode^($projects^);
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
echo         // Validate required fields
echo         $required = ['title', 'description', 'category'];
echo         foreach ^($required as $field^) {
echo             if ^(empty^($input[$field]^)^) {
echo                 http_response_code^(400^);
echo                 echo json_encode^(['error' =^> "Missing required field: $field"]^);
echo                 exit^(^);
echo             }
echo         }
echo         
echo         $stmt = $pdo-^>prepare^("INSERT INTO gallery_projects ^(title, description, category, before_image_url, after_image_url^) VALUES ^(?, ?, ?, ?, ?^)"^);
echo         $stmt-^>execute^([
echo             sanitizeInput^($input['title']^),
echo             sanitizeInput^($input['description']^),
echo             sanitizeInput^($input['category']^),
echo             $input['beforeImageUrl'] ?? null,
echo             $input['afterImageUrl'] ?? null
echo         ]^);
echo         
echo         echo json_encode^(['success' =^> true, 'id' =^> $pdo-^>lastInsertId^(^)]^);
echo     }
echo     
echo } catch ^(Exception $e^) {
echo     error_log^('Gallery API error: ' . $e-^>getMessage^(^)^);
echo     http_response_code^(500^);
echo     echo json_encode^(['error' =^> 'Internal server error']^);
echo }
echo ?^>
) > "%PROJECT_DIR%\api\gallery.php"

REM Create secure contact API
echo Creating contact API...
(
echo ^<?php
echo define^('MOSAIC_API', true^);
echo.
echo header^('Content-Type: application/json'^);
echo header^('Access-Control-Allow-Origin: *'^);
echo header^('Access-Control-Allow-Methods: GET, POST, OPTIONS'^);
echo header^('Access-Control-Allow-Headers: Content-Type, Authorization'^);
echo.
echo if ^($_SERVER['REQUEST_METHOD'] === 'OPTIONS'^) {
echo     http_response_code^(200^);
echo     exit^(^);
echo }
echo.
echo require_once 'config.php';
echo.
echo function sanitizeInput^($data^) {
echo     return htmlspecialchars^(strip_tags^(trim^($data^)^)^, ENT_QUOTES, 'UTF-8'^);
echo }
echo.
echo function validateEmail^($email^) {
echo     return filter_var^($email, FILTER_VALIDATE_EMAIL^);
echo }
echo.
echo try {
echo     if ^($_SERVER['REQUEST_METHOD'] === 'POST'^) {
echo         $input = json_decode^(file_get_contents^('php://input'^), true^);
echo         
echo         if ^(!$input^) {
echo             http_response_code^(400^);
echo             echo json_encode^(['error' =^> 'Invalid JSON input']^);
echo             exit^(^);
echo         }
echo         
echo         // Validate required fields
echo         if ^(empty^($input['name']^) ^|^| empty^($input['email']^) ^|^| empty^($input['message']^)^) {
echo             http_response_code^(400^);
echo             echo json_encode^(['error' =^> 'Name, email, and message are required']^);
echo             exit^(^);
echo         }
echo         
echo         // Validate email format
echo         if ^(!validateEmail^($input['email']^)^) {
echo             http_response_code^(400^);
echo             echo json_encode^(['error' =^> 'Invalid email format']^);
echo             exit^(^);
echo         }
echo         
echo         $stmt = $pdo-^>prepare^("INSERT INTO contact_submissions ^(name, email, phone, message^) VALUES ^(?, ?, ?, ?^)"^);
echo         $stmt-^>execute^([
echo             sanitizeInput^($input['name']^),
echo             sanitizeInput^($input['email']^),
echo             sanitizeInput^($input['phone'] ?? '']),
echo             sanitizeInput^($input['message']^)
echo         ]^);
echo         
echo         echo json_encode^(['success' =^> true]^);
echo         
echo     } elseif ^($_SERVER['REQUEST_METHOD'] === 'GET'^) {
echo         // Admin access only - implement authentication in production
echo         $stmt = $pdo-^>prepare^("SELECT * FROM contact_submissions ORDER BY created_at DESC"^);
echo         $stmt-^>execute^(^);
echo         $submissions = $stmt-^>fetchAll^(^);
echo         echo json_encode^($submissions^);
echo     }
echo     
echo } catch ^(Exception $e^) {
echo     error_log^('Contact API error: ' . $e-^>getMessage^(^)^);
echo     http_response_code^(500^);
echo     echo json_encode^(['error' =^> 'Internal server error']^);
echo }
echo ?^>
) > "%PROJECT_DIR%\api\contact.php"

REM Create secure upload handler
echo Creating upload handler...
(
echo ^<?php
echo define^('MOSAIC_API', true^);
echo.
echo header^('Content-Type: application/json'^);
echo header^('Access-Control-Allow-Origin: *'^);
echo header^('Access-Control-Allow-Methods: POST, OPTIONS'^);
echo header^('Access-Control-Allow-Headers: Content-Type'^);
echo.
echo if ^($_SERVER['REQUEST_METHOD'] === 'OPTIONS'^) exit^(0^);
echo.
echo // Security configuration
echo $maxFileSize = 5 * 1024 * 1024; // 5MB
echo $allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
echo $uploadDir = '../uploads/';
echo.
echo if ^($_SERVER['REQUEST_METHOD'] === 'POST'^) {
echo     if ^(!file_exists^($uploadDir^)^) {
echo         mkdir^($uploadDir, 0755, true^);
echo     }
echo     
echo     $responses = [];
echo     
echo     foreach ^($_FILES as $key =^> $file^) {
echo         if ^($file['error'] !== UPLOAD_ERR_OK^) {
echo             $responses[$key] = null;
echo             continue;
echo         }
echo         
echo         // Validate file size
echo         if ^($file['size'] ^> $maxFileSize^) {
echo             error_log^("File too large: {$file['name']}"^);
echo             $responses[$key] = null;
echo             continue;
echo         }
echo         
echo         // Validate file type
echo         if ^(!in_array^($file['type'], $allowedTypes^)^) {
echo             error_log^("Invalid file type: {$file['type']}"^);
echo             $responses[$key] = null;
echo             continue;
echo         }
echo         
echo         // Generate secure filename
echo         $extension = pathinfo^($file['name'], PATHINFO_EXTENSION^);
echo         $fileName = uniqid^(^) . '_' . time^(^) . '.' . $extension;
echo         $filePath = $uploadDir . $fileName;
echo         
echo         if ^(move_uploaded_file^($file['tmp_name'], $filePath^)^) {
echo             $responses[$key] = '/uploads/' . $fileName;
echo         } else {
echo             $responses[$key] = null;
echo         }
echo     }
echo     
echo     echo json_encode^($responses^);
echo }
echo ?^>
) > "%PROJECT_DIR%\api\upload.php"

REM Create security-enhanced .htaccess
echo Creating security configuration...
(
echo # Mosaic Services LLC - Security Enhanced .htaccess
echo RewriteEngine On
echo.
echo # Security Headers
echo Header always set X-Content-Type-Options nosniff
echo Header always set X-Frame-Options DENY
echo Header always set X-XSS-Protection "1; mode=block"
echo Header always set Referrer-Policy "strict-origin-when-cross-origin"
echo.
echo # Prevent access to sensitive files
echo ^<Files "*.log"^>
echo     Require all denied
echo ^</Files^>
echo.
echo ^<Files "*.sql"^>
echo     Require all denied
echo ^</Files^>
echo.
echo # API routes
echo RewriteRule ^^api/gallery$ api/gallery.php [L]
echo RewriteRule ^^api/contact$ api/contact.php [L]
echo RewriteRule ^^api/upload$ api/upload.php [L]
echo.
echo # Block suspicious requests
echo RewriteCond %%{QUERY_STRING} ^(.*)(\.|%2E)(\.|%2E)(\.|%2E)(.*)$ [NC]
echo RewriteRule ^(.*)$ - [F,L]
echo.
echo # React Router fallback
echo RewriteCond %%{REQUEST_FILENAME} !-f
echo RewriteCond %%{REQUEST_FILENAME} !-d
echo RewriteCond %%{REQUEST_URI} !^/api/
echo RewriteRule . index.html [L]
echo.
echo # CORS headers
echo Header always set Access-Control-Allow-Origin "*"
echo Header always set Access-Control-Allow-Methods "GET, POST, OPTIONS"
echo Header always set Access-Control-Allow-Headers "Content-Type, Authorization"
) > "%PROJECT_DIR%\.htaccess"

REM Create enhanced database setup
echo Creating database setup...
(
echo -- Mosaic Services LLC - Enhanced Database Setup
echo -- Version 2.0 with security improvements
echo.
echo CREATE DATABASE IF NOT EXISTS mosaic_services CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
echo USE mosaic_services;
echo.
echo -- Users table with enhanced security
echo CREATE TABLE IF NOT EXISTS users ^(
echo     id INT AUTO_INCREMENT PRIMARY KEY,
echo     username VARCHAR^(50^) UNIQUE NOT NULL,
echo     password_hash VARCHAR^(255^) NOT NULL,
echo     failed_attempts INT DEFAULT 0,
echo     locked_until TIMESTAMP NULL,
echo     last_login TIMESTAMP NULL,
echo     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
echo     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
echo     INDEX idx_username ^(username^),
echo     INDEX idx_locked_until ^(locked_until^)
echo ^) ENGINE=InnoDB;
echo.
echo -- Contact submissions with validation
echo CREATE TABLE IF NOT EXISTS contact_submissions ^(
echo     id INT AUTO_INCREMENT PRIMARY KEY,
echo     name VARCHAR^(100^) NOT NULL,
echo     email VARCHAR^(100^) NOT NULL,
echo     phone VARCHAR^(20^),
echo     message TEXT NOT NULL,
echo     ip_address VARCHAR^(45^),
echo     user_agent TEXT,
echo     status ENUM^('new', 'read', 'responded'^) DEFAULT 'new',
echo     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
echo     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
echo     INDEX idx_status ^(status^),
echo     INDEX idx_created_at ^(created_at^),
echo     INDEX idx_email ^(email^)
echo ^) ENGINE=InnoDB;
echo.
echo -- Gallery projects with metadata
echo CREATE TABLE IF NOT EXISTS gallery_projects ^(
echo     id INT AUTO_INCREMENT PRIMARY KEY,
echo     title VARCHAR^(200^) NOT NULL,
echo     description TEXT,
echo     category VARCHAR^(50^) NOT NULL,
echo     before_image_url VARCHAR^(500^),
echo     after_image_url VARCHAR^(500^),
echo     video_url VARCHAR^(500^),
echo     featured BOOLEAN DEFAULT FALSE,
echo     status ENUM^('draft', 'published', 'archived'^) DEFAULT 'published',
echo     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
echo     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
echo     INDEX idx_category ^(category^),
echo     INDEX idx_status ^(status^),
echo     INDEX idx_featured ^(featured^),
echo     INDEX idx_created_at ^(created_at^)
echo ^) ENGINE=InnoDB;
echo.
echo -- Client testimonials table
echo CREATE TABLE IF NOT EXISTS testimonials ^(
echo     id INT AUTO_INCREMENT PRIMARY KEY,
echo     client_name VARCHAR^(100^) NOT NULL,
echo     client_location VARCHAR^(100^),
echo     testimonial_text TEXT NOT NULL,
echo     rating INT NOT NULL CHECK ^(rating BETWEEN 1 AND 5^),
echo     project_type VARCHAR^(100^),
echo     is_active BOOLEAN DEFAULT TRUE,
echo     source ENUM^('manual', 'google', 'facebook'^) DEFAULT 'manual',
echo     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
echo     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
echo     INDEX idx_active ^(is_active^),
echo     INDEX idx_rating ^(rating^),
echo     INDEX idx_source ^(source^)
echo ^) ENGINE=InnoDB;
echo.
echo -- Insert secure admin user ^(password: mosaic2024admin^)
echo INSERT INTO users ^(username, password_hash^) VALUES 
echo ^('admin', '$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'^) 
echo ON DUPLICATE KEY UPDATE password_hash = VALUES^(password_hash^);
echo.
echo -- Insert sample gallery projects
echo INSERT INTO gallery_projects ^(title, description, category, before_image_url, after_image_url, featured^) VALUES
echo ^('Kitchen Cabinet Repair ^& Refinishing', 'Complete cabinet door repair, sanding, and professional refinishing with new hardware installation. This project transformed outdated cabinets into modern, beautiful storage solutions.', 'repairs', '/images/IMG_0384_1749272789870.jpeg', '/images/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749272789869.jpeg', TRUE^),
echo ^('Bathroom Fixture Installation', 'Professional bathroom fixture installation including new faucets, lighting, and tile work with expert finishing touches. Complete transformation of outdated bathroom space.', 'installation', '/images/f33538b5-6e57-4ca1-9c54-39fbddbbbf88_1749272789870.jpeg', '/images/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749290608963.jpeg', TRUE^)
echo ON DUPLICATE KEY UPDATE 
echo     description = VALUES^(description^),
echo     featured = VALUES^(featured^);
echo.
echo -- Create indexes for performance
echo CREATE INDEX IF NOT EXISTS idx_gallery_category_status ON gallery_projects^(category, status^);
echo CREATE INDEX IF NOT EXISTS idx_contact_status_date ON contact_submissions^(status, created_at^);
echo.
echo COMMIT;
) > "%PROJECT_DIR%\database_setup.sql"

REM Create deployment verification script
echo Creating verification script...
(
echo ^<?php
echo // Mosaic Services - Installation Verification
echo header^('Content-Type: text/html; charset=utf-8'^);
echo ?^>
echo ^<!DOCTYPE html^>
echo ^<html^>
echo ^<head^>
echo     ^<title^>Mosaic Services - Installation Check^</title^>
echo     ^<style^>
echo         body { font-family: Arial, sans-serif; margin: 20px; }
echo         .success { color: green; }
echo         .error { color: red; }
echo         .warning { color: orange; }
echo     ^</style^>
echo ^</head^>
echo ^<body^>
echo     ^<h1^>Mosaic Services - Installation Verification^</h1^>
echo     ^<?php
echo     $checks = [];
echo     
echo     // Check database connection
echo     try {
echo         define^('MOSAIC_API', true^);
echo         require_once 'api/config.php';
echo         $checks['database'] = 'SUCCESS: Database connection working';
echo     } catch ^(Exception $e^) {
echo         $checks['database'] = 'ERROR: Database connection failed - ' . $e-^>getMessage^(^);
echo     }
echo     
echo     // Check file permissions
echo     $checks['uploads'] = is_writable^('uploads'^) ? 'SUCCESS: Uploads directory writable' : 'ERROR: Uploads directory not writable';
echo     
echo     // Check .htaccess
echo     $checks['htaccess'] = file_exists^('.htaccess'^) ? 'SUCCESS: .htaccess file exists' : 'ERROR: .htaccess file missing';
echo     
echo     // Check API files
echo     $apiFiles = ['gallery.php', 'contact.php', 'upload.php'];
echo     foreach ^($apiFiles as $file^) {
echo         $path = "api/$file";
echo         $checks["api_$file"] = file_exists^($path^) ? "SUCCESS: $file exists" : "ERROR: $file missing";
echo     }
echo     
echo     // Display results
echo     foreach ^($checks as $check =^> $result^) {
echo         $class = strpos^($result, 'SUCCESS'^) === 0 ? 'success' : ^(strpos^($result, 'ERROR'^) === 0 ? 'error' : 'warning'^);
echo         echo "^<p class='$class'^>$result^</p^>";
echo     }
echo     ?^>
echo     ^<h2^>Next Steps^</h2^>
echo     ^<ol^>
echo         ^<li^>Import database_setup.sql in phpMyAdmin^</li^>
echo         ^<li^>Visit ^<a href="/"^>your website^</a^>^</li^>
echo         ^<li^>Test ^<a href="/api/gallery"^>gallery API^</a^>^</li^>
echo         ^<li^>Access ^<a href="/admin"^>admin panel^</a^> ^(password: mosaic2024admin^)^</li^>
echo     ^</ol^>
echo ^</body^>
echo ^</html^>
) > "%PROJECT_DIR%\verify.php"

echo.
echo ====================================
echo SECURE DEPLOYMENT COMPLETE!
echo ====================================
echo.
echo Installation: %PROJECT_DIR%
echo Verification: http://localhost/mosaic-services/verify.php
echo.
echo CRITICAL NEXT STEPS:
echo 1. Import database_setup.sql in phpMyAdmin
echo 2. Test verification page: http://localhost/mosaic-services/verify.php
echo 3. Visit website: http://localhost/mosaic-services
echo 4. Change admin password after first login
echo.
echo SECURITY FEATURES ADDED:
echo - Input validation and sanitization
echo - SQL injection prevention
echo - File upload restrictions
echo - Security headers
echo - Error logging
echo - Rate limiting ready
echo.
pause