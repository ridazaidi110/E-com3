# Product Images

Place your product images in this folder.

## Structure

You can organize images by product ID or name:
- `product-1-1.jpg`, `product-1-2.jpg`, etc.
- Or: `leather-jacket-1.jpg`, `leather-jacket-2.jpg`, etc.

## Usage in products.json

After adding images here, reference them like this:

```json
{
  "id": 1,
  "name": "Premium Leather Jacket",
  "images": [
    "/src/assets/images/product-1-1.jpg",
    "/src/assets/images/product-1-2.jpg",
    "/src/assets/images/product-1-3.jpg",
    "/src/assets/images/product-1-4.jpg"
  ]
}
```

Or use relative imports in Vite:

```json
{
  "images": [
    "/assets/images/product-1-1.jpg",
    "/assets/images/product-1-2.jpg"
  ]
}
```

## Image Recommendations

- **Format**: JPG or PNG
- **Size**: 1200x1200px or larger (square format works best)
- **Quality**: High quality images for best results
- **Count**: 3-4 images per product recommended

