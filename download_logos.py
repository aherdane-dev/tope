import os
import urllib.request

logos = {
    "msc.png": "https://logo.clearbit.com/msccruises.com",
    "costa.png": "https://logo.clearbit.com/costacruises.com",
    "royal.png": "https://logo.clearbit.com/royalcaribbean.com",
    "ncl.png": "https://logo.clearbit.com/ncl.com",
    "celebrity.png": "https://logo.clearbit.com/celebritycruises.com",
    "holland.png": "https://logo.clearbit.com/hollandamerica.com",
    "disney.png": "https://logo.clearbit.com/disneycruise.disney.go.com",
    "oceania.png": "https://logo.clearbit.com/oceaniacruises.com",
    "explora.png": "https://logo.clearbit.com/explorajourneys.com"
}

os.makedirs("public/images/logos", exist_ok=True)

for name, url in logos.items():
    try:
        urllib.request.urlretrieve(url, f"public/images/logos/{name}")
        print(f"Downloaded {name}")
    except Exception as e:
        print(f"Failed to download {name}: {e}")
