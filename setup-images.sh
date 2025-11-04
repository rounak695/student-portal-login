#!/bin/bash

# Script to move PNG images to the public folder
# Run this script from the project root directory

echo "Setting up images for Student Portal..."

# Create public directory if it doesn't exist
mkdir -p public

# Move PNG images from root to public folder
if [ -f "1.png" ]; then
  cp 1.png public/ && echo "✓ Moved 1.png"
else
  echo "⚠ 1.png not found in root directory"
fi

if [ -f "2.png" ]; then
  cp 2.png public/ && echo "✓ Moved 2.png"
else
  echo "⚠ 2.png not found in root directory"
fi

if [ -f "3.png" ]; then
  cp 3.png public/ && echo "✓ Moved 3.png"
else
  echo "⚠ 3.png not found in root directory"
fi

if [ -f "4.png" ]; then
  cp 4.png public/ && echo "✓ Moved 4.png"
else
  echo "⚠ 4.png not found in root directory"
fi

echo ""
echo "Setup complete! Images should now be in the public/ folder."
echo "Make sure all 4 images (1.png, 2.png, 3.png, 4.png) are present."

