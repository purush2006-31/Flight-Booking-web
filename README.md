# FlyNest - Premium Flight Booking Website

FlyNest is a modern, premium, responsive, and fully interactive flight reservation web application built using HTML5, CSS3, and Vanilla JavaScript. It simulates a complete client-side booking funnel (searching, filtering, seat layout mapping, checkouts, and reservation tracking) with dark/light themes and persistence across reloads.

## 🚀 Key Features

*   ✈️ **Home Landing Page:** Includes navigation hubs, hero banner highlights, destination exploration cards, promo offers with countdown timers, FAQ accordions, and 24/7 contact forms.
*   🔍 **Flight Search Engine:** Custom query filters (origin, destination, departure/arrival dates, passenger quantities, travel class). Supports airport name autocompletes, date validation checks, and search logs.
*   🛫 **Flight Results Sidebar:** Sidebar search refinements (maximum prices, flight stops, time intervals, specific airlines) and sort selectors (duration, costs, departure slots).
*   💺 **Interactive Seating Blueprint:** 18-row seating map (Window, Aisle, Middle seats). Highlights exits with extra legroom charges, prevents exceeding booking passenger limits, and integrates selected seat codes directly to the billing summary.
*   💳 **Dynamic Fare Calculator:** Automatically calculates Base Fares, Seat Selections, Baggage Additions, VAT/Taxes, and Convenience Fees. Applies custom coupon codes (`FLYNEST20`, `STUDENT10`, `FESTIVAL15`, `FAMILY12`) instantly.
*   📅 **My Bookings Dashboard:** Stores booking histories (Booking ID reference, boarding passes, schedules) and supports ticket print styles.
*   🎨 **Premium Design System:** Glassmorphism accents, Outfit and Inter Google Fonts, responsive layouts, active states, custom toasts, search loading animation overlays, and a dark/light mode switcher.
*   💾 **Local Storage Caching:**
    *   `flynest_theme`: Persists theme (dark/light).
    *   `flynest_search_query`: Transfers active query from landing to results.
    *   `flynest_selected_flight`: Transfers flight card specs to seating map.
    *   `flynest_selected_seats`: Transfers seat letters to passenger form.
    *   `flynest_bookings`: Stores lists of completed reservations.
    *   `flynest_recent_searches`: Caches recent search origins and destinations.
    *   `flynest_favorites`: Manages flight card bookmark statuses.

---

## 📁 Folder Structure

```
Flight-Booking-Website/
│
├── index.html            # Main landing page & search engine
├── style.css             # Design system styles (variables, responsive grids, transitions)
├── script.js             # Core script manager (state loader, mock generators, actions)
│
├── assets/               # Image/icon assets (SVG configurations)
│   ├── images/
│   │   ├── airlines/
│   │   ├── destinations/
│   │   ├── banners/
│   │   └── icons/
│   ├── videos/
│   └── fonts/
│
├── pages/                # Booking subpages
│   ├── flights.html      # Search result items & filters
│   ├── booking.html      # Passenger checkout form & fare invoice
│   ├── seat-selection.html # Blueprint seat selector
│   ├── offers.html       # Promo coupon cards
│   ├── my-bookings.html  # Reservation records
│   ├── about.html        # Fleet statistics & vision
│   └── contact.html      # Helpdesk form
│
└── README.md             # Developer documentation
```

---

## 💻 Running the Project

Since this is a client-side HTML, CSS, and JS web app with all states managed in `localStorage`, there is no server-side compilation needed:

1.  Clone or navigate to the workspace directory.
2.  Open `index.html` directly in any web browser (or right-click and choose **Open with Live Server** / launch in a local development runner).
3.  Browse flight entries, book flights, toggle light/dark modes, and examine your reservation board under **My Bookings**!
