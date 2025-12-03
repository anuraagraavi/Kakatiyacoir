# Images Directory

This directory is for storing static image assets that will be served directly by the application.

## Usage

Place your image files in this directory. Images can be referenced in your code using:

```typescript
// In React components
<img src="/assets/images/your-image.jpg" alt="Description" />

// Or in CSS
background-image: url('/assets/images/your-image.jpg');
```

## File Organization

You can organize images into subdirectories if needed:
- `public/assets/images/hero/` - Hero section images
- `public/assets/images/products/` - Product images
- `public/assets/images/logo/` - Logo files
- etc.

## Supported Formats

Common image formats are supported:
- `.jpg` / `.jpeg`
- `.png`
- `.webp`
- `.svg`
- `.gif`

## Notes

- Images in the `public` folder are served from the root URL path
- Use descriptive filenames for better organization
- Optimize images before adding them to reduce bundle size
- Consider using WebP format for better compression





