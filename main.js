// Data Storage
const storage = {
    get(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    },
    set(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    },
    remove(key) {
        localStorage.removeItem(key);
    }
};

// Initialize Data
function initializeData() {
    if (!storage.get('vmac_password')) {
        storage.set('vmac_password', 'Chayon@1810695017');
    }
    if (!storage.get('vmac_notices')) {
        storage.set('vmac_notices', [
            { id: Date.now(), text: 'Welcome to V-MAC! Stay tuned for upcoming events and activities.' }
        ]);
    }
    if (!storage.get('vmac_about')) {
        storage.set('vmac_about', {
            image: 'https://images.unsplash.com/photo-1530041539828-114de669390e?w=800',
            text: 'The Veterinary Medicine and Animal Welfare Club (V-MAC) is dedicated to promoting animal health, welfare, and veterinary education. We organize workshops, awareness campaigns, and community outreach programs to create a better world for animals.'
        });
    }
    if (!storage.get('vmac_articles')) {
        storage.set('vmac_articles', []);
    }
    if (!storage.get('vmac_gallery')) {
        storage.set('vmac_gallery', []);
    }
    if (!storage.get('vmac_committee')) {
        storage.set('vmac_committee', []);
    }
}

// DOM Elements
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu = document.getElementById('closeMenu');
const overlay = document.getElementById('overlay');
const menuLinks = document.querySelectorAll('.menu-link');
const settingsToggle = document.getElementById('settingsToggle');
const settingsSubmenu = document.getElementById('settingsSubmenu');
const customizeBtn = document.getElementById('customizeBtn');
const loginModal = document.getElementById('loginModal');
const closeLoginModal = document.getElementById('closeLoginModal');
const loginForm = document.getElementById('loginForm');
const adminPanel = document.getElementById('adminPanel');
const closeAdmin = document.getElementById('closeAdmin');

// Navigation
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    overlay.classList.add('active');
});

closeMenu.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
    overlay.classList.remove('active');
});

overlay.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('active');
    overlay.classList.remove('active');
    loginModal.classList.remove('active');
    adminPanel.classList.remove('active');
});

menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        overlay.classList.remove('active');
    });
});

settingsToggle.addEventListener('click', (e) => {
    e.preventDefault();
    settingsSubmenu.classList.toggle('active');
});

// Admin Authentication
customizeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.add('active');
    overlay.classList.add('active');
});

closeLoginModal.addEventListener('click', () => {
    loginModal.classList.remove('active');
    overlay.classList.remove('active');
});

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const password = document.getElementById('adminPassword').value;
    const storedPassword = storage.get('vmac_password');

    if (password === storedPassword) {
        loginModal.classList.remove('active');
        adminPanel.classList.add('active');
        document.getElementById('adminPassword').value = '';
        loadAdminData();
    } else {
        alert('Incorrect password! Please try again.');
    }
});

closeAdmin.addEventListener('click', () => {
    adminPanel.classList.remove('active');
    overlay.classList.remove('active');
});

// Admin Tabs
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        btn.classList.add('active');
        document.getElementById(targetTab + 'Tab').classList.add('active');
    });
});

// Image to Base64
function imageToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// Notice Management
document.getElementById('addNoticeForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const noticeText = document.getElementById('noticeText').value;
    
    const notices = storage.get('vmac_notices') || [];
    notices.push({
        id: Date.now(),
        text: noticeText
    });
    
    storage.set('vmac_notices', notices);
    document.getElementById('noticeText').value = '';
    loadNotices();
    loadAdminNotices();
    showMessage('Notice added successfully!');
});

function loadAdminNotices() {
    const notices = storage.get('vmac_notices') || [];
    const noticesList = document.getElementById('noticesList');
    
    noticesList.innerHTML = notices.map(notice => `
        <div class="admin-item">
            <div class="admin-item-content">
                <p>${notice.text}</p>
            </div>
            <button class="delete-btn" onclick="deleteNotice(${notice.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
}

function deleteNotice(id) {
    if (confirm('Are you sure you want to delete this notice?')) {
        let notices = storage.get('vmac_notices') || [];
        notices = notices.filter(notice => notice.id !== id);
        storage.set('vmac_notices', notices);
        loadNotices();
        loadAdminNotices();
        showMessage('Notice deleted successfully!');
    }
}

function loadNotices() {
    const notices = storage.get('vmac_notices') || [];
    const noticeSlider = document.getElementById('noticeSlider');
    
    if (notices.length === 0) {
        noticeSlider.innerHTML = '<div class="notice-item active"><p>No notices available.</p></div>';
        return;
    }
    
    noticeSlider.innerHTML = notices.map((notice, index) => `
        <div class="notice-item ${index === 0 ? 'active' : ''}">
            <p>${notice.text}</p>
        </div>
    `).join('');
    
    // Auto-slide notices
    if (notices.length > 1) {
        let currentNotice = 0;
        setInterval(() => {
            const items = document.querySelectorAll('.notice-item');
            items[currentNotice].classList.remove('active');
            currentNotice = (currentNotice + 1) % items.length;
            items[currentNotice].classList.add('active');
        }, 5000);
    }
}

// About Us Management
document.getElementById('updateAboutForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const aboutImageFile = document.getElementById('aboutImageFile').files[0];
    const aboutText = document.getElementById('aboutTextArea').value;
    
    let aboutData = storage.get('vmac_about') || {};
    
    if (aboutImageFile) {
        aboutData.image = await imageToBase64(aboutImageFile);
    }
    
    aboutData.text = aboutText;
    storage.set('vmac_about', aboutData);
    
    loadAboutUs();
    showMessage('About Us updated successfully!');
});

function loadAboutUs() {
    const aboutData = storage.get('vmac_about');
    if (aboutData) {
        const aboutImage = document.getElementById('aboutImage');
        const aboutText = document.getElementById('aboutText');
        
        if (aboutData.image) {
            aboutImage.innerHTML = `<img src="${aboutData.image}" alt="V-MAC">`;
        }
        
        aboutText.innerHTML = `<p>${aboutData.text}</p>`;
        
        // Load in admin panel
        document.getElementById('aboutTextArea').value = aboutData.text;
    }
}

// Articles Management
document.getElementById('addArticleForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const articleImageFile = document.getElementById('articleImage').files[0];
    const articleAuthor = document.getElementById('articleAuthor').value;
    const articleTitle = document.getElementById('articleTitle').value;
    const articleContent = document.getElementById('articleContent').value;
    
    const articles = storage.get('vmac_articles') || [];
    
    articles.unshift({
        id: Date.now(),
        image: await imageToBase64(articleImageFile),
        author: articleAuthor,
        title: articleTitle,
        content: articleContent,
        date: new Date().toISOString()
    });
    
    storage.set('vmac_articles', articles);
    
    document.getElementById('addArticleForm').reset();
    loadArticles();
    loadAdminArticles();
    showMessage('Article added successfully!');
});

function loadAdminArticles() {
    const articles = storage.get('vmac_articles') || [];
    const articlesList = document.getElementById('articlesList');
    
    articlesList.innerHTML = articles.map(article => `
        <div class="admin-item">
            <img src="${article.image}" alt="${article.title}" class="admin-item-image">
            <div class="admin-item-content">
                <strong>${article.title}</strong>
                <p>By ${article.author}</p>
            </div>
            <button class="delete-btn" onclick="deleteArticle(${article.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
}

function deleteArticle(id) {
    if (confirm('Are you sure you want to delete this article?')) {
        let articles = storage.get('vmac_articles') || [];
        articles = articles.filter(article => article.id !== id);
        storage.set('vmac_articles', articles);
        loadArticles();
        loadAdminArticles();
        showMessage('Article deleted successfully!');
    }
}

function loadArticles() {
    const articles = storage.get('vmac_articles') || [];
    const articlesGrid = document.getElementById('articlesGrid');
    const seeMoreBtn = document.getElementById('seeMoreArticles');
    
    if (articles.length === 0) {
        articlesGrid.innerHTML = '<p class="loading">No articles available.</p>';
        seeMoreBtn.style.display = 'none';
        return;
    }
    
    // Show only the most recent article on main page
    const recentArticle = articles[0];
    articlesGrid.innerHTML = `
        <div class="article-card">
            <img src="${recentArticle.image}" alt="${recentArticle.title}" class="article-image">
            <div class="article-content">
                <div class="article-author">
                    <i class="fas fa-user"></i> ${recentArticle.author}
                </div>
                <h3 class="article-title">${recentArticle.title}</h3>
                <p class="article-excerpt">${recentArticle.content.substring(0, 150)}...</p>
                <button class="read-more-btn" onclick="openArticle(${recentArticle.id})">
                    Read More <i class="fas fa-arrow-right"></i>
                </button>
            </div>
        </div>
    `;
    
    if (articles.length > 1) {
        seeMoreBtn.style.display = 'block';
    } else {
        seeMoreBtn.style.display = 'none';
    }
}

function openArticle(id) {
    const articles = storage.get('vmac_articles') || [];
    const article = articles.find(a => a.id === id);
    
    if (article) {
        const articleModalBody = document.getElementById('articleModalBody');
        articleModalBody.innerHTML = `
            <img src="${article.image}" alt="${article.title}" class="article-modal-image">
            <div class="article-modal-author">
                <i class="fas fa-user"></i> ${article.author}
            </div>
            <h2 class="article-modal-title">${article.title}</h2>
            <div class="article-modal-content">${article.content}</div>
        `;
        
        document.getElementById('articleModal').classList.add('active');
        overlay.classList.add('active');
    }
}

document.getElementById('closeArticleModal').addEventListener('click', () => {
    document.getElementById('articleModal').classList.remove('active');
    overlay.classList.remove('active');
});

document.getElementById('seeMoreArticles').addEventListener('click', () => {
    const articles = storage.get('vmac_articles') || [];
    const articlesModalGrid = document.getElementById('articlesModalGrid');
    
    articlesModalGrid.innerHTML = articles.map(article => `
        <div class="article-card">
            <img src="${article.image}" alt="${article.title}" class="article-image">
            <div class="article-content">
                <div class="article-author">
                    <i class="fas fa-user"></i> ${article.author}
                </div>
                <h3 class="article-title">${article.title}</h3>
                <p class="article-excerpt">${article.content.substring(0, 150)}...</p>
                <button class="read-more-btn" onclick="openArticle(${article.id})">
                    Read More <i class="fas fa-arrow-right"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    document.getElementById('articlesListModal').classList.add('active');
    overlay.classList.add('active');
});

document.getElementById('closeArticlesListModal').addEventListener('click', () => {
    document.getElementById('articlesListModal').classList.remove('active');
    overlay.classList.remove('active');
});

// Gallery Management
document.getElementById('addGalleryForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const galleryImageFile = document.getElementById('galleryImage').files[0];
    const galleryCaption = document.getElementById('galleryCaption').value;
    
    const gallery = storage.get('vmac_gallery') || [];
    
    gallery.unshift({
        id: Date.now(),
        image: await imageToBase64(galleryImageFile),
        caption: galleryCaption,
        date: new Date().toISOString()
    });
    
    storage.set('vmac_gallery', gallery);
    
    document.getElementById('addGalleryForm').reset();
    loadGallery();
    loadAdminGallery();
    showMessage('Photo added successfully!');
});

function loadAdminGallery() {
    const gallery = storage.get('vmac_gallery') || [];
    const galleryList = document.getElementById('galleryList');
    
    galleryList.innerHTML = gallery.map(item => `
        <div class="admin-item">
            <img src="${item.image}" alt="${item.caption}" class="admin-item-image">
            <div class="admin-item-content">
                <p>${item.caption}</p>
            </div>
            <button class="delete-btn" onclick="deleteGalleryItem(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
}

function deleteGalleryItem(id) {
    if (confirm('Are you sure you want to delete this photo?')) {
        let gallery = storage.get('vmac_gallery') || [];
        gallery = gallery.filter(item => item.id !== id);
        storage.set('vmac_gallery', gallery);
        loadGallery();
        loadAdminGallery();
        showMessage('Photo deleted successfully!');
    }
}

function loadGallery() {
    const gallery = storage.get('vmac_gallery') || [];
    const galleryGrid = document.getElementById('galleryGrid');
    const seeMoreBtn = document.getElementById('seeMoreGallery');
    
    if (gallery.length === 0) {
        galleryGrid.innerHTML = '<p class="loading">No photos available.</p>';
        seeMoreBtn.style.display = 'none';
        return;
    }
    
    // Show only the most recent photo on main page
    const recentPhoto = gallery[0];
    galleryGrid.innerHTML = `
        <div class="gallery-item">
            <img src="${recentPhoto.image}" alt="${recentPhoto.caption}">
            <div class="gallery-caption">${recentPhoto.caption}</div>
        </div>
    `;
    
    if (gallery.length > 1) {
        seeMoreBtn.style.display = 'block';
    } else {
        seeMoreBtn.style.display = 'none';
    }
}

document.getElementById('seeMoreGallery').addEventListener('click', () => {
    const gallery = storage.get('vmac_gallery') || [];
    const galleryModalGrid = document.getElementById('galleryModalGrid');
    
    galleryModalGrid.innerHTML = gallery.map(item => `
        <div class="gallery-item">
            <img src="${item.image}" alt="${item.caption}">
            <div class="gallery-caption">${item.caption}</div>
        </div>
    `).join('');
    
    document.getElementById('galleryModal').classList.add('active');
    overlay.classList.add('active');
});

document.getElementById('closeGalleryModal').addEventListener('click', () => {
    document.getElementById('galleryModal').classList.remove('active');
    overlay.classList.remove('active');
});

// Committee Management
document.getElementById('addMemberForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const memberPhotoFile = document.getElementById('memberPhoto').files[0];
    const memberName = document.getElementById('memberName').value;
    const memberTitle = document.getElementById('memberTitle').value;
    const memberPosition = parseInt(document.getElementById('memberPosition').value);
    
    const committee = storage.get('vmac_committee') || [];
    
    committee.push({
        id: Date.now(),
        photo: await imageToBase64(memberPhotoFile),
        name: memberName,
        title: memberTitle,
        position: memberPosition
    });
    
    // Sort by position
    committee.sort((a, b) => a.position - b.position);
    
    storage.set('vmac_committee', committee);
    
    document.getElementById('addMemberForm').reset();
    loadCommittee();
    loadAdminCommittee();
    showMessage('Committee member added successfully!');
});

function loadAdminCommittee() {
    const committee = storage.get('vmac_committee') || [];
    const membersList = document.getElementById('membersList');
    
    membersList.innerHTML = committee.map(member => `
        <div class="admin-item">
            <img src="${member.photo}" alt="${member.name}" class="admin-item-image">
            <div class="admin-item-content">
                <strong>${member.name}</strong>
                <p>${member.title}</p>
                <p><small>Position: ${member.position}</small></p>
            </div>
            <button class="delete-btn" onclick="deleteMember(${member.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
}

function deleteMember(id) {
    if (confirm('Are you sure you want to delete this member?')) {
        let committee = storage.get('vmac_committee') || [];
        committee = committee.filter(member => member.id !== id);
        storage.set('vmac_committee', committee);
        loadCommittee();
        loadAdminCommittee();
        showMessage('Committee member deleted successfully!');
    }
}

function loadCommittee() {
    const committee = storage.get('vmac_committee') || [];
    const committeeGrid = document.getElementById('committeeGrid');
    const seeMoreBtn = document.getElementById('seeMoreCommittee');
    
    if (committee.length === 0) {
        committeeGrid.innerHTML = '<p class="loading">No committee members available.</p>';
        seeMoreBtn.style.display = 'none';
        return;
    }
    
    // Show only first 2 members on main page
    const firstTwo = committee.slice(0, 2);
    committeeGrid.innerHTML = firstTwo.map(member => `
        <div class="member-card">
            <img src="${member.photo}" alt="${member.name}" class="member-photo">
            <div class="member-info">
                <h3 class="member-name">${member.name}</h3>
                <p class="member-title">${member.title}</p>
            </div>
        </div>
    `).join('');
    
    if (committee.length > 2) {
        seeMoreBtn.style.display = 'block';
    } else {
        seeMoreBtn.style.display = 'none';
    }
}

document.getElementById('seeMoreCommittee').addEventListener('click', () => {
    const committee = storage.get('vmac_committee') || [];
    const committeeModalGrid = document.getElementById('committeeModalGrid');
    
    committeeModalGrid.innerHTML = committee.map(member => `
        <div class="member-card">
            <img src="${member.photo}" alt="${member.name}" class="member-photo">
            <div class="member-info">
                <h3 class="member-name">${member.name}</h3>
                <p class="member-title">${member.title}</p>
            </div>
        </div>
    `).join('');
    
    document.getElementById('committeeModal').classList.add('active');
    overlay.classList.add('active');
});

document.getElementById('closeCommitteeModal').addEventListener('click', () => {
    document.getElementById('committeeModal').classList.remove('active');
    overlay.classList.remove('active');
});

// Password Change
document.getElementById('changePasswordForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    const storedPassword = storage.get('vmac_password');
    
    if (currentPassword !== storedPassword) {
        alert('Current password is incorrect!');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        alert('New passwords do not match!');
        return;
    }
    
    if (newPassword.length < 6) {
        alert('New password must be at least 6 characters long!');
        return;
    }
    
    storage.set('vmac_password', newPassword);
    document.getElementById('changePasswordForm').reset();
    showMessage('Password changed successfully!');
});

// Comment System
document.getElementById('commentForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('commentName').value;
    const email = document.getElementById('commentEmail').value;
    const message = document.getElementById('commentMessage').value;
    
    // Create mailto link
    const subject = encodeURIComponent(`Comment from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    const mailtoLink = `mailto:vmac.gb.2025@gmail.com?subject=${subject}&body=${body}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Reset form
    document.getElementById('commentForm').reset();
    
    alert('Your email client will open. Please send the email to submit your comment.');
});

// Load Admin Data
function loadAdminData() {
    loadAdminNotices();
    loadAdminArticles();
    loadAdminGallery();
    loadAdminCommittee();
}

// Show Message
function showMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'success-message';
    messageDiv.textContent = message;
    
    const activeTab = document.querySelector('.tab-content.active');
    activeTab.insertBefore(messageDiv, activeTab.firstChild);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeData();
    loadNotices();
    loadAboutUs();
    loadArticles();
    loadGallery();
    loadCommittee();
});