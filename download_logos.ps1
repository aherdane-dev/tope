$logos = @{
    "msc.png" = "https://logo.clearbit.com/msccruises.com"
    "costa.png" = "https://logo.clearbit.com/costacruises.com"
    "royal.png" = "https://logo.clearbit.com/royalcaribbean.com"
    "ncl.png" = "https://logo.clearbit.com/ncl.com"
    "celebrity.png" = "https://logo.clearbit.com/celebritycruises.com"
    "holland.png" = "https://logo.clearbit.com/hollandamerica.com"
    "disney.png" = "https://logo.clearbit.com/disneycruise.disney.go.com"
    "oceania.png" = "https://logo.clearbit.com/oceaniacruises.com"
    "explora.png" = "https://logo.clearbit.com/explorajourneys.com"
}

$destDir = "public\images\logos"
if (-not (Test-Path $destDir)) {
    New-Item -ItemType Directory -Force -Path $destDir | Out-Null
}

foreach ($key in $logos.Keys) {
    $url = $logos[$key]
    $destFile = Join-Path $destDir $key
    try {
        Invoke-WebRequest -Uri $url -OutFile $destFile -ErrorAction Stop
        Write-Host "Downloaded $key"
    } catch {
        Write-Host "Failed to download $key : $_"
    }
}
