$images = @{
    "mediterranean.png" = "https://images.unsplash.com/photo-1516483638261-f40889c2f602?q=80&w=1920&auto=format&fit=crop"
    "northern-europe.png" = "https://images.unsplash.com/photo-1520681280054-0ebf30d0728c?q=80&w=1920&auto=format&fit=crop"
    "caribbean.png" = "https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=1920&auto=format&fit=crop"
    "about-cruise.png" = "https://images.unsplash.com/photo-1599640842225-85d111c60e6b?q=80&w=1920&auto=format&fit=crop"
    "hero-cruise.png" = "https://images.unsplash.com/photo-1605833556294-ea5c7a74f57d?q=80&w=1920&auto=format&fit=crop"
    "especialistas-hero.png" = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1920&auto=format&fit=crop"
    "msc-cruises.png" = "https://images.unsplash.com/photo-1542296332-2e4473faf563?q=80&w=1920&auto=format&fit=crop"
    "costa-cruises.png" = "https://images.unsplash.com/photo-1587321526487-1b07897c8d92?q=80&w=1920&auto=format&fit=crop"
    "royal-caribbean.png" = "https://images.unsplash.com/photo-1559827291-72ee739d0d9a?q=80&w=1920&auto=format&fit=crop"
    "norwegian-cruises.png" = "https://images.unsplash.com/photo-1534444588145-200a747ea019?q=80&w=1920&auto=format&fit=crop"
}

$destDir = "public\images"

foreach ($key in $images.Keys) {
    $url = $images[$key]
    $destFile = Join-Path $destDir $key
    Write-Host "Downloading $key ..."
    try {
        curl.exe -s -L $url -o $destFile
        Write-Host "Success: $key"
    } catch {
        Write-Host "Failed: $key - $_"
    }
}
