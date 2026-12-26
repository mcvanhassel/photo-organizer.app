# Photo Organizer - Website

This is the official website for **Photo Organizer**, an intelligent desktop application for organizing photos and videos with automatic sorting, duplicate detection, and privacy-focused local processing.

## 🌐 Website: [organizer.flipfocus.nl](https://organizer.flipfocus.nl/)

## 🚀 SEO Optimizations Implemented

### Core SEO Features
- ✅ **Structured Data (JSON-LD)** - Rich snippets for search engines
- ✅ **Open Graph Tags** - Enhanced social media sharing
- ✅ **Twitter Card Meta Tags** - Optimized Twitter sharing
- ✅ **Semantic HTML** - Proper heading hierarchy and semantic elements
- ✅ **Meta Descriptions** - Unique descriptions for all pages
- ✅ **Canonical URLs** - Prevent duplicate content issues
- ✅ **XML Sitemap** - Help search engines discover all pages
- ✅ **Robots.txt** - Proper crawling directives
- ✅ **Mobile-First Design** - Responsive and mobile-optimized
- ✅ **Fast Loading** - Optimized images and minimal CSS/JS

### Technical SEO
- ✅ **Proper URL Structure** - Clean, descriptive URLs
- ✅ **Alt Text for Images** - Accessibility and SEO
- ✅ **ARIA Labels** - Enhanced accessibility
- ✅ **Schema.org Markup** - SoftwareApplication structured data
- ✅ **Performance Optimizations** - DNS prefetch, lazy loading
- ✅ **SSL Ready** - HTTPS configuration
- ✅ **Cross-Platform Meta Tags** - Apple/Microsoft specific tags

### Content Optimization
- ✅ **Keyword Research Integration** - Target relevant search terms
- ✅ **User Intent Optimization** - Content matches search intent
- ✅ **Local Business Schema** - Enhanced business information
- ✅ **FAQ Structure** - Potential for featured snippets
- ✅ **Call-to-Action Optimization** - Clear conversion paths

## 🛠️ Technology Stack

- **Jekyll** - Static site generator
- **Tailwind CSS v4** - Utility-first CSS framework
- **pnpm** - Fast, disk-efficient package manager
- **GitHub Pages** - Hosting platform
- **Structured Data** - JSON-LD for rich snippets

## 📱 Download the App

- [Download for macOS](https://apps.apple.com/us/app/flipfocus-photo-organizer/id6743702259) - App Store
- [Download for Windows](https://apps.microsoft.com/detail/9N0T4WCLMJ63) - Microsoft Store

## 🎯 Key Features Highlighted

### 🧠 Smart Organization
- Automatic sorting based on date, device, and EXIF data
- Intelligent duplicate detection and metadata extraction
- Customizable folder structures

### 🔒 Privacy First
- 100% offline operation
- No data collection or transmission
- Complete local processing

### ⚙️ Complete Control
- Customizable organization rules
- File renaming capabilities
- Duplicate handling options

## 📊 SEO Performance

The website is optimized for the following primary keywords:
- Photo organizer
- Photo management
- Image organization
- Picture organizer
- EXIF sorting
- Duplicate photos
- Desktop photo app
- Privacy-focused photo tool

## 🏗️ Development

The Mac site is a static Jekyll build, including the English root, `/nl/`, `/de/`, `/fr/`, `/es/` and `/it/`. Use Ruby 3.3 and Node 22 as in the Pages workflow. Install Ruby dependencies with `bundle install` first. Use the full Jekyll build, not `--safe`: `_plugins/localized_pages.rb` generates the locale and article routes.

- `_data/ui/` holds site copy. `_data/support.json` and `_data/legal/` supply localized support and policy texts. Preserve the original English legal wording when updating translations.
- `guide_paths` in `_config.yml` maps stable URLs to `_data/guides/<key>.json`. Each guide needs a title, description and Markdown body in all six languages. Use the fictional Alex/Lake Como collection only, never customer or developer data.
- `assets/media/` is tracked. `node scripts/prepare-media.mjs` is only for refreshing the assets from the sibling desktop project's synthetic screenshots, captions and two rendered previews. Requires cwebp and FFmpeg.
- Run `node scripts/check-site.mjs` after the production build to check routes, local links, alternate languages, forms and media. Update expected page counts when adding guides.
- A push to `main` deploys the built site via GitHub Pages. Check the live homepage, `/nl/guides/` and `/sitemap.xml` after deployment. Website analytics loads only on consent in production.

### Setup
```bash
# Install dependencies
pnpm install

# Build CSS
pnpm run build

# Watch for changes
pnpm run watch
```

### Jekyll Development
```bash
# Serve locally
bundle exec jekyll serve

# Build for production and validate all locales
JEKYLL_ENV=production bundle exec jekyll build
node scripts/check-site.mjs
```

## 📈 Analytics & Monitoring

- Google Search Console integration ready
- Schema markup validation
- Mobile-friendly test optimized
- Page speed insights optimized

## 🔍 SEO Checklist

- [x] Title tags optimized (under 60 characters)
- [x] Meta descriptions compelling (under 160 characters)
- [x] Headers properly structured (H1-H6)
- [x] Images optimized with alt text
- [x] Internal linking strategy implemented
- [x] Schema markup for software application
- [x] Social media meta tags
- [x] XML sitemap generated
- [x] Robots.txt configured
- [x] Mobile responsiveness verified
- [x] Page loading speed optimized
- [x] SSL certificate ready
- [x] Canonical URLs set
- [x] Structured data implemented

## 📄 License

© 2026 Maurits van Hassel. All rights reserved.

Part of the [FlipFocus](https://www.flipfocus.nl) family of privacy-first utility apps.

Developed by [Mcvanhassel Web Development](https://mcvanhassel.com).
