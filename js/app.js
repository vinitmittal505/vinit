/**
 * BharatAbode - Advanced Property Management Script
 */

// 1. Data Store (Simulated Database)
const properties = [
    {
        id: 1,
        title: "Skyline Residency",
        type: "flat",
        price: 12500000, // 1.25 Cr
        displayPrice: "₹1.25 Cr",
        location: "Andheri West, Mumbai",
        beds: 3,
        baths: 2,
        sqft: 1450,
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
        featured: true
    },
    {
        id: 7,
        title: "Lutyens' Elite Estate",
        type: "villa",
        price: 185000000, // 18.5 Cr
        displayPrice: "₹18.5 Cr",
        location: "Chanakyapuri, New Delhi",
        beds: 6,
        baths: 7,
        sqft: 8500,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
        featured: true
    },
    {
        id: 8,
        title: "The Safdarjung Penthouse",
        type: "flat",
        price: 42000000, // 4.2 Cr
        displayPrice: "₹4.20 Cr",
        location: "Safdarjung Enclave, New Delhi",
        beds: 4,
        baths: 4,
        sqft: 3200,
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
        featured: true
    },
    {
        id: 9,
        title: "Siri Fort Luxury Floors",
        type: "flat",
        price: 28500000, // 2.85 Cr
        displayPrice: "₹2.85 Cr",
        location: "Siri Fort, New Delhi",
        beds: 3,
        baths: 3,
        sqft: 2400,
        image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80",
        featured: false
    },
    {
        id: 2,
        title: "The Heritage Villa",
        type: "villa",
        price: 45000000, // 4.5 Cr
        displayPrice: "₹4.50 Cr",
        location: "Jubilee Hills, Hyderabad",
        beds: 5,
        baths: 4,
        sqft: 4200,
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
        featured: true
    },
    {
        id: 3,
        title: "Greenwood Independent House",
        type: "house",
        price: 8500000, // 85 L
        displayPrice: "₹85 Lakh",
        location: "Whitefield, Bangalore",
        beds: 3,
        baths: 3,
        sqft: 1800,
        image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=800&q=80",
        featured: false
    },
    {
        id: 4,
        title: "Emerald Heights",
        type: "flat",
        price: 6500000, // 65 L
        displayPrice: "₹65 Lakh",
        location: "Sector 62, Noida",
        beds: 2,
        baths: 2,
        sqft: 1100,
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
        featured: false
    },
    {
        id: 5,
        title: "Coastal Breeze Mansion",
        type: "villa",
        price: 72000000, // 7.2 Cr
        displayPrice: "₹7.20 Cr",
        location: "ECR, Chennai",
        beds: 6,
        baths: 5,
        sqft: 5500,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
        featured: true
    },
    {
        id: 6,
        title: "Gulmohar Bungalow",
        type: "house",
        price: 21000000, // 2.1 Cr
        displayPrice: "₹2.10 Cr",
        location: "Koregaon Park, Pune",
        beds: 4,
        baths: 4,
        sqft: 2800,
        image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80",
        featured: false
    }
];

// 2. DOM Elements
const listingsGrid = document.getElementById('listings-grid');
const mainSearch = document.getElementById('main-search');
const typeFilter = document.getElementById('type-filter');
const heroSearchBtn = document.getElementById('hero-search-btn');
const sortPrice = document.getElementById('sort-price');
const filterBtns = document.querySelectorAll('.filter-btn');
const mobileMenuButton = document.getElementById('mobile-menu-button');

// 3. State
let currentFilters = {
    type: 'all',
    search: '',
    sort: 'default'
};

// 4. Functions

/**
 * Renders the property cards to the grid
 * @param {Array} data - Array of property objects
 */
function renderListings(data) {
    if (!listingsGrid) return;
    
    listingsGrid.innerHTML = '';
    
    if (data.length === 0) {
        listingsGrid.innerHTML = `
            <div class="col-span-full py-20 text-center animate-slide-in">
                <i data-lucide="search-x" class="w-12 h-12 text-gray-300 mx-auto mb-4"></i>
                <p class="text-xl text-gray-500 font-medium">No properties found matching your criteria.</p>
                <button onclick="resetFilters()" class="mt-4 text-india-green-600 font-bold hover:underline">Clear all filters</button>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    data.forEach((prop, index) => {
        const card = document.createElement('div');
        card.className = "group bg-white border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500 rounded-2xl stagger-item";
        card.style.transitionDelay = `${index * 100}ms`;
        card.innerHTML = `
            <div class="relative h-72 overflow-hidden m-2 rounded-xl">
                <img src="${prop.image}" alt="${prop.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                <div class="absolute top-4 left-4 flex flex-col gap-2">
                    ${prop.featured ? '<span class="bg-india-green-600/40 backdrop-blur-md border border-india-green-600/40 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg uppercase tracking-widest animate-pulse-green">Featured</span>' : ''}
                    <span class="bg-india-black/50 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg uppercase tracking-widest">${prop.type}</span>
                </div>
                <button class="absolute top-4 right-4 bg-white/40 backdrop-blur-md border border-white/20 p-2.5 rounded-xl hover:bg-white active:scale-90 transition-all like-btn" data-id="${prop.id}">
                    <i data-lucide="heart" class="w-4 h-4 text-white"></i>
                </button>
                <div class="absolute bottom-4 left-4">
                    <div class="bg-india-black/70 backdrop-blur-lg border border-white/20 px-5 py-2.5 rounded-xl">
                        <span class="text-2xl font-black text-white tracking-tighter">${prop.displayPrice}</span>
                    </div>
                </div>
            </div>
            <div class="p-6 pt-2">
                <h3 class="text-xl font-bold text-india-black group-hover:text-india-green-600 transition-colors">${prop.title}</h3>
                <p class="mt-1 flex items-center gap-1.5 text-gray-400 text-sm font-medium">
                    <i data-lucide="map-pin" class="w-3.5 h-3.5 text-india-green-600"></i>
                    ${prop.location}
                </p>
                
                <div class="mt-6 pt-6 border-t border-gray-100 flex items-center justify-between">
                    <div class="flex flex-col">
                        <span class="text-[9px] uppercase font-black text-gray-300 tracking-widest">Beds</span>
                        <div class="flex items-center gap-1.5 font-bold text-india-black mt-0.5">
                             <i data-lucide="bed" class="w-4 h-4 text-india-green-600"></i> ${prop.beds}
                        </div>
                    </div>
                    <div class="flex flex-col">
                        <span class="text-[9px] uppercase font-black text-gray-300 tracking-widest">Baths</span>
                        <div class="flex items-center gap-1.5 font-bold text-india-black mt-0.5">
                             <i data-lucide="bath" class="w-4 h-4 text-india-green-600"></i> ${prop.baths}
                        </div>
                    </div>
                    <div class="flex flex-col text-right">
                        <span class="text-[9px] uppercase font-black text-gray-300 tracking-widest">Area</span>
                        <div class="flex items-center gap-1.5 font-bold text-india-black mt-0.5">
                             ${prop.sqft} <span class="text-[10px] text-gray-400 font-medium">sqft</span>
                        </div>
                    </div>
                </div>
                
                <button class="w-full mt-6 bg-india-black hover:bg-india-green-600 text-white font-bold py-4 rounded-xl text-[11px] active:scale-[0.98] transition-all uppercase tracking-widest shadow-lg shadow-black/5">
                    Explore Details
                </button>
            </div>
        `;
        listingsGrid.appendChild(card);
        
        // Trigger stagger animation
        setTimeout(() => card.classList.add('show'), 10);
    });
    
    lucide.createIcons();
    attachCardEvents();
}

/**
 * Filter and Sort logic
 */
function applyFilters() {
    let filtered = properties.filter(prop => {
        const matchesType = currentFilters.type === 'all' || prop.type === currentFilters.type;
        const matchesSearch = prop.location.toLowerCase().includes(currentFilters.search.toLowerCase()) || 
                             prop.title.toLowerCase().includes(currentFilters.search.toLowerCase());
        return matchesType && matchesSearch;
    });

    if (currentFilters.sort === 'low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentFilters.sort === 'high') {
        filtered.sort((a, b) => b.price - a.price);
    }

    renderListings(filtered);
}

function resetFilters() {
    currentFilters = { type: 'all', search: '', sort: 'default' };
    if (mainSearch) mainSearch.value = '';
    if (typeFilter) typeFilter.value = 'all';
    if (sortPrice) sortPrice.value = 'default';
    
    filterBtns.forEach(btn => {
        btn.classList.remove('active', 'bg-india-green-600', 'text-white', 'border-india-green-600');
        btn.classList.add('bg-white', 'text-india-black', 'border-gray-300');
        if (btn.dataset.filter === 'all') {
            btn.classList.add('active', 'bg-india-green-600', 'text-white', 'border-india-green-600');
            btn.classList.remove('bg-white', 'text-india-black', 'border-gray-300');
        }
    });

    applyFilters();
}

function attachCardEvents() {
    const likeBtns = document.querySelectorAll('.like-btn');
    likeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const icon = btn.querySelector('i');
            icon.classList.toggle('fill-red-500');
            icon.classList.toggle('text-red-500');
        });
    });
}

/**
 * Scroll Reveal Initialization
 */
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => observer.observe(el));
}

// 5. Event Listeners

document.addEventListener('DOMContentLoaded', () => {
    // Initial Render
    renderListings(properties);
    initScrollReveal();

    // Hero Search Action
    if (heroSearchBtn) {
        heroSearchBtn.addEventListener('click', () => {
            currentFilters.search = mainSearch.value;
            currentFilters.type = typeFilter.value;
            
            // Sync filter buttons UI
            filterBtns.forEach(btn => {
                const isActive = btn.dataset.filter === currentFilters.type;
                btn.classList.toggle('active', isActive);
                if (isActive) {
                    btn.classList.add('bg-india-green-600', 'text-white', 'border-india-green-600');
                    btn.classList.remove('bg-white', 'text-india-black', 'border-gray-300');
                } else {
                    btn.classList.remove('bg-india-green-600', 'text-white', 'border-india-green-600');
                    btn.classList.add('bg-white', 'text-india-black', 'border-gray-300');
                }
            });

            applyFilters();
            document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Category Filter Buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active', 'bg-india-green-600', 'text-white', 'border-india-green-600');
                b.classList.add('bg-white', 'text-india-black', 'border-gray-300');
            });
            
            btn.classList.add('active', 'bg-india-green-600', 'text-white', 'border-india-green-600');
            btn.classList.remove('bg-white', 'text-india-black', 'border-gray-300');
            
            currentFilters.type = btn.dataset.filter;
            applyFilters();
        });
    });

    // Sort Dropdown
    if (sortPrice) {
        sortPrice.addEventListener('change', (e) => {
            currentFilters.sort = e.target.value;
            applyFilters();
        });
    }

    // Live Search
    if (mainSearch) {
        mainSearch.addEventListener('input', (e) => {
            currentFilters.search = e.target.value;
            applyFilters();
        });
    }

    // Navbar scroll effect
    let lastScrollY = window.scrollY;
    const backToTopBtn = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        const header = document.querySelector('#main-header');
        
        // Header logic
        if (window.scrollY > 50) {
            header.classList.add('-translate-y-full', 'opacity-0');
        } else {
            header.classList.remove('-translate-y-full', 'opacity-0');
        }

        // Back to top button logic
        if (window.scrollY > 500) {
            backToTopBtn.classList.remove('opacity-0', 'translate-y-10', 'pointer-events-none');
            backToTopBtn.classList.add('opacity-100', 'translate-y-0', 'pointer-events-auto');
        } else {
            backToTopBtn.classList.add('opacity-0', 'translate-y-10', 'pointer-events-none');
            backToTopBtn.classList.remove('opacity-100', 'translate-y-0', 'pointer-events-auto');
        }
        
        lastScrollY = window.scrollY;
    });

    // Back to top click action
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
