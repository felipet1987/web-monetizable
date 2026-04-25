#!/bin/bash

# Validation Script for Production Deploys
# Used by User Tester to verify site integrity after a push

PROD_URL="https://f99e3b02.web-monetizable.pages.dev/"
TIMESTAMP=$(date +'%Y%m%d_%H%M%S')
SCREENSHOT_PATH="audit_post_deploy_${TIMESTAMP}.png"

echo "🔍 Starting Post-Deployment Validation..."
echo "⏳ Waiting for Cloudflare propagation (15s)..."
sleep 15

# 1. Check if site is reachable and take a screenshot
echo "📸 Capturing production snapshot..."
if npx agent-browser open "$PROD_URL" --screenshot "$SCREENSHOT_PATH"; then
    echo "✅ Site is reachable."
else
    echo "❌ CRITICAL ERROR: Site is unreachable after deploy."
    exit 1
fi

# 2. Basic Integrity Check (Looking for the Hero Headline)
echo "🔎 Verifying Core Elements..."
if curl -s "$PROD_URL" | grep -q "Master Your Industry"; then
    echo "✅ Core Branding validated: Hero headline present."
else
    echo "❌ ERROR: Hero headline not found. Possible deployment failure or regression."
    exit 1
fi

# 3. Modal Check
if curl -s "$PROD_URL" | grep -q "exit-popup"; then
    echo "✅ Conversion Modal present in HTML."
else
    echo "❌ ERROR: Conversion Modal missing from HTML."
    exit 1
fi

echo "🏁 VALIDATION SUCCESSFUL: Deployment is stable and functional."
echo "Screenshot saved as: $SCREENSHOT_PATH"
