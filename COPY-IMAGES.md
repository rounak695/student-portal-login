# How to Manually Copy Images to Public Folder

## Method 1: Using Terminal (Command Line)

### If images are in the project root directory:
```bash
cd "/Users/rounakpaul/Downloads/test purpose"
cp 1.png 2.png 3.png 4.png public/
```

### If images are in the parent Downloads folder:
```bash
cd "/Users/rounakpaul/Downloads/test purpose"
cp ../1.png ../2.png ../3.png ../4.png public/
```

### If images are in a different location:
```bash
cd "/Users/rounakpaul/Downloads/test purpose"
cp /path/to/your/images/1.png public/
cp /path/to/your/images/2.png public/
cp /path/to/your/images/3.png public/
cp /path/to/your/images/4.png public/
```

## Method 2: Using Finder (macOS GUI)

1. **Open Finder** and navigate to where your images are located (1.png, 2.png, 3.png, 4.png)

2. **Open another Finder window** and navigate to:
   ```
   /Users/rounakpaul/Downloads/test purpose/public
   ```

3. **Select all 4 images** (1.png, 2.png, 3.png, 4.png) from the first window

4. **Drag and drop** them into the `public` folder, OR
   - Right-click → Copy
   - Go to the `public` folder
   - Right-click → Paste

## Method 3: Verify Images Are Copied

After copying, verify they're in the right place:
```bash
cd "/Users/rounakpaul/Downloads/test purpose"
ls -la public/*.png
```

You should see:
```
public/1.png
public/2.png
public/3.png
public/4.png
```

## Quick One-Liner (if images are in Downloads folder)

```bash
cd "/Users/rounakpaul/Downloads/test purpose" && cp ../{1,2,3,4}.png public/ 2>/dev/null && echo "✓ Images copied!" || echo "⚠ Images not found in parent directory"
```

