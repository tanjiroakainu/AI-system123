#!/bin/bash

# Script to push to AI-system123 repository
# Usage: ./push_to_ai_system123.sh YOUR_GITHUB_TOKEN

if [ -z "$1" ]; then
  echo "Usage: ./push_to_ai_system123.sh YOUR_GITHUB_TOKEN"
  echo ""
  echo "To create a GitHub Personal Access Token:"
  echo "1. Go to https://github.com/settings/tokens"
  echo "2. Click 'Generate new token' -> 'Generate new token (classic)'"
  echo "3. Name it: 'AI-system123-push'"
  echo "4. Select scope: 'repo' (Full control of private repositories)"
  echo "5. Click 'Generate token'"
  echo "6. Copy the token immediately (you won't see it again)"
  echo ""
  echo "Then run: ./push_to_ai_system123.sh YOUR_TOKEN_HERE"
  exit 1
fi

TOKEN=$1
REPO_URL="https://${TOKEN}@github.com/tanjiroakainu/AI-system123.git"

echo "Setting up remote and pushing to AI-system123..."
git remote set-url origin "$REPO_URL"
git push -u origin main

# Reset remote URL for security (remove token)
git remote set-url origin https://github.com/tanjiroakainu/AI-system123.git

echo "Done! Repository pushed successfully."
echo "View at: https://github.com/tanjiroakainu/AI-system123"

