# How to Modify Product Images

You can modify product images in several ways. Here are your options:

## Option 1: Replace Image URLs (Easiest)

Simply edit `src/data/products.json` and replace the URLs in the `images` array:

```json
{
  "id": 1,
  "name": "Premium Leather Jacket",
  "images": [
    "https://your-image-url-1.com/image.jpg",
    "https://your-image-url-2.com/image.jpg",
    "https://your-image-url-3.com/image.jpg",
    "https://your-image-url-4.com/image.jpg"
  ]
}
```

**Pros:**
- No need to download/store images locally
- Works immediately
- Good for testing

**Cons:**
- Requires images to be hosted online
- External dependencies

---

## Option 2: Use Local Images (Recommended for Production)

### Step 1: Add Images to Public Folder

1. Create a folder structure: `public/images/products/`
2. Add your product images there (e.g., `product-1-main.jpg`, `product-1-2.jpg`, etc.)

### Step 2: Update products.json

Reference images using the `/images/products/` path:

```json
{
  "id": 1,
  "name": "Premium Leather Jacket",
  "images": [
    "/images/products/product-1-main.jpg",
    "/images/products/product-1-2.jpg",
    "/images/products/product-1-3.jpg",
    "/images/products/product-1-4.jpg"
  ]
}
```

**Pros:**
- Full control over images
- No external dependencies
- Better performance (local assets)
- Works offline

**Cons:**
- Need to manage image files
- Larger repository size

---

## Option 3: Use Imported Images (For Optimized Builds)

If you want Vite to optimize your images during build:

1. Place images in `src/assets/images/`
2. Import them in a separate file or use dynamic imports

**Note:** This requires more setup but provides automatic optimization.

---

## Image Requirements

For best results, use:
- **Format**: JPG (for photos) or PNG (for graphics)
- **Size**: 1200x1200px minimum (square format recommended)
- **Quality**: High resolution for zoom effects
- **Count**: 3-4 images per product (main image + detail shots)

---

## Example: Modifying a Product

Here's a complete example of modifying product #1:

**Before:**
```json
{
  "id": 1,
  "name": "Premium Leather Jacket",
  "price": 899.99,
  "images": [
    "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1200&q=80",
    "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=1200&q=80",
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&q=80",
    "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1200&q=80"
  ],
  "description": "Handcrafted premium leather jacket...",
  "category": "Fashion"
}
```

**After (with local images):**
```json
{
  "id": 1,
  "name": "Premium Leather Jacket",
  "price": 899.99,
  "images": [
    "/images/products/leather-jacket-main.jpg",
    "/images/products/leather-jacket-detail-1.jpg",
    "/images/products/leather-jacket-detail-2.jpg",
    "/images/products/leather-jacket-back.jpg"
  ],
  "description": "Handcrafted premium leather jacket...",
  "category": "Fashion"
}
```

---

## Quick Tips

1. **Keep image names descriptive** - Makes it easier to manage
2. **Use consistent naming** - e.g., `product-{id}-{number}.jpg`
3. **Optimize images** - Compress large images before adding (use tools like TinyPNG)
4. **Test after changes** - Run `npm run dev` to see your changes

---

## Need Help?

- All product data is in: `src/data/products.json`
- Public images folder: `public/images/` (create if needed)
- Assets folder: `src/assets/images/` (for imported images)

