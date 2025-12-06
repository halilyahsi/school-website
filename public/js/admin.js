// Admin Panel JavaScript

let currentUser = null;
let settings = {};
let adminLang = localStorage.getItem('adminLang') || 'pl';

// Admin panel translations
const adminTranslations = {
    pl: {
        dashboard: 'Panel główny',
        pages: 'Strony',
        news: 'Aktualności',
        slider: 'Slider',
        gallery: 'Galeria',
        documents: 'Dokumenty',
        events: 'Wydarzenia',
        messages: 'Wiadomości',
        settings: 'Ustawienia',
        view_site: 'Zobacz stronę',
        logout: 'Wyloguj się',
        photos: 'Zdjęcia',
        add_page: 'Dodaj stronę',
        add_news: 'Dodaj aktualność',
        add_slide: 'Dodaj slide',
        add_photo: 'Dodaj zdjęcie',
        add_document: 'Dodaj dokument',
        add_event: 'Dodaj wydarzenie',
        save: 'Zapisz',
        cancel: 'Anuluj',
        delete: 'Usuń',
        edit: 'Edytuj',
        active: 'Aktywna',
        inactive: 'Nieaktywna',
        title_pl: 'Tytuł (PL)',
        title_en: 'Tytuł (EN)',
        content_pl: 'Treść (PL)',
        content_en: 'Treść (EN)',
        order: 'Kolejność',
        color: 'Kolor',
        image: 'Zdjęcie',
        file: 'Plik',
        category: 'Kategoria',
        date: 'Data',
        location: 'Lokalizacja',
        status: 'Status',
        actions: 'Akcje',
        recent_news: 'Ostatnie aktualności',
        recent_messages: 'Ostatnie wiadomości',
        school_info: 'Informacje o szkole',
        school_name: 'Nazwa szkoły',
        address: 'Adres',
        phone: 'Telefon',
        email: 'Email',
        colors: 'Kolory',
        primary_color: 'Kolor główny',
        secondary_color: 'Kolor dodatkowy',
        social_media: 'Social Media',
        footer: 'Stopka',
        footer_text: 'Tekst stopki',
        change_password: 'Zmień hasło',
        current_password: 'Aktualne hasło',
        new_password: 'Nowe hasło',
        save_settings: 'Zapisz ustawienia',
        manage_pages: 'Zarządzanie stronami',
        manage_news: 'Zarządzanie aktualnościami',
        manage_slider: 'Zarządzanie sliderem',
        manage_gallery: 'Zarządzanie galerią',
        manage_documents: 'Zarządzanie dokumentami',
        manage_events: 'Zarządzanie wydarzeniami',
        no_data: 'Brak danych',
        add_news_title: 'Dodaj aktualność',
        edit_news_title: 'Edytuj aktualność',
        add_page_title: 'Dodaj stronę',
        edit_page_title: 'Edytuj stronę',
        add_slide_title: 'Dodaj slide',
        edit_slide_title: 'Edytuj slide',
        add_event_title: 'Dodaj wydarzenie',
        edit_event_title: 'Edytuj wydarzenie',
        featured: 'Wyróżniona',
        select_image: 'Wybierz zdjęcie',
        insert_from_gallery: 'Wstaw z galerii',
        close: 'Zamknij',
        subtitle_pl: 'Podtytuł (PL)',
        subtitle_en: 'Podtytuł (EN)',
        link: 'Link',
        sender: 'Nadawca',
        subject: 'Temat',
        read: 'Przeczytana',
        unread: 'Nieprzeczytana',
        login_title: 'Panel Administracyjny',
        login_subtitle: 'Zaloguj się, aby kontynuować',
        username: 'Nazwa użytkownika',
        password_label: 'Hasło',
        login_button: 'Zaloguj się',
        school_name_pl_label: 'Nazwa szkoły (PL)',
        school_name_en_label: 'Nazwa szkoły (EN)',
        footer_text_pl_label: 'Tekst stopki (PL)',
        footer_text_en_label: 'Tekst stopki (EN)',
        address: 'Adres',
        phone: 'Telefon',
        email: 'Email',
        primary_color: 'Kolor główny',
        secondary_color: 'Kolor dodatkowy',
        school_info: 'Informacje o szkole',
        colors: 'Kolory',
        footer: 'Stopka'
    },
    en: {
        dashboard: 'Dashboard',
        pages: 'Pages',
        news: 'News',
        slider: 'Slider',
        gallery: 'Gallery',
        documents: 'Documents',
        events: 'Events',
        messages: 'Messages',
        settings: 'Settings',
        view_site: 'View Site',
        logout: 'Logout',
        photos: 'Photos',
        add_page: 'Add Page',
        add_news: 'Add News',
        add_slide: 'Add Slide',
        add_photo: 'Add Photo',
        add_document: 'Add Document',
        add_event: 'Add Event',
        save: 'Save',
        cancel: 'Cancel',
        delete: 'Delete',
        edit: 'Edit',
        active: 'Active',
        inactive: 'Inactive',
        title_pl: 'Title (PL)',
        title_en: 'Title (EN)',
        content_pl: 'Content (PL)',
        content_en: 'Content (EN)',
        order: 'Order',
        color: 'Color',
        image: 'Image',
        file: 'File',
        category: 'Category',
        date: 'Date',
        location: 'Location',
        status: 'Status',
        actions: 'Actions',
        recent_news: 'Recent News',
        recent_messages: 'Recent Messages',
        school_info: 'School Information',
        school_name: 'School Name',
        address: 'Address',
        phone: 'Phone',
        email: 'Email',
        colors: 'Colors',
        primary_color: 'Primary Color',
        secondary_color: 'Secondary Color',
        social_media: 'Social Media',
        footer: 'Footer',
        footer_text: 'Footer Text',
        change_password: 'Change Password',
        current_password: 'Current Password',
        new_password: 'New Password',
        save_settings: 'Save Settings',
        manage_pages: 'Manage Pages',
        manage_news: 'Manage News',
        manage_slider: 'Manage Slider',
        manage_gallery: 'Manage Gallery',
        manage_documents: 'Manage Documents',
        manage_events: 'Manage Events',
        no_data: 'No data',
        add_news_title: 'Add News',
        edit_news_title: 'Edit News',
        add_page_title: 'Add Page',
        edit_page_title: 'Edit Page',
        add_slide_title: 'Add Slide',
        edit_slide_title: 'Edit Slide',
        add_event_title: 'Add Event',
        edit_event_title: 'Edit Event',
        featured: 'Featured',
        select_image: 'Select Image',
        insert_from_gallery: 'Insert from Gallery',
        close: 'Close',
        subtitle_pl: 'Subtitle (PL)',
        subtitle_en: 'Subtitle (EN)',
        link: 'Link',
        sender: 'Sender',
        subject: 'Subject',
        read: 'Read',
        unread: 'Unread',
        login_title: 'Admin Panel',
        login_subtitle: 'Log in to continue',
        username: 'Username',
        password_label: 'Password',
        login_button: 'Log in',
        school_name_pl_label: 'School Name (PL)',
        school_name_en_label: 'School Name (EN)',
        footer_text_pl_label: 'Footer Text (PL)',
        footer_text_en_label: 'Footer Text (EN)',
        address: 'Address',
        phone: 'Phone',
        email: 'Email',
        primary_color: 'Primary Color',
        secondary_color: 'Secondary Color',
        school_info: 'School Information',
        colors: 'Colors',
        footer: 'Footer'
    }
};

function t(key) {
    return adminTranslations[adminLang][key] || adminTranslations['pl'][key] || key;
}

function setAdminLang(lang) {
    adminLang = lang;
    localStorage.setItem('adminLang', lang);
    
    // Dashboard language buttons
    document.getElementById('admin-lang-pl')?.classList.toggle('active', lang === 'pl');
    document.getElementById('admin-lang-en')?.classList.toggle('active', lang === 'en');
    
    // Login language buttons
    document.getElementById('login-lang-pl')?.classList.toggle('active', lang === 'pl');
    document.getElementById('login-lang-en')?.classList.toggle('active', lang === 'en');
    
    updateLoginLanguage();
    updateAdminLanguage();
}

function updateLoginLanguage() {
    const loginTitle = document.getElementById('login-title');
    const loginSubtitle = document.getElementById('login-subtitle');
    const loginUsernameLabel = document.getElementById('login-username-label');
    const loginPasswordLabel = document.getElementById('login-password-label');
    const loginButtonText = document.getElementById('login-button-text');
    
    if (loginTitle) loginTitle.textContent = t('login_title');
    if (loginSubtitle) loginSubtitle.textContent = t('login_subtitle');
    if (loginUsernameLabel) loginUsernameLabel.textContent = t('username');
    if (loginPasswordLabel) loginPasswordLabel.textContent = t('password_label');
    if (loginButtonText) loginButtonText.textContent = t('login_button');
}

function updateAdminLanguage() {
    // Sidebar menu
    const sidebarLinks = document.querySelectorAll('.sidebar-nav .nav-link');
    const menuKeys = ['dashboard', 'pages', 'news', 'slider', 'gallery', 'documents', 'events', 'messages', 'settings', 'view_site', 'logout'];
    sidebarLinks.forEach((link, index) => {
        if (menuKeys[index]) {
            const icon = link.querySelector('i');
            const badge = link.querySelector('.badge');
            link.innerHTML = '';
            if (icon) link.appendChild(icon);
            link.innerHTML += ' ' + t(menuKeys[index]);
            if (badge) link.appendChild(badge);
        }
    });
    
    // Stat cards
    const statLabels = document.querySelectorAll('.stat-card .stat-info p');
    const statKeys = ['pages', 'news', 'photos', 'messages'];
    statLabels.forEach((label, index) => {
        if (statKeys[index]) label.textContent = t(statKeys[index]);
    });
    
    // Section headers
    document.querySelectorAll('.section-header h4').forEach(h => {
        const text = h.textContent.toLowerCase();
        if (text.includes('stron') || text.includes('page')) h.textContent = t('manage_pages');
        if (text.includes('aktual') || text.includes('news')) h.textContent = t('manage_news');
        if (text.includes('slider')) h.textContent = t('manage_slider');
        if (text.includes('galer') || text.includes('gallery')) h.textContent = t('manage_gallery');
        if (text.includes('dokument') || text.includes('document')) h.textContent = t('manage_documents');
        if (text.includes('wydarzen') || text.includes('event')) h.textContent = t('manage_events');
        if (text.includes('wiadom') || text.includes('message')) h.textContent = t('messages');
        if (text.includes('ustawien') || text.includes('setting')) h.textContent = t('settings');
    });
    
    // Buttons
    document.querySelectorAll('.section-header .btn-primary').forEach(btn => {
        const text = btn.textContent.toLowerCase();
        if (text.includes('stron') || text.includes('page')) btn.innerHTML = '<i class="bi bi-plus-lg"></i> ' + t('add_page');
        if (text.includes('aktual') || text.includes('news')) btn.innerHTML = '<i class="bi bi-plus-lg"></i> ' + t('add_news');
        if (text.includes('slide')) btn.innerHTML = '<i class="bi bi-plus-lg"></i> ' + t('add_slide');
        if (text.includes('zdjęc') || text.includes('photo')) btn.innerHTML = '<i class="bi bi-plus-lg"></i> ' + t('add_photo');
        if (text.includes('dokument') || text.includes('document')) btn.innerHTML = '<i class="bi bi-plus-lg"></i> ' + t('add_document');
        if (text.includes('wydarzen') || text.includes('event')) btn.innerHTML = '<i class="bi bi-plus-lg"></i> ' + t('add_event');
    });
    
    // Card headers
    document.querySelectorAll('.card-header h5').forEach(h => {
        const text = h.textContent.toLowerCase();
        if (text.includes('aktual') || text.includes('news')) h.innerHTML = '<i class="bi bi-clock-history"></i> ' + t('recent_news');
        if (text.includes('wiadom') || text.includes('message')) h.innerHTML = '<i class="bi bi-envelope-open"></i> ' + t('recent_messages');
        if (text.includes('informac') || text.includes('school info')) h.innerHTML = '<i class="bi bi-building"></i> ' + t('school_info');
        if (text.includes('kolor') || text.includes('color')) h.innerHTML = '<i class="bi bi-palette"></i> ' + t('colors');
        if (text.includes('social')) h.innerHTML = '<i class="bi bi-share"></i> ' + t('social_media');
        if (text.includes('stopk') || text.includes('footer')) h.innerHTML = '<i class="bi bi-card-text"></i> ' + t('footer');
        if (text.includes('hasło') || text.includes('password')) h.innerHTML = '<i class="bi bi-key"></i> ' + t('change_password');
    });
    
    // Modal translations - data-i18n attributes
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (adminTranslations[adminLang][key]) {
            el.textContent = adminTranslations[adminLang][key];
        }
    });
    
    // Modal buttons
    document.querySelectorAll('.modal-footer .btn-secondary').forEach(btn => {
        if (btn.textContent.includes('Anuluj') || btn.textContent.includes('Cancel')) {
            btn.textContent = t('cancel');
        }
        if (btn.textContent.includes('Zamknij') || btn.textContent.includes('Close')) {
            btn.textContent = t('close');
        }
    });
    document.querySelectorAll('.modal-footer .btn-primary').forEach(btn => {
        if (btn.textContent.includes('Zapisz') || btn.textContent.includes('Save')) {
            btn.textContent = t('save');
        }
    });
    
    // Table headers
    updateTableHeaders();
    
    // Update active section title
    const activeSection = document.querySelector('.admin-section:not(.d-none)');
    if (activeSection) {
        const sectionId = activeSection.id.replace('section-', '');
        const sectionTitle = document.getElementById('section-title');
        if (sectionTitle) {
            sectionTitle.textContent = t(sectionId);
        }
    }
}

function updateTableHeaders() {
    const headerMappings = {
        'Kolejność': 'order',
        'Order': 'order',
        'Tytuł (PL)': 'title_pl',
        'Title (PL)': 'title_pl',
        'Tytuł (EN)': 'title_en',
        'Title (EN)': 'title_en',
        'Kolor': 'color',
        'Color': 'color',
        'Status': 'status',
        'Akcje': 'actions',
        'Actions': 'actions',
        'Zdjęcie': 'image',
        'Image': 'image',
        'Data': 'date',
        'Date': 'date',
        'Kategoria': 'category',
        'Category': 'category',
        'Lokalizacja': 'location',
        'Location': 'location',
        'Nadawca': 'sender',
        'Sender': 'sender',
        'Temat': 'subject',
        'Subject': 'subject'
    };
    
    document.querySelectorAll('table th').forEach(th => {
        const text = th.textContent.trim();
        if (headerMappings[text]) {
            th.textContent = t(headerMappings[text]);
        }
    });
}

// On page load
document.addEventListener('DOMContentLoaded', async () => {
    // Update language buttons (login and dashboard)
    document.getElementById('admin-lang-pl')?.classList.toggle('active', adminLang === 'pl');
    document.getElementById('admin-lang-en')?.classList.toggle('active', adminLang === 'en');
    document.getElementById('login-lang-pl')?.classList.toggle('active', adminLang === 'pl');
    document.getElementById('login-lang-en')?.classList.toggle('active', adminLang === 'en');
    
    // Update login page language
    updateLoginLanguage();
    
    await checkAuth();
});

// ==================== AUTH ====================

async function checkAuth() {
    try {
        const response = await fetch('/api/auth/check');
        const data = await response.json();
        
        if (data.authenticated) {
            currentUser = data.user;
            showDashboard();
        } else {
            showLoginPage();
        }
    } catch (error) {
        showLoginPage();
    }
}

function showLoginPage() {
    document.getElementById('login-page').classList.remove('d-none');
    document.getElementById('admin-dashboard').classList.add('d-none');
}

function showDashboard() {
    document.getElementById('login-page').classList.add('d-none');
    document.getElementById('admin-dashboard').classList.remove('d-none');
    document.getElementById('admin-user').textContent = currentUser.username;
    
    loadDashboardData();
    loadSettings();
}

async function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorDiv = document.getElementById('login-error');
    
    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            currentUser = data.user;
            showDashboard();
        } else {
            errorDiv.textContent = data.error || 'Błąd logowania';
            errorDiv.classList.remove('d-none');
        }
    } catch (error) {
        errorDiv.textContent = 'Błąd połączenia z serwerem';
        errorDiv.classList.remove('d-none');
    }
}

async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    currentUser = null;
    showLoginPage();
}

// ==================== SECTION NAVIGATION ====================

function showSection(section) {
    // Hide all sections
    document.querySelectorAll('.admin-section').forEach(s => s.classList.add('d-none'));
    
    // Deactivate all nav links
    document.querySelectorAll('.sidebar-nav .nav-link').forEach(link => link.classList.remove('active'));
    
    // Show selected section
    document.getElementById(`section-${section}`).classList.remove('d-none');
    
    // Activate nav link
    document.querySelector(`.sidebar-nav .nav-link[onclick="showSection('${section}')"]`).classList.add('active');
    
    // Update title (with translation support)
    document.getElementById('section-title').textContent = t(section);
    
    // Load data
    switch (section) {
        case 'dashboard': loadDashboardData(); break;
        case 'pages': loadPages(); break;
        case 'news': loadNews(); break;
        case 'slider': loadSlider(); break;
        case 'gallery': loadGallery(); break;
        case 'documents': loadDocuments(); break;
        case 'events': loadEvents(); break;
        case 'messages': loadMessages(); break;
        case 'settings': loadSettingsForm(); break;
    }
    
    // Close sidebar on mobile
    if (window.innerWidth < 992) {
        toggleSidebar();
    }
}

function toggleSidebar() {
    document.getElementById('admin-sidebar').classList.toggle('show');
}

// ==================== DASHBOARD ====================

async function loadDashboardData() {
    try {
        const [pages, news, gallery, messages] = await Promise.all([
            fetch('/api/admin/pages').then(r => r.json()),
            fetch('/api/admin/news').then(r => r.json()),
            fetch('/api/admin/gallery').then(r => r.json()),
            fetch('/api/admin/contacts').then(r => r.json())
        ]);
        
        document.getElementById('stat-pages').textContent = pages.length;
        document.getElementById('stat-news').textContent = news.length;
        document.getElementById('stat-gallery').textContent = gallery.length;
        document.getElementById('stat-messages').textContent = messages.length;
        
        // Unread messages count
        const unread = messages.filter(m => !m.is_read).length;
        document.getElementById('unread-count').textContent = unread;
        
        // Recent news
        const recentNewsHtml = news.slice(0, 5).map(item => `
            <div class="recent-item">
                <div class="recent-item-icon">
                    <i class="bi bi-newspaper"></i>
                </div>
                <div class="recent-item-info">
                    <h6>${item.title_pl}</h6>
                    <span>${new Date(item.published_at).toLocaleDateString('pl-PL')}</span>
                </div>
            </div>
        `).join('') || '<p class="text-muted">Brak aktualności</p>';
        document.getElementById('recent-news').innerHTML = recentNewsHtml;
        
        // Recent messages
        const recentMessagesHtml = messages.slice(0, 5).map(item => `
            <div class="recent-item">
                <div class="recent-item-icon">
                    <i class="bi bi-envelope${item.is_read ? '-open' : ''}"></i>
                </div>
                <div class="recent-item-info">
                    <h6>${item.name}</h6>
                    <span>${item.subject || 'Brak tematu'}</span>
                </div>
            </div>
        `).join('') || '<p class="text-muted">Brak wiadomości</p>';
        document.getElementById('recent-messages').innerHTML = recentMessagesHtml;
        
    } catch (error) {
        console.error('Dashboard data error:', error);
    }
}

// ==================== PAGES ====================

async function loadPages() {
    try {
        const pages = await fetch('/api/admin/pages').then(r => r.json());
        
        const html = pages.map(page => `
            <tr>
                <td>${page.menu_order}</td>
                <td>${page.title_pl}</td>
                <td>${page.title_en}</td>
                <td><code>${page.slug}</code></td>
                <td><span class="color-preview" style="background: ${page.color}"></span></td>
                <td>
                    <span class="badge ${page.is_active ? 'badge-active' : 'badge-inactive'}">
                        ${page.is_active ? 'Aktywna' : 'Nieaktywna'}
                    </span>
                </td>
                <td>
                    <div class="btn-group">
                        <button class="btn btn-sm btn-outline-primary" onclick="editPage(${page.id})">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger" onclick="deletePage(${page.id})">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
        
        document.getElementById('pages-table').innerHTML = html || '<tr><td colspan="7" class="text-center">Brak stron</td></tr>';
    } catch (error) {
        console.error('Load pages error:', error);
    }
}

function openPageModal(page = null) {
    document.getElementById('page-form').reset();
    document.getElementById('page-id').value = '';
    document.getElementById('pageModalTitle').textContent = page ? 'Edytuj stronę' : 'Dodaj stronę';
    
    if (page) {
        document.getElementById('page-id').value = page.id;
        document.getElementById('page-title-pl').value = page.title_pl;
        document.getElementById('page-title-en').value = page.title_en;
        document.getElementById('page-slug').value = page.slug;
        document.getElementById('page-order').value = page.menu_order;
        document.getElementById('page-color').value = page.color;
        document.getElementById('page-content-pl').value = page.content_pl || '';
        document.getElementById('page-content-en').value = page.content_en || '';
        document.getElementById('page-active').checked = page.is_active == 1;
    }
    
    new bootstrap.Modal(document.getElementById('pageModal')).show();
}

async function editPage(id) {
    const pages = await fetch('/api/admin/pages').then(r => r.json());
    const page = pages.find(p => p.id === id);
    if (page) openPageModal(page);
}

async function savePage() {
    const id = document.getElementById('page-id').value;
    const data = {
        slug: document.getElementById('page-slug').value,
        title_pl: document.getElementById('page-title-pl').value,
        title_en: document.getElementById('page-title-en').value,
        content_pl: document.getElementById('page-content-pl').value,
        content_en: document.getElementById('page-content-en').value,
        color: document.getElementById('page-color').value,
        menu_order: parseInt(document.getElementById('page-order').value) || 0,
        is_active: document.getElementById('page-active').checked ? 1 : 0
    };
    
    try {
        const url = id ? `/api/admin/pages/${id}` : '/api/admin/pages';
        const method = id ? 'PUT' : 'POST';
        
        const response = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        if (response.ok) {
            bootstrap.Modal.getInstance(document.getElementById('pageModal')).hide();
            showToast('Strona została zapisana', 'success');
            loadPages();
        } else {
            const error = await response.json();
            showToast(error.error || 'Błąd zapisu', 'danger');
        }
    } catch (error) {
        showToast('Błąd połączenia', 'danger');
    }
}

async function deletePage(id) {
    if (!confirm('Czy na pewno chcesz usunąć tę stronę?')) return;
    
    try {
        const response = await fetch(`/api/admin/pages/${id}`, { method: 'DELETE' });
        if (response.ok) {
            showToast('Strona została usunięta', 'success');
            loadPages();
        }
    } catch (error) {
        showToast('Błąd usuwania', 'danger');
    }
}

// ==================== NEWS ====================

async function loadNews() {
    try {
        const news = await fetch('/api/admin/news').then(r => r.json());
        
        const html = news.map(item => `
            <tr>
                <td>
                    ${item.image_path ? `<img src="${item.image_path}" class="table-thumbnail">` : '-'}
                </td>
                <td>${item.title_pl}</td>
                <td>${new Date(item.published_at).toLocaleDateString('pl-PL')}</td>
                <td>
                    <span class="badge ${item.is_active ? 'badge-active' : 'badge-inactive'}">
                        ${item.is_active ? 'Aktywna' : 'Nieaktywna'}
                    </span>
                </td>
                <td>
                    <div class="btn-group">
                        <button class="btn btn-sm btn-outline-primary" onclick="editNews(${item.id})">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteNews(${item.id})">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
        
        document.getElementById('news-table').innerHTML = html || '<tr><td colspan="5" class="text-center">Brak aktualności</td></tr>';
    } catch (error) {
        console.error('Load news error:', error);
    }
}

function openNewsModal(news = null) {
    document.getElementById('news-form').reset();
    document.getElementById('news-id').value = '';
    document.getElementById('news-existing-image').value = '';
    document.getElementById('news-image-preview').innerHTML = '';
    document.getElementById('newsModalTitle').textContent = news ? 'Edytuj aktualność' : 'Dodaj aktualność';
    
    if (news) {
        document.getElementById('news-id').value = news.id;
        document.getElementById('news-title-pl').value = news.title_pl;
        document.getElementById('news-title-en').value = news.title_en;
        document.getElementById('news-content-pl').value = news.content_pl || '';
        document.getElementById('news-content-en').value = news.content_en || '';
        document.getElementById('news-featured').checked = news.is_featured == 1;
        document.getElementById('news-active').checked = news.is_active == 1;
        
        if (news.image_path) {
            document.getElementById('news-existing-image').value = news.image_path;
            document.getElementById('news-image-preview').innerHTML = `<img src="${news.image_path}" style="max-width: 200px; border-radius: 10px;">`;
        }
    }
    
    new bootstrap.Modal(document.getElementById('newsModal')).show();
}

async function editNews(id) {
    const news = await fetch('/api/admin/news').then(r => r.json());
    const item = news.find(n => n.id === id);
    if (item) openNewsModal(item);
}

async function saveNews() {
    const id = document.getElementById('news-id').value;
    const formData = new FormData();
    
    formData.append('title_pl', document.getElementById('news-title-pl').value);
    formData.append('title_en', document.getElementById('news-title-en').value);
    formData.append('content_pl', document.getElementById('news-content-pl').value);
    formData.append('content_en', document.getElementById('news-content-en').value);
    formData.append('is_featured', document.getElementById('news-featured').checked ? 1 : 0);
    formData.append('is_active', document.getElementById('news-active').checked ? 1 : 0);
    formData.append('existing_image', document.getElementById('news-existing-image').value);
    formData.append('type', 'gallery');
    
    const imageFile = document.getElementById('news-image').files[0];
    if (imageFile) {
        formData.append('image', imageFile);
    }
    
    try {
        const url = id ? `/api/admin/news/${id}` : '/api/admin/news';
        const method = id ? 'PUT' : 'POST';
        
        const response = await fetch(url, { method, body: formData });
        
        if (response.ok) {
            bootstrap.Modal.getInstance(document.getElementById('newsModal')).hide();
            showToast('Aktualność została zapisana', 'success');
            loadNews();
        } else {
            showToast('Błąd zapisu', 'danger');
        }
    } catch (error) {
        showToast('Błąd połączenia', 'danger');
    }
}

async function deleteNews(id) {
    if (!confirm('Czy na pewno chcesz usunąć tę aktualność?')) return;
    
    try {
        const response = await fetch(`/api/admin/news/${id}`, { method: 'DELETE' });
        if (response.ok) {
            showToast('Aktualność została usunięta', 'success');
            loadNews();
        }
    } catch (error) {
        showToast('Błąd usuwania', 'danger');
    }
}

// ==================== SLIDER ====================

async function loadSlider() {
    try {
        const slides = await fetch('/api/admin/slider').then(r => r.json());
        
        const html = slides.map(slide => `
            <div class="col-md-4">
                <div class="slider-item">
                    <img src="${slide.image_path}" alt="">
                    <div class="item-overlay">
                        <button class="btn btn-sm btn-light" onclick="editSlider(${slide.id})">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deleteSlider(${slide.id})">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </div>
                <p class="text-center small">${slide.title_pl || 'Bez tytułu'}</p>
            </div>
        `).join('');
        
        document.getElementById('slider-grid').innerHTML = html || '<div class="col-12"><p class="text-center text-muted">Brak slajdów</p></div>';
    } catch (error) {
        console.error('Load slider error:', error);
    }
}

function openSliderModal(slide = null) {
    document.getElementById('slider-form').reset();
    document.getElementById('slider-id').value = '';
    document.getElementById('slider-existing-image').value = '';
    document.getElementById('slider-image-preview').innerHTML = '';
    document.getElementById('sliderModalTitle').textContent = slide ? 'Edytuj slide' : 'Dodaj slide';
    
    if (slide) {
        document.getElementById('slider-id').value = slide.id;
        document.getElementById('slider-title-pl').value = slide.title_pl || '';
        document.getElementById('slider-title-en').value = slide.title_en || '';
        document.getElementById('slider-subtitle-pl').value = slide.subtitle_pl || '';
        document.getElementById('slider-subtitle-en').value = slide.subtitle_en || '';
        document.getElementById('slider-link').value = slide.link || '';
        document.getElementById('slider-order').value = slide.order_num;
        document.getElementById('slider-active').checked = slide.is_active == 1;
        
        if (slide.image_path) {
            document.getElementById('slider-existing-image').value = slide.image_path;
            document.getElementById('slider-image-preview').innerHTML = `<img src="${slide.image_path}" style="max-width: 200px; border-radius: 10px;">`;
        }
    }
    
    new bootstrap.Modal(document.getElementById('sliderModal')).show();
}

async function editSlider(id) {
    const slides = await fetch('/api/admin/slider').then(r => r.json());
    const slide = slides.find(s => s.id === id);
    if (slide) openSliderModal(slide);
}

async function saveSlider() {
    const id = document.getElementById('slider-id').value;
    const formData = new FormData();
    
    formData.append('title_pl', document.getElementById('slider-title-pl').value);
    formData.append('title_en', document.getElementById('slider-title-en').value);
    formData.append('subtitle_pl', document.getElementById('slider-subtitle-pl').value);
    formData.append('subtitle_en', document.getElementById('slider-subtitle-en').value);
    formData.append('link', document.getElementById('slider-link').value);
    formData.append('order_num', document.getElementById('slider-order').value);
    formData.append('is_active', document.getElementById('slider-active').checked ? 1 : 0);
    formData.append('existing_image', document.getElementById('slider-existing-image').value);
    formData.append('type', 'gallery');
    
    const imageFile = document.getElementById('slider-image').files[0];
    if (imageFile) {
        formData.append('image', imageFile);
    } else if (!id && !document.getElementById('slider-existing-image').value) {
        showToast('Zdjęcie jest wymagane', 'warning');
        return;
    }
    
    try {
        const url = id ? `/api/admin/slider/${id}` : '/api/admin/slider';
        const method = id ? 'PUT' : 'POST';
        
        const response = await fetch(url, { method, body: formData });
        
        if (response.ok) {
            bootstrap.Modal.getInstance(document.getElementById('sliderModal')).hide();
            showToast('Slide został zapisany', 'success');
            loadSlider();
        } else {
            showToast('Błąd zapisu', 'danger');
        }
    } catch (error) {
        showToast('Błąd połączenia', 'danger');
    }
}

async function deleteSlider(id) {
    if (!confirm('Czy na pewno chcesz usunąć ten slide?')) return;
    
    try {
        const response = await fetch(`/api/admin/slider/${id}`, { method: 'DELETE' });
        if (response.ok) {
            showToast('Slide został usunięty', 'success');
            loadSlider();
        }
    } catch (error) {
        showToast('Błąd usuwania', 'danger');
    }
}

// ==================== GALLERY ====================

async function loadGallery() {
    try {
        const gallery = await fetch('/api/admin/gallery').then(r => r.json());
        
        const html = gallery.map(item => `
            <div class="col-md-3 col-6">
                <div class="gallery-item">
                    <img src="${item.image_path}" alt="">
                    <div class="item-overlay">
                        <button class="btn btn-sm btn-danger" onclick="deleteGallery(${item.id})">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </div>
                <p class="text-center small">${item.title_pl || item.category}</p>
            </div>
        `).join('');
        
        document.getElementById('gallery-grid').innerHTML = html || '<div class="col-12"><p class="text-center text-muted">Brak zdjęć</p></div>';
    } catch (error) {
        console.error('Load gallery error:', error);
    }
}

function openGalleryModal() {
    document.getElementById('gallery-form').reset();
    new bootstrap.Modal(document.getElementById('galleryModal')).show();
}

async function saveGallery() {
    const formData = new FormData();
    
    formData.append('title_pl', document.getElementById('gallery-title-pl').value);
    formData.append('title_en', document.getElementById('gallery-title-en').value);
    formData.append('category', document.getElementById('gallery-category').value);
    formData.append('type', 'gallery');
    
    const imageFile = document.getElementById('gallery-image').files[0];
    if (imageFile) {
        formData.append('image', imageFile);
    } else {
        showToast('Zdjęcie jest wymagane', 'warning');
        return;
    }
    
    try {
        const response = await fetch('/api/admin/gallery', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            bootstrap.Modal.getInstance(document.getElementById('galleryModal')).hide();
            showToast('Zdjęcie zostało dodane', 'success');
            loadGallery();
        } else {
            showToast('Błąd zapisu', 'danger');
        }
    } catch (error) {
        showToast('Błąd połączenia', 'danger');
    }
}

async function deleteGallery(id) {
    if (!confirm('Czy na pewno chcesz usunąć to zdjęcie?')) return;
    
    try {
        const response = await fetch(`/api/admin/gallery/${id}`, { method: 'DELETE' });
        if (response.ok) {
            showToast('Zdjęcie zostało usunięte', 'success');
            loadGallery();
        }
    } catch (error) {
        showToast('Błąd usuwania', 'danger');
    }
}

// ==================== DOCUMENTS ====================

async function loadDocuments() {
    try {
        const documents = await fetch('/api/admin/documents').then(r => r.json());
        
        const html = documents.map(doc => `
            <tr>
                <td>${doc.title_pl}</td>
                <td>${doc.title_en}</td>
                <td>${doc.category}</td>
                <td>
                    <div class="btn-group">
                        <a href="${doc.file_path}" class="btn btn-sm btn-outline-success" target="_blank">
                            <i class="bi bi-download"></i>
                        </a>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteDocument(${doc.id})">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
        
        document.getElementById('documents-table').innerHTML = html || '<tr><td colspan="4" class="text-center">Brak dokumentów</td></tr>';
    } catch (error) {
        console.error('Load documents error:', error);
    }
}

function openDocumentModal() {
    document.getElementById('document-form').reset();
    new bootstrap.Modal(document.getElementById('documentModal')).show();
}

async function saveDocument() {
    const formData = new FormData();
    
    formData.append('title_pl', document.getElementById('document-title-pl').value);
    formData.append('title_en', document.getElementById('document-title-en').value);
    formData.append('category', document.getElementById('document-category').value);
    formData.append('type', 'documents');
    
    const file = document.getElementById('document-file').files[0];
    if (file) {
        formData.append('file', file);
    } else {
        showToast('Plik jest wymagany', 'warning');
        return;
    }
    
    try {
        const response = await fetch('/api/admin/documents', {
            method: 'POST',
            body: formData
        });
        
        if (response.ok) {
            bootstrap.Modal.getInstance(document.getElementById('documentModal')).hide();
            showToast('Dokument został dodany', 'success');
            loadDocuments();
        } else {
            showToast('Błąd zapisu', 'danger');
        }
    } catch (error) {
        showToast('Błąd połączenia', 'danger');
    }
}

async function deleteDocument(id) {
    if (!confirm('Czy na pewno chcesz usunąć ten dokument?')) return;
    
    try {
        const response = await fetch(`/api/admin/documents/${id}`, { method: 'DELETE' });
        if (response.ok) {
            showToast('Dokument został usunięty', 'success');
            loadDocuments();
        }
    } catch (error) {
        showToast('Błąd usuwania', 'danger');
    }
}

// ==================== EVENTS ====================

async function loadEvents() {
    try {
        const events = await fetch('/api/admin/events').then(r => r.json());
        
        const html = events.map(event => `
            <tr>
                <td>${event.title_pl}</td>
                <td>${event.event_date ? new Date(event.event_date).toLocaleDateString('pl-PL') : '-'}</td>
                <td>${event.location || '-'}</td>
                <td>
                    <span class="badge ${event.is_active ? 'badge-active' : 'badge-inactive'}">
                        ${event.is_active ? 'Aktywne' : 'Nieaktywne'}
                    </span>
                </td>
                <td>
                    <div class="btn-group">
                        <button class="btn btn-sm btn-outline-primary" onclick="editEvent(${event.id})">
                            <i class="bi bi-pencil"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteEvent(${event.id})">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
        
        document.getElementById('events-table').innerHTML = html || '<tr><td colspan="5" class="text-center">Brak wydarzeń</td></tr>';
    } catch (error) {
        console.error('Load events error:', error);
    }
}

function openEventModal(event = null) {
    document.getElementById('event-form').reset();
    document.getElementById('event-id').value = '';
    document.getElementById('eventModalTitle').textContent = event ? 'Edytuj wydarzenie' : 'Dodaj wydarzenie';
    
    if (event) {
        document.getElementById('event-id').value = event.id;
        document.getElementById('event-title-pl').value = event.title_pl;
        document.getElementById('event-title-en').value = event.title_en;
        document.getElementById('event-description-pl').value = event.description_pl || '';
        document.getElementById('event-description-en').value = event.description_en || '';
        document.getElementById('event-date').value = event.event_date || '';
        document.getElementById('event-location').value = event.location || '';
        document.getElementById('event-active').checked = event.is_active == 1;
    }
    
    new bootstrap.Modal(document.getElementById('eventModal')).show();
}

async function editEvent(id) {
    const events = await fetch('/api/admin/events').then(r => r.json());
    const event = events.find(e => e.id === id);
    if (event) openEventModal(event);
}

async function saveEvent() {
    const id = document.getElementById('event-id').value;
    const data = {
        title_pl: document.getElementById('event-title-pl').value,
        title_en: document.getElementById('event-title-en').value,
        description_pl: document.getElementById('event-description-pl').value,
        description_en: document.getElementById('event-description-en').value,
        event_date: document.getElementById('event-date').value,
        location: document.getElementById('event-location').value,
        is_active: document.getElementById('event-active').checked ? 1 : 0
    };
    
    try {
        const url = id ? `/api/admin/events/${id}` : '/api/admin/events';
        const method = id ? 'PUT' : 'POST';
        
        const response = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        if (response.ok) {
            bootstrap.Modal.getInstance(document.getElementById('eventModal')).hide();
            showToast('Wydarzenie zostało zapisane', 'success');
            loadEvents();
        } else {
            showToast('Błąd zapisu', 'danger');
        }
    } catch (error) {
        showToast('Błąd połączenia', 'danger');
    }
}

async function deleteEvent(id) {
    if (!confirm('Czy na pewno chcesz usunąć to wydarzenie?')) return;
    
    try {
        const response = await fetch(`/api/admin/events/${id}`, { method: 'DELETE' });
        if (response.ok) {
            showToast('Wydarzenie zostało usunięte', 'success');
            loadEvents();
        }
    } catch (error) {
        showToast('Błąd usuwania', 'danger');
    }
}

// ==================== MESSAGES ====================

async function loadMessages() {
    try {
        const messages = await fetch('/api/admin/contacts').then(r => r.json());
        
        const html = messages.map(msg => `
            <tr class="${msg.is_read ? '' : 'fw-bold'}">
                <td>${msg.name}</td>
                <td>${msg.email}</td>
                <td>${msg.subject || '-'}</td>
                <td>${new Date(msg.created_at).toLocaleString('pl-PL')}</td>
                <td>
                    <span class="badge ${msg.is_read ? 'badge-read' : 'badge-unread'}">
                        ${msg.is_read ? 'Przeczytana' : 'Nowa'}
                    </span>
                </td>
                <td>
                    <div class="btn-group">
                        <button class="btn btn-sm btn-outline-primary" onclick="viewMessage(${msg.id})">
                            <i class="bi bi-eye"></i>
                        </button>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteMessage(${msg.id})">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
        
        document.getElementById('messages-table').innerHTML = html || '<tr><td colspan="6" class="text-center">Brak wiadomości</td></tr>';
    } catch (error) {
        console.error('Load messages error:', error);
    }
}

async function viewMessage(id) {
    const messages = await fetch('/api/admin/contacts').then(r => r.json());
    const msg = messages.find(m => m.id === id);
    
    if (msg) {
        document.getElementById('message-from').textContent = msg.name;
        document.getElementById('message-email').textContent = msg.email;
        document.getElementById('message-subject').textContent = msg.subject || '-';
        document.getElementById('message-date').textContent = new Date(msg.created_at).toLocaleString('pl-PL');
        document.getElementById('message-content').textContent = msg.message;
        
        new bootstrap.Modal(document.getElementById('messageModal')).show();
        
        // Mark as read
        if (!msg.is_read) {
            await fetch(`/api/admin/contacts/${id}/read`, { method: 'PUT' });
            loadMessages();
            loadDashboardData();
        }
    }
}

async function deleteMessage(id) {
    if (!confirm('Czy na pewno chcesz usunąć tę wiadomość?')) return;
    
    try {
        const response = await fetch(`/api/admin/contacts/${id}`, { method: 'DELETE' });
        if (response.ok) {
            showToast('Wiadomość została usunięta', 'success');
            loadMessages();
            loadDashboardData();
        }
    } catch (error) {
        showToast('Błąd usuwania', 'danger');
    }
}

// ==================== SETTINGS ====================

async function loadSettings() {
    try {
        settings = await fetch('/api/settings').then(r => r.json());
    } catch (error) {
        console.error('Load settings error:', error);
    }
}

function loadSettingsForm() {
    document.getElementById('setting-school_name_pl').value = settings.school_name_pl || '';
    document.getElementById('setting-school_name_en').value = settings.school_name_en || '';
    document.getElementById('setting-school_address').value = settings.school_address || '';
    document.getElementById('setting-school_phone').value = settings.school_phone || '';
    document.getElementById('setting-school_email').value = settings.school_email || '';
    document.getElementById('setting-primary_color').value = settings.primary_color || '#1a5f7a';
    document.getElementById('setting-secondary_color').value = settings.secondary_color || '#ff6b35';
    document.getElementById('setting-facebook_url').value = settings.facebook_url || '';
    document.getElementById('setting-instagram_url').value = settings.instagram_url || '';
    document.getElementById('setting-youtube_url').value = settings.youtube_url || '';
    document.getElementById('setting-footer_text_pl').value = settings.footer_text_pl || '';
    document.getElementById('setting-footer_text_en').value = settings.footer_text_en || '';
}

async function saveSettings() {
    const data = {
        school_name_pl: document.getElementById('setting-school_name_pl').value,
        school_name_en: document.getElementById('setting-school_name_en').value,
        school_address: document.getElementById('setting-school_address').value,
        school_phone: document.getElementById('setting-school_phone').value,
        school_email: document.getElementById('setting-school_email').value,
        primary_color: document.getElementById('setting-primary_color').value,
        secondary_color: document.getElementById('setting-secondary_color').value,
        facebook_url: document.getElementById('setting-facebook_url').value,
        instagram_url: document.getElementById('setting-instagram_url').value,
        youtube_url: document.getElementById('setting-youtube_url').value,
        footer_text_pl: document.getElementById('setting-footer_text_pl').value,
        footer_text_en: document.getElementById('setting-footer_text_en').value
    };
    
    try {
        const response = await fetch('/api/admin/settings', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        if (response.ok) {
            showToast('Ustawienia zostały zapisane', 'success');
            await loadSettings();
        } else {
            showToast('Błąd zapisu', 'danger');
        }
    } catch (error) {
        showToast('Błąd połączenia', 'danger');
    }
}

async function changePassword() {
    const currentPassword = document.getElementById('current-password').value;
    const newPassword = document.getElementById('new-password').value;
    
    if (!currentPassword || !newPassword) {
        showToast('Wypełnij wszystkie pola', 'warning');
        return;
    }
    
    try {
        const response = await fetch('/api/admin/change-password', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ currentPassword, newPassword })
        });
        
        if (response.ok) {
            showToast('Hasło zostało zmienione', 'success');
            document.getElementById('current-password').value = '';
            document.getElementById('new-password').value = '';
        } else {
            const error = await response.json();
            showToast(error.error || 'Błąd zmiany hasła', 'danger');
        }
    } catch (error) {
        showToast('Błąd połączenia', 'danger');
    }
}

// ==================== UTILITIES ====================

function showToast(message, type = 'info') {
    let container = document.querySelector('.alert-toast');
    if (!container) {
        container = document.createElement('div');
        container.className = 'alert-toast';
        document.body.appendChild(container);
    }
    
    const toast = document.createElement('div');
    toast.className = `alert alert-${type} alert-dismissible fade show`;
    toast.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 5000);
}

// ==================== QUILL EDITORS ====================

let quillEditors = {};
let currentGalleryTarget = null;

function initQuillEditors() {
    const toolbarOptions = [
        [{ 'header': [1, 2, 3, false] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ 'color': [] }, { 'background': [] }],
        [{ 'list': 'ordered'}, { 'list': 'bullet' }],
        [{ 'align': [] }],
        ['link', 'image', 'video'],
        ['clean']
    ];
    
    // Page editors
    const pageEditorPlEl = document.getElementById('page-editor-pl');
    const pageEditorEnEl = document.getElementById('page-editor-en');
    
    if (pageEditorPlEl && !quillEditors['page-pl']) {
        quillEditors['page-pl'] = new Quill('#page-editor-pl', {
            theme: 'snow',
            modules: { toolbar: toolbarOptions },
            placeholder: adminLang === 'en' ? 'Enter content in Polish...' : 'Wprowadź treść po polsku...'
        });
    }
    
    if (pageEditorEnEl && !quillEditors['page-en']) {
        quillEditors['page-en'] = new Quill('#page-editor-en', {
            theme: 'snow',
            modules: { toolbar: toolbarOptions },
            placeholder: adminLang === 'en' ? 'Enter content in English...' : 'Wprowadź treść po angielsku...'
        });
    }
    
    // News editors
    const newsEditorPlEl = document.getElementById('news-editor-pl');
    const newsEditorEnEl = document.getElementById('news-editor-en');
    
    if (newsEditorPlEl && !quillEditors['news-pl']) {
        quillEditors['news-pl'] = new Quill('#news-editor-pl', {
            theme: 'snow',
            modules: { toolbar: toolbarOptions },
            placeholder: adminLang === 'en' ? 'Enter content in Polish...' : 'Wprowadź treść po polsku...'
        });
    }
    
    if (newsEditorEnEl && !quillEditors['news-en']) {
        quillEditors['news-en'] = new Quill('#news-editor-en', {
            theme: 'snow',
            modules: { toolbar: toolbarOptions },
            placeholder: adminLang === 'en' ? 'Enter content in English...' : 'Wprowadź treść po angielsku...'
        });
    }
}

// Initialize editors when modals are shown
document.addEventListener('DOMContentLoaded', () => {
    const pageModal = document.getElementById('pageModal');
    if (pageModal) {
        pageModal.addEventListener('shown.bs.modal', initQuillEditors);
    }
    
    const newsModal = document.getElementById('newsModal');
    if (newsModal) {
        newsModal.addEventListener('shown.bs.modal', initQuillEditors);
    }
});

// ==================== GALLERY PICKER ====================

async function openGalleryPicker(target) {
    currentGalleryTarget = target;
    
    try {
        const gallery = await fetch('/api/gallery').then(r => r.json());
        
        const html = gallery.map(item => `
            <div class="col-md-3 col-sm-4 col-6 mb-3">
                <div class="gallery-picker-item" onclick="selectGalleryImage('${item.image_path}')" style="cursor: pointer;">
                    <img src="${item.image_path}" alt="${item.title_pl || ''}" class="img-fluid rounded" style="height: 100px; width: 100%; object-fit: cover;">
                </div>
            </div>
        `).join('');
        
        document.getElementById('gallery-picker-grid').innerHTML = html || '<p class="text-center w-100">Brak zdjęć w galerii</p>';
        
        new bootstrap.Modal(document.getElementById('galleryPickerModal')).show();
    } catch (error) {
        console.error('Error loading gallery:', error);
    }
}

function selectGalleryImage(imagePath) {
    if (!currentGalleryTarget) return;
    
    // Get the corresponding Quill editor
    const editorKey = currentGalleryTarget;
    const editor = quillEditors[editorKey];
    
    if (editor) {
        const range = editor.getSelection(true);
        editor.insertEmbed(range.index, 'image', imagePath);
        editor.setSelection(range.index + 1);
    }
    
    // Close the gallery picker modal
    bootstrap.Modal.getInstance(document.getElementById('galleryPickerModal')).hide();
    currentGalleryTarget = null;
}

// ==================== UPDATED SAVE FUNCTIONS ====================

// Update savePage to get content from Quill
const originalSavePage = typeof savePage === 'function' ? savePage : null;

async function savePageWithQuill() {
    // Get content from Quill editors
    if (quillEditors['page-pl']) {
        document.getElementById('page-content-pl').value = quillEditors['page-pl'].root.innerHTML;
    }
    if (quillEditors['page-en']) {
        document.getElementById('page-content-en').value = quillEditors['page-en'].root.innerHTML;
    }
    
    // Call original save function logic
    const id = document.getElementById('page-id').value;
    const data = {
        title_pl: document.getElementById('page-title-pl').value,
        title_en: document.getElementById('page-title-en').value,
        slug: document.getElementById('page-slug').value,
        content_pl: document.getElementById('page-content-pl').value,
        content_en: document.getElementById('page-content-en').value,
        color: document.getElementById('page-color').value,
        order_num: parseInt(document.getElementById('page-order').value) || 0,
        is_active: document.getElementById('page-active').checked ? 1 : 0
    };
    
    try {
        const url = id ? `/api/admin/pages/${id}` : '/api/admin/pages';
        const method = id ? 'PUT' : 'POST';
        
        const response = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        if (response.ok) {
            showToast(adminLang === 'en' ? 'Page saved successfully' : 'Strona została zapisana', 'success');
            bootstrap.Modal.getInstance(document.getElementById('pageModal')).hide();
            loadPages();
        } else {
            showToast(adminLang === 'en' ? 'Save error' : 'Błąd zapisu', 'danger');
        }
    } catch (error) {
        showToast(adminLang === 'en' ? 'Connection error' : 'Błąd połączenia', 'danger');
    }
}

// Update saveNews to get content from Quill
async function saveNewsWithQuill() {
    // Get content from Quill editors
    if (quillEditors['news-pl']) {
        document.getElementById('news-content-pl').value = quillEditors['news-pl'].root.innerHTML;
    }
    if (quillEditors['news-en']) {
        document.getElementById('news-content-en').value = quillEditors['news-en'].root.innerHTML;
    }
    
    const id = document.getElementById('news-id').value;
    const formData = new FormData();
    
    formData.append('title_pl', document.getElementById('news-title-pl').value);
    formData.append('title_en', document.getElementById('news-title-en').value);
    formData.append('content_pl', document.getElementById('news-content-pl').value);
    formData.append('content_en', document.getElementById('news-content-en').value);
    formData.append('is_featured', document.getElementById('news-featured').checked ? 1 : 0);
    formData.append('is_active', document.getElementById('news-active').checked ? 1 : 0);
    
    const imageFile = document.getElementById('news-image').files[0];
    if (imageFile) {
        formData.append('image', imageFile);
    } else if (document.getElementById('news-existing-image').value) {
        formData.append('existing_image', document.getElementById('news-existing-image').value);
    }
    
    try {
        const url = id ? `/api/admin/news/${id}` : '/api/admin/news';
        const method = id ? 'PUT' : 'POST';
        
        const response = await fetch(url, { method, body: formData });
        
        if (response.ok) {
            showToast(adminLang === 'en' ? 'News saved successfully' : 'Aktualność została zapisana', 'success');
            bootstrap.Modal.getInstance(document.getElementById('newsModal')).hide();
            loadNews();
            loadDashboardData();
        } else {
            showToast(adminLang === 'en' ? 'Save error' : 'Błąd zapisu', 'danger');
        }
    } catch (error) {
        showToast(adminLang === 'en' ? 'Connection error' : 'Błąd połączenia', 'danger');
    }
}

// Override the original functions
window.savePage = savePageWithQuill;
window.saveNews = saveNewsWithQuill;

// Update openPageModal to load content into Quill
const originalOpenPageModal = typeof openPageModal === 'function' ? openPageModal : null;

function openPageModalWithQuill(page = null) {
    document.getElementById('pageModalTitle').textContent = page ? t('edit_page_title') : t('add_page_title');
    document.getElementById('page-form').reset();
    document.getElementById('page-id').value = page?.id || '';
    
    if (page) {
        document.getElementById('page-title-pl').value = page.title_pl || '';
        document.getElementById('page-title-en').value = page.title_en || '';
        document.getElementById('page-slug').value = page.slug || '';
        document.getElementById('page-order').value = page.order_num || 0;
        document.getElementById('page-color').value = page.color || '#007bff';
        document.getElementById('page-active').checked = page.is_active === 1;
        document.getElementById('page-content-pl').value = page.content_pl || '';
        document.getElementById('page-content-en').value = page.content_en || '';
    }
    
    const modal = new bootstrap.Modal(document.getElementById('pageModal'));
    modal.show();
    
    // Load content into Quill after modal is shown
    setTimeout(() => {
        if (quillEditors['page-pl']) {
            quillEditors['page-pl'].root.innerHTML = page?.content_pl || '';
        }
        if (quillEditors['page-en']) {
            quillEditors['page-en'].root.innerHTML = page?.content_en || '';
        }
    }, 300);
}

// Update openNewsModal to load content into Quill
function openNewsModalWithQuill(news = null) {
    document.getElementById('newsModalTitle').textContent = news ? t('edit_news_title') : t('add_news_title');
    document.getElementById('news-form').reset();
    document.getElementById('news-id').value = news?.id || '';
    document.getElementById('news-existing-image').value = '';
    document.getElementById('news-image-preview').innerHTML = '';
    
    if (news) {
        document.getElementById('news-title-pl').value = news.title_pl || '';
        document.getElementById('news-title-en').value = news.title_en || '';
        document.getElementById('news-featured').checked = news.is_featured === 1;
        document.getElementById('news-active').checked = news.is_active === 1;
        document.getElementById('news-content-pl').value = news.content_pl || '';
        document.getElementById('news-content-en').value = news.content_en || '';
        
        if (news.image_path) {
            document.getElementById('news-existing-image').value = news.image_path;
            document.getElementById('news-image-preview').innerHTML = `<img src="${news.image_path}" class="img-thumbnail" style="max-height: 100px;">`;
        }
    }
    
    const modal = new bootstrap.Modal(document.getElementById('newsModal'));
    modal.show();
    
    // Load content into Quill after modal is shown
    setTimeout(() => {
        if (quillEditors['news-pl']) {
            quillEditors['news-pl'].root.innerHTML = news?.content_pl || '';
        }
        if (quillEditors['news-en']) {
            quillEditors['news-en'].root.innerHTML = news?.content_en || '';
        }
    }, 300);
}

window.openPageModal = openPageModalWithQuill;
window.openNewsModal = openNewsModalWithQuill;
