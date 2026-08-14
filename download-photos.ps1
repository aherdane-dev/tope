# Download beautiful, relevant cruise photos from Pexels (free, high quality)
$photos = @{
    # HERO SLIDER - Beautiful cruise & ocean scenes
    "slide-sunset.jpg"     = "https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"   # Cruise ship at sunset
    "slide-aerial.jpg"     = "https://images.pexels.com/photos/3757144/pexels-photo-3757144.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"   # Aerial view of cruise ship
    "slide-night.jpg"      = "https://images.pexels.com/photos/813011/pexels-photo-813011.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"     # Beautiful ocean sunset
    "slide-glacier.jpg"    = "https://images.pexels.com/photos/3155666/pexels-photo-3155666.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"   # Ocean tropical view
    
    # DESTINATIONS
    "mediterranean.jpg"    = "https://images.pexels.com/photos/1285625/pexels-photo-1285625.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"   # Santorini Greece Mediterranean
    "caribbean.jpg"        = "https://images.pexels.com/photos/1174732/pexels-photo-1174732.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"   # Caribbean turquoise beach
    "northern-europe.jpg"  = "https://images.pexels.com/photos/1559821/pexels-photo-1559821.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"   # Norwegian fjords
    
    # PAGE HEROES  
    "about-cruise.jpg"     = "https://images.pexels.com/photos/3601426/pexels-photo-3601426.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"   # Cruise ship deck
    "hero-cruise.jpg"      = "https://images.pexels.com/photos/3538530/pexels-photo-3538530.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"   # Beautiful cruise at sea
    "especialistas-hero.jpg" = "https://images.pexels.com/photos/3155585/pexels-photo-3155585.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop" # Professional travel
    "services-hero.jpg"    = "https://images.pexels.com/photos/3155651/pexels-photo-3155651.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"   # Luxury cruise pool
}

$destDir = "public\images"

foreach ($key in $photos.Keys) {
    $url = $photos[$key]
    $destFile = Join-Path $destDir $key
    Write-Host "Downloading $key ..."
    try {
        curl.exe -s -L $url -o $destFile
        $size = (Get-Item $destFile).Length
        if ($size -gt 1000) {
            Write-Host "  OK ($([math]::Round($size/1024))KB)" -ForegroundColor Green
        } else {
            Write-Host "  FAILED (only $size bytes)" -ForegroundColor Red
        }
    } catch {
        Write-Host "  ERROR: $_" -ForegroundColor Red
    }
}

Write-Host "`nDone! All photos downloaded." -ForegroundColor Cyan
