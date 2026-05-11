# Allicoe Projects - Remedial & Construction Website

## Overview
A professional website for Allicoe Projects, specializing in building remedial, construction, and waterproofing services for strata, commercial, government, and school environments.

## Project Structure

```
Webpage/
├── index.html          # Main HTML structure
├── styles.css          # Responsive CSS styling
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## Features

### 1. **Navigation**
- Sticky navigation bar with smooth scrolling
- Logo branding
- Responsive mobile menu support

### 2. **Hero Section**
- Eye-catching headline: "Projects that require more than the surface"
- Call-to-action button
- Professional dark background design

### 3. **Services Section**
- Water Ingress & Waterproofing
- Maintenance Programs
- Government & Schools
- Concrete & Remedial Works
- Each with detailed descriptions and key features

### 4. **Core Principles**
- Compliance First
- Diagnosis Defines Repair
- Documentation & Accountability
- Continuity Through Control

### 5. **Featured Projects**
- Zetland Residential Complex
- Commercial & Government Works
- Strata & Apartment Buildings

### 6. **Why Choose Allicoe**
- Experience in remedial industry
- Full Compliance & Certification
- Complete Documentation
- Seamless Coordination

### 7. **Contact Form**
- Name, Email, Phone fields
- Project type selection
- Message textarea
- Form validation and submission handling

### 8. **Responsive Design**
- Mobile-first approach
- Breakpoints for tablets and desktop
- Touch-friendly interface

## Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with flexbox and grid
- **JavaScript (ES6)** - Interactive features and animations

## Color Scheme
- Primary Dark: `#1a1a1a`
- Primary Orange: `#ff8c00` (accent color)
- Accent Red: `#d9534f`
- Light Background: `#f5f5f5`
- Text Dark: `#333`
- Text Light: `#666`

## Key Sections

### Services
The website highlights four main service areas with hover effects and visual indicators.

### Principles
Core working principles displayed in an easy-to-scan grid format emphasizing compliance and quality.

### Projects
Featured case studies showcasing real-world applications and results.

### Contact
Integrated contact form for inquiries with service type selection.

## JavaScript Features
- Smooth scroll navigation
- Form submission handling
- Intersection Observer for scroll animations
- Active navigation highlighting
- Lazy loading support for images
- Mobile menu toggle capability

## Customization Guide

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-dark: #1a1a1a;
    --primary-orange: #ff8c00;
    /* ... other colors ... */
}
```

### Content
Update text content directly in `index.html`. Key sections:
- Hero section: Line 36-41
- Services: Line 48-81
- Principles: Line 87-108
- Projects: Line 114-127
- Contact form: Line 152-180

### Images
To add images, insert `<img>` tags with `data-src` attribute for lazy loading:
```html
<img data-src="image-path.jpg" alt="Description">
```

## Responsive Breakpoints
- **Desktop**: 1200px+ (full grid layout)
- **Tablet**: 768px - 1199px (2 columns)
- **Mobile**: Below 768px (single column)
- **Small Mobile**: Below 480px (optimized layout)

## Performance Optimizations
- CSS Grid and Flexbox for efficient layouts
- Intersection Observer for scroll-triggered animations
- Lazy loading support for images
- Minimal JavaScript for fast loading
- Optimized color and typography

## Browser Compatibility
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Future Enhancements
- [ ] Add project gallery with lightbox
- [ ] Integrate backend contact form
- [ ] Add testimonials section
- [ ] SEO optimization
- [ ] Blog/Resources section
- [ ] Team member profiles
- [ ] Service request booking system
- [ ] Multi-language support

## Getting Started

1. Clone or download the repository
2. Open `index.html` in a web browser
3. Customize content as needed
4. Deploy to your hosting

## Notes
- The contact form currently logs data to console (implement backend integration for production)
- Images should be added to an `assets/` folder
- Consider adding analytics and SEO tags for production deployment

## Support
For questions or modifications, refer to the HTML, CSS, and JavaScript files with detailed comments.

---
**Allicoe Projects** - Building Remedial & Construction Works
Licensed | Insured | Safety Certified
