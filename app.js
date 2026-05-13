/**
   * Nikki Writes — Autumn Edition Client Engine & State
   * Anchored strictly to Nikki's profound verses.
   */

// ============================================================================
// EXCLUSIVE SINGULAR SEED DATA
// ============================================================================
const SEED_POSTS = [
    {
        id: 'post-nikki-defiance',
        type: 'poem',
        tag: 'Defiance',
        title: 'A Quiet Defiance',
        excerpt: 'She lives in a house that pretends to be a home— where silence is safer than speaking...',
        cover: 'C:\\Users\\rahul\\.gemini\\antigravity\\brain\\1c6013e7-de45-4b95-9a0e-5259df3e2a78\\autumn_poetry_cover_1778650180543.png',
        content: `She lives
in a house
that pretends to be a home—

where silence is safer
than speaking,
and love never learned
her name.

A father.
A brother.
Just figures
casting long shadows
over her existence.

Since childhood,
she has been dissolving—
piece by piece,
into something
no one notices missing.

She learned to carry blame
like a second skin,
believing she was the reason
softness never stayed.

So she stopped feeling—
not all at once,
but slowly,
like light fading
from a dying room.

Pain became routine.
Almost ordinary.

Even if she gets hit,
she doesn’t feel anything.

she holds grudges so strong
that she doesn't wanna live here anymore...

It doesn’t sound like anger anymore—
it sounds like an ending
she keeps repeating
inside her head.

Days pass
like something to endure,
not something to live.

And yet—
buried beneath the ruins
of everything she became—

there’s something
that refuses to be buried.

A quiet defiance.
A breath that stays.

One day,
she won’t just survive this—

she’ll be gone
from it,
forever.

And she'll never
turn back her head
ever again.

— Nikki`,
        date: 'Oct 14, 2026',
        likes: 18
    }
];

const SEED_COMMENTS = {};

// ============================================================================
// STATE STORAGE SETUP
// ============================================================================
// Incremented version keys guarantee fresh reload bypassing previous saved defaults
const STORAGE_KEYS = {
    POSTS: 'NIKKI_WRITES_AUTUMN_POSTS_V3',
    COMMENTS: 'NIKKI_WRITES_AUTUMN_COMMENTS_V3',
    LIKES: 'NIKKI_WRITES_AUTUMN_LIKED_V3',
    ADMIN: 'NIKKI_WRITES_IS_ADMIN_SESSION'
};

let appState = {
    posts: [],
    comments: {},
    userLikes: [],
    isAdmin: false,
    currentTab: 'home',
    currentTag: 'all',
    searchQuery: '',
    isGridView: true,
    activeReadingPostId: null
};

// ============================================================================
// INITIALIZATION & STATE LOADING
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
    initStorage();
    initFallingLeaves();
    bindEvents();
    renderAll();
});

function initStorage() {
    appState.isAdmin = localStorage.getItem(STORAGE_KEYS.ADMIN) === 'true';

    const savedPosts = localStorage.getItem(STORAGE_KEYS.POSTS);
    if (!savedPosts) {
        appState.posts = [...SEED_POSTS];
        localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(appState.posts));
    } else {
        try { appState.posts = JSON.parse(savedPosts); } 
        catch(e) { appState.posts = [...SEED_POSTS]; }
    }

    const savedComments = localStorage.getItem(STORAGE_KEYS.COMMENTS);
    if (!savedComments) {
        appState.comments = JSON.parse(JSON.stringify(SEED_COMMENTS));
        localStorage.setItem(STORAGE_KEYS.COMMENTS, JSON.stringify(appState.comments));
    } else {
        try { appState.comments = JSON.parse(savedComments); } 
        catch(e) { appState.comments = {}; }
    }

    const savedLikes = localStorage.getItem(STORAGE_KEYS.LIKES);
    if (savedLikes) {
        try { appState.userLikes = JSON.parse(savedLikes); } 
        catch(e) { appState.userLikes = []; }
    }
}

function savePostsToStorage() {
    localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(appState.posts));
    updateStats();
}

function saveCommentsToStorage() {
    localStorage.setItem(STORAGE_KEYS.COMMENTS, JSON.stringify(appState.comments));
}

function saveUserLikesToStorage() {
    localStorage.setItem(STORAGE_KEYS.LIKES, JSON.stringify(appState.userLikes));
}

// ============================================================================
// DYNAMIC FALLING LEAVES ANIMATION ENGINE
// ============================================================================
function initFallingLeaves() {
    const container = document.getElementById('falling-leaves');
    if (!container) return;

    const leafSVGs = [
        `<svg viewBox="0 0 448 512" fill="currentColor"><path d="M224 0c-4.3 0-8.2 2.6-10.1 6.6L164.7 114 62.4 62.8c-4-2-8.8-1.5-12.3 1.3s-4.6 7.4-2.8 11.5L95.6 189 7.4 206.7c-4.7 .9-8.4 4.5-9.3 9.3s1.5 9.5 5.8 11.6L113.6 279 80.9 393.5c-1.3 4.6 .2 9.6 3.9 12.5s8.8 3.1 12.8 .5L208 335.3V488c0 13.3 10.7 24 24 24s24-10.7 24-24V335.3l110.4 71.2c4 2.6 9.1 2.3 12.8-.5s5.2-7.9 3.9-12.5L350.4 279l109.7-51.4c4.3-2.1 6.7-6.8 5.8-11.6s-4.6-8.4-9.3-9.3L368.4 189l48.3-113.4c1.8-4.1 .7-8.8-2.8-11.5s-8.3-3.3-12.3-1.3L299.3 114 250.1 6.6C248.2 2.6 244.3 0 224 0z"/></svg>`,
        `<svg viewBox="0 0 384 512" fill="currentColor"><path d="M374.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-32 32C240.5 48.5 162.7 0 80 0C35.8 0 0 35.8 0 80c0 82.7 48.5 160.5 105.3 217.3l-32 32c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l32-32C207.5 400.3 285.3 448 368 448c44.2 0 80-35.8 80-80c0-82.7-48.5-160.5-105.3-217.3l32-32zM368 384c-17.7 0-32-14.3-32-32s14.3-32 32-32c53 0 96 43 96 96c0 17.7-14.3 32-32 32z"/></svg>`
    ];

    const colors = ['#f59e0b', '#ea580c', '#be123c', '#b45309', '#e11d48', '#fbbf24'];

    const count = 18; 
    for (let i = 0; i < count; i++) {
        const leaf = document.createElement('div');
        leaf.className = 'autumn-leaf';
        leaf.innerHTML = leafSVGs[Math.floor(Math.random() * leafSVGs.length)];
        leaf.style.color = colors[Math.floor(Math.random() * colors.length)];
        
        const size = 14 + Math.random() * 16; 
        leaf.style.width = `${size}px`;
        leaf.style.height = `${size}px`;
        leaf.style.left = `${Math.random() * 100}vw`;

        const fallDur = 10 + Math.random() * 15; 
        const swayDur = 3 + Math.random() * 4;   
        const delay = Math.random() * 12;        

        leaf.style.setProperty('--fall-duration', `${fallDur}s`);
        leaf.style.setProperty('--sway-duration', `${swayDur}s`);
        leaf.style.animationDelay = `-${delay}s, -${delay}s`; 
        leaf.style.opacity = 0.2 + Math.random() * 0.55;

        container.appendChild(leaf);
    }
}

// ============================================================================
// EVENT HANDLERS BINDING
// ============================================================================
function bindEvents() {
    const navTabs = document.querySelectorAll('.nav-tab, .bottom-nav-item[data-tab], .footer-link');
    navTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            const tabId = tab.getAttribute('data-tab');
            if (tabId) switchTab(tabId);
        });
    });

    const desktopSearch = document.getElementById('search-input');
    const mobileSearch = document.getElementById('mobile-search-input');
    const clearDesktop = document.getElementById('clear-search-btn');
    const clearMobile = document.getElementById('mobile-clear-search-btn');

    function syncSearch(val) {
        appState.searchQuery = val.trim().toLowerCase();
        if (desktopSearch) desktopSearch.value = val;
        if (mobileSearch) mobileSearch.value = val;
        
        const hasText = appState.searchQuery !== '';
        if (clearDesktop) clearDesktop.classList.toggle('hidden', !hasText);
        if (clearMobile) clearMobile.classList.toggle('hidden', !hasText);
        
        renderPostsGrid();
    }

    if (desktopSearch) desktopSearch.addEventListener('input', e => syncSearch(e.target.value));
    if (mobileSearch) mobileSearch.addEventListener('input', e => syncSearch(e.target.value));
    
    if (clearDesktop) clearDesktop.addEventListener('click', () => syncSearch(''));
    if (clearMobile) clearMobile.addEventListener('click', () => syncSearch(''));

    const gridBtn = document.getElementById('grid-view-btn');
    const listBtn = document.getElementById('list-view-btn');
    const postsContainer = document.getElementById('posts-container');

    if (gridBtn && listBtn) {
        gridBtn.addEventListener('click', () => {
            appState.isGridView = true;
            gridBtn.classList.add('active');
            listBtn.classList.remove('active');
            postsContainer.classList.remove('layout-list');
        });

        listBtn.addEventListener('click', () => {
            appState.isGridView = false;
            listBtn.classList.add('active');
            gridBtn.classList.remove('active');
            postsContainer.classList.add('layout-list');
        });
    }

    const tagContainer = document.getElementById('tag-filters-container');
    if (tagContainer) {
        tagContainer.addEventListener('click', (e) => {
            const tagBtn = e.target.closest('.tag-btn');
            if (!tagBtn) return;
            
            document.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('active'));
            tagBtn.classList.add('active');
            
            appState.currentTag = tagBtn.getAttribute('data-tag');
            renderPostsGrid();
        });
    }

    const triggers = ['admin-login-trigger', 'mobile-admin-login-trigger', 'footer-admin-trigger'];
    triggers.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('click', () => {
                if (appState.isAdmin) {
                    const panel = document.getElementById('admin-controls-section');
                    if (panel && !panel.classList.contains('hidden')) {
                        panel.scrollIntoView({ behavior: 'smooth' });
                    }
                } else {
                    openModal('login-modal-backdrop');
                }
            });
        }
    });

    document.querySelectorAll('.modal-close-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const backdrop = btn.closest('.modal-backdrop');
            if (backdrop) backdrop.classList.add('hidden');
        });
    });

    document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) backdrop.classList.add('hidden');
        });
    });

    const loginForm = document.getElementById('admin-login-form');
    const errorBanner = document.getElementById('login-error-msg');
    const passInput = document.getElementById('admin-passcode');
    const togglePassBtn = document.getElementById('toggle-pass-visibility');

    if (togglePassBtn && passInput) {
        togglePassBtn.addEventListener('click', () => {
            const isPass = passInput.type === 'password';
            passInput.type = isPass ? 'text' : 'password';
            togglePassBtn.innerHTML = isPass ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (passInput.value === 'nikki123') {
                appState.isAdmin = true;
                localStorage.setItem(STORAGE_KEYS.ADMIN, 'true');
                document.getElementById('login-modal-backdrop').classList.add('hidden');
                passInput.value = '';
                if (errorBanner) errorBanner.classList.add('hidden');
                showToast('Golden quill authenticated successfully!');
                renderAdminState();
                renderPostsGrid();
            } else {
                if (errorBanner) {
                    errorBanner.classList.remove('hidden');
                    errorBanner.style.animation = 'none';
                    errorBanner.offsetHeight;
                    errorBanner.style.animation = 'swaySlight 0.2s 2';
                }
            }
        });
    }

    const createModalBtn = document.getElementById('btn-open-create-modal');
    if (createModalBtn) createModalBtn.addEventListener('click', openCreatePostModal);

    const logoutBtn = document.getElementById('btn-admin-logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            appState.isAdmin = false;
            localStorage.setItem(STORAGE_KEYS.ADMIN, 'false');
            showToast('Sanctuary anchored safely.');
            renderAdminState();
            renderPostsGrid();
        });
    }

    const coverPresetsRadios = document.getElementsByName('cover-preset');
    const customCoverInput = document.getElementById('post-custom-cover');
    coverPresetsRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.value === 'custom') {
                customCoverInput.classList.remove('hidden');
                customCoverInput.required = true;
            } else {
                customCoverInput.classList.add('hidden');
                customCoverInput.required = false;
            }
        });
    });

    const postTypeSelect = document.getElementById('post-type');
    const modeHint = document.getElementById('content-mode-hint');
    if (postTypeSelect && modeHint) {
        postTypeSelect.addEventListener('change', () => {
            if (postTypeSelect.value === 'poem') {
                modeHint.innerHTML = '<i class="fa-solid fa-circle-info"></i> Stanzas and line breaks formatted directly.';
            } else {
                modeHint.innerHTML = '<i class="fa-solid fa-circle-info"></i> Standard text wrapping applied.';
            }
        });
    }

    const crudForm = document.getElementById('post-crud-form');
    if (crudForm) crudForm.addEventListener('submit', e => { e.preventDefault(); savePostSubmission(); });

    const cancelPostBtn = document.getElementById('btn-cancel-post');
    if (cancelPostBtn) cancelPostBtn.addEventListener('click', () => document.getElementById('post-modal-backdrop').classList.add('hidden'));

    const ctaPoems = document.getElementById('cta-explore-poems');
    const ctaBlogs = document.getElementById('cta-explore-blogs');
    if (ctaPoems) ctaPoems.addEventListener('click', () => switchTab('poems'));
    if (ctaBlogs) ctaBlogs.addEventListener('click', () => switchTab('blog'));

    const resetFiltersBtn = document.getElementById('btn-reset-filters');
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
            if (desktopSearch) desktopSearch.value = '';
            if (mobileSearch) mobileSearch.value = '';
            appState.searchQuery = '';
            if (clearDesktop) clearDesktop.classList.add('hidden');
            if (clearMobile) clearMobile.classList.add('hidden');
            
            const allTagBtn = document.querySelector('.tag-btn[data-tag="all"]');
            if (allTagBtn) allTagBtn.click();
        });
    }

    const readLikeBtn = document.getElementById('read-like-btn');
    if (readLikeBtn) {
        readLikeBtn.addEventListener('click', () => {
            if (appState.activeReadingPostId) {
                toggleLike(appState.activeReadingPostId);
                updateReadingViewLikeState();
            }
        });
    }

    const commentForm = document.getElementById('comment-form');
    if (commentForm) commentForm.addEventListener('submit', e => { e.preventDefault(); submitComment(); });

    const copyLinkBtn = document.getElementById('btn-copy-link');
    if (copyLinkBtn) {
        copyLinkBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(window.location.href).then(() => {
                showToast('Link copied directly!');
            }).catch(() => showToast('Ready to share!'));
        });
    }

    if (postsContainer) {
        postsContainer.addEventListener('click', (e) => {
            const postCard = e.target.closest('.post-card');
            if (!postCard) return;

            const postId = postCard.getAttribute('data-id');

            if (e.target.closest('.btn-delete')) {
                e.stopPropagation();
                deletePost(postId);
                return;
            }

            if (e.target.closest('.btn-edit')) {
                e.stopPropagation();
                openEditPostModal(postId);
                return;
            }

            openReadingView(postId);
        });
    }
}

// ============================================================================
// TAB CONTROLS
// ============================================================================
function switchTab(tabId) {
    appState.currentTab = tabId;

    document.querySelectorAll('.nav-tab, .bottom-nav-item[data-tab]').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-tab') === tabId);
    });

    const heroBanner = document.getElementById('hero-banner');
    const filterBar = document.getElementById('filter-bar');
    const postsContainer = document.getElementById('posts-container');
    const emptyState = document.getElementById('empty-results-state');
    const aboutSection = document.getElementById('about-section-container');
    const viewTitle = document.getElementById('current-view-title');

    appState.currentTag = 'all';
    document.querySelectorAll('.tag-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-tag') === 'all'));

    if (tabId === 'about') {
        if (heroBanner) heroBanner.classList.add('hidden');
        if (filterBar) filterBar.classList.add('hidden');
        if (postsContainer) postsContainer.classList.add('hidden');
        if (emptyState) emptyState.classList.add('hidden');
        if (aboutSection) aboutSection.classList.remove('hidden');
    } else {
        if (aboutSection) aboutSection.classList.add('hidden');
        if (filterBar) filterBar.classList.remove('hidden');
        if (postsContainer) postsContainer.classList.remove('hidden');
        
        if (tabId === 'home') {
            if (heroBanner) heroBanner.classList.remove('hidden');
            if (viewTitle) viewTitle.innerHTML = 'Featured Autumn Ink';
        } else if (tabId === 'poems') {
            if (heroBanner) heroBanner.classList.add('hidden');
            if (viewTitle) viewTitle.innerHTML = '<i class="fa-solid fa-leaf text-accent-primary"></i> Poetry Grove';
        } else if (tabId === 'blog') {
            if (heroBanner) heroBanner.classList.add('hidden');
            if (viewTitle) viewTitle.innerHTML = '<i class="fa-solid fa-mug-hot text-accent-amber"></i> Cozy Blog Stories';
        }
        renderPostsGrid();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================================================
// DYNAMIC DOM RENDERING
// ============================================================================
function renderAll() {
    renderAdminState();
    updateStats();
    renderPostsGrid();
}

function renderAdminState() {
    const adminControls = document.getElementById('admin-controls-section');
    const adminBadge = document.getElementById('admin-badge');
    const adminStatusIcon = document.getElementById('admin-status-icon');
    
    const mobileAdminTrigger = document.querySelector('.admin-trigger-mobile span');
    const mobileAdminIcon = document.querySelector('.admin-trigger-mobile i');

    if (appState.isAdmin) {
        if (adminControls) adminControls.classList.remove('hidden');
        if (adminBadge) adminBadge.classList.remove('hidden');
        if (adminStatusIcon) adminStatusIcon.className = 'fa-solid fa-unlock-keyhole text-accent-primary';
        
        if (mobileAdminTrigger) mobileAdminTrigger.innerText = 'Unlocked';
        if (mobileAdminIcon) mobileAdminIcon.className = 'fa-solid fa-unlock-keyhole';
        document.querySelectorAll('.admin-trigger-mobile').forEach(b => b.classList.add('active'));
    } else {
        if (adminControls) adminControls.classList.add('hidden');
        if (adminBadge) adminBadge.classList.add('hidden');
        if (adminStatusIcon) adminStatusIcon.className = 'fa-solid fa-lock';
        
        if (mobileAdminTrigger) mobileAdminTrigger.innerText = 'Author';
        if (mobileAdminIcon) mobileAdminIcon.className = 'fa-solid fa-key';
        document.querySelectorAll('.admin-trigger-mobile').forEach(b => b.classList.remove('active'));
    }
}

function updateStats() {
    const totalPoems = appState.posts.filter(p => p.type === 'poem').length;
    const totalBlogs = appState.posts.filter(p => p.type === 'blog').length;
    const totalLikes = appState.posts.reduce((sum, p) => sum + (p.likes || 0), 0);

    animateCounter('stat-poems-count', totalPoems);
    animateCounter('stat-blogs-count', totalBlogs);
    animateCounter('stat-likes-count', totalLikes);
}

function animateCounter(elementId, targetValue) {
    const el = document.getElementById(elementId);
    if (!el) return;
    
    let startValue = parseInt(el.innerText) || 0;
    if (startValue === targetValue) {
        el.innerText = targetValue;
        return;
    }

    const duration = 800;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(startValue + (targetValue - startValue) * easeOut);
        
        el.innerText = currentValue;
        if (progress < 1) requestAnimationFrame(update);
        else el.innerText = targetValue;
    }
    requestAnimationFrame(update);
}

function renderPostsGrid() {
    const container = document.getElementById('posts-container');
    const emptyState = document.getElementById('empty-results-state');
    if (!container) return;

    let filtered = appState.posts.filter(post => {
        if (appState.currentTab === 'poems' && post.type !== 'poem') return false;
        if (appState.currentTab === 'blog' && post.type !== 'blog') return false;
        if (appState.currentTag !== 'all' && post.tag !== appState.currentTag) return false;

        if (appState.searchQuery !== '') {
            const q = appState.searchQuery;
            return post.title.toLowerCase().includes(q) || 
                   post.tag.toLowerCase().includes(q) || 
                   post.excerpt.toLowerCase().includes(q) || 
                   post.content.toLowerCase().includes(q);
        }
        return true;
    });

    container.innerHTML = '';

    if (filtered.length === 0) {
        container.classList.add('hidden');
        if (emptyState) emptyState.classList.remove('hidden');
        return;
    }

    container.classList.remove('hidden');
    if (emptyState) emptyState.classList.add('hidden');

    filtered.forEach(post => {
        const isLikedByMe = appState.userLikes.includes(post.id);
        const commentsCount = (appState.comments[post.id] || []).length;

        const card = document.createElement('div');
        card.className = 'post-card';
        card.setAttribute('data-id', post.id);
        card.setAttribute('data-type', post.type);

        let adminOverlayHtml = '';
        if (appState.isAdmin) {
            adminOverlayHtml = `
                <div class="post-card-actions" style="position: absolute; bottom: 14px; right: 14px; z-index: 10;">
                    <button class="admin-card-btn btn-edit" title="Update Verses">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                    <button class="admin-card-btn btn-delete" title="Discard Leaf">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            `;
        }

        const coverSrc = post.cover || 'https://images.unsplash.com/photo-1507371341162-763b5e419408?auto=format&fit=crop&w=600&q=80';

        card.innerHTML = `
            <div class="post-img-wrapper">
                <img src="${coverSrc}" alt="${post.title}" class="post-img" onerror="this.src='https://images.unsplash.com/photo-1507371341162-763b5e419408?auto=format&fit=crop&w=600&q=80'">
                <div class="post-badges">
                    <span class="tag-badge">${post.tag}</span>
                    <span class="type-badge">${post.type === 'poem' ? '<i class="fa-solid fa-leaf"></i> Poem' : '<i class="fa-solid fa-mug-hot"></i> Story'}</span>
                </div>
            </div>
            <div class="post-card-content">
                <div class="post-meta">
                    <span><i class="fa-regular fa-calendar"></i> ${post.date}</span>
                    <span>•</span>
                    <span><i class="fa-regular fa-comments"></i> ${commentsCount} Echoes</span>
                </div>
                <h3 class="post-title">${post.title}</h3>
                <p class="post-excerpt">${post.excerpt}</p>
                <div class="post-footer">
                    <span class="read-more-link">
                        Delve into lines <i class="fa-solid fa-arrow-right-long"></i>
                    </span>
                    <div class="like-count">
                        <i class="${isLikedByMe ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                        <span>${post.likes || 0}</span>
                    </div>
                </div>
            </div>
            ${adminOverlayHtml}
        `;

        container.appendChild(card);
    });
}

// ============================================================================
// ADMIN CRUD FLOWS
// ============================================================================
function openModal(modalId) {
    const m = document.getElementById(modalId);
    if (m) m.classList.remove('hidden');
}

function openCreatePostModal() {
    const form = document.getElementById('post-crud-form');
    if (form) form.reset();
    document.getElementById('post-edit-id').value = '';
    document.getElementById('post-modal-title').innerHTML = '<i class="fa-solid fa-pen-nib"></i> Publish Autumn Piece';
    
    const radios = document.getElementsByName('cover-preset');
    if (radios.length > 0) radios[0].checked = true;
    const customInput = document.getElementById('post-custom-cover');
    if (customInput) customInput.classList.add('hidden');

    openModal('post-modal-backdrop');
}

function openEditPostModal(postId) {
    const post = appState.posts.find(p => p.id === postId);
    if (!post) return;

    document.getElementById('post-edit-id').value = post.id;
    document.getElementById('post-type').value = post.type;
    document.getElementById('post-tag').value = post.tag;
    document.getElementById('post-title').value = post.title;
    document.getElementById('post-excerpt').value = post.excerpt;
    document.getElementById('post-content').value = post.content;

    document.getElementById('post-modal-title').innerHTML = '<i class="fa-solid fa-pen-to-square"></i> Update Manuscript';

    const radios = document.getElementsByName('cover-preset');
    let matched = false;
    radios.forEach(radio => {
        if (radio.value === post.cover) { radio.checked = true; matched = true; }
    });

    const customInput = document.getElementById('post-custom-cover');
    if (!matched && customInput) {
        const customRadio = document.querySelector('input[name="cover-preset"][value="custom"]');
        if (customRadio) customRadio.checked = true;
        customInput.value = post.cover || '';
        customInput.classList.remove('hidden');
    } else if (customInput) {
        customInput.classList.add('hidden');
    }

    const pType = document.getElementById('post-type');
    if (pType) pType.dispatchEvent(new Event('change'));

    openModal('post-modal-backdrop');
}

function savePostSubmission() {
    const editId = document.getElementById('post-edit-id').value;
    const type = document.getElementById('post-type').value;
    const tag = document.getElementById('post-tag').value;
    const title = document.getElementById('post-title').value.trim();
    const excerpt = document.getElementById('post-excerpt').value.trim();
    const content = document.getElementById('post-content').value.trim();

    const selectedPresetRadio = document.querySelector('input[name="cover-preset"]:checked');
    let coverUrl = selectedPresetRadio ? selectedPresetRadio.value : '';
    if (coverUrl === 'custom') {
        coverUrl = document.getElementById('post-custom-cover').value.trim();
    }

    if (editId) {
        const idx = appState.posts.findIndex(p => p.id === editId);
        if (idx !== -1) {
            appState.posts[idx] = { ...appState.posts[idx], type, tag, title, excerpt, content, cover: coverUrl || appState.posts[idx].cover };
            showToast('Manuscript updated successfully!');
        }
    } else {
        const formattedDate = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        const newPost = {
            id: 'post-' + Date.now(),
            type, tag, title, excerpt, content,
            cover: coverUrl || 'https://images.unsplash.com/photo-1507371341162-763b5e419408?auto=format&fit=crop&w=600&q=80',
            date: formattedDate,
            likes: 0
        };
        appState.posts.unshift(newPost);
        showToast('Successfully published autumn piece!');
    }

    savePostsToStorage();
    renderPostsGrid();
    document.getElementById('post-modal-backdrop').classList.add('hidden');
}

function deletePost(postId) {
    if (confirm('Discard this piece directly from Nikki Writes?')) {
        appState.posts = appState.posts.filter(p => p.id !== postId);
        delete appState.comments[postId];
        saveCommentsToStorage();
        savePostsToStorage();
        showToast('Leaf discarded gracefully.');
        renderPostsGrid();
    }
}

// ============================================================================
// READING VIEW & COMMENTS
// ============================================================================
function openReadingView(postId) {
    const post = appState.posts.find(p => p.id === postId);
    if (!post) return;

    appState.activeReadingPostId = postId;

    const coverImg = document.getElementById('read-cover-img');
    if (coverImg) coverImg.src = post.cover || 'https://images.unsplash.com/photo-1507371341162-763b5e419408?auto=format&fit=crop&w=800&q=80';
    
    document.getElementById('read-post-tag').innerText = post.tag;
    document.getElementById('read-post-type').innerHTML = post.type === 'poem' ? '<i class="fa-solid fa-leaf"></i> Poem' : '<i class="fa-solid fa-mug-hot"></i> Blog';
    document.getElementById('read-post-date').innerHTML = `<i class="fa-regular fa-calendar"></i> ${post.date}`;
    document.getElementById('read-post-title').innerText = post.title;
    document.getElementById('read-post-excerpt').innerText = post.excerpt;

    const contentContainer = document.getElementById('read-post-content');
    if (contentContainer) {
        contentContainer.innerText = post.content;
        contentContainer.className = post.type === 'poem' ? 'read-content poem-layout' : 'read-content blog-layout';
    }

    updateReadingViewLikeState();
    renderComments();

    openModal('read-modal-backdrop');

    const scrollContainer = document.querySelector('#read-modal-content .reading-container');
    if (scrollContainer) scrollContainer.scrollTop = 0;
}

function toggleLike(postId) {
    const post = appState.posts.find(p => p.id === postId);
    if (!post) return;

    const likedIdx = appState.userLikes.indexOf(postId);
    if (likedIdx === -1) {
        appState.userLikes.push(postId);
        post.likes = (post.likes || 0) + 1;
        showToast('Scattered a maple heart for Nikki!');
    } else {
        appState.userLikes.splice(likedIdx, 1);
        post.likes = Math.max(0, (post.likes || 1) - 1);
    }

    saveUserLikesToStorage();
    savePostsToStorage();
    renderPostsGrid();
}

function updateReadingViewLikeState() {
    const post = appState.posts.find(p => p.id === appState.activeReadingPostId);
    if (!post) return;

    const isLiked = appState.userLikes.includes(post.id);
    const likeBtn = document.getElementById('read-like-btn');
    const likeIcon = document.getElementById('read-like-icon');
    const likeCountEl = document.getElementById('read-like-count');

    if (likeCountEl) likeCountEl.innerText = post.likes || 0;
    if (likeBtn && likeIcon) {
        if (isLiked) {
            likeBtn.classList.add('liked');
            likeIcon.className = 'fa-solid fa-heart';
        } else {
            likeBtn.classList.remove('liked');
            likeIcon.className = 'fa-regular fa-heart';
        }
    }
}

function renderComments() {
    const postId = appState.activeReadingPostId;
    const commentsList = appState.comments[postId] || [];
    const container = document.getElementById('comments-list-container');
    const counter = document.getElementById('comments-count');

    if (counter) counter.innerText = commentsList.length;
    if (!container) return;

    container.innerHTML = '';

    if (commentsList.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 24px; color: var(--text-subtle); font-style: italic;">
                Be the very first to scatter an echo of support or understanding below.
            </div>
        `;
        return;
    }

    commentsList.forEach(comment => {
        const initials = comment.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        let deleteBtnHtml = appState.isAdmin ? `
            <button class="btn-delete-comment" onclick="deleteComment('${comment.id}')" title="Discard Echo">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        ` : '';

        const block = document.createElement('div');
        block.className = 'comment-card';
        block.innerHTML = `
            <div class="comment-card-header">
                <div class="commenter-info">
                    <div class="commenter-avatar">${initials}</div>
                    <div>
                        <span class="commenter-name">${escapeHtml(comment.name)}</span>
                        ${comment.role ? `<span class="commenter-role">${escapeHtml(comment.role)}</span>` : ''}
                    </div>
                </div>
                <span class="comment-date">${comment.date}</span>
            </div>
            <p class="comment-body">${escapeHtml(comment.text)}</p>
            ${deleteBtnHtml}
        `;
        container.appendChild(block);
    });
}

function submitComment() {
    const postId = appState.activeReadingPostId;
    if (!postId) return;

    const nameInput = document.getElementById('commenter-name');
    const roleInput = document.getElementById('commenter-role');
    const textInput = document.getElementById('comment-text');

    const name = nameInput ? nameInput.value.trim() : '';
    const role = roleInput ? roleInput.value.trim() : '';
    const text = textInput ? textInput.value.trim() : '';

    if (!name || !text) return;

    const formattedDate = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const newComment = { id: 'comm-' + Date.now(), name, role: role || 'Warm Echoer', text, date: formattedDate };

    if (!appState.comments[postId]) appState.comments[postId] = [];
    appState.comments[postId].push(newComment);
    saveCommentsToStorage();

    if (textInput) textInput.value = '';
    renderComments();
    renderPostsGrid();
    showToast('Echo scattered wonderfully!');
}

window.deleteComment = function(commentId) {
    const postId = appState.activeReadingPostId;
    if (!postId || !appState.comments[postId]) return;

    if (confirm('Discard this reader echo?')) {
        appState.comments[postId] = appState.comments[postId].filter(c => c.id !== commentId);
        saveCommentsToStorage();
        renderComments();
        renderPostsGrid();
        showToast('Echo discarded.');
    }
};

function escapeHtml(str) {
    return str.replace(/[&<>'"]/g, tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag));
}

// ============================================================================
// TOAST NOTIFICATIONS
// ============================================================================
let toastTimeout;
function showToast(msg, isError = false) {
    const toast = document.getElementById('toast-notification');
    const toastMsg = document.getElementById('toast-msg');
    const toastIcon = document.getElementById('toast-icon');

    if (!toast || !toastMsg) return;
    clearTimeout(toastTimeout);
    
    toastMsg.innerText = msg;
    if (toastIcon) {
        toastIcon.innerHTML = isError ? '<i class="fa-solid fa-circle-exclamation" style="color: var(--accent-rose);"></i>' : '<i class="fa-solid fa-leaf" style="color: var(--accent-primary);"></i>';
    }

    toast.classList.remove('hidden');
    toast.style.animation = 'none';
    toast.offsetHeight;
    toast.style.animation = null;

    toastTimeout = setTimeout(() => toast.classList.add('hidden'), 3500);
}
