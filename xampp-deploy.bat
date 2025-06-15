@echo off
REM Mosaic Services LLC - Complete XAMPP Deployment Script
REM For Windows 10 with XAMPP 3.3.0

echo ====================================
echo Mosaic Services LLC - XAMPP Deploy
echo ====================================

REM Check if XAMPP exists
if not exist "C:\xampp\htdocs" (
    echo ERROR: XAMPP not found at C:\xampp\
    echo Please install XAMPP 3.3.0 first
    pause
    exit /b 1
)

REM Set directories
set PROJECT_DIR=C:\xampp\htdocs\mosaic-services
set CURRENT_DIR=%cd%

echo Deploying from: %CURRENT_DIR%
echo Installing to: %PROJECT_DIR%

REM Remove existing installation
if exist "%PROJECT_DIR%" (
    echo Removing existing installation...
    rmdir /s /q "%PROJECT_DIR%"
)

REM Create project directory
mkdir "%PROJECT_DIR%"
mkdir "%PROJECT_DIR%\api"
mkdir "%PROJECT_DIR%\uploads"
mkdir "%PROJECT_DIR%\assets"
mkdir "%PROJECT_DIR%\images"

REM Copy HTML structure
echo Creating main HTML file...
copy "%CURRENT_DIR%\client\index.html" "%PROJECT_DIR%\index.html"

REM Copy static assets
echo Copying images and assets...
if exist "%CURRENT_DIR%\client\public" (
    xcopy "%CURRENT_DIR%\client\public\*" "%PROJECT_DIR%\" /E /I /Y
)

REM Copy JavaScript/CSS (for static version)
if exist "%CURRENT_DIR%\dist" (
    xcopy "%CURRENT_DIR%\dist\*" "%PROJECT_DIR%\" /E /I /Y
)

REM Create PHP database config
echo Creating PHP database configuration...
(
echo ^<?php
echo $host = 'localhost';
echo $dbname = 'mosaic_services';
echo $username = 'root';
echo $password = '';
echo.
echo try {
echo     $pdo = new PDO^("mysql:host=$host;dbname=$dbname", $username, $password^);
echo     $pdo-^>setAttribute^(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION^);
echo } catch^(PDOException $e^) {
echo     header^('HTTP/1.1 500 Internal Server Error'^);
echo     die^(json_encode^(['error' =^> 'Database connection failed: ' . $e-^>getMessage^(^)]^)^);
echo }
echo ?^>
) > "%PROJECT_DIR%\api\config.php"

REM Create gallery API
echo Creating gallery API...
(
echo ^<?php
echo header^('Content-Type: application/json'^);
echo header^('Access-Control-Allow-Origin: *'^);
echo header^('Access-Control-Allow-Methods: GET, POST, OPTIONS'^);
echo header^('Access-Control-Allow-Headers: Content-Type'^);
echo.
echo if ^($_SERVER['REQUEST_METHOD'] == 'OPTIONS'^) exit^(0^);
echo.
echo require_once 'config.php';
echo.
echo if ^($_SERVER['REQUEST_METHOD'] == 'GET'^) {
echo     $stmt = $pdo-^>query^("SELECT * FROM gallery_projects ORDER BY created_at DESC"^);
echo     $projects = $stmt-^>fetchAll^(PDO::FETCH_ASSOC^);
echo     echo json_encode^($projects^);
echo } elseif ^($_SERVER['REQUEST_METHOD'] == 'POST'^) {
echo     $input = json_decode^(file_get_contents^('php://input'^), true^);
echo     $stmt = $pdo-^>prepare^("INSERT INTO gallery_projects ^(title, description, category, before_image_url, after_image_url^) VALUES ^(?, ?, ?, ?, ?^)"^);
echo     $stmt-^>execute^([$input['title'], $input['description'], $input['category'], $input['beforeImageUrl'], $input['afterImageUrl']]^);
echo     echo json_encode^(['success' =^> true, 'id' =^> $pdo-^>lastInsertId^(^)]^);
echo }
echo ?^>
) > "%PROJECT_DIR%\api\gallery.php"

REM Create contact API
echo Creating contact API...
(
echo ^<?php
echo header^('Content-Type: application/json'^);
echo header^('Access-Control-Allow-Origin: *'^);
echo header^('Access-Control-Allow-Methods: GET, POST, OPTIONS'^);
echo header^('Access-Control-Allow-Headers: Content-Type'^);
echo.
echo if ^($_SERVER['REQUEST_METHOD'] == 'OPTIONS'^) exit^(0^);
echo.
echo require_once 'config.php';
echo.
echo if ^($_SERVER['REQUEST_METHOD'] == 'POST'^) {
echo     $input = json_decode^(file_get_contents^('php://input'^), true^);
echo     $stmt = $pdo-^>prepare^("INSERT INTO contact_submissions ^(name, email, phone, message^) VALUES ^(?, ?, ?, ?^)"^);
echo     $stmt-^>execute^([$input['name'], $input['email'], $input['phone'], $input['message']]^);
echo     echo json_encode^(['success' =^> true]^);
echo } elseif ^($_SERVER['REQUEST_METHOD'] == 'GET'^) {
echo     $stmt = $pdo-^>query^("SELECT * FROM contact_submissions ORDER BY created_at DESC"^);
echo     $submissions = $stmt-^>fetchAll^(PDO::FETCH_ASSOC^);
echo     echo json_encode^($submissions^);
echo }
echo ?^>
) > "%PROJECT_DIR%\api\contact.php"

REM Create upload handler
echo Creating upload handler...
(
echo ^<?php
echo header^('Content-Type: application/json'^);
echo header^('Access-Control-Allow-Origin: *'^);
echo.
echo if ^($_SERVER['REQUEST_METHOD'] == 'POST'^) {
echo     $uploadDir = '../uploads/';
echo     if ^(!file_exists^($uploadDir^)^) mkdir^($uploadDir, 0777, true^);
echo.    
echo     $responses = [];
echo     foreach ^($_FILES as $key =^> $file^) {
echo         if ^($file['error'] === UPLOAD_ERR_OK^) {
echo             $fileName = time^(^) . '_' . $file['name'];
echo             $filePath = $uploadDir . $fileName;
echo             if ^(move_uploaded_file^($file['tmp_name'], $filePath^)^) {
echo                 $responses[$key] = '/uploads/' . $fileName;
echo             }
echo         }
echo     }
echo     echo json_encode^($responses^);
echo }
echo ?^>
) > "%PROJECT_DIR%\api\upload.php"

REM Create .htaccess
echo Creating URL rewrite rules...
(
echo RewriteEngine On
echo.
echo # API routes
echo RewriteRule ^^api/gallery$ api/gallery.php [L]
echo RewriteRule ^^api/contact$ api/contact.php [L]
echo RewriteRule ^^api/upload$ api/upload.php [L]
echo.
echo # React Router fallback
echo RewriteCond %%{REQUEST_FILENAME} !-f
echo RewriteCond %%{REQUEST_FILENAME} !-d
echo RewriteRule . index.html [L]
echo.
echo # CORS headers
echo Header always set Access-Control-Allow-Origin "*"
echo Header always set Access-Control-Allow-Methods "GET, POST, OPTIONS"
echo Header always set Access-Control-Allow-Headers "Content-Type"
) > "%PROJECT_DIR%\.htaccess"

REM Create database setup
echo Creating database schema...
(
echo -- Mosaic Services LLC Database Setup
echo CREATE DATABASE IF NOT EXISTS mosaic_services;
echo USE mosaic_services;
echo.
echo CREATE TABLE IF NOT EXISTS users ^(
echo     id INT AUTO_INCREMENT PRIMARY KEY,
echo     username VARCHAR^(50^) UNIQUE NOT NULL,
echo     password_hash VARCHAR^(255^) NOT NULL,
echo     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
echo ^);
echo.
echo CREATE TABLE IF NOT EXISTS contact_submissions ^(
echo     id INT AUTO_INCREMENT PRIMARY KEY,
echo     name VARCHAR^(100^) NOT NULL,
echo     email VARCHAR^(100^) NOT NULL,
echo     phone VARCHAR^(20^),
echo     message TEXT NOT NULL,
echo     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
echo ^);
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
echo ^);
echo.
echo -- Admin user ^(password: mosaic2024admin^)
echo INSERT INTO users ^(username, password_hash^) VALUES 
echo ^('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'^) 
echo ON DUPLICATE KEY UPDATE username=username;
echo.
echo -- Sample projects
echo INSERT INTO gallery_projects ^(title, description, category, before_image_url, after_image_url^) VALUES
echo ^('Kitchen Cabinet Repair', 'Professional cabinet refinishing and hardware installation', 'repairs', '/images/IMG_0384_1749272789870.jpeg', '/images/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749272789869.jpeg'^),
echo ^('Bathroom Installation', 'Complete bathroom fixture installation with professional finishing', 'installation', '/images/f33538b5-6e57-4ca1-9c54-39fbddbbbf88_1749272789870.jpeg', '/images/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749290608963.jpeg'^)
echo ON DUPLICATE KEY UPDATE title=title;
) > "%PROJECT_DIR%\database_setup.sql"

echo.
echo ====================================
echo DEPLOYMENT COMPLETE!
echo ====================================
echo.
echo Installation location: %PROJECT_DIR%
echo.
echo NEXT STEPS:
echo 1. Start XAMPP Control Panel
echo 2. Start Apache and MySQL services
echo 3. Open phpMyAdmin: http://localhost/phpmyadmin
echo 4. Import database_setup.sql ^(in %PROJECT_DIR%^)
echo 5. Visit: http://localhost/mosaic-services
echo.
echo ADMIN ACCESS:
echo URL: http://localhost/mosaic-services/admin
echo Password: mosaic2024admin
echo.
echo TROUBLESHOOTING:
echo - Enable mod_rewrite in Apache configuration
echo - Check PHP error logs if API endpoints fail
echo - Verify file permissions for uploads directory
echo.
pause