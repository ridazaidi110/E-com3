# Public Images Folder

Images placed in the `public/images/` folder can be referenced directly in your products.json file.

## How to Use

1. Place your images in this folder (e.g., `product-1.jpg`, `product-2.jpg`)
2. Reference them in `src/data/products.json` like this:

```json
{
  "images": [
    "/images/product-1.jpg",
    "/images/product-2.jpg",
    "/images/product-1-3.jpg",
    "/images/product-1-4.jpg"
  ]
}
```

The `/images/` path will work because Vite serves files from the `public` folder at the root URL.

