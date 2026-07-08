// ==========================================
// FLYNEST CORE LOGIC & STATE CONTROLLER
// ==========================================

// Global Mock Airports List
const AIRPORTS = [
    { code: 'DXB', city: 'Dubai', name: 'Dubai International Airport', country: 'UAE' },
    { code: 'SIN', city: 'Singapore', name: 'Changi Airport', country: 'Singapore' },
    { code: 'LHR', city: 'London', name: 'London Heathrow Airport', country: 'UK' },
    { code: 'CDG', city: 'Paris', name: 'Charles de Gaulle Airport', country: 'France' },
    { code: 'JFK', city: 'New York', name: 'John F. Kennedy Int\'l Airport', country: 'USA' },
    { code: 'HND', city: 'Tokyo', name: 'Haneda Airport', country: 'Japan' },
    { code: 'BKK', city: 'Bangkok', name: 'Suvarnabhumi Airport', country: 'Thailand' },
    { code: 'SYD', city: 'Sydney', name: 'Kingsford Smith Airport', country: 'Australia' }
];

// Airlines Configuration
const AIRLINES = [
    { name: 'Emirates', code: 'EK', icon: '✈️', basePrice: 420 },
    { name: 'Singapore Airlines', code: 'SQ', icon: '🇸🇬', basePrice: 450 },
    { name: 'British Airways', code: 'BA', icon: '🇬🇧', basePrice: 380 },
    { name: 'Air France', code: 'AF', icon: '🇨🇵', basePrice: 390 },
    { name: 'Lufthansa', code: 'LH', icon: '🇩🇪', basePrice: 360 },
    { name: 'Qantas', code: 'QF', icon: '🇦🇺', basePrice: 410 },
    { name: 'Japan Airlines', code: 'JL', icon: '🇯🇵', basePrice: 440 }
];

// Document Ready Initialization
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initStickyHeader();
    initMobileMenu();
    initBackToTop();
    initToastContainer();
    initCountdownTimers();

    // Route Page-Specific Functions
    const path = window.location.pathname;
    if (path.endsWith('index.html') || path === '/' || path.endsWith('Flight%20Booking%20website/') || path.endsWith('website/')) {
        initHomePage();
    } else if (path.endsWith('flights.html')) {
        initFlightsPage();
    } else if (path.endsWith('seat-selection.html')) {
        initSeatSelectionPage();
    } else if (path.endsWith('booking.html')) {
        initBookingPage();
    } else if (path.endsWith('my-bookings.html')) {
        initMyBookingsPage();
    } else if (path.endsWith('offers.html')) {
        initOffersPage();
    } else if (path.endsWith('contact.html')) {
        initContactPage();
    }

    // Scroll Animations trigger
    initScrollAnimations();
});

/* ==========================================
   GLOBAL COMMON UTILITIES
   ========================================== */

// Theme Management (Light / Dark)
function initTheme() {
    const savedTheme = localStorage.getItem('flynest_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeToggleUI(savedTheme);

    const toggleBtns = document.querySelectorAll('.theme-toggle');
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('flynest_theme', newTheme);
            updateThemeToggleUI(newTheme);
            showToast(`Theme switched to ${newTheme} mode!`, 'info');
        });
    });
}

function updateThemeToggleUI(theme) {
    const toggleBtns = document.querySelectorAll('.theme-toggle');
    toggleBtns.forEach(btn => {
        btn.innerHTML = theme === 'dark' 
            ? '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707m12.728 12.728A9 9 0 115.636 5.636a9 9 0 0112.728 12.728z"/></svg>'
            : '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>';
    });
}

// Sticky Header
function initStickyHeader() {
    const header = document.querySelector('.header');
    if (!header) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    });
}

// Mobile Hamburger Navigation
function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.nav-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
        menu.classList.toggle('active');
        toggle.innerHTML = menu.classList.contains('active') 
            ? '✕' 
            : '☰';
    });

    // Close menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('active');
            toggle.innerHTML = '☰';
        });
    });
}

// Back To Top Button
function initBackToTop() {
    const btn = document.querySelector('.back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Toast Notifications System
let toastContainer;
function initToastContainer() {
    toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        document.body.appendChild(toastContainer);
    }
}

function showToast(message, type = 'success') {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    let icon = '✔';
    if (type === 'warning') icon = '⚠';
    if (type === 'error') icon = '✕';
    if (type === 'info') icon = 'ℹ';

    toast.innerHTML = `<span>${icon}</span><p>${message}</p>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Global Countdown Timer for Offers
function initCountdownTimers() {
    const updateTimers = () => {
        const timers = document.querySelectorAll('.timer-box');
        timers.forEach(timer => {
            const expiryStr = timer.getAttribute('data-expiry') || '2026-07-31T23:59:59';
            const expiry = new Date(expiryStr).getTime();
            const now = new Date().getTime();
            const diff = expiry - now;

            if (diff <= 0) {
                timer.innerHTML = '<span style="color:var(--error); font-weight:700">Expired</span>';
                return;
            }

            const hrs = Math.floor(diff / (1000 * 60 * 60));
            const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const secs = Math.floor((diff % (1000 * 60)) / 1000);

            const hrVal = timer.querySelector('.timer-hrs');
            const minVal = timer.querySelector('.timer-mins');
            const secVal = timer.querySelector('.timer-secs');

            if (hrVal) hrVal.innerText = hrs.toString().padStart(2, '0');
            if (minVal) minVal.innerText = mins.toString().padStart(2, '0');
            if (secVal) secVal.innerText = secs.toString().padStart(2, '0');
        });
    };

    updateTimers();
    setInterval(updateTimers, 1000);
}

// Scroll Intersection Observer animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const animationClass = entry.target.getAttribute('data-animation') || 'animate-fade-in';
                entry.target.classList.add(animationClass);
                entry.target.style.opacity = 1;
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => {
        el.style.opacity = 0;
        observer.observe(el);
    });
}

// Add CSS keyframe for toast fadeOut dynamically
const styleNode = document.createElement('style');
styleNode.innerHTML = `
    @keyframes fadeOut { to { opacity: 0; transform: translateY(-20px); } }
`;
document.head.appendChild(styleNode);

/* ==========================================
   FLIGHT ENGINE & GENERATOR (STATIC DB)
   ========================================== */

function generateFlights(from, to, date, travelClass, passengerCount = 1) {
    if (!from || !to) return [];
    
    // Seed number from character codes of inputs to ensure consistent flights for a given route/date
    let seed = 0;
    const key = `${from}-${to}-${date}-${travelClass}`;
    for (let i = 0; i < key.length; i++) {
        seed += key.charCodeAt(i);
    }
    
    const flightsCount = 3 + (seed % 4); // Generates between 3 to 6 flights
    const results = [];

    // Travel Class Multipliers
    let classMultiplier = 1;
    if (travelClass === 'Premium Economy') classMultiplier = 1.35;
    if (travelClass === 'Business') classMultiplier = 2.2;
    if (travelClass === 'First Class') classMultiplier = 3.5;

    for (let i = 0; i < flightsCount; i++) {
        const airlineIdx = (seed + i) % AIRLINES.length;
        const airline = AIRLINES[airlineIdx];
        
        // Flight numbers e.g., EK-523
        const flightNum = `${airline.code}-${100 + (seed * (i + 1)) % 899}`;
        
        // Random hours and durations
        const hour = (6 + (seed * (i + 2)) % 16) % 24;
        const min = (15 * (seed + i)) % 60;
        const durationMin = 180 + (seed * (i + 4)) % 720; // 3h to 15h
        
        const depTime = `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
        
        const arrTimeTotalMin = (hour * 60 + min + durationMin) % 1440;
        const arrHour = Math.floor(arrTimeTotalMin / 60);
        const arrMin = arrTimeTotalMin % 60;
        const arrTime = `${arrHour.toString().padStart(2, '0')}:${arrMin.toString().padStart(2, '0')}`;
        
        const hoursPart = Math.floor(durationMin / 60);
        const minsPart = durationMin % 60;
        const duration = `${hoursPart}h ${minsPart}m`;

        const stops = (seed + i) % 3; // 0, 1, or 2 stops
        const price = Math.round(airline.basePrice * classMultiplier + (seed % 50) + (stops * -40) + (i * 35));
        const seatsLeft = 2 + (seed + i) % 15;

        // Aircraft configurations
        const aircraftTypes = ['Boeing 777-300ER', 'Airbus A380-800', 'Boeing 787-9 Dreamliner', 'Airbus A350-900'];
        const aircraft = aircraftTypes[(seed + i) % aircraftTypes.length];
        const terminal = `T${1 + (seed + i) % 4}`;
        const gate = `${String.fromCharCode(65 + (seed % 6))}${((seed + i) % 20) + 1}`;

        results.push({
            id: `${flightNum}-${date}`,
            airlineLogo: airline.icon,
            airlineName: airline.name,
            flightNum: flightNum,
            from: from,
            to: to,
            depTime: depTime,
            arrTime: arrTime,
            duration: duration,
            durationMinutes: durationMin,
            stops: stops,
            price: price * passengerCount,
            seatsLeft: seatsLeft,
            travelClass: travelClass,
            passengers: passengerCount,
            aircraft: aircraft,
            terminal: terminal,
            gate: gate,
            baggage: "Cabin: 7kg, Checked: 23kg",
            meal: "Complementary Meals",
            wifi: (seed + i) % 2 === 0
        });
    }

    return results;
}

/* ==========================================
   PAGE CODE: HOME PAGE
   ========================================== */
function initHomePage() {
    setupAirportAutocomplete();
    setupDateValidators();
    setupSearchSubmit();
    setupFAQAccordion();
    setupContactForm();
    loadRecentSearches();

    // Explore popular destinations trigger
    const destBtns = document.querySelectorAll('.explore-dest-btn');
    destBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.destination-card');
            const destName = card.querySelector('.dest-name').innerText;
            const destCode = card.getAttribute('data-code');
            
            // Set defaults to search this destination
            const searchObj = {
                from: 'DXB',
                to: destCode,
                date: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0], // 3 days from now
                returnDate: '',
                passengers: 1,
                travelClass: 'Economy',
                tripType: 'one-way'
            };
            
            localStorage.setItem('flynest_search_query', JSON.stringify(searchObj));
            saveRecentSearch('DXB', destCode);
            window.location.href = 'pages/flights.html';
        });
    });
}

// Airport Search Autocomplete
function setupAirportAutocomplete() {
    const fromInput = document.getElementById('search-from');
    const toInput = document.getElementById('search-to');
    
    if (!fromInput || !toInput) return;

    setupInputDropdown(fromInput, 'from-results');
    setupInputDropdown(toInput, 'to-results');
}

function setupInputDropdown(inputEl, dropdownId) {
    let dropdown = document.getElementById(dropdownId);
    if (!dropdown) {
        dropdown = document.createElement('div');
        dropdown.id = dropdownId;
        dropdown.className = 'autocomplete-results';
        inputEl.parentNode.appendChild(dropdown);
    }

    const filterList = () => {
        const query = inputEl.value.toLowerCase().trim();
        dropdown.innerHTML = '';
        if (!query) {
            dropdown.style.display = 'none';
            return;
        }

        const filtered = AIRPORTS.filter(ap => 
            ap.code.toLowerCase().includes(query) || 
            ap.city.toLowerCase().includes(query) || 
            ap.name.toLowerCase().includes(query)
        );

        if (filtered.length === 0) {
            dropdown.style.display = 'none';
            return;
        }

        filtered.forEach(ap => {
            const item = document.createElement('div');
            item.className = 'autocomplete-item';
            item.innerHTML = `<strong>${ap.code}</strong> - ${ap.city} <span style="font-size:0.75rem; color:var(--text-muted)">(${ap.name})</span>`;
            item.addEventListener('click', () => {
                inputEl.value = `${ap.city} (${ap.code})`;
                inputEl.setAttribute('data-code', ap.code);
                dropdown.style.display = 'none';
            });
            dropdown.appendChild(item);
        });
        dropdown.style.display = 'block';
    };

    inputEl.addEventListener('input', filterList);
    inputEl.addEventListener('focus', filterList);

    // Hide dropdown on click outside
    document.addEventListener('click', (e) => {
        if (!inputEl.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.style.display = 'none';
        }
    });
}

// Date checks (Future Dates + Return After Departure)
function setupDateValidators() {
    const depDate = document.getElementById('search-date');
    const retDate = document.getElementById('search-return-date');
    
    if (!depDate) return;

    // Set today as min date for departure
    const today = new Date().toISOString().split('T')[0];
    depDate.min = today;
    depDate.value = today;

    if (retDate) {
        retDate.min = today;
        depDate.addEventListener('change', () => {
            retDate.min = depDate.value;
            if (retDate.value && retDate.value < depDate.value) {
                retDate.value = depDate.value;
            }
        });
    }

    // Toggle Return Date Visibility based on One-way / Round-trip
    const modeBtns = document.querySelectorAll('.mode-btn');
    const returnField = document.getElementById('return-date-field');
    
    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const isRoundTrip = btn.getAttribute('data-mode') === 'round-trip';
            if (returnField) {
                returnField.style.opacity = isRoundTrip ? '1' : '0.4';
                returnField.style.pointerEvents = isRoundTrip ? 'auto' : 'none';
            }
        });
    });
}

// Search execution
function setupSearchSubmit() {
    const fromInput = document.getElementById('search-from');
    const toInput = document.getElementById('search-to');
    const depDate = document.getElementById('search-date');
    const retDate = document.getElementById('search-return-date');
    const passengers = document.getElementById('search-passengers');
    const travelClass = document.getElementById('search-class');
    const searchBtn = document.getElementById('search-flights-btn');

    if (!searchBtn) return;

    searchBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        const fromCode = fromInput.getAttribute('data-code') || extractCode(fromInput.value);
        const toCode = toInput.getAttribute('data-code') || extractCode(toInput.value);
        
        if (!fromCode || !AIRPORTS.find(a => a.code === fromCode)) {
            showToast('Please select a valid origin airport from the list', 'warning');
            return;
        }
        if (!toCode || !AIRPORTS.find(a => a.code === toCode)) {
            showToast('Please select a valid destination airport from the list', 'warning');
            return;
        }
        if (fromCode === toCode) {
            showToast('Origin and Destination airports cannot be the same', 'warning');
            return;
        }
        if (!depDate.value) {
            showToast('Please pick a departure date', 'warning');
            return;
        }

        const isRound = document.querySelector('.mode-btn.active').getAttribute('data-mode') === 'round-trip';
        if (isRound && !retDate.value) {
            showToast('Please pick a return date for round trip', 'warning');
            return;
        }

        const searchObj = {
            from: fromCode,
            to: toCode,
            date: depDate.value,
            returnDate: isRound ? retDate.value : '',
            passengers: parseInt(passengers.value) || 1,
            travelClass: travelClass.value,
            tripType: isRound ? 'round-trip' : 'one-way'
        };

        localStorage.setItem('flynest_search_query', JSON.stringify(searchObj));
        saveRecentSearch(fromCode, toCode);

        // Show loading spinner
        const loader = document.querySelector('.loading-screen');
        if (loader) {
            loader.style.display = 'flex';
            setTimeout(() => {
                window.location.href = 'pages/flights.html';
            }, 1200);
        } else {
            window.location.href = 'pages/flights.html';
        }
    });
}

function extractCode(val) {
    const match = val.match(/\((.*?)\)/);
    return match ? match[1] : '';
}

function saveRecentSearch(from, to) {
    let searches = JSON.parse(localStorage.getItem('flynest_recent_searches')) || [];
    const entry = `${from} ➔ ${to}`;
    
    // Filter duplicates
    searches = searches.filter(s => s !== entry);
    searches.unshift(entry);
    
    // Limit to 4 searches
    if (searches.length > 4) searches.pop();
    localStorage.setItem('flynest_recent_searches', JSON.stringify(searches));
}

function loadRecentSearches() {
    const container = document.getElementById('recent-searches-list');
    if (!container) return;

    const searches = JSON.parse(localStorage.getItem('flynest_recent_searches')) || [];
    container.innerHTML = '';

    if (searches.length === 0) {
        container.innerHTML = '<span style="font-size:0.8rem; color:var(--text-muted)">No recent searches</span>';
        return;
    }

    searches.forEach(search => {
        const tag = document.createElement('div');
        tag.className = 'recent-tag';
        tag.innerHTML = `✈️ ${search}`;
        tag.addEventListener('click', () => {
            const codes = search.split(' ➔ ');
            const fromCode = codes[0];
            const toCode = codes[1];

            const searchObj = {
                from: fromCode,
                to: toCode,
                date: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], // 2 days out
                returnDate: '',
                passengers: 1,
                travelClass: 'Economy',
                tripType: 'one-way'
            };

            localStorage.setItem('flynest_search_query', JSON.stringify(searchObj));
            window.location.href = 'pages/flights.html';
        });
        container.appendChild(tag);
    });
}

// FAQs Accordion
function setupFAQAccordion() {
    const items = document.querySelectorAll('.faq-item');
    items.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        if (question && answer) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Reset others
                items.forEach(i => {
                    i.classList.remove('active');
                    i.querySelector('.faq-answer').style.display = 'none';
                });

                if (!isActive) {
                    item.classList.add('active');
                    answer.style.display = 'block';
                }
            });
        }
    });
}

// Contact Message Submission
function setupContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = form.querySelector('[name="name"]').value.trim();
        const email = form.querySelector('[name="email"]').value.trim();
        
        if (!name || !email) {
            showToast('Please fill out Name and Email.', 'warning');
            return;
        }

        showToast('Thank you! Your message has been sent to our customer care team.', 'success');
        form.reset();
    });
}

/* ==========================================
   PAGE CODE: FLIGHTS SEARCH RESULTS
   ========================================== */
let flightsList = [];
let filteredFlightsList = [];

function initFlightsPage() {
    const searchData = JSON.parse(localStorage.getItem('flynest_search_query'));
    if (!searchData) {
        showToast('No search query found. Redirecting to home...', 'warning');
        setTimeout(() => window.location.href = '../index.html', 1500);
        return;
    }

    // Set search summary label text
    const searchSummary = document.getElementById('results-search-summary');
    if (searchSummary) {
        const fromAp = AIRPORTS.find(a => a.code === searchData.from);
        const toAp = AIRPORTS.find(a => a.code === searchData.to);
        searchSummary.innerHTML = `${fromAp ? fromAp.city : searchData.from} (${searchData.from}) ➔ ${toAp ? toAp.city : searchData.to} (${searchData.to}) &bull; ${searchData.date} &bull; ${searchData.passengers} Guest(s) &bull; ${searchData.travelClass}`;
    }

    // Generate Flights List
    flightsList = generateFlights(searchData.from, searchData.to, searchData.date, searchData.travelClass, searchData.passengers);
    filteredFlightsList = [...flightsList];

    // Build airline checkboxes in filters sidebar based on available mock flights
    buildAirlineFilters();
    
    // Set initial filter max price label
    const priceSlider = document.getElementById('filter-price');
    if (priceSlider && flightsList.length > 0) {
        const maxPrice = Math.max(...flightsList.map(f => f.price));
        const minPrice = Math.min(...flightsList.map(f => f.price));
        priceSlider.max = maxPrice;
        priceSlider.min = minPrice - 10 > 0 ? minPrice - 10 : 0;
        priceSlider.value = maxPrice;
        
        const label = document.getElementById('price-limit-val');
        if (label) label.innerText = `$${maxPrice}`;
    }

    // Render list
    renderFlights();

    // Hook listeners
    setupFilterListeners();
    setupSortListener();
}

function buildAirlineFilters() {
    const container = document.getElementById('airline-checkboxes-container');
    if (!container) return;

    const uniqueAirlines = [...new Set(flightsList.map(f => f.airlineName))];
    container.innerHTML = '';

    if (uniqueAirlines.length === 0) {
        container.innerHTML = '<p style="font-size:0.8rem; color:var(--text-muted)">No airlines found</p>';
        return;
    }

    uniqueAirlines.forEach(name => {
        const label = document.createElement('label');
        label.className = 'checkbox-label';
        label.innerHTML = `
            <input type="checkbox" class="airline-filter-checkbox" value="${name}" checked>
            <span class="custom-checkbox"></span>
            ${name}
        `;
        label.querySelector('input').addEventListener('change', runFilters);
        container.appendChild(label);
    });
}

function setupFilterListeners() {
    const priceSlider = document.getElementById('filter-price');
    if (priceSlider) {
        priceSlider.addEventListener('input', (e) => {
            const label = document.getElementById('price-limit-val');
            if (label) label.innerText = `$${e.target.value}`;
            runFilters();
        });
    }

    // Stops selectors
    const stopCheckboxes = document.querySelectorAll('.stop-filter-checkbox');
    stopCheckboxes.forEach(cb => {
        cb.addEventListener('change', runFilters);
    });

    // Time of day selectors
    const timeCheckboxes = document.querySelectorAll('.time-filter-checkbox');
    timeCheckboxes.forEach(cb => {
        cb.addEventListener('change', runFilters);
    });
}

function runFilters() {
    const priceSlider = document.getElementById('filter-price');
    const maxPrice = priceSlider ? parseInt(priceSlider.value) : Infinity;

    // Checked airlines
    const checkedAirlines = Array.from(document.querySelectorAll('.airline-filter-checkbox:checked')).map(cb => cb.value);
    
    // Checked stops
    const checkedStops = Array.from(document.querySelectorAll('.stop-filter-checkbox:checked')).map(cb => parseInt(cb.value));

    // Checked departure times
    const checkedTimes = Array.from(document.querySelectorAll('.time-filter-checkbox:checked')).map(cb => cb.value);

    filteredFlightsList = flightsList.filter(f => {
        // Price match
        if (f.price > maxPrice) return false;

        // Airline match
        if (checkedAirlines.length > 0 && !checkedAirlines.includes(f.airlineName)) return false;

        // Stops match
        if (checkedStops.length > 0 && !checkedStops.includes(f.stops)) return false;

        // Time match
        if (checkedTimes.length > 0) {
            const hour = parseInt(f.depTime.split(':')[0]);
            let timeBucket = '';
            if (hour >= 5 && hour < 12) timeBucket = 'morning';
            else if (hour >= 12 && hour < 18) timeBucket = 'afternoon';
            else if (hour >= 18 || hour < 5) timeBucket = 'evening';

            if (!checkedTimes.includes(timeBucket)) return false;
        }

        return true;
    });

    // Re-apply sorting
    runSort();
    renderFlights();
}

function setupSortListener() {
    const sorter = document.getElementById('sort-flights');
    if (sorter) {
        sorter.addEventListener('change', () => {
            runSort();
            renderFlights();
        });
    }
}

function runSort() {
    const sorter = document.getElementById('sort-flights');
    if (!sorter) return;
    const value = sorter.value;

    if (value === 'price-low') {
        filteredFlightsList.sort((a, b) => a.price - b.price);
    } else if (value === 'price-high') {
        filteredFlightsList.sort((a, b) => b.price - a.price);
    } else if (value === 'duration') {
        filteredFlightsList.sort((a, b) => a.durationMinutes - b.durationMinutes);
    } else if (value === 'departure') {
        filteredFlightsList.sort((a, b) => a.depTime.localeCompare(b.depTime));
    }
}

function renderFlights() {
    const container = document.getElementById('flights-list-container');
    const countLabel = document.getElementById('results-count-label');
    if (!container) return;

    if (countLabel) countLabel.innerText = `${filteredFlightsList.length} flights available`;

    if (filteredFlightsList.length === 0) {
        container.innerHTML = `
            <div class="search-box text-center" style="padding: 48px;">
                <h3>No Flights Found</h3>
                <p style="color:var(--text-secondary); margin-top:8px; margin-bottom:24px;">Try loosening up your filter conditions or changing your search criteria.</p>
                <a href="../index.html" class="btn btn-primary">Go to Home</a>
            </div>
        `;
        return;
    }

    const favs = JSON.parse(localStorage.getItem('flynest_favorites')) || [];

    container.innerHTML = '';
    filteredFlightsList.forEach(flight => {
        const isFav = favs.includes(flight.id);
        const card = document.createElement('div');
        card.className = 'flight-card animate-fade-in';
        card.innerHTML = `
            <div class="airline-info">
                <div class="airline-logo-box">${flight.airlineLogo}</div>
                <div>
                    <h4 class="airline-name">${flight.airlineName}</h4>
                    <span class="flight-num">${flight.flightNum} &bull; ${flight.aircraft}</span>
                </div>
            </div>

            <div class="timeline-info">
                <div class="time-node">
                    <h3>${flight.depTime}</h3>
                    <p>${flight.from}</p>
                </div>
                <div class="route-duration-box">
                    <span class="duration-lbl">${flight.duration}</span>
                    <div class="route-line">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
                    </div>
                    <span class="stops-lbl">${flight.stops === 0 ? 'Non-stop' : flight.stops === 1 ? '1 Stop' : `${flight.stops} Stops`}</span>
                </div>
                <div class="time-node">
                    <h3>${flight.arrTime}</h3>
                    <p>${flight.to}</p>
                </div>
            </div>

            <div class="price-info">
                <h3 class="price-amt">$${flight.price}</h3>
                <p class="seats-left">${flight.seatsLeft} seats left</p>
            </div>

            <div class="actions-box">
                <button class="btn btn-primary select-flight-btn" data-id="${flight.id}">Book Now</button>
                <span class="details-drawer-trigger" data-id="${flight.id}">View Details ▾</span>
            </div>

            <span class="favorite-toggle ${isFav ? 'active' : ''}" data-id="${flight.id}">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
            </span>

            <div class="flight-details-drawer" id="details-${flight.id}">
                <div class="detail-item">
                    <span class="detail-lbl">Aircraft</span>
                    <span class="detail-val">${flight.aircraft}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-lbl">Terminal / Gate</span>
                    <span class="detail-val">${flight.terminal} / Gate ${flight.gate}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-lbl">Baggage Allowance</span>
                    <span class="detail-val">${flight.baggage}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-lbl">In-Flight Services</span>
                    <span class="detail-val">${flight.meal} &bull; ${flight.wifi ? 'Wi-Fi Available' : 'No Wi-Fi'}</span>
                </div>
            </div>
        `;

        // Toggle Favorites listener
        card.querySelector('.favorite-toggle').addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFavorite(flight.id);
        });

        // Expand details drawer listener
        card.querySelector('.details-drawer-trigger').addEventListener('click', () => {
            const drawer = card.querySelector('.flight-details-drawer');
            const trigger = card.querySelector('.details-drawer-trigger');
            if (drawer.style.display === 'grid') {
                drawer.style.display = 'none';
                trigger.innerText = 'View Details ▾';
            } else {
                drawer.style.display = 'grid';
                trigger.innerText = 'Hide Details ▴';
            }
        });

        // Book Now listener
        card.querySelector('.select-flight-btn').addEventListener('click', () => {
            localStorage.setItem('flynest_selected_flight', JSON.stringify(flight));
            window.location.href = 'seat-selection.html';
        });

        container.appendChild(card);
    });
}

function toggleFavorite(id) {
    let favs = JSON.parse(localStorage.getItem('flynest_favorites')) || [];
    if (favs.includes(id)) {
        favs = favs.filter(fId => fId !== id);
        showToast('Flight removed from favorites', 'warning');
    } else {
        favs.push(id);
        showToast('Flight added to favorites!', 'success');
    }
    localStorage.setItem('flynest_favorites', JSON.stringify(favs));
    renderFlights();
}

/* ==========================================
   PAGE CODE: SEAT SELECTION
   ========================================== */
let selectedFlight = null;
let currentSelectedSeats = [];

function initSeatSelectionPage() {
    selectedFlight = JSON.parse(localStorage.getItem('flynest_selected_flight'));
    if (!selectedFlight) {
        showToast('No flight selected. Redirecting to search results...', 'warning');
        setTimeout(() => window.location.href = 'flights.html', 1500);
        return;
    }

    renderSeatMiniSummary();
    generateAircraftSeatLayout();
    
    // Hook checkout action
    const checkoutBtn = document.getElementById('proceed-to-booking-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (currentSelectedSeats.length === 0) {
                showToast('Please select at least one seat to proceed.', 'warning');
                return;
            }

            if (currentSelectedSeats.length !== selectedFlight.passengers) {
                showToast(`You selected ${currentSelectedSeats.length} seats, but booked for ${selectedFlight.passengers} passengers. Please select exactly ${selectedFlight.passengers} seat(s).`, 'warning');
                return;
            }

            localStorage.setItem('flynest_selected_seats', JSON.stringify(currentSelectedSeats));
            window.location.href = 'booking.html';
        });
    }
}

function renderSeatMiniSummary() {
    const flightInfo = document.getElementById('seat-flight-info');
    const passengerInfo = document.getElementById('seat-passenger-info');
    if (flightInfo) {
        flightInfo.innerHTML = `<strong>${selectedFlight.airlineName} ${selectedFlight.flightNum}</strong> &bull; ${selectedFlight.from} ➔ ${selectedFlight.to}`;
    }
    if (passengerInfo) {
        passengerInfo.innerHTML = `Class: <strong>${selectedFlight.travelClass}</strong> &bull; Passengers: <strong>${selectedFlight.passengers}</strong>`;
    }
}

function generateAircraftSeatLayout() {
    const grid = document.getElementById('plane-seating-grid');
    if (!grid) return;

    grid.innerHTML = '';
    const rowsCount = 18;
    const columns = ['A', 'B', 'C', '', 'D', 'E', 'F']; // empty string represents aisle

    // Seed seat reservations
    let seed = selectedFlight.price;
    
    for (let r = 1; r <= rowsCount; r++) {
        // Exit row indicator
        if (r === 10) {
            const exitDiv = document.createElement('div');
            exitDiv.className = 'exit-row-divider form-full-width';
            exitDiv.style.gridColumn = '1 / -1';
            exitDiv.innerText = '✦ EXIT ROW (EXTRA LEGROOM) ✦';
            grid.appendChild(exitDiv);
        }

        const rowDiv = document.createElement('div');
        rowDiv.className = 'seating-row';

        columns.forEach(col => {
            if (col === '') {
                // Aisle row label
                const rowLabel = document.createElement('span');
                rowLabel.className = 'row-num';
                rowLabel.innerText = r;
                rowDiv.appendChild(rowLabel);
                return;
            }

            const seatCode = `${r}${col}`;
            const seatBtn = document.createElement('button');
            
            // Base properties
            seatBtn.className = 'seat';
            seatBtn.innerText = seatCode;
            seatBtn.setAttribute('data-seat', seatCode);

            // Determine Seat Category (Window, Aisle, Middle, Exit Row)
            let seatType = 'middle';
            if (col === 'A' || col === 'F') seatType = 'window';
            else if (col === 'C' || col === 'D') seatType = 'aisle';
            
            if (r === 10) seatType = 'exit';
            seatBtn.classList.add(`type-${seatType}`);

            // Randomize availability
            const isReserved = (seed * r + col.charCodeAt(0)) % 5 === 0;
            if (isReserved) {
                seatBtn.classList.add('reserved');
                seatBtn.setAttribute('disabled', 'true');
            } else {
                seatBtn.classList.add('available');
                
                seatBtn.addEventListener('click', () => {
                    toggleSeatSelection(seatCode, seatBtn);
                });
            }

            rowDiv.appendChild(seatBtn);
        });

        grid.appendChild(rowDiv);
    }
}

function toggleSeatSelection(seatCode, seatEl) {
    if (seatEl.classList.contains('selected')) {
        seatEl.classList.remove('selected');
        currentSelectedSeats = currentSelectedSeats.filter(s => s !== seatCode);
        showToast(`Seat ${seatCode} unselected`, 'info');
    } else {
        // Enforce max passenger selection limits
        if (currentSelectedSeats.length >= selectedFlight.passengers) {
            showToast(`You can only select up to ${selectedFlight.passengers} seats.`, 'warning');
            return;
        }

        seatEl.classList.add('selected');
        currentSelectedSeats.push(seatCode);
        showToast(`Seat ${seatCode} selected!`, 'success');
    }

    updateSelectedSeatsSummary();
}

function updateSelectedSeatsSummary() {
    const listLabel = document.getElementById('selected-seats-list-label');
    const chargeLabel = document.getElementById('selected-seats-charge-label');
    
    if (listLabel) {
        listLabel.innerText = currentSelectedSeats.length > 0 
            ? currentSelectedSeats.join(', ') 
            : 'None';
    }

    if (chargeLabel) {
        // exit row: +$25, window: +$15, aisle: +$10, middle: +$0
        let charges = 0;
        currentSelectedSeats.forEach(seat => {
            const row = parseInt(seat);
            const col = seat.replace(/[0-9]/g, '');

            if (row === 10) charges += 25;
            else if (col === 'A' || col === 'F') charges += 15;
            else if (col === 'C' || col === 'D') charges += 10;
        });

        chargeLabel.innerText = `$${charges}`;
    }
}

/* ==========================================
   PAGE CODE: BOOKING & CHECKOUT DETAILS
   ========================================== */
let seatCharges = 0;
let baseFare = 0;
let convenienceFee = 15;
let discount = 0;
let tax = 0;
let baggageCharges = 0;
let currentPromoApplied = '';

function initBookingPage() {
    selectedFlight = JSON.parse(localStorage.getItem('flynest_selected_flight'));
    currentSelectedSeats = JSON.parse(localStorage.getItem('flynest_selected_seats')) || [];

    if (!selectedFlight) {
        showToast('No active flight booking found.', 'warning');
        setTimeout(() => window.location.href = '../index.html', 1500);
        return;
    }

    // Set prices
    baseFare = selectedFlight.price;
    tax = Math.round(baseFare * 0.12); // 12% standard air service tax
    
    // Calculate seat charges
    currentSelectedSeats.forEach(seat => {
        const row = parseInt(seat);
        const col = seat.replace(/[0-9]/g, '');
        if (row === 10) seatCharges += 25;
        else if (col === 'A' || col === 'F') seatCharges += 15;
        else if (col === 'C' || col === 'D') seatCharges += 10;
    });

    renderCheckoutMiniSummary();
    calculateTotalAmount();
    setupFormValidationAndBooking();

    // Baggage selectors
    const bagOptions = document.querySelectorAll('.baggage-option');
    bagOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            bagOptions.forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            baggageCharges = parseInt(opt.getAttribute('data-cost')) || 0;
            
            const checkedIcon = opt.querySelector('input[type="radio"]');
            if (checkedIcon) checkedIcon.checked = true;

            showToast(`Extra Baggage updated: $${baggageCharges}`, 'info');
            calculateTotalAmount();
        });
    });

    // Promo Code form
    const applyBtn = document.getElementById('apply-promo-btn');
    if (applyBtn) {
        applyBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const val = document.getElementById('promo-code-input').value.toUpperCase().trim();
            applyPromoCode(val);
        });
    }
}

function calculateTotalAmount() {
    const total = baseFare + tax + convenienceFee + seatCharges + baggageCharges - discount;

    const lblBase = document.getElementById('fare-base');
    const lblTax = document.getElementById('fare-tax');
    const lblFee = document.getElementById('fare-fee');
    const lblSeat = document.getElementById('fare-seats');
    const lblBag = document.getElementById('fare-baggage');
    const lblDisc = document.getElementById('fare-discount');
    const lblTotal = document.getElementById('fare-total');

    if (lblBase) lblBase.innerText = `$${baseFare}`;
    if (lblTax) lblTax.innerText = `$${tax}`;
    if (lblFee) lblFee.innerText = `$${convenienceFee}`;
    if (lblSeat) lblSeat.innerText = `$${seatCharges}`;
    if (lblBag) lblBag.innerText = `$${baggageCharges}`;
    if (lblDisc) {
        lblDisc.innerText = discount > 0 ? `-$${discount}` : `$0`;
        lblDisc.className = discount > 0 ? 'discount-text' : '';
    }
    if (lblTotal) lblTotal.innerText = `$${total}`;
}

function renderCheckoutMiniSummary() {
    const fromAp = AIRPORTS.find(a => a.code === selectedFlight.from);
    const toAp = AIRPORTS.find(a => a.code === selectedFlight.to);

    const miniSummary = document.getElementById('checkout-flight-summary');
    if (miniSummary) {
        miniSummary.innerHTML = `
            <div class="mini-header">
                <span>${selectedFlight.from} ➔ ${selectedFlight.to}</span>
                <span>$${selectedFlight.price}</span>
            </div>
            <div class="mini-details" style="margin-top: 6px;">
                <p>Flight: <strong>${selectedFlight.airlineName} ${selectedFlight.flightNum}</strong></p>
                <p>Date: <strong>${selectedFlight.depTime} &bull; ${selectedFlight.travelClass}</strong></p>
                <p>Seats Selected: <strong>${currentSelectedSeats.join(', ') || 'None'}</strong></p>
            </div>
        `;
    }
}

function applyPromoCode(code) {
    if (!code) {
        showToast('Please enter a promo code', 'warning');
        return;
    }

    const promos = {
        'STUDENT10': 0.10,
        'FESTIVAL15': 0.15,
        'EARLYBIRD5': 0.05,
        'FAMILY12': 0.12,
        'FLYNEST20': 0.20
    };

    if (promos.hasOwnProperty(code)) {
        discount = Math.round(baseFare * promos[code]);
        currentPromoApplied = code;
        showToast(`Promo Code Applied! Discount of $${discount} applied.`, 'success');
        calculateTotalAmount();
    } else {
        showToast('Invalid promo code. Please try another one.', 'error');
    }
}

function setupFormValidationAndBooking() {
    const form = document.getElementById('passenger-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Inputs
        const name = document.getElementById('pass-name').value.trim();
        const email = document.getElementById('pass-email').value.trim();
        const phone = document.getElementById('pass-phone').value.trim();
        const passport = document.getElementById('pass-passport').value.trim();
        const dob = document.getElementById('pass-dob').value;
        const nationality = document.getElementById('pass-nationality').value;
        const gender = document.getElementById('pass-gender').value;
        const address = document.getElementById('pass-address').value.trim();

        // Basic validations
        let isValid = true;

        if (!name) { showInlineError('pass-name', 'Full name is required'); isValid = false; }
        else hideInlineError('pass-name');

        if (!validateEmail(email)) { showInlineError('pass-email', 'Valid email is required'); isValid = false; }
        else hideInlineError('pass-email');

        if (!phone || phone.length < 8) { showInlineError('pass-phone', 'Valid phone is required'); isValid = false; }
        else hideInlineError('pass-phone');

        if (!passport) { showInlineError('pass-passport', 'Passport number is required'); isValid = false; }
        else hideInlineError('pass-passport');

        if (!dob) { showInlineError('pass-dob', 'Date of Birth is required'); isValid = false; }
        else hideInlineError('pass-dob');

        if (!isValid) {
            showToast('Please fix validation errors in the form.', 'error');
            return;
        }

        // Prepare Booking data
        const bookingId = `FN-${Math.floor(100000 + Math.random() * 900000)}`;
        const total = baseFare + tax + convenienceFee + seatCharges + baggageCharges - discount;

        const bookingObj = {
            bookingId: bookingId,
            passenger: {
                name: name,
                email: email,
                phone: phone,
                passport: passport,
                nationality: nationality,
                dob: dob,
                gender: gender,
                address: address
            },
            flight: selectedFlight,
            seats: currentSelectedSeats,
            fare: {
                base: baseFare,
                tax: tax,
                fee: convenienceFee,
                seats: seatCharges,
                baggage: baggageCharges,
                discount: discount,
                promoCode: currentPromoApplied,
                total: total
            },
            bookingDate: new Date().toLocaleDateString(),
            status: 'Confirmed'
        };

        // Save last booking and append to list
        localStorage.setItem('flynest_last_booking', JSON.stringify(bookingObj));
        
        let bookings = JSON.parse(localStorage.getItem('flynest_bookings')) || [];
        bookings.unshift(bookingObj);
        localStorage.setItem('flynest_bookings', JSON.stringify(bookings));

        // Open Success popup modal
        openBookingSuccessModal(bookingObj);
    });
}

function showInlineError(id, msg) {
    const field = document.getElementById(id);
    if (!field) return;
    field.style.borderColor = 'var(--error)';
    const errSpan = field.parentNode.querySelector('.form-error-msg') || field.parentNode.parentNode.querySelector('.form-error-msg');
    if (errSpan) {
        errSpan.innerText = msg;
        errSpan.style.display = 'block';
    }
}

function hideInlineError(id) {
    const field = document.getElementById(id);
    if (!field) return;
    field.style.borderColor = 'var(--border-glass)';
    const errSpan = field.parentNode.querySelector('.form-error-msg') || field.parentNode.parentNode.querySelector('.form-error-msg');
    if (errSpan) {
        errSpan.style.display = 'none';
    }
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function openBookingSuccessModal(booking) {
    const modal = document.getElementById('booking-success-modal');
    if (!modal) return;

    const spanId = document.getElementById('modal-booking-ref');
    const summarySpan = document.getElementById('modal-booking-summary');
    
    if (spanId) spanId.innerText = booking.bookingId;
    if (summarySpan) {
        summarySpan.innerHTML = `
            <p>Passenger: <strong>${booking.passenger.name}</strong></p>
            <p>Route: <strong>${booking.flight.from} ➔ ${booking.flight.to}</strong></p>
            <p>Flight: <strong>${booking.flight.airlineName} ${booking.flight.flightNum}</strong></p>
            <p>Seats: <strong>${booking.seats.join(', ')}</strong></p>
            <p>Total Charged: <strong>$${booking.fare.total}</strong></p>
        `;
    }

    modal.style.display = 'flex';
    showToast('Flight Booked Successfully!', 'success');

    // Setup close
    const closeBtn = modal.querySelector('.modal-close');
    const confirmDoneBtn = document.getElementById('modal-confirm-btn');

    const handleClose = () => {
        modal.style.display = 'none';
        window.location.href = 'my-bookings.html';
    };

    if (closeBtn) closeBtn.addEventListener('click', handleClose);
    if (confirmDoneBtn) confirmDoneBtn.addEventListener('click', handleClose);
}

/* ==========================================
   PAGE CODE: MY BOOKINGS LIST
   ========================================== */
function initMyBookingsPage() {
    const container = document.getElementById('bookings-list-container');
    if (!container) return;

    const bookings = JSON.parse(localStorage.getItem('flynest_bookings')) || [];
    container.innerHTML = '';

    if (bookings.length === 0) {
        container.innerHTML = `
            <div class="search-box text-center" style="padding: 60px;">
                <div style="font-size: 3rem; color:var(--text-muted); margin-bottom: 20px;">📅</div>
                <h3>No Bookings Found</h3>
                <p style="color:var(--text-secondary); margin-top:8px; margin-bottom:24px;">You haven't made any reservations yet. Search and book your tickets now!</p>
                <a href="../index.html" class="btn btn-primary">Book Now</a>
            </div>
        `;
        return;
    }

    bookings.forEach(booking => {
        const ticket = document.createElement('div');
        ticket.className = 'booking-ticket animate-fade-in';
        ticket.innerHTML = `
            <div class="ticket-header">
                <div>
                    <h4>FlyNest Reservation</h4>
                    <span style="font-size:0.8rem; opacity:0.85;">Ref ID: <strong>${booking.bookingId}</strong> &bull; Booked on ${booking.bookingDate}</span>
                </div>
                <span class="ticket-status">${booking.status}</span>
            </div>
            
            <div class="ticket-body">
                <div class="ticket-col">
                    <span class="ticket-lbl">Passenger</span>
                    <span class="ticket-val">${booking.passenger.name}</span>
                    <span style="font-size:0.75rem; color:var(--text-secondary)">Passport: ${booking.passenger.passport}</span>
                </div>
                <div class="ticket-col">
                    <span class="ticket-lbl">Flight</span>
                    <span class="ticket-val">${booking.flight.airlineName}</span>
                    <span style="font-size:0.8rem; font-weight:600;">${booking.flight.flightNum} &bull; ${booking.flight.aircraft}</span>
                </div>
                <div class="ticket-col">
                    <span class="ticket-lbl">Route</span>
                    <span class="ticket-val">${booking.flight.from} ➔ ${booking.flight.to}</span>
                    <span style="font-size:0.8rem; color:var(--text-secondary)">Terminal: ${booking.flight.terminal} &bull; Gate ${booking.flight.gate}</span>
                </div>
                <div class="ticket-col">
                    <span class="ticket-lbl">Schedule</span>
                    <span class="ticket-val">${booking.flight.depTime}</span>
                    <span style="font-size:0.8rem; color:var(--text-secondary)">Class: ${booking.flight.travelClass}</span>
                </div>
                <div class="ticket-col">
                    <span class="ticket-lbl">Seat Numbers</span>
                    <span class="ticket-val" style="color:var(--primary); font-family:var(--font-heading);">${booking.seats.join(', ')}</span>
                </div>
            </div>

            <div class="ticket-footer">
                <div>
                    <span class="ticket-lbl">Amount Paid:</span>
                    <span style="font-size:1.25rem; font-weight:800; color:var(--text-primary); margin-left:8px;">$${booking.fare.total}</span>
                </div>
                <button class="btn btn-secondary print-ticket-btn" data-id="${booking.bookingId}">
                    🖨️ Print Boarding Pass
                </button>
            </div>
        `;

        ticket.querySelector('.print-ticket-btn').addEventListener('click', () => {
            window.print();
        });

        container.appendChild(ticket);
    });
}

/* ==========================================
   PAGE CODE: OFFERS & PROMO CARDS
   ========================================== */
function initOffersPage() {
    const copyBtns = document.querySelectorAll('.copy-btn');
    copyBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.offer-card');
            const code = card.querySelector('.promo-code').innerText;
            
            // Clipboard Copy
            navigator.clipboard.writeText(code).then(() => {
                showToast(`Promo Code ${code} copied to clipboard!`, 'success');
            }).catch(() => {
                showToast('Failed to copy code. Please note it down manually.', 'error');
            });
        });
    });
}

/* ==========================================
   PAGE CODE: CONTACT US PAGE
   ========================================== */
function initContactPage() {
    const form = document.getElementById('contact-form-page');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('cont-name').value.trim();
        const email = document.getElementById('cont-email').value.trim();
        const subject = document.getElementById('cont-subject').value.trim();
        const msg = document.getElementById('cont-msg').value.trim();

        if (!name || !email || !subject || !msg) {
            showToast('All contact fields are required.', 'warning');
            return;
        }

        showToast('Thank you! Your message has been sent to our customer care team.', 'success');
        form.reset();
    });
}
