@echo off
echo Copying DriveShala assets to website public folder...

if not exist "public\images" mkdir "public\images"

copy "..\SITE_IMAGES\im1.png" "public\images\im1.png" /Y
copy "..\SITE_IMAGES\im2.png" "public\images\im2.png" /Y
copy "..\SITE_IMAGES\im3.png" "public\images\im3.png" /Y
copy "..\SITE_IMAGES\im4.png" "public\images\im4.png" /Y
copy "..\SITE_IMAGES\im5.png" "public\images\im5.png" /Y
copy "..\SITE_IMAGES\im6.png" "public\images\im6.png" /Y
copy "..\SITE_IMAGES\im7.png" "public\images\im7.png" /Y
copy "..\SITE_IMAGES\im8.png" "public\images\im8.png" /Y
copy "..\SITE_IMAGES\im9.png" "public\images\im9.png" /Y

copy "..\VIDEO\DriveShala Intro video.mp4" "public\driveshala-intro.mp4" /Y

echo.
echo All assets copied successfully!
pause
