#!/bin/bash
cd "/Users/rounakpaul/Downloads/test purpose"

# Remove all old images from public folder
echo "Removing old images from public folder..."
rm -f public/*.png 2>/dev/null

# Check and copy images
if [ -f "1.png" ] && [ -f "2.png" ] && [ -f "3.png" ] && [ -f "4.png" ]; then
    echo "Copying images to public folder..."
    cp 1.png public/ 2>/dev/null && echo "✓ 1.png"
    cp 2.png public/ 2>/dev/null && echo "✓ 2.png"
    cp 3.png public/ 2>/dev/null && echo "✓ 3.png"
    cp 4.png public/ 2>/dev/null && echo "✓ 4.png"
    echo ""
    echo "✅ All images copied successfully!"
    ls -lh public/*.png
else
    echo "⚠ Images not found. Please ensure 1.png, 2.png, 3.png, 4.png are in the test purpose folder root."
fi
