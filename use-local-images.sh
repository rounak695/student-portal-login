#!/bin/bash

# Script to use images from test purpose folder root and replace public folder images

cd "/Users/rounakpaul/Downloads/test purpose"

echo "Checking for images in test purpose folder..."

# Check if all 4 images exist in root
if [ -f "1.png" ] && [ -f "2.png" ] && [ -f "3.png" ] && [ -f "4.png" ]; then
    echo "✓ Found all 4 images!"
    
    # Remove old images from public folder
    rm -f public/*.png
    echo "✓ Removed old images from public folder"
    
    # Copy images from root to public
    cp 1.png 2.png 3.png 4.png public/
    echo "✓ Copied images to public folder:"
    ls -lh public/*.png
    echo ""
    echo "✅ Done! Refresh your browser to see the new images."
else
    echo "⚠ Missing images. Found:"
    [ -f "1.png" ] && echo "  ✓ 1.png" || echo "  ✗ 1.png"
    [ -f "2.png" ] && echo "  ✓ 2.png" || echo "  ✗ 2.png"
    [ -f "3.png" ] && echo "  ✓ 3.png" || echo "  ✗ 3.png"
    [ -f "4.png" ] && echo "  ✓ 4.png" || echo "  ✗ 4.png"
    echo ""
    echo "Please ensure all 4 images (1.png, 2.png, 3.png, 4.png) are in:"
    echo "  /Users/rounakpaul/Downloads/test purpose/"
fi

