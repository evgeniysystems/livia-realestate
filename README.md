# LIVIA — Modern Real Estate Platform

A premium, single-page application (SPA) concept for a luxury real estate agency in Berlin. Designed with a focus on typography, whitespace, and seamless user experience.

🔗 **[Live Demo](https://evgeniysystems.github.io/livia-realestate/)**

## 🚀 Technologies Used
* **HTML5:** Semantic structure and accessible markup.
* **CSS3:** Custom variables, CSS Grid & Flexbox layouts, complex keyframe animations (`@keyframes`), smooth scrolling, and fully responsive media queries.
* **Vanilla JavaScript (ES6+):** Component-free SPA routing, DOM manipulation, and event handling without external libraries.

## 💡 Key Technical Features

* **Custom SPA Routing:** Implemented hash-based routing (`window.location.hash`) to switch between the catalog and property detail views seamlessly without page reloads.
* **State Management & LocalStorage:** Developed a functional "Favorites" system. User selections are saved to the browser's `localStorage`, persisting data across sessions.
* **Dynamic Content Rendering:** Property cards and detail pages are generated dynamically via JavaScript from a central data array, simulating an API response.
* **Advanced Filtering & Sorting:** Users can filter properties by type (House/Apartment), price range, and bedroom count, as well as sort by price (low-to-high / high-to-low) in real-time.
* **Premium UI/UX Animations:** Engineered custom CSS transitions for modal reveals, image lightboxes, and page transitions using precise `cubic-bezier` timing functions to ensure a high-end feel.
* **Interactive Modals & Lightbox:** Built accessible, custom-coded modals for contact forms and a full-screen image gallery lightbox that locks body scroll (`overflow: hidden`).
* **Dynamic Map Integration:** Auto-generating Google Maps iframe embeds based on the specific location data of the selected property.

## 📱 Responsive Design
The layout is fluid and adapts flawlessly across all devices:
* Custom mobile navigation dropdown.
* Adaptive CSS Grid configurations (switching from 3 columns to 1 on mobile).
* Optimized touch targets and typography scaling (`clamp()`).
