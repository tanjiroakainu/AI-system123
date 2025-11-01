#!/bin/bash
# Script to push repository to GitHub using Chrome for authentication

echo "🚀 Pushing repository to GitHub..."
echo ""
echo "If you need to create a token, Chrome should open automatically."
echo "Or visit: https://github.com/settings/tokens"
echo ""

# Open Chrome to token creation page if needed
open -a "Google Chrome" "https://github.com/settings/tokens/new?scopes=repo&description=vuets-room-management"

# Wait a moment
sleep 2

echo "Once you have your token, you can:"
echo "1. Run: git push -u origin main"
echo "2. When prompted for password, paste your token"
echo ""
echo "Or use this command with your token:"
echo "git push https://YOUR_TOKEN@github.com/tanjiroakainu/AI-embedded-hotel-room-management-.git main"
