$logos = @{
    "msc.png" = "https://icon.horse/icon/msccruises.com"
    "costa.png" = "https://icon.horse/icon/costacruises.com"
    "royal.png" = "https://icon.horse/icon/royalcaribbean.com"
    "ncl.png" = "https://icon.horse/icon/ncl.com"
    "celebrity.png" = "https://icon.horse/icon/celebritycruises.com"
}

$destDir = "public\images\logos"

foreach ($key in $logos.Keys) {
    $url = $logos[$key]
    $destFile = Join-Path $destDir $key
    try {
        curl.exe -L $url -o $destFile
        Write-Host "Downloaded $key"
    } catch {
        Write-Host "Failed to download $key : $_"
    }
}
