#!/bin/bash

# Internal CI/CD Trigger Script
# Ensures the Single Source of Truth (SSOT) and automates deployment

PROJECT_DIR="/Users/felipe/.paperclip/instances/default/projects/ae80ffa4-00a3-469f-a84a-2a7ef659781e/ad6e3cf6-fa1-49a7-9e99-af6bf064d6b8/_default"

echo "🚀 Starting Internal CI/CD Pipeline..."

# 1. Move to project directory
cd "$PROJECT_DIR" || { echo "❌ Error: Project directory not found"; exit 1; }

# 2. Verification Step (Simple Smoke Test)
if [ -f "index.html" ]; then
    echo "✅ index.html found. Verifying basic structure..."
    if grep -q "<html" index.html; then
        echo "✅ Basic HTML structure validated."
    else
        echo "❌ Error: index.html is malformed."
        exit 1
    fi
else
    echo "❌ Error: index.html missing. Cannot deploy."
    exit 1
fi

# 3. Atomic Commit and Push
echo "📦 Syncing with Remote Repository..."
git add .
git commit -m "deploy: automated internal CI/CD update [$(date +'%Y-%m-%d %H:%M:%S')]"
git push origin main

if [ $? -eq 0 ]; then
    echo "✅ Successfully pushed to GitHub. Cloudflare Pages build triggered."
else
    echo "❌ Git push failed. Check for merge conflicts."
    exit 1
fi

echo "🏁 Deployment pipeline complete. Site will be live in ~2 minutes."
