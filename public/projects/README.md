# Project Images Directory

This directory contains images for all portfolio projects.

## Structure

Each project has its own directory named after the project `slug` from `data/projects.ts`.

```
projects/
├── abs-plumbing/
├── handyman-project/
├── localfy/
├── negozapp/
├── oasis-landing/
├── oasis-oakland/
├── onlypic/
├── strategika-agency/
├── terra-sensv/
├── u-market/
├── zalabs-digital/
└── zummit-payments/
```

## Image Requirements

### For each project directory, add:

1. **main.jpg** - Main project image (used in cards and headers)
   - Recommended size: 1200x630px
   - Format: JPG or PNG
   - Should showcase the project's main interface

2. **Additional screenshots** - As defined in `images` array in projects.ts
   - Example: `dashboard.jpg`, `features.jpg`, `mobile.jpg`, etc.
   - Recommended size: 1200x800px
   - Format: JPG or PNG

## Example Structure

```
negozapp/
├── main.jpg           # Main project image
├── dashboard.jpg      # Screenshot 1
├── catalog.jpg        # Screenshot 2
└── crm.jpg           # Screenshot 3
```

## Notes

- All images should be optimized for web (compressed)
- Use descriptive names that match the image content
- Keep file sizes under 500KB when possible
- Maintain consistent aspect ratios within each project
