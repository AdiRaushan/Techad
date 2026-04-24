document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById('news-grid');
    const filters = document.querySelectorAll('.filter-btn');
    
    // Skeleton template for initial load - updated for compact image design layout
    const skeletonHTML = `
        <div class="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 animate-pulse flex flex-col h-full pb-6">
            <div class="h-44 w-full bg-slate-200"></div>
            <div class="p-6 flex flex-col flex-grow">
                <div class="h-3 bg-slate-200 rounded w-1/3 mb-4"></div>
                <div class="h-4 bg-slate-200 rounded w-full mb-3"></div>
                <div class="h-4 bg-slate-200 rounded w-4/5 mb-5"></div>
                <div class="space-y-2 mb-6 flex-grow">
                    <div class="h-2 bg-slate-100 rounded w-full"></div>
                    <div class="h-2 bg-slate-100 rounded w-5/6"></div>
                    <div class="h-2 bg-slate-100 rounded w-4/6"></div>
                </div>
                <div class="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
                    <div class="h-3 bg-slate-200 rounded w-20"></div>
                    <div class="h-4 w-4 rounded-full bg-slate-200"></div>
                </div>
            </div>
        </div>
    `;

    // Render Skeletons initially
    grid.innerHTML = Array(8).fill(skeletonHTML).join('');

    let articlesData = [];

    // Map keywords to categories, insights, and fallback generic images
    const categoryRules = [
        {
            name: "Cybersecurity",
            match: /cyber|hack|breach|security|firewall|ransomware|malware|phishing|zero trust/i,
            color: "text-red-600",
            bg: "bg-red-50 text-red-700 font-bold",
            fallbackImg: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop"
        },
        {
            name: "Cloud",
            match: /cloud|aws|azure|workspace|microsoft|server|data center|hosting/i,
            color: "text-blue-600",
            bg: "bg-blue-50 text-blue-700 font-bold",
            fallbackImg: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop"
        },
        {
            name: "Networking",
            match: /network|router|switch|cisco|wifi|broadband|5g|connectivity/i,
            color: "text-emerald-600",
            bg: "bg-emerald-50 text-emerald-700 font-bold",
            fallbackImg: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=800&auto=format&fit=crop"
        },
        {
            name: "AI & Tech",
            match: /ai|automation|machine|authentication|identity|okta|software/i,
            color: "text-purple-600",
            bg: "bg-purple-50 text-purple-700 font-bold",
            fallbackImg: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop"
        }
    ];

    const defaultCategory = {
        name: "IT Infrastructure",
        color: "text-slate-600",
        bg: "bg-slate-100 text-slate-700 font-bold",
        fallbackImg: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop"
    };

    function determineArticleMetadata(title, summary) {
        const text = (title + " " + summary);
        for (const rule of categoryRules) {
            if (rule.match.test(text)) {
                return { category: rule.name, color: rule.color, bg: rule.bg, fallbackImg: rule.fallbackImg };
            }
        }
        return { category: defaultCategory.name, color: defaultCategory.color, bg: defaultCategory.bg, fallbackImg: defaultCategory.fallbackImg };
    }

    function cleanSummary(htmlString) {
        const tmp = document.createElement("DIV");
        tmp.innerHTML = htmlString;
        let text = tmp.textContent || tmp.innerText || "";
        // Clean up common RSS artifacts
        text = text.replace(/Read full article.*/i, '');
        return text.trim();
    }

    // High-quality premium B2B fallback data in case the public API fails or is rate-limited
    const fallbackData = [
        {
            title: "Microsoft Announces Advanced Cloud Features for Business Networking",
            summary: "New updates to Azure promise to drastically reduce latency for enterprise-level applications, integrating advanced zero-trust protocols automatically under the hood.",
            pubDate: new Date().toISOString(),
            link: "https://news.google.com"
        },
        {
            title: "Global Surge in Ransomware Attacks Targets Small Operations",
            summary: "Security researchers have identified a massive new wave of ransomware zeroing in on outdated edge firewalls and improperly configured network access points in SME operations.",
            pubDate: new Date(Date.now() - 86400000).toISOString(),
            link: "https://news.google.com"
        },
        {
            title: "Cisco Upgrades Core Switches with Machine Learning Capabilities",
            summary: "The networking giant is weaving advanced AI directly into its hardware stack to enable auto-healing network branches and proactive data traffic shaping for faster uplinks.",
            pubDate: new Date(Date.now() - 172800000).toISOString(),
            link: "https://news.google.com"
        },
        {
            title: "The Shift to Hybrid Work Accelerates Demand for Managed IT Services",
            summary: "Recent studies show that maintaining in-house IT is becoming increasingly cost-prohibitive compared to comprehensive managed service contracts from certified experts.",
            pubDate: new Date(Date.now() - 259200000).toISOString(),
            link: "https://news.google.com"
        },
        {
            title: "Zero Trust Architecture Now a Standard Connectivity Requirement",
            summary: "Industry leaders agree that VPNs are simply no longer sufficient. Identity-based access and zero-trust authentication policies are mandatory for secure remote protection.",
            pubDate: new Date(Date.now() - 345600000).toISOString(),
            link: "https://news.google.com"
        },
        {
            title: "Hardware Procurement Delays Expected Through Q4 Across Industry",
            summary: "Supply chain analyses indicate that sourcing enterprise servers might face continued friction, pushing reliance onto outsourced cloud migrations and colocation.",
            pubDate: new Date(Date.now() - 432000000).toISOString(),
            link: "https://news.google.com"
        },
        {
            title: "New AI Protocols Released to Manage Desktop Fleets Autonomously",
            summary: "IT Administrators can now utilize automated machine learning platforms to seamlessly update and patch localized desktop fleets without interrupting user workflows.",
            pubDate: new Date(Date.now() - 500000000).toISOString(),
            link: "https://news.google.com"
        },
        {
            title: "Next-Gen Enterprise Firewalls Arrive With Higher Throughput Limits",
            summary: "Hardware manufacturers have revealed their next generation of hardware firewalls aiming specifically at Gigabit broadband lines to allow deep-packet inspection without slowdowns.",
            pubDate: new Date(Date.now() - 600000000).toISOString(),
            link: "https://news.google.com"
        }
    ];

    async function fetchNews() {
        const CACHE_KEY = "techad_news_cache_v2_compact";
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
            const parsed = JSON.parse(cached);
            if (Date.now() - parsed.timestamp < 1000 * 60 * 60) { // 1 hour cache validation
                return parsed.articles;
            }
        }

        const query = encodeURIComponent("enterprise IT infrastructure OR cybersecurity OR cloud computing OR artificial intelligence IT OR business networking switches");
        const rssUrl = `https://news.google.com/rss/search?q=${query}&hl=en-US&gl=US&ceid=US:en`;
        const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
        
        try {
            const response = await fetch(apiUrl);
            if (!response.ok) throw new Error("API Network error or Rate Limited");
            const data = await response.json();
            
            if (data.status === 'ok' && data.items.length > 0) {
                // Filter out non-B2B noise like consumer electronics or entertainment
                const filtered = data.items.filter(item => {
                    const text = (item.title + " " + item.description).toLowerCase();
                    if (text.includes("mobile phone") || text.includes("gaming") || text.includes("entertainment") || text.includes("movie") || text.includes("celebrity") || text.includes("leak") || text.includes("iphone")) return false;
                    return true;
                }).slice(0, 8); // Showing 8 items for a clean 4-column 2-row look
                
                if (filtered.length > 0) {
                    localStorage.setItem(CACHE_KEY, JSON.stringify({
                        timestamp: Date.now(),
                        articles: filtered
                    }));
                    return filtered;
                }
            }
            throw new Error("No B2B items successfully parsed from feed");
        } catch (error) {
            console.warn("Public RSS/JSON failed, securely loading pristine premium B2B fallback records:", error);
            return fallbackData; // Fallback directly addresses AI and Networking
        }
    }

    function renderArticles(articles, filter = "All") {
        grid.innerHTML = "";
        
        const toShow = articles.filter(art => {
            const meta = determineArticleMetadata(art.title, art.description || art.summary || "");
            art.meta = meta;
            // Match category tab string partially (e.g., 'Cloud' from 'Cloud & Servers')
            return filter === "All" || meta.category.includes(filter) || filter.includes(meta.category.split(' ')[0]);
        });

        if (toShow.length === 0) {
            grid.innerHTML = `
                <div class="col-span-full text-center py-12">
                    <p class="text-slate-500 font-medium text-lg">No cutting-edge articles found for this specific category at the moment.</p>
                </div>
            `;
            return;
        }

        toShow.slice(0, 8).forEach((art, index) => { // Force max 8 objects
            const dateStr = art.pubDate;
            let date = "Recent";
            if (dateStr) {
                const d = new Date(dateStr);
                if (!isNaN(d.valueOf())) {
                    date = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                }
            }
            
            const summary = cleanSummary(art.description || art.summary || "");
            
            // Extract the Thumbnail Image
            let imgUrl = art.thumbnail || (art.enclosure && art.enclosure.link);
            if (!imgUrl && art.content) {
                // Sift through the content for an embedded image tag
                const match = art.content.match(/<img[^>]+src="([^">]+)"/);
                if(match) imgUrl = match[1];
            }
            // Use the determined category high quality fallback
            if (!imgUrl) {
                imgUrl = art.meta.fallbackImg;
            }
            
            const card = document.createElement('div');
            card.className = "bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 hover:shadow-[0_10px_40px_rgba(37,99,235,0.08)] hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group opacity-0 translate-y-4 pb-4";
            card.style.animation = `fadeUp 0.6s ease forwards ${index * 0.1}s`;

            card.innerHTML = `
                <div class="h-44 w-full relative overflow-hidden bg-slate-100">
                    <img src="${imgUrl}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="News Graphic" onerror="this.src='${art.meta.fallbackImg}'">
                    <div class="absolute top-4 left-4">
                        <span class="px-2.5 py-1 backdrop-blur-md bg-white/95 text-[9px] uppercase tracking-widest rounded shadow-sm ${art.meta.bg}">
                            ${art.meta.category}
                        </span>
                    </div>
                </div>
                
                <div class="p-6 flex flex-col flex-grow">
                    <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        ${date}
                    </span>
                    
                    <h3 class="text-[15px] font-bold text-slate-900 mb-3 leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
                        ${art.title}
                    </h3>
                    
                    <p class="text-slate-500 text-[12px] leading-relaxed flex-grow line-clamp-3">
                        ${summary}
                    </p>
                    
                    <div class="mt-5 pt-4 border-t border-slate-50 flex items-center justify-between">
                        <a href="${art.link}" target="_blank" rel="noopener noreferrer" class="text-blue-600 font-black text-[10px] uppercase tracking-widest hover:text-blue-800 transition-colors">
                            Full Story
                        </a>
                        <svg class="w-3.5 h-3.5 text-blue-500 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    // Embed CSS Keyframes dynamically for the loading fade-in effects
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeUp {
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);

    // Initialize fetching with an artificial delay to display our clean skeleton loaders
    setTimeout(async () => {
        articlesData = await fetchNews();
        renderArticles(articlesData, "All");
    }, 600); // 600ms latency simulation

    // Hook up Filter Tabs
    filters.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active states
            filters.forEach(f => {
                f.classList.remove('bg-blue-600', 'text-white', 'shadow-md', 'border-transparent');
                f.classList.add('bg-white', 'text-slate-600');
            });
            // Set active state
            btn.classList.add('bg-blue-600', 'text-white', 'shadow-md', 'border-transparent');
            btn.classList.remove('bg-white', 'text-slate-600');
            
            const cat = btn.getAttribute('data-category');
            renderArticles(articlesData, cat);
        });
    });
});
