# V-MAC - Veterinary Medicine and Animal Welfare Club Website

## Project Overview

This is a professional, dynamic website for the Veterinary Medicine and Animal Welfare Club (V-MAC) at Gono Bishwabidyalay (Gono University). The website features a premium blue color theme with veterinary elements and includes a complete admin panel for content management.

## Features Implemented

### ✅ Public Features

1. **Auto-Sliding Notice Board**
   - Displays multiple notices with automatic sliding animation
   - Changes every 5 seconds
   - Located at the top of the page

2. **About Us Section**
   - Features an image and description text
   - Fully editable from admin panel

3. **Articles Section**
   - Display articles with images, author names, and content
   - "Read More" button opens full article in a modal
   - Most recent article displayed on main page
   - "See More Articles" button shows all articles

4. **Gallery**
   - Photo grid with captions
   - Most recent photo displayed on main page
   - "See More Photos" button shows all gallery items
   - Hover effects reveal captions

5. **Committee Members**
   - Display member photos, names, and positions
   - First 2 members shown on main page
   - "See More Members" button shows all committee members
   - Sorted by position number

6. **Contact Information**
   - Address: Gono Bishwabidyalay (Gono University), Nolam, P.O. Mirzanagar via Savar Cantonment, Ashulia, Savar, Dhaka-1344, Bangladesh
   - Email: vmac.gb.2025@gmail.com
   - Facebook page link: https://www.facebook.com/share/1VV4Y153qe/

7. **Comment System**
   - Users can submit comments
   - Comments are sent via email to vmac.gb.2025@gmail.com
   - Opens user's default email client

8. **Responsive Design**
   - Mobile-friendly hamburger menu
   - Adapts to all screen sizes
   - Professional veterinary theme with blue colors

### ✅ Admin Panel Features

**Access:** Settings > Customize (Password: `Chayon@1810695017`)

1. **Notice Management**
   - Add new notices
   - Delete existing notices
   - All notices displayed on notice board

2. **About Us Management**
   - Upload/change about section image
   - Edit about text content
   - Real-time preview on main page

3. **Articles Management**
   - Upload article image
   - Add author name
   - Write article title and full content
   - Delete articles
   - Position: Most recent article appears first

4. **Gallery Management**
   - Upload photos with file input
   - Add captions for each photo
   - Delete photos
   - Position: Most recent photo appears first

5. **Committee Members Management**
   - Upload member photo
   - Add name and title/position
   - Set position number (1 = top, 2 = second, etc.)
   - Delete members
   - Automatic sorting by position number

6. **Password Change**
   - Verify current password
   - Set new password
   - Confirm new password
   - Secure password storage

## Technical Details

### Technology Stack
- **HTML5** - Semantic structure
- **CSS3** - Premium blue theme with animations
- **JavaScript (Vanilla)** - Dynamic functionality
- **LocalStorage** - Data persistence

### Data Storage
All data is stored in browser's localStorage:
- `vmac_password` - Admin password (default: Chayon@1810695017)
- `vmac_notices` - Array of notice objects
- `vmac_about` - About section data (image + text)
- `vmac_articles` - Array of article objects
- `vmac_gallery` - Array of gallery item objects
- `vmac_committee` - Array of committee member objects

### Image Upload
- Uses file input for image uploads
- Converts images to Base64 format for storage
- No external URLs required for images
- Supports all common image formats (JPG, PNG, GIF, etc.)

### Color Theme
- Primary Blue: #1e3a8a
- Secondary Blue: #3b82f6
- Light Blue: #dbeafe
- Dark Blue: #1e40af
- Accent Blue: #60a5fa
- Warning (Notice): #f59e0b
- Professional gradient backgrounds

### Veterinary Elements
- Paw icons
- Stethoscope icons
- Animal icons (dog)
- Floating animations
- Health & welfare theme

## File Structure
```
v-mac/
├── index.html          # Main HTML file with all sections
├── css/
│   └── style.css       # Premium blue theme styles
├── js/
│   └── main.js         # All JavaScript functionality
└── README.md           # Project documentation
```

## Functional Entry URIs

### Main Pages
- `/` or `/index.html` - Home page with all sections

### Sections (Anchors)
- `#home` - Hero section
- `#notices` - Notice board
- `#about` - About Us section
- `#articles` - Articles section
- `#gallery` - Gallery section
- `#committee` - Committee members section
- `#comments` - Comment form section
- `#contact` - Contact information

### Admin Access
1. Click hamburger menu (3 lines)
2. Click "Settings"
3. Click "Customize"
4. Enter password: `Chayon@1810695017`
5. Access admin panel

## Features Not Yet Implemented

All requested features have been successfully implemented! ✅

## Recommended Next Steps

### Phase 1: Content Enhancement
1. **Add Default Content**
   - Add sample articles about veterinary topics
   - Upload gallery photos from V-MAC events
   - Add committee member information

2. **SEO Optimization**
   - Add meta descriptions
   - Add Open Graph tags for social media
   - Create favicon with V-MAC logo

### Phase 2: Feature Enhancements
1. **Search Functionality**
   - Add search bar for articles
   - Filter gallery by date or category

2. **Event Calendar**
   - Add events section
   - Calendar integration
   - Event registration forms

3. **Newsletter Subscription**
   - Email subscription form
   - Newsletter archive

### Phase 3: Advanced Features
1. **Member Login Portal**
   - Member authentication
   - Member-only content
   - Profile management

2. **Blog Comments**
   - Allow comments on articles
   - Comment moderation

3. **Multi-language Support**
   - English and Bengali language options
   - Language switcher

### Phase 4: Technical Improvements
1. **Backend Integration**
   - Move from localStorage to database
   - Server-side image storage
   - API integration

2. **Performance Optimization**
   - Image compression
   - Lazy loading
   - CDN integration

3. **Analytics**
   - Add Google Analytics
   - Visitor statistics
   - Popular content tracking

## Browser Support
- Chrome (Recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Security Notes
- Admin password is stored in localStorage (should be moved to backend for production)
- All data is stored locally in user's browser
- For production deployment, consider implementing backend authentication

## Credits
**Developed by:** Robay Islam Chayon

## Contact & Support
For any issues or feature requests, please contact:
- Email: vmac.gb.2025@gmail.com
- Facebook: https://www.facebook.com/share/1VV4Y153qe/

---

© 2025 Veterinary Medicine and Animal Welfare Club (V-MAC). All rights reserved.