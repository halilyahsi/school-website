// Main application JavaScript file

// Global variables
let settings = {};
let pages = [];
let currentPage = 'home';

// On page load
document.addEventListener('DOMContentLoaded', async () => {
    await loadSettings();
    await loadNavigation();
    await loadHomeContent();
    handleRouting();
    
    // Update language buttons
    updateLangButtons();
});

// Listen to URL changes
window.addEventListener('popstate', handleRouting);

// ==================== API FUNCTIONS ====================

async function fetchAPI(endpoint) {
    try {
        const response = await fetch(`/api${endpoint}`);
        if (!response.ok) throw new Error('API error');
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        return null;
    }
}

// ==================== SETTINGS ====================

async function loadSettings() {
    settings = await fetchAPI('/settings') || {};
    applySettings();
}

function applySettings() {
    // School info
    const lang = currentLanguage;
    const schoolName = lang === 'en' ? settings.school_name_en : settings.school_name_pl;
    
    // Header
    const schoolNameEl = document.getElementById('school-name');
    if (schoolNameEl) schoolNameEl.textContent = schoolName || 'Szkoła Podstawowa';
    
    const schoolPhoneEl = document.getElementById('school-phone');
    if (schoolPhoneEl) schoolPhoneEl.textContent = settings.school_phone || '';
    
    const schoolEmailEl = document.getElementById('school-email');
    if (schoolEmailEl) schoolEmailEl.textContent = settings.school_email || '';
    
    // Side Menu
    const sideSchoolName = document.getElementById('side-school-name');
    if (sideSchoolName) sideSchoolName.textContent = schoolName || 'Szkoła Podstawowa';
    
    const sideAddress = document.getElementById('side-address');
    if (sideAddress) sideAddress.textContent = settings.school_address || '';
    
    const sidePhone = document.getElementById('side-phone');
    if (sidePhone) sidePhone.textContent = settings.school_phone || '';
    
    const sideEmail = document.getElementById('side-email');
    if (sideEmail) sideEmail.textContent = settings.school_email || '';
    
    // Footer
    const footerSchoolName = document.getElementById('footer-school-name');
    if (footerSchoolName) footerSchoolName.textContent = schoolName || 'Szkoła Podstawowa';
    
    const footerAddress = document.getElementById('footer-address');
    if (footerAddress) footerAddress.textContent = settings.school_address || '';
    
    const footerPhone = document.getElementById('footer-phone');
    if (footerPhone) footerPhone.textContent = settings.school_phone || '';
    
    const footerEmail = document.getElementById('footer-email');
    if (footerEmail) footerEmail.textContent = settings.school_email || '';
    
    const footerText = lang === 'en' ? settings.footer_text_en : settings.footer_text_pl;
    const footerTextEl = document.getElementById('footer-text');
    if (footerTextEl) footerTextEl.textContent = footerText || '';
    
    // Social media - Header
    if (settings.facebook_url) {
        const fbLink = document.getElementById('facebook-link');
        if (fbLink) { fbLink.href = settings.facebook_url; fbLink.classList.remove('d-none'); }
        const fbFooter = document.getElementById('footer-facebook');
        if (fbFooter) { fbFooter.href = settings.facebook_url; fbFooter.classList.remove('d-none'); }
        const fbSide = document.getElementById('side-facebook');
        if (fbSide) { fbSide.href = settings.facebook_url; fbSide.classList.remove('d-none'); }
    }
    
    if (settings.instagram_url) {
        const igLink = document.getElementById('instagram-link');
        if (igLink) { igLink.href = settings.instagram_url; igLink.classList.remove('d-none'); }
        const igFooter = document.getElementById('footer-instagram');
        if (igFooter) { igFooter.href = settings.instagram_url; igFooter.classList.remove('d-none'); }
        const igSide = document.getElementById('side-instagram');
        if (igSide) { igSide.href = settings.instagram_url; igSide.classList.remove('d-none'); }
    }
    
    if (settings.youtube_url) {
        const ytLink = document.getElementById('youtube-link');
        if (ytLink) { ytLink.href = settings.youtube_url; ytLink.classList.remove('d-none'); }
        const ytFooter = document.getElementById('footer-youtube');
        if (ytFooter) { ytFooter.href = settings.youtube_url; ytFooter.classList.remove('d-none'); }
        const ytSide = document.getElementById('side-youtube');
        if (ytSide) { ytSide.href = settings.youtube_url; ytSide.classList.remove('d-none'); }
    }
    
    // Logo
    if (settings.school_logo) {
        document.getElementById('school-logo').src = settings.school_logo;
        document.getElementById('school-logo').style.display = 'block';
    }
    
    // Colors
    if (settings.primary_color) {
        document.documentElement.style.setProperty('--primary-color', settings.primary_color);
    }
    if (settings.secondary_color) {
        document.documentElement.style.setProperty('--secondary-color', settings.secondary_color);
    }
}

// ==================== NAVIGATION ====================

async function loadNavigation() {
    pages = await fetchAPI('/pages') || [];
    renderSideMenu();
}

function renderSideMenu() {
    const sideMenuNav = document.getElementById('side-menu-nav');
    if (!sideMenuNav) return;
    
    const lang = currentLanguage;
    
    let html = `<a href="/" onclick="loadPage('home'); toggleSideMenu(); return false;">
        <span class="nav-color" style="background: #3b82f6;"></span>
        ${getTranslation('home')}
    </a>`;
    
    pages.forEach(page => {
        const title = lang === 'en' ? page.title_en : page.title_pl;
        const color = page.color || '#3b82f6';
        
        html += `
            <a href="#" onclick="loadPage('${page.slug}'); toggleSideMenu(); return false;">
                <span class="nav-color" style="background: ${color};"></span>
                ${title}
            </a>
        `;
    });
    
    sideMenuNav.innerHTML = html;
}

// Side Menu Toggle
function toggleSideMenu() {
    const sideMenu = document.getElementById('side-menu');
    const overlay = document.getElementById('side-menu-overlay');
    
    if (sideMenu && overlay) {
        sideMenu.classList.toggle('open');
        overlay.classList.toggle('open');
        document.body.style.overflow = sideMenu.classList.contains('open') ? 'hidden' : '';
    }
}

// Legacy support
function renderNavigation() { renderSideMenu(); }
function renderMobileMenu() { renderSideMenu(); }
function toggleMobileMenu() { toggleSideMenu(); }

// Legacy overlay support (no longer used)
function _legacyOverlay() {
    let overlay = document.querySelector('.mobile-menu-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'mobile-menu-overlay';
        overlay.onclick = toggleMobileMenu;
        document.body.appendChild(overlay);
    }
    overlay.classList.toggle('show');
}

function toggleSearch() {
    document.getElementById('search-overlay').classList.toggle('show');
    if (document.getElementById('search-overlay').classList.contains('show')) {
        document.getElementById('search-input').focus();
    }
}

function performSearch(event) {
    event.preventDefault();
    const query = document.getElementById('search-input').value;
    // Search operation - simple implementation
    alert(getTranslation('search') + ': ' + query);
    toggleSearch();
}

// ==================== PAGE LOADING ====================

function handleRouting() {
    const path = window.location.pathname;
    
    if (path === '/' || path === '/index.html') {
        showHomePage();
    } else {
        const slug = path.replace('/', '');
        loadPage(slug, false);
    }
}

async function loadPage(slug, pushState = true) {
    if (slug === 'home' || slug === '') {
        showHomePage();
        if (pushState) {
            history.pushState(null, '', '/');
        }
        return;
    }
    
    // Özel sayfalar
    if (slug === 'contact') {
        showContactPage();
        if (pushState) history.pushState(null, '', '/contact');
        return;
    }
    
    if (slug === 'gallery') {
        await showGalleryPage();
        if (pushState) history.pushState(null, '', '/gallery');
        return;
    }
    
    if (slug === 'news') {
        await showNewsPage();
        if (pushState) history.pushState(null, '', '/news');
        return;
    }
    
    if (slug === 'documents') {
        await showDocumentsPage();
        if (pushState) history.pushState(null, '', '/documents');
        return;
    }
    
    if (slug.startsWith('news/')) {
        const newsId = slug.split('/')[1];
        await showNewsDetail(newsId);
        if (pushState) history.pushState(null, '', '/' + slug);
        return;
    }
    
    // Dinamik sayfa yükle
    const page = await fetchAPI(`/pages/${slug}`);
    if (page) {
        showDynamicPage(page);
        if (pushState) {
            history.pushState(null, '', '/' + slug);
        }
    } else {
        showHomePage();
    }
}

function showHomePage() {
    hideAllPages();
    document.getElementById('home-page').classList.remove('d-none');
    loadHomeContent();
    window.scrollTo(0, 0);
}

function hideAllPages() {
    document.getElementById('home-page').classList.add('d-none');
    document.getElementById('page-content').classList.add('d-none');
    document.getElementById('news-detail').classList.add('d-none');
    document.getElementById('contact-page').classList.add('d-none');
    document.getElementById('gallery-page').classList.add('d-none');
    document.getElementById('news-page').classList.add('d-none');
    document.getElementById('documents-page').classList.add('d-none');
}

function showDynamicPage(page) {
    hideAllPages();
    const lang = currentLanguage;
    
    const title = lang === 'en' ? page.title_en : page.title_pl;
    const content = lang === 'en' ? page.content_en : page.content_pl;
    
    document.getElementById('page-title').textContent = title;
    document.getElementById('page-breadcrumb').textContent = title;
    document.getElementById('page-body').innerHTML = content || `<p>${getTranslation('no_data')}</p>`;
    
    document.getElementById('page-content').classList.remove('d-none');
    window.scrollTo(0, 0);
}

// ==================== HOME PAGE CONTENT ====================

async function loadHomeContent() {
    await Promise.all([
        loadSlider(),
        loadNews(),
        loadEvents(),
        loadGalleryPreview(),
        loadCounts()
    ]);
    
    // Update language translations
    updatePageLanguage();
    applySettings();
}

async function loadSlider() {
    const slides = await fetchAPI('/slider');
    if (!slides || slides.length === 0) return;
    
    const lang = currentLanguage;
    const indicators = document.getElementById('slider-indicators');
    const content = document.getElementById('slider-content');
    
    let indicatorHtml = '';
    let contentHtml = '';
    
    slides.forEach((slide, index) => {
        const title = lang === 'en' ? slide.title_en : slide.title_pl;
        const subtitle = lang === 'en' ? slide.subtitle_en : slide.subtitle_pl;
        
        indicatorHtml += `
            <button type="button" data-bs-target="#main-slider" data-bs-slide-to="${index}" 
                    ${index === 0 ? 'class="active"' : ''}>
            </button>
        `;
        
        contentHtml += `
            <div class="carousel-item ${index === 0 ? 'active' : ''}">
                <img src="${slide.image_path}" alt="${title}">
                ${title || subtitle ? `
                    <div class="carousel-caption">
                        ${title ? `<h3>${title}</h3>` : ''}
                        ${subtitle ? `<p>${subtitle}</p>` : ''}
                    </div>
                ` : ''}
            </div>
        `;
    });
    
    indicators.innerHTML = indicatorHtml;
    content.innerHTML = contentHtml;
}

async function loadNews() {
    const news = await fetchAPI('/news?limit=3');
    const container = document.getElementById('news-container');
    const lang = currentLanguage;
    
    if (!news || news.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="no-data">
                    <i class="bi bi-newspaper"></i>
                    <p>${getTranslation('no_news')}</p>
                </div>
            </div>
        `;
        return;
    }
    
    let html = '';
    news.forEach(item => {
        const title = lang === 'en' ? item.title_en : item.title_pl;
        const content = lang === 'en' ? item.content_en : item.content_pl;
        const excerpt = content ? content.replace(/<[^>]*>/g, '').substring(0, 100) + '...' : '';
        const date = new Date(item.published_at).toLocaleDateString(lang === 'en' ? 'en-GB' : 'pl-PL');
        
        html += `
            <div class="col-md-4">
                <div class="news-card">
                    ${item.image_path ? `
                        <div class="news-card-image">
                            <img src="${item.image_path}" alt="${title}">
                        </div>
                    ` : ''}
                    <div class="news-card-body">
                        <div class="news-card-date"><i class="bi bi-calendar"></i> ${date}</div>
                        <h3 class="news-card-title">
                            <a href="#" onclick="loadPage('news/${item.id}'); return false;">${title}</a>
                        </h3>
                        <p class="news-card-excerpt">${excerpt}</p>
                        <a href="#" class="news-card-link" onclick="loadPage('news/${item.id}'); return false;">
                            ${getTranslation('read_more')} <i class="bi bi-arrow-right"></i>
                        </a>
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

async function loadEvents() {
    const events = await fetchAPI('/events');
    const container = document.getElementById('events-container');
    const lang = currentLanguage;
    
    if (!events || events.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="no-data">
                    <i class="bi bi-calendar-event"></i>
                    <p>${getTranslation('no_data')}</p>
                </div>
            </div>
        `;
        return;
    }
    
    const months = getTranslation('months');
    let html = '';
    
    events.slice(0, 4).forEach(event => {
        const title = lang === 'en' ? event.title_en : event.title_pl;
        const date = new Date(event.event_date);
        const day = date.getDate();
        const month = months[date.getMonth()];
        
        html += `
            <div class="col-md-6">
                <div class="event-card">
                    <div class="event-date">
                        <span class="day">${day}</span>
                        <span class="month">${month}</span>
                    </div>
                    <div class="event-info">
                        <h4 class="event-title">${title}</h4>
                        ${event.location ? `
                            <p class="event-location"><i class="bi bi-geo-alt"></i> ${event.location}</p>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

async function loadGalleryPreview() {
    const gallery = await fetchAPI('/gallery');
    const container = document.getElementById('gallery-preview');
    const lang = currentLanguage;
    
    if (!gallery || gallery.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="no-data">
                    <i class="bi bi-images"></i>
                    <p>${getTranslation('no_data')}</p>
                </div>
            </div>
        `;
        return;
    }
    
    let html = '';
    gallery.slice(0, 6).forEach(item => {
        const title = lang === 'en' ? item.title_en : item.title_pl;
        
        html += `
            <div class="col-md-4 col-6">
                <div class="gallery-item" onclick="openImageModal('${item.image_path}', '${title || ''}')">
                    <img src="${item.image_path}" alt="${title || 'Gallery image'}">
                    <div class="gallery-item-overlay">
                        <i class="bi bi-zoom-in"></i>
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

async function loadCounts() {
    const [news, events, gallery, documents] = await Promise.all([
        fetchAPI('/news'),
        fetchAPI('/events'),
        fetchAPI('/gallery'),
        fetchAPI('/documents')
    ]);
    
    document.getElementById('news-count').textContent = news ? news.length : 0;
    document.getElementById('events-count').textContent = events ? events.length : 0;
    document.getElementById('gallery-count').textContent = gallery ? gallery.length : 0;
    document.getElementById('documents-count').textContent = documents ? documents.length : 0;
}

// ==================== ÖZEL SAYFALAR ====================

function showContactPage() {
    hideAllPages();
    
    document.getElementById('contact-address').textContent = settings.school_address || '';
    document.getElementById('contact-phone').textContent = settings.school_phone || '';
    document.getElementById('contact-email').textContent = settings.school_email || '';
    
    document.getElementById('contact-page').classList.remove('d-none');
    updatePageLanguage();
    window.scrollTo(0, 0);
}

async function submitContactForm(event) {
    event.preventDefault();
    
    const data = {
        name: document.getElementById('contact-name').value,
        email: document.getElementById('contact-email-input').value,
        subject: document.getElementById('contact-subject').value,
        message: document.getElementById('contact-message').value
    };
    
    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        
        if (response.ok) {
            showToast(getTranslation('message_sent'), 'success');
            document.getElementById('contact-form').reset();
        } else {
            showToast(getTranslation('message_error'), 'danger');
        }
    } catch (error) {
        showToast(getTranslation('message_error'), 'danger');
    }
}

async function showGalleryPage() {
    hideAllPages();
    
    const gallery = await fetchAPI('/gallery');
    const container = document.getElementById('gallery-full');
    const lang = currentLanguage;
    
    if (!gallery || gallery.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="no-data">
                    <i class="bi bi-images"></i>
                    <p>${getTranslation('no_data')}</p>
                </div>
            </div>
        `;
    } else {
        let html = '';
        gallery.forEach(item => {
            const title = lang === 'en' ? item.title_en : item.title_pl;
            
            html += `
                <div class="col-md-4 col-6 gallery-filter-item" data-category="${item.category}">
                    <div class="gallery-item" onclick="openImageModal('${item.image_path}', '${title || ''}')">
                        <img src="${item.image_path}" alt="${title || 'Gallery image'}">
                        <div class="gallery-item-overlay">
                            <i class="bi bi-zoom-in"></i>
                        </div>
                    </div>
                </div>
            `;
        });
        
        container.innerHTML = html;
    }
    
    document.getElementById('gallery-page').classList.remove('d-none');
    updatePageLanguage();
    window.scrollTo(0, 0);
}

function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-filter-item');
    const buttons = document.querySelectorAll('.gallery-filters .btn');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    items.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

async function showNewsPage() {
    hideAllPages();
    
    const news = await fetchAPI('/news');
    const container = document.getElementById('news-list');
    const lang = currentLanguage;
    
    if (!news || news.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="no-data">
                    <i class="bi bi-newspaper"></i>
                    <p>${getTranslation('no_news')}</p>
                </div>
            </div>
        `;
    } else {
        let html = '';
        news.forEach(item => {
            const title = lang === 'en' ? item.title_en : item.title_pl;
            const content = lang === 'en' ? item.content_en : item.content_pl;
            const excerpt = content ? content.replace(/<[^>]*>/g, '').substring(0, 150) + '...' : '';
            const date = new Date(item.published_at).toLocaleDateString(lang === 'en' ? 'en-GB' : 'pl-PL');
            
            html += `
                <div class="col-md-4">
                    <div class="news-card">
                        ${item.image_path ? `
                            <div class="news-card-image">
                                <img src="${item.image_path}" alt="${title}">
                            </div>
                        ` : ''}
                        <div class="news-card-body">
                            <div class="news-card-date"><i class="bi bi-calendar"></i> ${date}</div>
                            <h3 class="news-card-title">
                                <a href="#" onclick="loadPage('news/${item.id}'); return false;">${title}</a>
                            </h3>
                            <p class="news-card-excerpt">${excerpt}</p>
                            <a href="#" class="news-card-link" onclick="loadPage('news/${item.id}'); return false;">
                                ${getTranslation('read_more')} <i class="bi bi-arrow-right"></i>
                            </a>
                        </div>
                    </div>
                </div>
            `;
        });
        
        container.innerHTML = html;
    }
    
    document.getElementById('news-page').classList.remove('d-none');
    updatePageLanguage();
    window.scrollTo(0, 0);
}

async function showNewsDetail(id) {
    hideAllPages();
    
    const newsItem = await fetchAPI(`/news/${id}`);
    const lang = currentLanguage;
    
    if (!newsItem) {
        showHomePage();
        return;
    }
    
    const title = lang === 'en' ? newsItem.title_en : newsItem.title_pl;
    const content = lang === 'en' ? newsItem.content_en : newsItem.content_pl;
    const date = new Date(newsItem.published_at).toLocaleDateString(lang === 'en' ? 'en-GB' : 'pl-PL');
    
    document.getElementById('news-title').textContent = title;
    
    let bodyHtml = `<p class="text-muted"><i class="bi bi-calendar"></i> ${date}</p>`;
    if (newsItem.image_path) {
        bodyHtml += `<img src="${newsItem.image_path}" alt="${title}" class="img-fluid mb-4 rounded">`;
    }
    bodyHtml += content || '';
    
    document.getElementById('news-body').innerHTML = bodyHtml;
    
    // Diğer haberleri yükle
    const allNews = await fetchAPI('/news?limit=5');
    const otherNews = allNews.filter(n => n.id !== parseInt(id)).slice(0, 3);
    
    let sidebarHtml = '';
    otherNews.forEach(item => {
        const itemTitle = lang === 'en' ? item.title_en : item.title_pl;
        const itemDate = new Date(item.published_at).toLocaleDateString(lang === 'en' ? 'en-GB' : 'pl-PL');
        
        sidebarHtml += `
            <div class="sidebar-news-item">
                ${item.image_path ? `
                    <div class="sidebar-news-thumb">
                        <img src="${item.image_path}" alt="${itemTitle}">
                    </div>
                ` : ''}
                <div>
                    <div class="sidebar-news-title">
                        <a href="#" onclick="loadPage('news/${item.id}'); return false;">${itemTitle}</a>
                    </div>
                    <div class="sidebar-news-date">${itemDate}</div>
                </div>
            </div>
        `;
    });
    
    document.getElementById('other-news').innerHTML = sidebarHtml;
    
    document.getElementById('news-detail').classList.remove('d-none');
    updatePageLanguage();
    window.scrollTo(0, 0);
}

async function showDocumentsPage() {
    hideAllPages();
    
    const documents = await fetchAPI('/documents');
    const container = document.getElementById('documents-list');
    const lang = currentLanguage;
    
    if (!documents || documents.length === 0) {
        container.innerHTML = `
            <div class="no-data">
                <i class="bi bi-file-earmark-text"></i>
                <p>${getTranslation('no_documents')}</p>
            </div>
        `;
    } else {
        let html = '';
        documents.forEach(doc => {
            const title = lang === 'en' ? doc.title_en : doc.title_pl;
            
            html += `
                <div class="document-item">
                    <div class="document-icon">
                        <i class="bi bi-file-earmark-pdf"></i>
                    </div>
                    <div class="document-info">
                        <div class="document-title">${title}</div>
                        <div class="document-category">${doc.category}</div>
                    </div>
                    <a href="${doc.file_path}" download class="document-download">
                        <i class="bi bi-download"></i> ${getTranslation('download')}
                    </a>
                </div>
            `;
        });
        
        container.innerHTML = html;
    }
    
    document.getElementById('documents-page').classList.remove('d-none');
    updatePageLanguage();
    window.scrollTo(0, 0);
}

// ==================== ACCESSIBILITY ====================

let fontSize = 100;

function toggleAccessibilityPanel() {
    document.getElementById('accessibility-options').classList.toggle('show');
}

function changeFontSize(change) {
    fontSize += change * 10;
    fontSize = Math.max(80, Math.min(150, fontSize));
    document.body.style.fontSize = fontSize + '%';
}

function toggleGrayscale() {
    document.body.classList.toggle('grayscale');
}

function toggleHighContrast() {
    document.body.classList.toggle('high-contrast');
}

function toggleNegative() {
    document.body.classList.toggle('negative');
}

function toggleLightBg() {
    document.body.classList.toggle('light-bg');
}

function toggleUnderlineLinks() {
    document.body.classList.toggle('underline-links');
}

function toggleReadableFont() {
    document.body.classList.toggle('readable-font');
}

function resetAccessibility() {
    fontSize = 100;
    document.body.style.fontSize = '100%';
    document.body.classList.remove('grayscale', 'high-contrast', 'negative', 'light-bg', 'underline-links', 'readable-font');
}

// ==================== HELPER FUNCTIONS ====================

function openImageModal(src, title) {
    document.getElementById('imageModalImg').src = src;
    document.getElementById('imageModalTitle').textContent = title || '';
    
    const modal = new bootstrap.Modal(document.getElementById('imageModal'));
    modal.show();
}

function showToast(message, type = 'info') {
    const toastContainer = document.querySelector('.alert-toast') || createToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `alert alert-${type} alert-dismissible fade show`;
    toast.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 5000);
}

function createToastContainer() {
    const container = document.createElement('div');
    container.className = 'alert-toast';
    document.body.appendChild(container);
    return container;
}

// Set language on initial load
document.addEventListener('DOMContentLoaded', () => {
    // Update language buttons
    if (typeof updateLangButtons === 'function') {
        updateLangButtons();
    }
});
