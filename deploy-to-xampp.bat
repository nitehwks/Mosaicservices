@echo off
REM Mosaic Services LLC - XAMPP Deployment Script
REM Version: 1.0
REM Compatible with XAMPP 3.3.0 on Windows 10

echo ====================================
echo Mosaic Services LLC - XAMPP Deployment
echo ====================================
echo.

REM Check if XAMPP is installed
if not exist "C:\xampp\htdocs" (
    echo ERROR: XAMPP not found at C:\xampp\
    echo Please install XAMPP 3.3.0 first
    pause
    exit /b 1
)

REM Set project directory
set PROJECT_DIR=C:\xampp\htdocs\mosaic-services
set CURRENT_DIR=%cd%

echo Current directory: %CURRENT_DIR%
echo Target directory: %PROJECT_DIR%
echo.

REM Create project directory
if exist "%PROJECT_DIR%" (
    echo Removing existing installation...
    rmdir /s /q "%PROJECT_DIR%"
)

echo Creating project directory...
mkdir "%PROJECT_DIR%"

REM Copy client files to web root
echo Copying client files...
xcopy "%CURRENT_DIR%\client\src" "%PROJECT_DIR%\src\" /E /I /Y
xcopy "%CURRENT_DIR%\client\public" "%PROJECT_DIR%\public\" /E /I /Y
copy "%CURRENT_DIR%\client\index.html" "%PROJECT_DIR%\"
copy "%CURRENT_DIR%\client\*.json" "%PROJECT_DIR%\" 2>nul

REM Copy server files for PHP conversion
echo Copying server files...
mkdir "%PROJECT_DIR%\api"
xcopy "%CURRENT_DIR%\server" "%PROJECT_DIR%\server\" /E /I /Y

REM Copy shared schema
echo Copying shared files...
xcopy "%CURRENT_DIR%\shared" "%PROJECT_DIR%\shared\" /E /I /Y

REM Copy configuration files
echo Copying configuration files...
copy "%CURRENT_DIR%\package.json" "%PROJECT_DIR%\"
copy "%CURRENT_DIR%\tsconfig.json" "%PROJECT_DIR%\"
copy "%CURRENT_DIR%\tailwind.config.ts" "%PROJECT_DIR%\"
copy "%CURRENT_DIR%\vite.config.ts" "%PROJECT_DIR%\"
copy "%CURRENT_DIR%\postcss.config.js" "%PROJECT_DIR%\"
copy "%CURRENT_DIR%\components.json" "%PROJECT_DIR%\"
copy "%CURRENT_DIR%\drizzle.config.ts" "%PROJECT_DIR%\"

REM Copy uploads directory
if exist "%CURRENT_DIR%\uploads" (
    echo Copying uploads...
    xcopy "%CURRENT_DIR%\uploads" "%PROJECT_DIR%\uploads\" /E /I /Y
)

REM Create PHP API endpoints
echo Creating PHP API structure...
mkdir "%PROJECT_DIR%\api"

REM Create database connection file
echo Creating database configuration...
(
echo ^<?php
echo // Database configuration for XAMPP MySQL
echo $host = 'localhost';
echo $dbname = 'mosaic_services';
echo $username = 'root';
echo $password = '';
echo.
echo try {
echo     $pdo = new PDO^("mysql:host=$host;dbname=$dbname", $username, $password^);
echo     $pdo-^>setAttribute^(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION^);
echo } catch^(PDOException $e^) {
echo     die^("Connection failed: " . $e-^>getMessage^(^)^);
echo }
echo ?^>
) > "%PROJECT_DIR%\api\config.php"

REM Create gallery API endpoint
(
echo ^<?php
echo header^('Content-Type: application/json'^);
echo header^('Access-Control-Allow-Origin: *'^);
echo header^('Access-Control-Allow-Methods: GET, POST, OPTIONS'^);
echo header^('Access-Control-Allow-Headers: Content-Type'^);
echo.
echo require_once 'config.php';
echo.
echo if ^($_SERVER['REQUEST_METHOD'] == 'GET'^) {
echo     $stmt = $pdo-^>query^("SELECT * FROM gallery_projects ORDER BY created_at DESC"^);
echo     $projects = $stmt-^>fetchAll^(PDO::FETCH_ASSOC^);
echo     echo json_encode^($projects^);
echo } elseif ^($_SERVER['REQUEST_METHOD'] == 'POST'^) {
echo     $input = json_decode^(file_get_contents^('php://input'^), true^);
echo     
echo     $stmt = $pdo-^>prepare^("INSERT INTO gallery_projects ^(title, description, category, before_image_url, after_image_url^) VALUES ^(?, ?, ?, ?, ?^)"^);
echo     $stmt-^>execute^([$input['title'], $input['description'], $input['category'], $input['beforeImageUrl'], $input['afterImageUrl']]^);
echo     
echo     echo json_encode^(['success' =^> true, 'id' =^> $pdo-^>lastInsertId^(^)]^);
echo }
echo ?^>
) > "%PROJECT_DIR%\api\gallery.php"

REM Create contact API endpoint
(
echo ^<?php
echo header^('Content-Type: application/json'^);
echo header^('Access-Control-Allow-Origin: *'^);
echo header^('Access-Control-Allow-Methods: GET, POST, OPTIONS'^);
echo header^('Access-Control-Allow-Headers: Content-Type'^);
echo.
echo require_once 'config.php';
echo.
echo if ^($_SERVER['REQUEST_METHOD'] == 'POST'^) {
echo     $input = json_decode^(file_get_contents^('php://input'^), true^);
echo     
echo     $stmt = $pdo-^>prepare^("INSERT INTO contact_submissions ^(name, email, phone, message^) VALUES ^(?, ?, ?, ?^)"^);
echo     $stmt-^>execute^([$input['name'], $input['email'], $input['phone'], $input['message']]^);
echo     
echo     echo json_encode^(['success' =^> true]^);
echo } elseif ^($_SERVER['REQUEST_METHOD'] == 'GET'^) {
echo     $stmt = $pdo-^>query^("SELECT * FROM contact_submissions ORDER BY created_at DESC"^);
echo     $submissions = $stmt-^>fetchAll^(PDO::FETCH_ASSOC^);
echo     echo json_encode^($submissions^);
echo }
echo ?^>
) > "%PROJECT_DIR%\api\contact.php"

REM Create database setup SQL
echo Creating database setup script...
(
echo -- Mosaic Services LLC Database Setup for XAMPP MySQL
echo -- Run this in phpMyAdmin
echo.
echo CREATE DATABASE IF NOT EXISTS mosaic_services;
echo USE mosaic_services;
echo.
echo -- Users table
echo CREATE TABLE IF NOT EXISTS users ^(
echo     id INT AUTO_INCREMENT PRIMARY KEY,
echo     username VARCHAR^(50^) UNIQUE NOT NULL,
echo     password_hash VARCHAR^(255^) NOT NULL,
echo     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
echo ^);
echo.
echo -- Contact submissions table
echo CREATE TABLE IF NOT EXISTS contact_submissions ^(
echo     id INT AUTO_INCREMENT PRIMARY KEY,
echo     name VARCHAR^(100^) NOT NULL,
echo     email VARCHAR^(100^) NOT NULL,
echo     phone VARCHAR^(20^),
echo     message TEXT NOT NULL,
echo     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
echo ^);
echo.
echo -- Gallery projects table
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
echo -- Insert default admin user ^(password: mosaic2024admin^)
echo INSERT INTO users ^(username, password_hash^) VALUES 
echo ^('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi'^) 
echo ON DUPLICATE KEY UPDATE username=username;
echo.
echo -- Insert sample gallery projects
echo INSERT INTO gallery_projects ^(title, description, category, before_image_url, after_image_url^) VALUES
echo ^('Kitchen Cabinet Repair ^& Refinishing', 'Complete cabinet door repair, sanding, and professional refinishing with new hardware installation.', 'repairs', '/public/images/IMG_0384_1749272789870.jpeg', '/public/images/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749272789869.jpeg'^),
echo ^('Bathroom Fixture Installation', 'Professional bathroom fixture installation with tile work and finishing touches.', 'installation', '/public/images/f33538b5-6e57-4ca1-9c54-39fbddbbbf88_1749272789870.jpeg', '/public/images/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749290608963.jpeg'^)
echo ON DUPLICATE KEY UPDATE title=title;
) > "%PROJECT_DIR%\database_setup.sql"

REM Create .htaccess for clean URLs
echo Creating .htaccess file...
(
echo RewriteEngine On
echo.
echo # Handle API routes
echo RewriteRule ^^api/gallery$ api/gallery.php [L]
echo RewriteRule ^^api/contact$ api/contact.php [L]
echo.
echo # Handle React Router - send all non-file requests to index.html
echo RewriteCond %%{REQUEST_FILENAME} !-f
echo RewriteCond %%{REQUEST_FILENAME} !-d
echo RewriteRule . /mosaic-services/index.html [L]
echo.
echo # Enable CORS
echo Header always set Access-Control-Allow-Origin "*"
echo Header always set Access-Control-Allow-Methods "GET, POST, OPTIONS, DELETE, PUT"
echo Header always set Access-Control-Allow-Headers "Content-Type, Authorization"
) > "%PROJECT_DIR%\.htaccess"

REM Create README for XAMPP deployment
echo Creating deployment README...
(
echo # Mosaic Services LLC - XAMPP Deployment Guide
echo.
echo ## Prerequisites
echo - XAMPP 3.3.0 installed on Windows 10
echo - Apache and MySQL services running
echo.
echo ## Installation Steps
echo.
echo 1. Run this script: deploy-to-xampp.bat
echo 2. Start XAMPP Control Panel
echo 3. Start Apache and MySQL services
echo 4. Open phpMyAdmin: http://localhost/phpmyadmin
echo 5. Import database_setup.sql to create tables
echo 6. Visit: http://localhost/mosaic-services
echo.
echo ## Admin Access
echo - URL: http://localhost/mosaic-services/admin
echo - Password: mosaic2024admin
echo.
echo ## File Structure
echo ```
echo C:\xampp\htdocs\mosaic-services\
echo ├── index.html          ^(Main HTML file^)
echo ├── src\                ^(React components^)
echo ├── public\             ^(Static files^)
echo ├── api\                ^(PHP API endpoints^)
echo ├── database_setup.sql  ^(Database schema^)
echo └── .htaccess           ^(URL rewriting^)
echo ```
echo.
echo ## Troubleshooting
echo - Ensure Apache mod_rewrite is enabled
echo - Check file permissions if uploads fail
echo - Verify MySQL connection in api/config.php
echo.
echo ## Features
echo - Gallery with before/after photos
echo - Contact form submissions
echo - Admin dashboard for project management
echo - Responsive design with stone entrance background
) > "%PROJECT_DIR%\README.md"

echo.
echo ====================================
echo Deployment Complete!
echo ====================================
echo.
echo Next steps:
echo 1. Start XAMPP Control Panel
echo 2. Start Apache and MySQL services
echo 3. Open phpMyAdmin: http://localhost/phpmyadmin
echo 4. Import: %PROJECT_DIR%\database_setup.sql
echo 5. Visit: http://localhost/mosaic-services
echo.
echo Admin login: http://localhost/mosaic-services/admin
echo Password: mosaic2024admin
echo.
pause