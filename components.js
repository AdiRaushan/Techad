document.addEventListener("DOMContentLoaded", () => {
    // Determine relative paths based on folder structure
    const isServicePage = window.location.pathname.includes('/services/');
    const r = isServicePage ? '../' : '';
    const s = isServicePage ? '' : 'services/';

    const topBarHTML = `
    <div class="border-b border-slate-100 py-1.5 bg-white relative z-[1001]">
        <div class="container mx-auto px-6 flex justify-end items-center gap-6 text-[10px] font-medium text-slate-700">
            <span class="flex items-center gap-2">
                <span class="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
                Serving: Delhi • Noida • Ghaziabad • Gurgoan • Faridabad
            </span>
            <span class="text-slate-300">|</span>
            <a href="#" class="hover:text-blue-600 transition-colors">Careers</a>
            <span class="text-slate-300">|</span>
            <a href="#" class="hover:text-blue-600 transition-colors">Contact us</a>
        </div>
    </div>`;

    const navBarHTML = `
    <nav class="navbar bg-white relative z-[1000] py-6 shadow-sm border-b border-slate-100" id="main-nav">
        <div class="container mx-auto px-6 flex justify-between items-center">
            <!-- Logo -->
            <a href="${r}index.html" class="logo flex items-center lg:w-[20%]">
                <img loading="lazy" src="https://techad.in/wp-content/uploads/2025/03/Banner-Idea--300x81.png"
                    alt="TECHAD Logo" class="h-7 md:h-9 w-auto">
            </a>

            <!-- Mobile Menu Button -->
            <button id="mobile-menu-btn" class="lg:hidden text-slate-800 p-2 hover:bg-slate-50 rounded-lg transition-colors">
                <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path id="menu-icon-path" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
            </button>

            <!-- Nav Links (Center) -->
            <ul class="nav-links hidden lg:flex items-center justify-center gap-10 w-[55%]">
                <li><a href="${r}index.html" class="text-[11px] font-semibold uppercase tracking-widest text-slate-700 hover:text-blue-600 transition-colors">Home</a></li>
                <li class="relative group py-2">
                    <a href="${r}services/index.html" class="text-[11px] font-semibold uppercase tracking-widest ${isServicePage ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600'} flex items-center gap-1.5 transition-colors">
                        Services
                        <svg class="w-2.5 h-2.5 ${isServicePage ? 'text-blue-600' : 'text-slate-400 group-hover:text-blue-600'} transition-transform duration-300 group-hover:-rotate-180"
                            fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M19 9l-7 7-7-7"></path>
                        </svg>
                    </a>
                    <ul class="absolute top-[100%] left-0 w-60 bg-white shadow-xl rounded-lg py-3 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-300 border border-slate-100 before:absolute before:-top-4 before:left-0 before:w-full before:h-4 z-50">
                        <li class="relative group/sub">
                            <a href="${r}services/tools.html" class="flex items-center justify-between px-5 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors">
                                Tools <span class="text-[8px] text-slate-400">▶</span>
                            </a>
                            <ul class="absolute left-full top-0 w-60 bg-white shadow-xl rounded-lg py-3 opacity-0 invisible translate-x-2 group-hover/sub:opacity-100 group-hover/sub:visible group-hover/sub:translate-x-0 transition-all duration-300 border border-slate-100">
                                <li><a href="#" class="block px-5 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600">Performance Issues</a></li>
                                <li><a href="#" class="block px-5 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600">Fixer Tools</a></li>
                                <li><a href="#" class="block px-5 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600">Network Troubleshooting</a></li>
                            </ul>
                        </li>
                        <li><a href="${r}services/networking.html" class="block px-5 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600">Networking IT</a></li>
                        <li><a href="${r}services/amc.html" class="block px-5 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600">AMC</a></li>
                        <li><a href="${r}services/it-infrastructure.html" class="block px-5 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600">IT Infrastructure</a></li>
                        <li><a href="${r}services/hardware-rental.html" class="block px-5 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600">Hardware Rental & Support</a></li>
                        <li><a href="${r}services/remote-support.html" class="block px-5 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600">Remote Support</a></li>
                        <li><a href="${r}services/software-solution.html" class="block px-5 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-50 hover:text-blue-600">Software Solutions</a></li>
                    </ul>
                </li>
                <li><a href="${r}news-and-stories.html" class="text-[11px] font-semibold uppercase tracking-widest text-slate-700 hover:text-blue-600 transition-colors">News & Stories</a></li>
                <li><a href="#" class="text-[11px] font-semibold uppercase tracking-widest text-slate-700 hover:text-blue-600 transition-colors">Shop</a></li>
            </ul>

            <!-- Nav Right -->
            <div class="nav-right hidden lg:flex items-center justify-end gap-6 w-[25%]">
                <button aria-label="Search" class="text-slate-800 hover:text-blue-600 transition-colors">
                    <svg class="w-4 h-4" font-bold fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                    </svg>
                </button>
                <a href="#" class="text-[11px] font-bold uppercase tracking-widest text-blue-600 hover:text-blue-800 transition-colors">Read Reviews</a>
                <a href="https://recodeux.com" class="px-7 py-3 bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold uppercase tracking-widest rounded-sm transition-colors">
                    Recodeux.com
                </a>
            </div>
        </div>

        <!-- Mobile Menu Container -->
        <div id="mobile-menu" class="hidden lg:hidden bg-white border-t border-slate-100 animate-in slide-in-from-top-4 duration-300">
            <div class="container mx-auto px-6 py-8">
                <ul class="flex flex-col gap-6">
                    <li><a href="${r}index.html" class="text-sm font-bold uppercase tracking-widest text-slate-900">Home</a></li>
                    <li><a href="${r}services/it-infrastructure.html" class="text-sm font-bold uppercase tracking-widest text-slate-900">Services</a></li>
                    <li><a href="${r}news-and-stories.html" class="text-sm font-bold uppercase tracking-widest text-slate-900">News & Stories</a></li>
                    <li><a href="https://recodeux.com" class="text-sm font-bold uppercase tracking-widest text-blue-600">Recodeux.com</a></li>
                </ul>
            </div>
        </div>
    </nav>`;

    const footerHTML = `
    <footer class="bg-slate-50 pt-24 pb-12 border-t border-slate-200">
        <div class="container mx-auto px-6">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">

                <!-- Column 1: Company Info -->
                <div class="flex flex-col gap-6">
                    <a href="${r}index.html" class="logo flex items-center gap-2 mb-2">
                        <img loading="lazy" src="https://techad.in/wp-content/uploads/2025/03/Banner-Idea--300x81.png"
                            alt="TECHAD Logo" class="h-10 w-auto">
                    </a>
                    <div class="space-y-6">
                        <div>
                            <h5 class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Head Office</h5>
                            <p class="text-sm text-slate-600 leading-relaxed">616A, 6th Floor, Devika Tower,<br>Nehru Place, New Delhi, Delhi 110019</p>
                        </div>
                        <div>
                            <h5 class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Regd. office</h5>
                            <p class="text-sm text-slate-600 leading-relaxed">Top Floor, Plot No D-4, Sector-2, Chiranjiv Vihar, Shastri Nagar, Ghaziabad, Uttar Pradesh 201002</p>
                        </div>
                        <div>
                            <h5 class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Service Branch</h5>
                            <p class="text-sm text-slate-600 leading-relaxed">Sohna Road, Gurugram, Haryana-122018</p>
                        </div>
                    </div>
                </div>

                <!-- Column 2: Contact -->
                <div class="flex flex-col gap-8">
                    <div>
                        <h5 class="text-lg font-black text-slate-900 mb-6">Connect With Us</h5>
                        <div class="flex flex-col gap-3">
                            <h6 class="text-[11px] font-bold text-slate-400 uppercase mb-1">Phone:</h6>
                            <a href="tel:+917762088957" class="inline-flex items-center justify-center px-6 py-2.5 bg-blue-600 text-white rounded-full text-xs font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-200 w-fit">
                                +91 776 208 8957
                            </a>
                            <a href="tel:+917017533700" class="inline-flex items-center justify-center px-6 py-2.5 bg-blue-600 text-white rounded-full text-xs font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-200 w-fit">
                                +91 701 753 3700
                            </a>
                        </div>
                    </div>
                    <div>
                        <h6 class="text-[11px] font-bold text-slate-400 uppercase mb-2">Email:</h6>
                        <a href="mailto:contact@techad.in" class="inline-flex items-center justify-center px-6 py-2.5 bg-blue-600 text-white rounded-full text-xs font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-200 w-fit">
                            contact@techad.in
                        </a>
                    </div>
                </div>

                <!-- Column 3: Site Map -->
                <div>
                    <h5 class="text-lg font-black text-slate-900 mb-6">Site Map</h5>
                    <ul class="space-y-3">
                        <li><a href="${r}index.html" class="text-sm text-slate-600 hover:text-blue-600 transition-colors">Home</a></li>
                        <li><a href="${r}services/index.html" class="text-sm text-slate-600 hover:text-blue-600 transition-colors">Services</a></li>
                        <li><a href="${r}news-and-stories.html" class="text-sm text-slate-600 hover:text-blue-600 transition-colors">Blog</a></li>
                        <li><a href="#" class="text-sm text-slate-600 hover:text-blue-600 transition-colors">Shop</a></li>
                        <li><a href="#" class="text-sm text-slate-600 hover:text-blue-600 transition-colors">Refund Policy</a></li>
                        <li><a href="#" class="text-sm text-slate-600 hover:text-blue-600 transition-colors">Privacy Policy</a></li>
                        <li><a href="#" class="text-sm text-slate-600 hover:text-blue-600 transition-colors">Terms & Conditions</a></li>
                        <li><a href="mailto:contact@techad.in" class="text-sm text-slate-600 hover:text-blue-600 transition-colors">Contact</a></li>
                        <li><a href="#" class="text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors">For Employees</a></li>
                    </ul>
                </div>

                <!-- Column 4: Search -->
                <div>
                    <h5 class="text-lg font-black text-slate-900 mb-6">Search</h5>
                    <p class="text-sm text-slate-600 mb-6">Looking for something specific? Try a search below!</p>
                    <div class="relative group">
                        <input type="text" placeholder="Search here..."
                            class="w-full px-6 py-4 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-50 transition-all text-sm pr-14">
                        <button class="absolute right-2 top-2 bottom-2 w-10 bg-blue-600 text-white rounded-lg flex items-center justify-center hover:bg-blue-700 transition-all">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        </button>
                    </div>
                </div>

            </div>

            <!-- Bottom Line -->
            <div class="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
                <p class="text-xs font-bold text-slate-400 uppercase tracking-widest">© 2026 TECH-AD INDIA NETWORK SOLUTIONS. ALL RIGHTS RESERVED.</p>

                <!-- Back to Top -->
                <button onclick="window.scrollTo({top: 0, behavior: 'smooth'})"
                    class="w-12 h-12 bg-white border border-slate-200 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-sm group">
                    <svg class="w-5 h-5 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" /></svg>
                </button>
            </div>
        </div>
    </footer>`;

    const floatingMenuHTML = `
    <div class="fixed bottom-6 right-6 z-[2000] flex flex-row-reverse items-center group">
        <div class="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-2xl cursor-pointer transition-all duration-300 hover:scale-110 active:scale-95 relative z-50">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
        </div>
        <div class="flex flex-row items-center gap-3 pr-3 opacity-0 invisible translate-x-10 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:visible group-hover:opacity-100 group-hover:translate-x-0">
            <a href="#" class="w-12 h-12 bg-[#0077b5] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"><svg class="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg></a>
            <a href="#" class="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"><svg class="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg></a>
            <a href="#" class="w-12 h-12 bg-[#0084ff] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"><svg class="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 4.974 0 11.111c0 3.498 1.744 6.614 4.469 8.654V24l4.088-2.242c1.092.303 2.243.464 3.443.464 6.627 0 12-4.974 12-11.111C24 4.974 18.627 0 12 0zm1.291 14.195l-3.078-3.284-6.01 3.284 6.611-7.017 3.147 3.284 5.941-3.284-6.611 7.017z" /></svg></a>
            <a href="#" class="w-12 h-12 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"><svg class="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg></a>
            <a href="#" class="w-12 h-12 bg-[#4285F4] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"><svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" /></svg></a>
            <a href="https://wa.me/917762088957" target="_blank" class="w-12 h-12 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"><svg class="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg></a>
        </div>
    </div>`;

    const injectElement = (id, html) => {
        const el = document.getElementById(id);
        if (el) el.innerHTML = html;
    };

    injectElement('techad-topbar-placeholder', topBarHTML);
    injectElement('techad-navbar-placeholder', navBarHTML);
    injectElement('techad-footer-placeholder', footerHTML);
    injectElement('techad-floating-placeholder', floatingMenuHTML);

    // Mobile Menu Toggle Logic
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIconPath = document.getElementById('menu-icon-path');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            const isHidden = mobileMenu.classList.contains('hidden');
            if (isHidden) {
                mobileMenu.classList.remove('hidden');
                menuIconPath.setAttribute('d', 'M6 18L18 6M6 6l12 12'); // Close icon
            } else {
                mobileMenu.classList.add('hidden');
                menuIconPath.setAttribute('d', 'M4 6h16M4 12h16M4 18h16'); // Menu icon
            }
        });
    }
});
