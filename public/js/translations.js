// Multi-language translations - Polish and English
const translations = {
    pl: {
        // Navigation
        home: "Strona główna",
        menu: "Menu",
        search: "Szukaj",
        search_placeholder: "Wpisz szukaną frazę...",
        
        // Accessibility
        accessibility: "Dostępność",
        enlarge_text: "Powiększ tekst",
        reduce_text: "Zmniejsz tekst",
        grayscale: "Skala szarości",
        high_contrast: "Wysoki kontrast",
        negative_mode: "Tryb negatywu",
        light_bg: "Jasne tło",
        underline_links: "Podkreśl linki",
        readable_font: "Czytelna czcionka",
        reset: "Resetuj",
        
        // Home page
        welcome: "Witamy w naszej szkole",
        welcome_desc: "Miejsce, gdzie kształtujemy przyszłość",
        events: "Wydarzenia",
        news: "Aktualności",
        gallery: "Galeria",
        documents: "Dokumenty",
        latest_news: "Najnowsze aktualności",
        upcoming_events: "Nadchodzące wydarzenia",
        photo_gallery: "Galeria zdjęć",
        view_all_news: "Zobacz wszystkie aktualności",
        view_gallery: "Zobacz galerię",
        read_more: "Czytaj więcej",
        
        // Pages
        about_school: "O szkole",
        contact: "Kontakt",
        student: "Uczeń",
        remote_learning: "Nauczanie zdalne",
        
        // Contact
        contact_info: "Dane kontaktowe",
        send_message: "Wyślij wiadomość",
        your_name: "Imię i nazwisko",
        your_email: "Adres email",
        subject: "Temat",
        message: "Wiadomość",
        send: "Wyślij",
        message_sent: "Wiadomość została wysłana!",
        message_error: "Błąd podczas wysyłania wiadomości",
        
        // Gallery
        all: "Wszystkie",
        school: "Szkoła",
        activities: "Zajęcia",
        
        // News
        other_news: "Inne aktualności",
        no_news: "Brak aktualności",
        
        // Documents
        download: "Pobierz",
        no_documents: "Brak dokumentów",
        
        // Footer
        quick_links: "Szybkie linki",
        
        // Months
        months: ["Sty", "Lut", "Mar", "Kwi", "Maj", "Cze", "Lip", "Sie", "Wrz", "Paź", "Lis", "Gru"],
        
        // General
        loading: "Ładowanie...",
        error: "Wystąpił błąd",
        no_data: "Brak danych"
    },
    
    en: {
        // Navigation
        home: "Home",
        menu: "Menu",
        search: "Search",
        search_placeholder: "Enter search phrase...",
        
        // Accessibility
        accessibility: "Accessibility",
        enlarge_text: "Enlarge text",
        reduce_text: "Reduce text",
        grayscale: "Grayscale",
        high_contrast: "High contrast",
        negative_mode: "Negative mode",
        light_bg: "Light background",
        underline_links: "Underline links",
        readable_font: "Readable font",
        reset: "Reset",
        
        // Home page
        welcome: "Welcome to our school",
        welcome_desc: "A place where we shape the future",
        events: "Events",
        news: "News",
        gallery: "Gallery",
        documents: "Documents",
        latest_news: "Latest news",
        upcoming_events: "Upcoming events",
        photo_gallery: "Photo gallery",
        view_all_news: "View all news",
        view_gallery: "View gallery",
        read_more: "Read more",
        
        // Pages
        about_school: "About school",
        contact: "Contact",
        student: "Student",
        remote_learning: "Remote learning",
        
        // Contact
        contact_info: "Contact information",
        send_message: "Send a message",
        your_name: "Full name",
        your_email: "Email address",
        subject: "Subject",
        message: "Message",
        send: "Send",
        message_sent: "Message has been sent!",
        message_error: "Error sending message",
        
        // Gallery
        all: "All",
        school: "School",
        activities: "Activities",
        
        // News
        other_news: "Other news",
        no_news: "No news available",
        
        // Documents
        download: "Download",
        no_documents: "No documents available",
        
        // Footer
        quick_links: "Quick links",
        
        // Months
        months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        
        // General
        loading: "Loading...",
        error: "An error occurred",
        no_data: "No data available"
    }
};

// Language management
let currentLanguage = localStorage.getItem('language') || 'pl';

function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    updatePageLanguage();
    updateLangButtons();
}

function getTranslation(key) {
    return translations[currentLanguage][key] || translations['pl'][key] || key;
}

function updatePageLanguage() {
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = getTranslation(key);
        if (translation) {
            element.textContent = translation;
        }
    });
    
    // Update inputs with data-i18n-placeholder attribute
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        const translation = getTranslation(key);
        if (translation) {
            element.placeholder = translation;
        }
    });
}

function updateLangButtons() {
    document.getElementById('lang-pl').classList.toggle('active', currentLanguage === 'pl');
    document.getElementById('lang-en').classList.toggle('active', currentLanguage === 'en');
}

function switchLanguage(lang) {
    setLanguage(lang);
    // Reload page for dynamic content
    if (typeof loadHomeContent === 'function') {
        loadHomeContent();
    }
    if (typeof loadNavigation === 'function') {
        loadNavigation();
    }
    if (typeof applySettings === 'function') {
        applySettings();
    }
    
    // Reload current dynamic page
    reloadCurrentPage();
}

async function reloadCurrentPage() {
    const path = window.location.pathname;
    
    // If not homepage, reload current page
    if (path !== '/' && path !== '/index.html' && path !== '') {
        const slug = path.replace('/', '');
        
        if (slug && typeof loadPage === 'function') {
            await loadPage(slug, false);
        }
    }
}

// Set language on page load
document.addEventListener('DOMContentLoaded', () => {
    updatePageLanguage();
    updateLangButtons();
});
