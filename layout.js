const LAYOUT_CONFIG = {
    brandName: "Nutrition Meal Planner",
    logoPath: "assets/logo.png",
};

function injectLayout() {
    const isLoginOrDashboard = window.location.pathname.includes('login.html') ||
        window.location.pathname.includes('signup.html') ||
        window.location.pathname.includes('dashboard.html');

    if (!isLoginOrDashboard) {
        injectHeader();
        injectFooter();
    } else if (window.location.pathname.includes('dashboard.html')) {
        // Dashboard specific layout handled in dashboard.html or a separate dashboard script
    }
}

function injectHeader() {
    const header = document.createElement('header');
    header.className = 'fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-800 h-[80px] flex items-center';

    // Check active page
    const currentPath = window.location.pathname;
    const isPage = (path) => currentPath.includes(path);

    header.innerHTML = `
        <nav class="container flex items-center justify-between">
            <a href="index.html" class="flex items-center gap-2 group">
                <img src="${LAYOUT_CONFIG.logoPath}" alt="Logo" class="w-10 h-10 object-contain">
                <span class="text-xl font-bold text-emerald-600 dark:text-emerald-400 group-hover:scale-105 transition-transform">${LAYOUT_CONFIG.brandName}</span>
            </a>
            
            <!-- Desktop Nav -->
            <ul class="hidden lg:flex items-center gap-6">
                <li><a href="index.html" class="nav-link ${isPage('index.html') ? 'active' : ''}">Home</a></li>
                <li><a href="home2.html" class="nav-link ${isPage('home2.html') ? 'active' : ''}">Home 2</a></li>
                <li><a href="features.html" class="nav-link ${isPage('features.html') ? 'active' : ''}">Features</a></li>
                <li><a href="plans.html" class="nav-link ${isPage('plans.html') ? 'active' : ''}">Plans</a></li>
                <li><a href="recipes.html" class="nav-link ${isPage('recipes.html') ? 'active' : ''}">Recipes</a></li>
                <li><a href="pricing.html" class="nav-link ${isPage('pricing.html') ? 'active' : ''}">Pricing</a></li>
                <li><a href="dashboard.html" class="nav-link ${isPage('dashboard.html') ? 'active' : ''}">Dashboard</a></li>
                <li><a href="support.html" class="nav-link ${isPage('support.html') ? 'active' : ''}">Support</a></li>
            </ul>

            <div class="flex items-center gap-4">
                <button id="theme-toggle" class="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">
                    <span class="dark:hidden">🌙</span>
                    <span class="hidden dark:inline">☀️</span>
                </button>
                <a href="signup.html" class="hidden sm:flex btn btn-primary">Get Started</a>
                <button id="mobile-menu-btn" class="lg:hidden p-2 text-2xl">☰</button>
            </div>
        </nav>

        <!-- Mobile Side Menu -->
        <div id="mobile-menu" class="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] opacity-0 pointer-events-none transition-opacity">
            <div class="absolute top-0 left-0 bottom-0 w-[280px] bg-white dark:bg-slate-900 p-6 flex flex-col gap-6 shadow-2xl -translate-x-full transition-transform">
                <div class="flex items-center justify-between">
                    <div class="flex items-center gap-2">
                         <img src="${LAYOUT_CONFIG.logoPath}" alt="Logo" class="w-8 h-8">
                         <span class="font-bold">${LAYOUT_CONFIG.brandName}</span>
                    </div>
                    <button id="close-menu" class="text-2xl">&times;</button>
                </div>
                <ul class="flex flex-col gap-4 text-lg">
                    <li><a href="index.html" class="nav-link-mobile">Home</a></li>
                    <li><a href="home2.html" class="nav-link-mobile">Home 2</a></li>
                    <li><a href="features.html" class="nav-link-mobile">Features</a></li>
                    <li><a href="plans.html" class="nav-link-mobile">Plans</a></li>
                    <li><a href="recipes.html" class="nav-link-mobile">Recipes</a></li>
                    <li><a href="pricing.html" class="nav-link-mobile">Pricing</a></li>
                    <li><a href="dashboard.html" class="nav-link-mobile">Dashboard</a></li>
                    <li><a href="support.html" class="nav-link-mobile">Support</a></li>
                </ul>
                <div class="mt-auto">
                    <a href="signup.html" class="btn btn-primary w-full">Get Started</a>
                </div>
            </div>
        </div>
    `;

    document.body.prepend(header);
    initNavEvents();
}

function injectFooter() {
    const footer = document.createElement('footer');
    footer.className = 'bg-slate-50 dark:bg-black border-t border-gray-200 dark:border-emerald-500/20 py-12 mt-20';
    footer.innerHTML = `
        <div class="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
                <a href="index.html" class="flex items-center gap-2 mb-4">
                    <img src="${LAYOUT_CONFIG.logoPath}" alt="Logo" class="w-8 h-8">
                    <span class="text-xl font-bold text-emerald-600 dark:text-emerald-400">${LAYOUT_CONFIG.brandName}</span>
                </a>
                <p class="text-gray-600 dark:text-slate-400 mb-6">Personalized meal plans powered by nutrition science to help you eat better and live healthier.</p>
                <div class="flex gap-4">
                    <a href="#" class="social-icon">𝕏</a>
                    <a href="#" class="social-icon">🅕</a>
                    <a href="#" class="social-icon">🅘</a>
                    <a href="#" class="social-icon">🅛</a>
                </div>
            </div>
            <div>
                <h4 class="mb-4">Resources</h4>
                <ul class="flex flex-col gap-2">
                    <li><a href="blog.html" class="footer-link">Blog</a></li>
                    <li><a href="recipes.html" class="footer-link">Recipes</a></li>
                    <li><a href="support.html" class="footer-link">Support Hub</a></li>
                    <li><a href="how-it-works.html" class="footer-link">How It Works</a></li>
                </ul>
            </div>
            <div>
                <h4 class="mb-4">Program</h4>
                <ul class="flex flex-col gap-2">
                    <li><a href="plans.html" class="footer-link">Weight Loss</a></li>
                    <li><a href="plans.html" class="footer-link">Muscle Building</a></li>
                    <li><a href="plans.html" class="footer-link">Diabetes-Friendly</a></li>
                    <li><a href="plans.html" class="footer-link">Family Plans</a></li>
                </ul>
            </div>
            <div>
                <h4 class="mb-4">Legal</h4>
                <ul class="flex flex-col gap-2">
                    <li><a href="privacy.html" class="footer-link">Privacy Policy</a></li>
                    <li><a href="terms.html" class="footer-link">Terms of Service</a></li>
                    <li><a href="data-usage.html" class="footer-link">Data Usage</a></li>
                </ul>
            </div>
        </div>
        <div class="container border-t border-gray-200 dark:border-slate-800 mt-12 pt-8 text-center text-gray-500 text-sm">
            &copy; ${new Date().getFullYear()} ${LAYOUT_CONFIG.brandName}. All rights reserved.
        </div>
    `;
    document.body.appendChild(footer);
}

function initNavEvents() {
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeBtn = document.getElementById('close-menu');
    const menuContent = mobileMenu?.querySelector('div');

    mobileBtn?.addEventListener('click', () => {
        mobileMenu.classList.remove('opacity-0', 'pointer-events-none');
        menuContent.classList.remove('-translate-x-full');
    });

    const close = () => {
        mobileMenu.classList.add('opacity-0', 'pointer-events-none');
        menuContent.classList.add('-translate-x-full');
    };

    closeBtn?.addEventListener('click', close);
    mobileMenu?.addEventListener('click', (e) => {
        if (e.target === mobileMenu) close();
    });

    // Theme toggle logic
    const themeToggle = document.getElementById('theme-toggle');
    const getTheme = () => localStorage.getItem('theme') || 'light';
    const setTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        if (theme === 'dark') document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', theme);
    };

    setTheme(getTheme());
    themeToggle?.addEventListener('click', () => {
        setTheme(getTheme() === 'dark' ? 'light' : 'dark');
    });
}

document.addEventListener('DOMContentLoaded', injectLayout);
