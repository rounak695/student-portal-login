#!/bin/bash
cd "/Users/rounakpaul/Downloads/test purpose"

echo "🔄 Updating images in public folder..."
echo ""

# Remove old images
rm -f public/*.png
echo "✓ Cleared public folder"

# Copy new images
if [ -f "1.png" ] && [ -f "2.png" ] && [ -f "3.png" ] && [ -f "4.png" ]; then
    cp 1.png public/ && echo "✓ Copied 1.png"
    cp 2.png public/ && echo "✓ Copied 2.png"
    cp 3.png public/ && echo "✓ Copied 3.png"
    cp 4.png public/ && echo "✓ Copied 4.png"
    echo ""
    echo "✅ All done! Images updated:"
    ls -lh public/*.png
else
    echo ""
    echo "❌ Error: Images not found in test purpose folder"
    echo "Please ensure these files exist:"
    echo "  - 1.png"
    echo "  - 2.png"
    echo "  - 3.png"
    echo "  - 4.png"
    echo ""
    echo "Current directory: $(pwd)"
fi


