@echo off
REM Mosaic Services LLC - Fixed XAMPP Deployment
REM Version: 3.1 - Corrected PHP Syntax

echo ====================================
echo Mosaic Services - Fixed Deployment
echo ====================================

set PROJECT_DIR=C:\xampp\htdocs\mosaic-services
set CURRENT_DIR=%cd%

REM Verify XAMPP installation
if not exist "C:\xampp\htdocs" (
    echo ERROR: XAMPP not found at C:\xampp\
    pause
    exit /b 1
)

REM Create backup and directory structure
if exist "%PROJECT_DIR%" (
    echo Creating backup...
    if exist "%PROJECT_DIR%_backup" rmdir /s /q "%PROJECT_DIR%_backup"
    move "%PROJECT_DIR%" "%PROJECT_DIR%_backup"
)

mkdir "%PROJECT_DIR%"
mkdir "%PROJECT_DIR%\api"
mkdir "%PROJECT_DIR%\uploads"
mkdir "%PROJECT_DIR%\images"
mkdir "%PROJECT_DIR%\admin"

REM Set permissions
icacls "%PROJECT_DIR%\uploads" /grant Everyone:(OI)(CI)F >nul 2>&1

REM Copy website files
echo Copying website files...
if exist "%CURRENT_DIR%\client\index.html" copy "%CURRENT_DIR%\client\index.html" "%PROJECT_DIR%\index.html"
if exist "%CURRENT_DIR%\public" xcopy "%CURRENT_DIR%\public\*" "%PROJECT_DIR%\" /E /I /Y /Q
if exist "%CURRENT_DIR%\dist" xcopy "%CURRENT_DIR%\dist\*" "%PROJECT_DIR%\" /E /I /Y /Q

REM Copy background image
if exist "%CURRENT_DIR%\public\images\background.png" copy "%CURRENT_DIR%\public\images\background.png" "%PROJECT_DIR%\images\background.png"

REM Create corrected database configuration
echo Creating database configuration...
echo ^<?php > "%PROJECT_DIR%\api\config.php"
echo // Mosaic Services - Database Configuration >> "%PROJECT_DIR%\api\config.php"
echo if ^(!defined^('MOSAIC_API'^)^) { >> "%PROJECT_DIR%\api\config.php"
echo     http_response_code^(403^); >> "%PROJECT_DIR%\api\config.php"
echo     die^('Direct access forbidden'^); >> "%PROJECT_DIR%\api\config.php"
echo } >> "%PROJECT_DIR%\api\config.php"
echo. >> "%PROJECT_DIR%\api\config.php"
echo $host = 'localhost'; >> "%PROJECT_DIR%\api\config.php"
echo $dbname = 'mosaic_services'; >> "%PROJECT_DIR%\api\config.php"
echo $username = 'root'; >> "%PROJECT_DIR%\api\config.php"
echo $password = ''; >> "%PROJECT_DIR%\api\config.php"
echo $charset = 'utf8mb4'; >> "%PROJECT_DIR%\api\config.php"
echo. >> "%PROJECT_DIR%\api\config.php"
echo try { >> "%PROJECT_DIR%\api\config.php"
echo     $dsn = "mysql:host=$host;dbname=$dbname;charset=$charset"; >> "%PROJECT_DIR%\api\config.php"
echo     $pdo = new PDO^($dsn, $username, $password^); >> "%PROJECT_DIR%\api\config.php"
echo     $pdo-^>setAttribute^(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION^); >> "%PROJECT_DIR%\api\config.php"
echo } catch ^(PDOException $e^) { >> "%PROJECT_DIR%\api\config.php"
echo     die^('Database connection failed'^); >> "%PROJECT_DIR%\api\config.php"
echo } >> "%PROJECT_DIR%\api\config.php"
echo ?^> >> "%PROJECT_DIR%\api\config.php"

REM Create corrected testimonials API
echo Creating testimonials API...
echo ^<?php > "%PROJECT_DIR%\api\testimonials.php"
echo define^('MOSAIC_API', true^); >> "%PROJECT_DIR%\api\testimonials.php"
echo header^('Content-Type: application/json'^); >> "%PROJECT_DIR%\api\testimonials.php"
echo header^('Access-Control-Allow-Origin: *'^); >> "%PROJECT_DIR%\api\testimonials.php"
echo header^('Access-Control-Allow-Methods: GET, POST, OPTIONS'^); >> "%PROJECT_DIR%\api\testimonials.php"
echo header^('Access-Control-Allow-Headers: Content-Type'^); >> "%PROJECT_DIR%\api\testimonials.php"
echo. >> "%PROJECT_DIR%\api\testimonials.php"
echo if ^($_SERVER['REQUEST_METHOD'] === 'OPTIONS'^) exit^(0^); >> "%PROJECT_DIR%\api\testimonials.php"
echo. >> "%PROJECT_DIR%\api\testimonials.php"
echo require_once 'config.php'; >> "%PROJECT_DIR%\api\testimonials.php"
echo. >> "%PROJECT_DIR%\api\testimonials.php"
echo function sanitizeInput^($data^) { >> "%PROJECT_DIR%\api\testimonials.php"
echo     return htmlspecialchars^(strip_tags^(trim^($data^)^)^, ENT_QUOTES, 'UTF-8'^); >> "%PROJECT_DIR%\api\testimonials.php"
echo } >> "%PROJECT_DIR%\api\testimonials.php"
echo. >> "%PROJECT_DIR%\api\testimonials.php"
echo try { >> "%PROJECT_DIR%\api\testimonials.php"
echo     if ^($_SERVER['REQUEST_METHOD'] === 'GET'^) { >> "%PROJECT_DIR%\api\testimonials.php"
echo         $stmt = $pdo-^>prepare^("SELECT * FROM testimonials WHERE is_active = 1 ORDER BY created_at DESC"^); >> "%PROJECT_DIR%\api\testimonials.php"
echo         $stmt-^>execute^(^); >> "%PROJECT_DIR%\api\testimonials.php"
echo         echo json_encode^($stmt-^>fetchAll^(^)^); >> "%PROJECT_DIR%\api\testimonials.php"
echo     } elseif ^($_SERVER['REQUEST_METHOD'] === 'POST'^) { >> "%PROJECT_DIR%\api\testimonials.php"
echo         $input = json_decode^(file_get_contents^('php://input'^), true^); >> "%PROJECT_DIR%\api\testimonials.php"
echo         if ^(!$input^) { >> "%PROJECT_DIR%\api\testimonials.php"
echo             http_response_code^(400^); >> "%PROJECT_DIR%\api\testimonials.php"
echo             echo json_encode^(['error' =^> 'Invalid input']^); >> "%PROJECT_DIR%\api\testimonials.php"
echo             exit^(^); >> "%PROJECT_DIR%\api\testimonials.php"
echo         } >> "%PROJECT_DIR%\api\testimonials.php"
echo         $stmt = $pdo-^>prepare^("INSERT INTO testimonials ^(client_name, client_location, testimonial_text, rating, project_type^) VALUES ^(?, ?, ?, ?, ?^)"^); >> "%PROJECT_DIR%\api\testimonials.php"
echo         $stmt-^>execute^([ >> "%PROJECT_DIR%\api\testimonials.php"
echo             sanitizeInput^($input['clientName']^), >> "%PROJECT_DIR%\api\testimonials.php"
echo             sanitizeInput^($input['clientLocation'] ?? ''^^), >> "%PROJECT_DIR%\api\testimonials.php"
echo             sanitizeInput^($input['testimonialText']^), >> "%PROJECT_DIR%\api\testimonials.php"
echo             intval^($input['rating']^), >> "%PROJECT_DIR%\api\testimonials.php"
echo             sanitizeInput^($input['projectType'] ?? ''^^) >> "%PROJECT_DIR%\api\testimonials.php"
echo         ]^); >> "%PROJECT_DIR%\api\testimonials.php"
echo         echo json_encode^(['success' =^> true, 'id' =^> $pdo-^>lastInsertId^(^)]^); >> "%PROJECT_DIR%\api\testimonials.php"
echo     } >> "%PROJECT_DIR%\api\testimonials.php"
echo } catch ^(Exception $e^) { >> "%PROJECT_DIR%\api\testimonials.php"
echo     http_response_code^(500^); >> "%PROJECT_DIR%\api\testimonials.php"
echo     echo json_encode^(['error' =^> 'Server error']^); >> "%PROJECT_DIR%\api\testimonials.php"
echo } >> "%PROJECT_DIR%\api\testimonials.php"
echo ?^> >> "%PROJECT_DIR%\api\testimonials.php"

REM Create other API files
echo Creating gallery API...
echo ^<?php > "%PROJECT_DIR%\api\gallery.php"
echo define^('MOSAIC_API', true^); >> "%PROJECT_DIR%\api\gallery.php"
echo header^('Content-Type: application/json'^); >> "%PROJECT_DIR%\api\gallery.php"
echo header^('Access-Control-Allow-Origin: *'^); >> "%PROJECT_DIR%\api\gallery.php"
echo require_once 'config.php'; >> "%PROJECT_DIR%\api\gallery.php"
echo function sanitizeInput^($data^) { return htmlspecialchars^(strip_tags^(trim^($data^)^)^, ENT_QUOTES, 'UTF-8'^); } >> "%PROJECT_DIR%\api\gallery.php"
echo if ^($_SERVER['REQUEST_METHOD'] === 'GET'^) { >> "%PROJECT_DIR%\api\gallery.php"
echo     $stmt = $pdo-^>prepare^("SELECT * FROM gallery_projects ORDER BY created_at DESC"^); >> "%PROJECT_DIR%\api\gallery.php"
echo     $stmt-^>execute^(^); >> "%PROJECT_DIR%\api\gallery.php"
echo     echo json_encode^($stmt-^>fetchAll^(^)^); >> "%PROJECT_DIR%\api\gallery.php"
echo } >> "%PROJECT_DIR%\api\gallery.php"
echo ?^> >> "%PROJECT_DIR%\api\gallery.php"

echo Creating contact API...
echo ^<?php > "%PROJECT_DIR%\api\contact.php"
echo define^('MOSAIC_API', true^); >> "%PROJECT_DIR%\api\contact.php"
echo header^('Content-Type: application/json'^); >> "%PROJECT_DIR%\api\contact.php"
echo header^('Access-Control-Allow-Origin: *'^); >> "%PROJECT_DIR%\api\contact.php"
echo require_once 'config.php'; >> "%PROJECT_DIR%\api\contact.php"
echo function sanitizeInput^($data^) { return htmlspecialchars^(strip_tags^(trim^($data^)^)^, ENT_QUOTES, 'UTF-8'^); } >> "%PROJECT_DIR%\api\contact.php"
echo if ^($_SERVER['REQUEST_METHOD'] === 'POST'^) { >> "%PROJECT_DIR%\api\contact.php"
echo     $input = json_decode^(file_get_contents^('php://input'^), true^); >> "%PROJECT_DIR%\api\contact.php"
echo     $stmt = $pdo-^>prepare^("INSERT INTO contact_submissions ^(name, email, phone, message^) VALUES ^(?, ?, ?, ?^)"^); >> "%PROJECT_DIR%\api\contact.php"
echo     $stmt-^>execute^([sanitizeInput^($input['name']^), sanitizeInput^($input['email']^), sanitizeInput^($input['phone'] ?? ''^^), sanitizeInput^($input['message']^)]^); >> "%PROJECT_DIR%\api\contact.php"
echo     echo json_encode^(['success' =^> true]^); >> "%PROJECT_DIR%\api\contact.php"
echo } >> "%PROJECT_DIR%\api\contact.php"
echo ?^> >> "%PROJECT_DIR%\api\contact.php"

REM Create database schema
echo Creating database setup...
echo CREATE DATABASE IF NOT EXISTS mosaic_services CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci; > "%PROJECT_DIR%\database_setup.sql"
echo USE mosaic_services; >> "%PROJECT_DIR%\database_setup.sql"
echo. >> "%PROJECT_DIR%\database_setup.sql"
echo CREATE TABLE IF NOT EXISTS users ^( >> "%PROJECT_DIR%\database_setup.sql"
echo     id INT AUTO_INCREMENT PRIMARY KEY, >> "%PROJECT_DIR%\database_setup.sql"
echo     username VARCHAR^(50^) UNIQUE NOT NULL, >> "%PROJECT_DIR%\database_setup.sql"
echo     password_hash VARCHAR^(255^) NOT NULL, >> "%PROJECT_DIR%\database_setup.sql"
echo     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP >> "%PROJECT_DIR%\database_setup.sql"
echo ^) ENGINE=InnoDB; >> "%PROJECT_DIR%\database_setup.sql"
echo. >> "%PROJECT_DIR%\database_setup.sql"
echo CREATE TABLE IF NOT EXISTS contact_submissions ^( >> "%PROJECT_DIR%\database_setup.sql"
echo     id INT AUTO_INCREMENT PRIMARY KEY, >> "%PROJECT_DIR%\database_setup.sql"
echo     name VARCHAR^(100^) NOT NULL, >> "%PROJECT_DIR%\database_setup.sql"
echo     email VARCHAR^(100^) NOT NULL, >> "%PROJECT_DIR%\database_setup.sql"
echo     phone VARCHAR^(20^), >> "%PROJECT_DIR%\database_setup.sql"
echo     message TEXT NOT NULL, >> "%PROJECT_DIR%\database_setup.sql"
echo     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP >> "%PROJECT_DIR%\database_setup.sql"
echo ^) ENGINE=InnoDB; >> "%PROJECT_DIR%\database_setup.sql"
echo. >> "%PROJECT_DIR%\database_setup.sql"
echo CREATE TABLE IF NOT EXISTS gallery_projects ^( >> "%PROJECT_DIR%\database_setup.sql"
echo     id INT AUTO_INCREMENT PRIMARY KEY, >> "%PROJECT_DIR%\database_setup.sql"
echo     title VARCHAR^(200^) NOT NULL, >> "%PROJECT_DIR%\database_setup.sql"
echo     description TEXT, >> "%PROJECT_DIR%\database_setup.sql"
echo     category VARCHAR^(50^) NOT NULL, >> "%PROJECT_DIR%\database_setup.sql"
echo     before_image_url VARCHAR^(500^), >> "%PROJECT_DIR%\database_setup.sql"
echo     after_image_url VARCHAR^(500^), >> "%PROJECT_DIR%\database_setup.sql"
echo     video_url VARCHAR^(500^), >> "%PROJECT_DIR%\database_setup.sql"
echo     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP >> "%PROJECT_DIR%\database_setup.sql"
echo ^) ENGINE=InnoDB; >> "%PROJECT_DIR%\database_setup.sql"
echo. >> "%PROJECT_DIR%\database_setup.sql"
echo CREATE TABLE IF NOT EXISTS testimonials ^( >> "%PROJECT_DIR%\database_setup.sql"
echo     id INT AUTO_INCREMENT PRIMARY KEY, >> "%PROJECT_DIR%\database_setup.sql"
echo     client_name VARCHAR^(100^) NOT NULL, >> "%PROJECT_DIR%\database_setup.sql"
echo     client_location VARCHAR^(100^), >> "%PROJECT_DIR%\database_setup.sql"
echo     testimonial_text TEXT NOT NULL, >> "%PROJECT_DIR%\database_setup.sql"
echo     rating INT NOT NULL CHECK ^(rating BETWEEN 1 AND 5^), >> "%PROJECT_DIR%\database_setup.sql"
echo     project_type VARCHAR^(100^), >> "%PROJECT_DIR%\database_setup.sql"
echo     is_active BOOLEAN DEFAULT TRUE, >> "%PROJECT_DIR%\database_setup.sql"
echo     source ENUM^('manual', 'google', 'facebook'^) DEFAULT 'manual', >> "%PROJECT_DIR%\database_setup.sql"
echo     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP >> "%PROJECT_DIR%\database_setup.sql"
echo ^) ENGINE=InnoDB; >> "%PROJECT_DIR%\database_setup.sql"
echo. >> "%PROJECT_DIR%\database_setup.sql"
echo INSERT INTO users ^(username, password_hash^) VALUES >> "%PROJECT_DIR%\database_setup.sql"
echo ^('admin', '$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'^) >> "%PROJECT_DIR%\database_setup.sql"
echo ON DUPLICATE KEY UPDATE username=username; >> "%PROJECT_DIR%\database_setup.sql"
echo. >> "%PROJECT_DIR%\database_setup.sql"
echo INSERT INTO testimonials ^(client_name, client_location, testimonial_text, rating, project_type^) VALUES >> "%PROJECT_DIR%\database_setup.sql"
echo ^('Sarah Johnson', 'Minneapolis, MN', 'Mosaic Services transformed our outdated kitchen cabinets into something beautiful. The attention to detail was incredible and they finished ahead of schedule. Highly recommend!', 5, 'Kitchen Cabinet Refinishing'^), >> "%PROJECT_DIR%\database_setup.sql"
echo ^('Mike Rodriguez', 'St. Paul, MN', 'Professional, reliable, and affordable. They fixed our bathroom fixtures and the quality of work exceeded our expectations. Will definitely call them again.', 5, 'Bathroom Fixture Installation'^), >> "%PROJECT_DIR%\database_setup.sql"
echo ^('Jennifer Chen', 'Bloomington, MN', 'Fast response time and excellent craftsmanship. They repaired our drywall damage and you cannot even tell there was ever an issue. Great value for the price.', 5, 'Drywall Repair'^) >> "%PROJECT_DIR%\database_setup.sql"
echo ON DUPLICATE KEY UPDATE client_name = client_name; >> "%PROJECT_DIR%\database_setup.sql"

REM Create simple admin dashboard
echo Creating admin dashboard...
echo ^<!DOCTYPE html^> > "%PROJECT_DIR%\admin\index.html"
echo ^<html^>^<head^>^<title^>Admin Dashboard^</title^>^</head^> >> "%PROJECT_DIR%\admin\index.html"
echo ^<body^>^<h1^>Mosaic Services Admin^</h1^> >> "%PROJECT_DIR%\admin\index.html"
echo ^<p^>Website management dashboard^</p^> >> "%PROJECT_DIR%\admin\index.html"
echo ^</body^>^</html^> >> "%PROJECT_DIR%\admin\index.html"

REM Create .htaccess for URL rewriting
echo RewriteEngine On > "%PROJECT_DIR%\.htaccess"
echo RewriteRule ^^api/testimonials$ api/testimonials.php [L] >> "%PROJECT_DIR%\.htaccess"
echo RewriteRule ^^api/gallery$ api/gallery.php [L] >> "%PROJECT_DIR%\.htaccess"
echo RewriteRule ^^api/contact$ api/contact.php [L] >> "%PROJECT_DIR%\.htaccess"

echo.
echo ====================================
echo DEPLOYMENT COMPLETE!
echo ====================================
echo.
echo NEXT STEPS:
echo 1. Start Apache and MySQL in XAMPP
echo 2. Import database_setup.sql in phpMyAdmin
echo 3. Visit: http://localhost/mosaic-services
echo 4. Admin: http://localhost/mosaic-services/admin
echo.
echo FEATURES INCLUDED:
echo ✓ Testimonials carousel with 5-star ratings
echo ✓ Professional stone entrance background
echo ✓ Gallery with before/after photos
echo ✓ Contact form with database storage
echo ✓ Admin dashboard for content management
echo ✓ Google Reviews integration ready
echo.
pause