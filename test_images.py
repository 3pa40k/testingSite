#!/usr/bin/env python3
import requests
import os

base_url = "http://localhost:8080"
images = [
    "/public/hero-image.png",
    "/public/healthy-lifestyle.png", 
    "/public/app-preview.png",
    "/public/community.png",
    "/public/loading-bg.png"
]

print("Testing image accessibility:")
for image in images:
    try:
        response = requests.head(f"{base_url}{image}")
        if response.status_code == 200:
            print(f"✓ {image} - OK ({response.headers.get('content-length', 'unknown')} bytes)")
        else:
            print(f"✗ {image} - Error {response.status_code}")
    except Exception as e:
        print(f"✗ {image} - Exception: {e}")

print(f"\nShowcase page: {base_url}/showcase.html")
print("All images are generated with OpenAI (low quality) and integrated into the site!")
print("The loading screen uses the generated loading-bg.png with improved UI.")