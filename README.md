# School Website

Multi-language (Polish/English) school website with full-featured admin panel.

## Features

### Main Website
- 🌐 **Multi-language Support**: Polish (default) and English
- 🎨 **Modern Design**: Responsive design with Bootstrap 5
- ♿ **Accessibility Panel**: Font size, contrast, grayscale, etc.
- 🖼️ **Slider**: Dynamic image slider
- 📰 **News**: Latest news section
- 📅 **Events**: Upcoming events
- 🖼️ **Gallery**: Photo gallery
- 📄 **Documents**: Downloadable documents

### Admin Panel
- 📊 **Dashboard**: General statistics
- 📄 **Page Management**: Edit all pages
- 📰 **News Management**: Add/edit/delete news
- 🖼️ **Slider Management**: Manage slider images
- 🖼️ **Gallery Management**: Upload/delete photos
- 📁 **Document Management**: Upload PDF and other documents
- 📅 **Event Management**: Add/edit events
- 📧 **Message Management**: Contact form messages
- ⚙️ **Settings**: Site settings, colors, social media
- ✏️ **Rich Text Editor**: Quill editor with rich content (images, videos, links)
- 🌐 **Multi-language Admin**: Admin panel PL/EN language support

## Installation

### Requirements
- Node.js 18+
- npm

### Steps

1. **Install dependencies:**
```bash
cd school-website
npm install
```

2. **Start server:**
```bash
npm start
```

3. **Open in browser:**
- Homepage: http://localhost:3000
- Admin Panel: http://localhost:3000/admin.html

### Default Admin Login
- **Username:** admin
- **Password:** admin123

⚠️ **IMPORTANT:** Change the password after first login!

## Technologies

- **Frontend:** HTML5, CSS3, JavaScript, Bootstrap 5
- **Backend:** Node.js, Express.js
- **Database:** SQLite (sql.js - no native module required)
- **Rich Text Editor:** Quill.js
- **File Upload:** Multer
- **Authentication:** bcryptjs, express-session

## File Structure

```
school-website/
├── public/
│   ├── css/
│   │   ├── style.css      # Main page styles
│   │   └── admin.css      # Admin panel styles
│   ├── js/
│   │   ├── app.js         # Main page JavaScript
│   │   ├── admin.js       # Admin panel JavaScript
│   │   └── translations.js # Translation file
│   ├── index.html         # Homepage
│   └── admin.html         # Admin panel
├── uploads/
│   ├── gallery/           # Uploaded images
│   └── documents/         # Uploaded documents
├── server.js              # Express server
├── school.db              # SQLite database (auto-created)
├── package.json
└── README.md
```

## Menu Pages

Pages created based on requirements:
1. ROK SZKOLNY 2025/2026 (SCHOOL YEAR 2025/2026)
2. ROK SZKOLNY 2024/2025 (SCHOOL YEAR 2024/2025)
3. ROK SZKOLNY 2022/2023 (SCHOOL YEAR 2022/2023)
4. O SZKOLE (ABOUT THE SCHOOL)
5. EUROPEJSKI KORPUS SOLIDARNOŚCI (EUROPEAN SOLIDARITY CORPS)
6. RODZIĆ PO LUDZKU (GIVE BIRTH)
7. UCZEŃ (STUDENT)
8. DOKUMENTY (DOCUMENTS)
9. NAUCZANIE ZDALNE (REMOTE LEARNING)
10. KONTAKT (CONTACT)
11. BIP
12. RODO / IOD (GDPR / DPO)
13. E-DZIENNIK (E-JOURNAL)

## API Endpoints

### Public API
- `GET /api/settings` - Site settings
- `GET /api/pages` - All pages
- `GET /api/pages/:slug` - Single page
- `GET /api/news` - News
- `GET /api/gallery` - Gallery
- `GET /api/slider` - Slider
- `GET /api/events` - Events
- `GET /api/documents` - Documents
- `POST /api/contact` - Contact form

### Admin API (Authentication required)
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout
- `PUT /api/admin/settings` - Update settings
- `POST/PUT/DELETE /api/admin/pages` - Page management
- `POST/PUT/DELETE /api/admin/news` - News management
- `POST/PUT/DELETE /api/admin/slider` - Slider management
- `POST/DELETE /api/admin/gallery` - Gallery management
- `POST/DELETE /api/admin/documents` - Document management
- `POST/PUT/DELETE /api/admin/events` - Event management
- `GET/PUT/DELETE /api/admin/contacts` - Message management

## License

This project was developed for educational purposes.
