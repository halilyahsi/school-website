const express = require('express');
const initSqlJs = require('sql.js');
const multer = require('multer');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();
const PORT = 3000;

let db;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use('/uploads', express.static('uploads'));

// Session
app.use(session({
    secret: 'school-website-secret-key-2024',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 }
}));

// Create uploads directory
['uploads', 'uploads/gallery', 'uploads/documents'].forEach(dir => {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// Multer configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const type = req.body.type || 'gallery';
        cb(null, `uploads/${type}`);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});
const upload = multer({ storage: storage });

// Save database
function saveDatabase() {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync('school.db', buffer);
}

// Initialize database
async function initDatabase() {
    const SQL = await initSqlJs();
    
    // Load existing database or create new one
    if (fs.existsSync('school.db')) {
        const fileBuffer = fs.readFileSync('school.db');
        db = new SQL.Database(fileBuffer);
    } else {
        db = new SQL.Database();
    }

    // Create tables
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            role TEXT DEFAULT 'admin',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS pages (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            slug TEXT UNIQUE NOT NULL,
            title_pl TEXT NOT NULL,
            title_en TEXT NOT NULL,
            content_pl TEXT,
            content_en TEXT,
            menu_order INTEGER DEFAULT 0,
            parent_id INTEGER DEFAULT NULL,
            is_active INTEGER DEFAULT 1,
            color TEXT DEFAULT '#007bff',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS gallery (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title_pl TEXT,
            title_en TEXT,
            image_path TEXT NOT NULL,
            category TEXT DEFAULT 'general',
            page_id INTEGER,
            is_active INTEGER DEFAULT 1,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS news (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title_pl TEXT NOT NULL,
            title_en TEXT NOT NULL,
            content_pl TEXT,
            content_en TEXT,
            image_path TEXT,
            is_featured INTEGER DEFAULT 0,
            is_active INTEGER DEFAULT 1,
            published_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS settings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            setting_key TEXT UNIQUE NOT NULL,
            setting_value TEXT,
            setting_type TEXT DEFAULT 'text'
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS documents (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title_pl TEXT NOT NULL,
            title_en TEXT NOT NULL,
            file_path TEXT NOT NULL,
            category TEXT DEFAULT 'general',
            is_active INTEGER DEFAULT 1,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            subject TEXT,
            message TEXT NOT NULL,
            is_read INTEGER DEFAULT 0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS slider (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title_pl TEXT,
            title_en TEXT,
            subtitle_pl TEXT,
            subtitle_en TEXT,
            image_path TEXT NOT NULL,
            link TEXT,
            order_num INTEGER DEFAULT 0,
            is_active INTEGER DEFAULT 1,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS events (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title_pl TEXT NOT NULL,
            title_en TEXT NOT NULL,
            description_pl TEXT,
            description_en TEXT,
            event_date DATE,
            location TEXT,
            is_active INTEGER DEFAULT 1,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // Default admin user
    const adminExists = db.exec("SELECT * FROM users WHERE username = 'admin'");
    if (adminExists.length === 0 || adminExists[0].values.length === 0) {
        const hashedPassword = bcrypt.hashSync('admin123', 10);
        db.run("INSERT INTO users (username, password, role) VALUES (?, ?, ?)", ['admin', hashedPassword, 'admin']);
    }

    // Default settings
    const defaultSettings = [
        { key: 'school_name_pl', value: 'Szkoła Podstawowa', type: 'text' },
        { key: 'school_name_en', value: 'Primary School', type: 'text' },
        { key: 'school_address', value: 'ul. Szkolna 1, 00-000 Miasto', type: 'text' },
        { key: 'school_phone', value: '+48 123 456 789', type: 'text' },
        { key: 'school_email', value: 'kontakt@szkola.pl', type: 'text' },
        { key: 'school_logo', value: '', type: 'image' },
        { key: 'primary_color', value: '#1a5f7a', type: 'color' },
        { key: 'secondary_color', value: '#ff6b35', type: 'color' },
        { key: 'footer_text_pl', value: '© 2024 Szkoła Podstawowa. Wszelkie prawa zastrzeżone.', type: 'text' },
        { key: 'footer_text_en', value: '© 2024 Primary School. All rights reserved.', type: 'text' },
        { key: 'facebook_url', value: '', type: 'url' },
        { key: 'instagram_url', value: '', type: 'url' },
        { key: 'youtube_url', value: '', type: 'url' }
    ];

    defaultSettings.forEach(setting => {
        const exists = db.exec(`SELECT * FROM settings WHERE setting_key = '${setting.key}'`);
        if (exists.length === 0 || exists[0].values.length === 0) {
            db.run("INSERT INTO settings (setting_key, setting_value, setting_type) VALUES (?, ?, ?)", 
                [setting.key, setting.value, setting.type]);
        }
    });

    // Default pages
    const defaultPages = [
        { slug: 'school-year-2025-2026', title_pl: 'ROK SZKOLNY 2025/2026', title_en: 'SCHOOL YEAR 2025/2026', color: '#e74c3c', order: 1 },
        { slug: 'school-year-2024-2025', title_pl: 'ROK SZKOLNY 2024/2025', title_en: 'SCHOOL YEAR 2024/2025', color: '#f39c12', order: 2 },
        { slug: 'school-year-2022-2023', title_pl: 'ROK SZKOLNY 2022/2023', title_en: 'SCHOOL YEAR 2022/2023', color: '#f1c40f', order: 3 },
        { slug: 'about-school', title_pl: 'O SZKOLE', title_en: 'ABOUT THE SCHOOL', color: '#27ae60', order: 4 },
        { slug: 'european-solidarity-corps', title_pl: 'EUROPEJSKI KORPUS SOLIDARNOŚCI', title_en: 'EUROPEAN SOLIDARITY CORPS', color: '#3498db', order: 5 },
        { slug: 'give-birth', title_pl: 'RODZIĆ PO LUDZKU', title_en: 'GIVE BIRTH', color: '#9b59b6', order: 6 },
        { slug: 'student', title_pl: 'UCZEŃ', title_en: 'STUDENT', color: '#1abc9c', order: 7 },
        { slug: 'documents', title_pl: 'DOKUMENTY', title_en: 'DOCUMENTS', color: '#e91e63', order: 8 },
        { slug: 'remote-learning', title_pl: 'NAUCZANIE ZDALNE', title_en: 'REMOTE LEARNING', color: '#795548', order: 9 },
        { slug: 'contact', title_pl: 'KONTAKT', title_en: 'CONTACT', color: '#607d8b', order: 10 },
        { slug: 'bip', title_pl: 'BIP', title_en: 'BIP', color: '#455a64', order: 11 },
        { slug: 'gdpr-dpo', title_pl: 'RODO / IOD', title_en: 'GDPR / DPO', color: '#37474f', order: 12 },
        { slug: 'e-journal', title_pl: 'E-DZIENNIK', title_en: 'E-JOURNAL', color: '#263238', order: 13 }
    ];

    defaultPages.forEach(page => {
        const exists = db.exec(`SELECT * FROM pages WHERE slug = '${page.slug}'`);
        if (exists.length === 0 || exists[0].values.length === 0) {
            db.run("INSERT INTO pages (slug, title_pl, title_en, color, menu_order, content_pl, content_en) VALUES (?, ?, ?, ?, ?, ?, ?)",
                [page.slug, page.title_pl, page.title_en, page.color, page.order,
                `<h1>${page.title_pl}</h1><p>Treść strony ${page.title_pl}</p>`,
                `<h1>${page.title_en}</h1><p>Content for ${page.title_en} page</p>`]);
        }
    });

    saveDatabase();
    console.log('Database initialized');
}

// Helper: Convert SQL results to object array
function queryToObjects(result) {
    if (!result || result.length === 0) return [];
    const columns = result[0].columns;
    return result[0].values.map(row => {
        const obj = {};
        columns.forEach((col, i) => obj[col] = row[i]);
        return obj;
    });
}

function queryOne(sql, params = []) {
    const stmt = db.prepare(sql);
    if (params.length) stmt.bind(params);
    if (stmt.step()) {
        const row = stmt.getAsObject();
        stmt.free();
        return row;
    }
    stmt.free();
    return null;
}

function queryAll(sql) {
    const result = db.exec(sql);
    return queryToObjects(result);
}

// Auth Middleware
const isAuthenticated = (req, res, next) => {
    if (req.session.userId) {
        next();
    } else {
        res.status(401).json({ error: 'Nieautoryzowany dostęp' });
    }
};

// ==================== PUBLIC API ====================

app.get('/api/settings', (req, res) => {
    const settings = queryAll('SELECT setting_key, setting_value FROM settings');
    const settingsObj = {};
    settings.forEach(s => settingsObj[s.setting_key] = s.setting_value);
    res.json(settingsObj);
});

app.get('/api/pages', (req, res) => {
    const pages = queryAll('SELECT * FROM pages WHERE is_active = 1 ORDER BY menu_order');
    res.json(pages);
});

app.get('/api/pages/:slug', (req, res) => {
    const page = queryOne('SELECT * FROM pages WHERE slug = ?', [req.params.slug]);
    if (page) {
        res.json(page);
    } else {
        res.status(404).json({ error: 'Sayfa bulunamadı' });
    }
});

app.get('/api/news', (req, res) => {
    const limit = req.query.limit || 10;
    const news = queryAll(`SELECT * FROM news WHERE is_active = 1 ORDER BY published_at DESC LIMIT ${limit}`);
    res.json(news);
});

app.get('/api/news/:id', (req, res) => {
    const news = queryOne('SELECT * FROM news WHERE id = ?', [parseInt(req.params.id)]);
    if (news) {
        res.json(news);
    } else {
        res.status(404).json({ error: 'Haber bulunamadı' });
    }
});

app.get('/api/gallery', (req, res) => {
    const category = req.query.category;
    let gallery;
    if (category) {
        gallery = queryAll(`SELECT * FROM gallery WHERE is_active = 1 AND category = '${category}' ORDER BY created_at DESC`);
    } else {
        gallery = queryAll('SELECT * FROM gallery WHERE is_active = 1 ORDER BY created_at DESC');
    }
    res.json(gallery);
});

app.get('/api/slider', (req, res) => {
    const slides = queryAll('SELECT * FROM slider WHERE is_active = 1 ORDER BY order_num');
    res.json(slides);
});

app.get('/api/events', (req, res) => {
    const events = queryAll('SELECT * FROM events WHERE is_active = 1 ORDER BY event_date DESC');
    res.json(events);
});

app.get('/api/documents', (req, res) => {
    const category = req.query.category;
    let documents;
    if (category) {
        documents = queryAll(`SELECT * FROM documents WHERE is_active = 1 AND category = '${category}' ORDER BY created_at DESC`);
    } else {
        documents = queryAll('SELECT * FROM documents WHERE is_active = 1 ORDER BY created_at DESC');
    }
    res.json(documents);
});

app.post('/api/contact', (req, res) => {
    const { name, email, subject, message } = req.body;
    try {
        db.run('INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)', [name, email, subject, message]);
        saveDatabase();
        res.json({ success: true, message: 'Mesaj başarıyla gönderildi' });
    } catch (error) {
        res.status(500).json({ error: 'Mesaj gönderilemedi' });
    }
});

// ==================== AUTH API ====================

app.post('/api/auth/login', (req, res) => {
    const { username, password } = req.body;
    const user = queryOne('SELECT * FROM users WHERE username = ?', [username]);
    
    if (user && bcrypt.compareSync(password, user.password)) {
        req.session.userId = user.id;
        req.session.username = user.username;
        req.session.role = user.role;
        res.json({ success: true, user: { id: user.id, username: user.username, role: user.role } });
    } else {
        res.status(401).json({ error: 'Geçersiz kullanıcı adı veya şifre' });
    }
});

app.post('/api/auth/logout', (req, res) => {
    req.session.destroy();
    res.json({ success: true });
});

app.get('/api/auth/check', (req, res) => {
    if (req.session.userId) {
        res.json({ authenticated: true, user: { id: req.session.userId, username: req.session.username, role: req.session.role } });
    } else {
        res.json({ authenticated: false });
    }
});

// ==================== ADMIN API ====================

app.put('/api/admin/settings', isAuthenticated, (req, res) => {
    const settings = req.body;
    try {
        Object.keys(settings).forEach(key => {
            db.run('UPDATE settings SET setting_value = ? WHERE setting_key = ?', [settings[key], key]);
        });
        saveDatabase();
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Ayarlar güncellenemedi' });
    }
});

app.post('/api/admin/pages', isAuthenticated, (req, res) => {
    const { slug, title_pl, title_en, content_pl, content_en, color, menu_order, parent_id } = req.body;
    try {
        db.run('INSERT INTO pages (slug, title_pl, title_en, content_pl, content_en, color, menu_order, parent_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [slug, title_pl, title_en, content_pl, content_en, color || '#007bff', menu_order || 0, parent_id || null]);
        saveDatabase();
        res.json({ success: true, id: db.exec("SELECT last_insert_rowid()")[0].values[0][0] });
    } catch (error) {
        res.status(500).json({ error: 'Sayfa eklenemedi: ' + error.message });
    }
});

app.put('/api/admin/pages/:id', isAuthenticated, (req, res) => {
    const { slug, title_pl, title_en, content_pl, content_en, color, menu_order, parent_id, is_active } = req.body;
    try {
        db.run('UPDATE pages SET slug = ?, title_pl = ?, title_en = ?, content_pl = ?, content_en = ?, color = ?, menu_order = ?, parent_id = ?, is_active = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
            [slug, title_pl, title_en, content_pl, content_en, color, menu_order, parent_id, is_active, parseInt(req.params.id)]);
        saveDatabase();
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Sayfa güncellenemedi' });
    }
});

app.delete('/api/admin/pages/:id', isAuthenticated, (req, res) => {
    try {
        db.run('DELETE FROM pages WHERE id = ?', [parseInt(req.params.id)]);
        saveDatabase();
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Sayfa silinemedi' });
    }
});

app.get('/api/admin/pages', isAuthenticated, (req, res) => {
    const pages = queryAll('SELECT * FROM pages ORDER BY menu_order');
    res.json(pages);
});

app.post('/api/admin/news', isAuthenticated, upload.single('image'), (req, res) => {
    const { title_pl, title_en, content_pl, content_en, is_featured } = req.body;
    const image_path = req.file ? '/uploads/gallery/' + req.file.filename : null;
    try {
        db.run('INSERT INTO news (title_pl, title_en, content_pl, content_en, image_path, is_featured) VALUES (?, ?, ?, ?, ?, ?)',
            [title_pl, title_en, content_pl, content_en, image_path, is_featured || 0]);
        saveDatabase();
        res.json({ success: true, id: db.exec("SELECT last_insert_rowid()")[0].values[0][0] });
    } catch (error) {
        res.status(500).json({ error: 'Haber eklenemedi' });
    }
});

app.put('/api/admin/news/:id', isAuthenticated, upload.single('image'), (req, res) => {
    const { title_pl, title_en, content_pl, content_en, is_featured, is_active } = req.body;
    let image_path = req.body.existing_image;
    if (req.file) {
        image_path = '/uploads/gallery/' + req.file.filename;
    }
    try {
        db.run('UPDATE news SET title_pl = ?, title_en = ?, content_pl = ?, content_en = ?, image_path = ?, is_featured = ?, is_active = ? WHERE id = ?',
            [title_pl, title_en, content_pl, content_en, image_path, is_featured || 0, is_active, parseInt(req.params.id)]);
        saveDatabase();
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Haber güncellenemedi' });
    }
});

app.delete('/api/admin/news/:id', isAuthenticated, (req, res) => {
    try {
        db.run('DELETE FROM news WHERE id = ?', [parseInt(req.params.id)]);
        saveDatabase();
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Haber silinemedi' });
    }
});

app.get('/api/admin/news', isAuthenticated, (req, res) => {
    const news = queryAll('SELECT * FROM news ORDER BY published_at DESC');
    res.json(news);
});

app.post('/api/admin/gallery', isAuthenticated, upload.single('image'), (req, res) => {
    const { title_pl, title_en, category, page_id } = req.body;
    const image_path = req.file ? '/uploads/gallery/' + req.file.filename : null;
    try {
        db.run('INSERT INTO gallery (title_pl, title_en, image_path, category, page_id) VALUES (?, ?, ?, ?, ?)',
            [title_pl, title_en, image_path, category || 'general', page_id || null]);
        saveDatabase();
        res.json({ success: true, id: db.exec("SELECT last_insert_rowid()")[0].values[0][0], image_path });
    } catch (error) {
        res.status(500).json({ error: 'Resim eklenemedi' });
    }
});

app.delete('/api/admin/gallery/:id', isAuthenticated, (req, res) => {
    try {
        const image = queryOne('SELECT image_path FROM gallery WHERE id = ?', [parseInt(req.params.id)]);
        if (image && image.image_path) {
            const filePath = path.join(__dirname, image.image_path);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }
        db.run('DELETE FROM gallery WHERE id = ?', [parseInt(req.params.id)]);
        saveDatabase();
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Resim silinemedi' });
    }
});

app.get('/api/admin/gallery', isAuthenticated, (req, res) => {
    const gallery = queryAll('SELECT * FROM gallery ORDER BY created_at DESC');
    res.json(gallery);
});

app.post('/api/admin/slider', isAuthenticated, upload.single('image'), (req, res) => {
    const { title_pl, title_en, subtitle_pl, subtitle_en, link, order_num } = req.body;
    const image_path = req.file ? '/uploads/gallery/' + req.file.filename : null;
    try {
        db.run('INSERT INTO slider (title_pl, title_en, subtitle_pl, subtitle_en, image_path, link, order_num) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [title_pl, title_en, subtitle_pl, subtitle_en, image_path, link, order_num || 0]);
        saveDatabase();
        res.json({ success: true, id: db.exec("SELECT last_insert_rowid()")[0].values[0][0] });
    } catch (error) {
        res.status(500).json({ error: 'Slide eklenemedi' });
    }
});

app.put('/api/admin/slider/:id', isAuthenticated, upload.single('image'), (req, res) => {
    const { title_pl, title_en, subtitle_pl, subtitle_en, link, order_num, is_active } = req.body;
    let image_path = req.body.existing_image;
    if (req.file) {
        image_path = '/uploads/gallery/' + req.file.filename;
    }
    try {
        db.run('UPDATE slider SET title_pl = ?, title_en = ?, subtitle_pl = ?, subtitle_en = ?, image_path = ?, link = ?, order_num = ?, is_active = ? WHERE id = ?',
            [title_pl, title_en, subtitle_pl, subtitle_en, image_path, link, order_num, is_active, parseInt(req.params.id)]);
        saveDatabase();
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Slide güncellenemedi' });
    }
});

app.delete('/api/admin/slider/:id', isAuthenticated, (req, res) => {
    try {
        db.run('DELETE FROM slider WHERE id = ?', [parseInt(req.params.id)]);
        saveDatabase();
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Slide silinemedi' });
    }
});

app.get('/api/admin/slider', isAuthenticated, (req, res) => {
    const slides = queryAll('SELECT * FROM slider ORDER BY order_num');
    res.json(slides);
});

app.post('/api/admin/documents', isAuthenticated, upload.single('file'), (req, res) => {
    const { title_pl, title_en, category } = req.body;
    const file_path = req.file ? '/uploads/documents/' + req.file.filename : null;
    try {
        db.run('INSERT INTO documents (title_pl, title_en, file_path, category) VALUES (?, ?, ?, ?)',
            [title_pl, title_en, file_path, category || 'general']);
        saveDatabase();
        res.json({ success: true, id: db.exec("SELECT last_insert_rowid()")[0].values[0][0] });
    } catch (error) {
        res.status(500).json({ error: 'Belge eklenemedi' });
    }
});

app.delete('/api/admin/documents/:id', isAuthenticated, (req, res) => {
    try {
        const doc = queryOne('SELECT file_path FROM documents WHERE id = ?', [parseInt(req.params.id)]);
        if (doc && doc.file_path) {
            const filePath = path.join(__dirname, doc.file_path);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }
        db.run('DELETE FROM documents WHERE id = ?', [parseInt(req.params.id)]);
        saveDatabase();
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Belge silinemedi' });
    }
});

app.get('/api/admin/documents', isAuthenticated, (req, res) => {
    const documents = queryAll('SELECT * FROM documents ORDER BY created_at DESC');
    res.json(documents);
});

app.get('/api/admin/contacts', isAuthenticated, (req, res) => {
    const contacts = queryAll('SELECT * FROM contacts ORDER BY created_at DESC');
    res.json(contacts);
});

app.put('/api/admin/contacts/:id/read', isAuthenticated, (req, res) => {
    try {
        db.run('UPDATE contacts SET is_read = 1 WHERE id = ?', [parseInt(req.params.id)]);
        saveDatabase();
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Mesaj güncellenemedi' });
    }
});

app.delete('/api/admin/contacts/:id', isAuthenticated, (req, res) => {
    try {
        db.run('DELETE FROM contacts WHERE id = ?', [parseInt(req.params.id)]);
        saveDatabase();
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Mesaj silinemedi' });
    }
});

app.post('/api/admin/events', isAuthenticated, (req, res) => {
    const { title_pl, title_en, description_pl, description_en, event_date, location } = req.body;
    try {
        db.run('INSERT INTO events (title_pl, title_en, description_pl, description_en, event_date, location) VALUES (?, ?, ?, ?, ?, ?)',
            [title_pl, title_en, description_pl, description_en, event_date, location]);
        saveDatabase();
        res.json({ success: true, id: db.exec("SELECT last_insert_rowid()")[0].values[0][0] });
    } catch (error) {
        res.status(500).json({ error: 'Etkinlik eklenemedi' });
    }
});

app.put('/api/admin/events/:id', isAuthenticated, (req, res) => {
    const { title_pl, title_en, description_pl, description_en, event_date, location, is_active } = req.body;
    try {
        db.run('UPDATE events SET title_pl = ?, title_en = ?, description_pl = ?, description_en = ?, event_date = ?, location = ?, is_active = ? WHERE id = ?',
            [title_pl, title_en, description_pl, description_en, event_date, location, is_active, parseInt(req.params.id)]);
        saveDatabase();
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Etkinlik güncellenemedi' });
    }
});

app.delete('/api/admin/events/:id', isAuthenticated, (req, res) => {
    try {
        db.run('DELETE FROM events WHERE id = ?', [parseInt(req.params.id)]);
        saveDatabase();
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: 'Etkinlik silinemedi' });
    }
});

app.get('/api/admin/events', isAuthenticated, (req, res) => {
    const events = queryAll('SELECT * FROM events ORDER BY event_date DESC');
    res.json(events);
});

app.put('/api/admin/change-password', isAuthenticated, (req, res) => {
    const { currentPassword, newPassword } = req.body;
    const user = queryOne('SELECT * FROM users WHERE id = ?', [req.session.userId]);
    
    if (user && bcrypt.compareSync(currentPassword, user.password)) {
        const hashedPassword = bcrypt.hashSync(newPassword, 10);
        db.run('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, req.session.userId]);
        saveDatabase();
        res.json({ success: true });
    } else {
        res.status(400).json({ error: 'Mevcut şifre yanlış' });
    }
});

app.post('/api/admin/upload', isAuthenticated, upload.single('file'), (req, res) => {
    if (req.file) {
        const type = req.body.type || 'gallery';
        res.json({ success: true, path: `/uploads/${type}/${req.file.filename}` });
    } else {
        res.status(400).json({ error: 'Dosya yüklenemedi' });
    }
});

// SPA routing
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
initDatabase().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running: http://localhost:${PORT}`);
        console.log(`Admin Panel: http://localhost:${PORT}/admin.html`);
        console.log('Default admin login: admin / admin123');
    });
}).catch(err => {
    console.error('Database error:', err);
});
