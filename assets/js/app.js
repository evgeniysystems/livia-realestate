/* =========================================================
   PROPERTY DATABASE
========================================================= */
const properties = [
    { id: 1, name: "Villa Linden", location: "Charlottenburg, Berlin", type: "House", price: 1240000, area: 186, beds: 4, baths: 3, year: 1912, image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85", image2: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85", image3: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85" },
    { id: 2, name: "Atelier 48", location: "Mitte, Berlin", type: "Apartment", price: 685000, area: 92, beds: 2, baths: 2, year: 2021, image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85", image2: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85", image3: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=85" },
    { id: 3, name: "Haus No. 7", location: "Prenzlauer Berg, Berlin", type: "House", price: 890000, area: 121, beds: 3, baths: 2, year: 2008, image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85", image2: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=85", image3: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85" },
    { id: 4, name: "Riverside 12", location: "Friedrichshain, Berlin", type: "Apartment", price: 740000, area: 108, beds: 3, baths: 2, year: 2020, image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85", image2: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85", image3: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85" },
    { id: 5, name: "Courtyard House", location: "Kreuzberg, Berlin", type: "House", price: 925000, area: 133, beds: 3, baths: 2, year: 2016, image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85", image2: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85", image3: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85" },
    { id: 6, name: "Oak Residence", location: "Grunewald, Berlin", type: "House", price: 1080000, area: 172, beds: 4, baths: 3, year: 2014, image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85", image2: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85", image3: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=85" }
];

let favorites = JSON.parse(localStorage.getItem("liviaFavorites")) || [];
let currentFilter = "all";

function formatPrice(price) {
    return new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(price);
}


document.addEventListener("DOMContentLoaded", () => {
    updateFavoriteCount();
    renderFavorites();

    if (document.getElementById("featuredProperties")) {
        renderFeatured();
    }

    if (document.getElementById("catalogGrid")) {
        renderCatalog();
        
        document.querySelectorAll(".filter-button").forEach(button => {
            button.addEventListener("click", () => {
                document.querySelectorAll(".filter-button").forEach(btn => btn.classList.remove("active"));
                button.classList.add("active");
                currentFilter = button.dataset.filter;
                renderCatalog();
            });
        });

        const sortSelect = document.getElementById("sortSelect");
        if(sortSelect) sortSelect.addEventListener("change", renderCatalog);
    }

    
});



function renderFeatured() {
    const container = document.getElementById("featuredProperties");
    if(container) container.innerHTML = properties.slice(0, 3).map(createPropertyCard).join("");
}

function renderCatalog() {
    let filtered = [...properties];
    if (currentFilter === "Apartment") filtered = filtered.filter(p => p.type === "Apartment");
    if (currentFilter === "House") filtered = filtered.filter(p => p.type === "House");
    if (currentFilter === "under700") filtered = filtered.filter(p => p.price < 700000);
    if (currentFilter === "3beds") filtered = filtered.filter(p => p.beds >= 3);

    const sort = document.getElementById("sortSelect").value;
    if (sort === "low") filtered.sort((a,b) => a.price - b.price);
    if (sort === "high") filtered.sort((a,b) => b.price - a.price);

    document.getElementById("catalogGrid").innerHTML = filtered.map(createPropertyCard).join("");
    document.getElementById("resultsCount").textContent = `${filtered.length} properties`;
}


let catalogScrollPos = 0; 

function viewProperty(id) {
    const isCatalogPage = document.getElementById("catalogGrid") !== null;

    if (isCatalogPage) {
        catalogScrollPos = window.scrollY;
        window.location.hash = "property-" + id;
    } else {
        window.location.href = "catalog.html#property-" + id;
    }
}

window.addEventListener("hashchange", handleCatalogHash);
window.addEventListener("DOMContentLoaded", handleCatalogHash);

function handleCatalogHash() {
    const catalogSection = document.getElementById("catalog-section");
    const detailSection = document.getElementById("detail-section");

    if (!catalogSection || !detailSection) return;

    const hash = window.location.hash;

    if (hash.startsWith("#property-")) {
        const id = parseInt(hash.replace("#property-", ""));
        loadPropertyDetailData(id);

        catalogSection.classList.add("hidden");
        detailSection.classList.remove("hidden");
        
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    } else {
        detailSection.classList.add("hidden");
        catalogSection.classList.remove("hidden");
        
        window.scrollTo({
            top: catalogScrollPos,
            behavior: "smooth"
        });
    }
}

/* =========================================================
   RENDER PROPERTY CARD 
========================================================= */
function createPropertyCard(property) {
    const isFavorite = favorites.includes(property.id);
    return `
    
    <article class="property-card" onclick="viewProperty(${property.id})">
        <div class="property-image">
            <img src="${property.image}" alt="${property.name}">
            <span class="property-tag">For sale</span>
            <button class="favorite ${isFavorite ? "active" : ""}" onclick="toggleFavorite(event, ${property.id})">
                ${isFavorite ? "♥" : "♡"}
            </button>
        </div>
        <div class="property-info">
            <div>
                <h3>${property.name}</h3>
                <p class="property-location">${property.location}</p>
            </div>
            <strong class="property-price">${formatPrice(property.price)}</strong>
        </div>
        <p class="property-meta">${property.beds} beds · ${property.baths} baths · ${property.area} m²</p>
    </article>
    `;
}


function loadPropertyDetailData(id) {
    const property = properties.find(p => p.id === id);
    if (!property) return;

    currentDetailId = id; 

    document.getElementById("detailImage1").src = property.image;
    document.getElementById("detailImage2").src = property.image2;
    document.getElementById("detailImage3").src = property.image3;
    document.getElementById("detailName").textContent = property.name;
    document.getElementById("detailLocation").textContent = property.location.toUpperCase();
    document.getElementById("detailAddress").textContent = property.location;
    document.getElementById("detailArea").textContent = `${property.area} m²`;
    document.getElementById("detailBeds").textContent = property.beds;
    document.getElementById("detailBaths").textContent = property.baths;
    document.getElementById("detailYear").textContent = property.year;
    document.getElementById("detailPrice").textContent = formatPrice(property.price);
    
    const isFav = favorites.includes(id);
    const favBtn = document.getElementById("detailFavoriteBtn");
    if(favBtn) {
        favBtn.textContent = isFav ? "♥" : "♡";
        favBtn.classList.toggle("active", isFav);
    }

    const mapContainer = document.getElementById("detailMap");
    if (mapContainer) {
        const query = encodeURIComponent(property.location + ", Berlin");
        mapContainer.innerHTML = `
            <iframe 
                width="100%" 
                height="100%" 
                frameborder="0" 
                style="border:0;" 
                src="https://maps.google.com/maps?q=${query}&t=&z=14&ie=UTF8&iwloc=&output=embed">
            </iframe>
        `;
    }
}

/* =========================================================
   FAVORITES LOGIC
========================================================= */
function toggleFavorite(event, id) {
    event.preventDefault();
    event.stopPropagation();
    if (favorites.includes(id)) {
        favorites = favorites.filter(favorite => favorite !== id);
        showToast("Removed from favorites");
    } else {
        favorites.push(id);
        showToast("Saved to favorites");
    }
    localStorage.setItem("liviaFavorites", JSON.stringify(favorites));
    updateFavoriteCount();
    renderFavorites();
    if(document.getElementById("featuredProperties")) renderFeatured();
    if(document.getElementById("catalogGrid")) renderCatalog();
}

function updateFavoriteCount() {
    const el = document.getElementById("favoriteCount");
    if(el) el.textContent = favorites.length;
}

function toggleFavorites() {
    document.getElementById("favoritesPanel").classList.toggle("open");
    renderFavorites();
}


function renderFavorites() {
    const container = document.getElementById("favoritesList");
    if(!container) return;
    
    const selected = properties.filter(p => favorites.includes(p.id));

    if (!selected.length) {
        container.innerHTML = `<p style="color:#777; font-size:13px; margin-top:30px;">You haven't saved any properties yet.</p>`;
        return;
    }

    container.innerHTML = selected.map(property => `
        <div class="favorite-item" 
             onclick="viewProperty(${property.id}); toggleFavorites();" 
             style="cursor:pointer; position: relative; padding-right: 30px;">
            
            <img src="${property.image}" alt="${property.name}">
            
            <div>
                <strong>${property.name}</strong>
                <span>${formatPrice(property.price)}</span>
                <span>${property.location}</span>
            </div>

            <!-- Кнопка удаления (крестик) -->
            <button 
                onclick="toggleFavorite(event, ${property.id})" 
                style="position: absolute; right: 0; top: 20px; background: transparent; border: none; font-size: 24px; color: #ad9c80; cursor: pointer;"
                title="Remove from favorites"
            >
                ×
            </button>

        </div>
    `).join("");
}

/* =========================================================
   MODALS, TOASTS & FORMS
========================================================= */
function openContactModal() { document.getElementById("contactModal").classList.add("show"); }
function closeContactModal() { document.getElementById("contactModal").classList.remove("show"); }
document.addEventListener("click", event => { if (event.target.id === "contactModal") closeContactModal(); });

function toggleMobileMenu() {
    const navigation = document.querySelector(".navigation");
    navigation.classList.toggle("open");
}

document.querySelectorAll(".navigation a").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelector(".navigation").classList.remove("open");
    });
});

let toastTimer;
function showToast(message) {
    const toast = document.getElementById("toast");
    if(!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.classList.remove("show"); }, 2200);
}

function quickContact(event) {
    event.preventDefault();
    document.getElementById("quickSuccess").textContent = "Thank you. We'll contact you shortly.";
    event.target.reset();
}

function requestViewing(event) {
    event.preventDefault();
    const name = document.getElementById("viewingName").value;
    document.getElementById("viewingSuccess").textContent = `Thanks, ${name}. We'll contact you.`;
    event.target.reset();
}

function submitContact(event) {
    event.preventDefault();
    document.getElementById("contactSuccess").textContent = "Thank you. Your enquiry has been received.";
    event.target.reset();
}


function openLightbox(src) {
    document.getElementById("lightboxImage").src = src;
    document.getElementById("lightboxModal").classList.add("show");
}

function closeLightbox() {
    document.getElementById("lightboxModal").classList.remove("show");
}

document.getElementById("lightboxModal").addEventListener("click", event => {
    if (event.target.id === "lightboxModal") closeLightbox();
});

const detailImg1 = document.getElementById("detailImage1");
if (detailImg1) {
    detailImg1.parentElement.onclick = () => openLightbox(document.getElementById("detailImage1").src);
    document.getElementById("detailImage2").parentElement.onclick = () => openLightbox(document.getElementById("detailImage2").src);
    document.getElementById("detailImage3").parentElement.onclick = () => openLightbox(document.getElementById("detailImage3").src);
}

let currentDetailId = null; 

function toggleDetailFavorite(event) {
    if (!currentDetailId) return;
    
    toggleFavorite(event, currentDetailId);
    
    const isFav = favorites.includes(currentDetailId);
    const favBtn = document.getElementById("detailFavoriteBtn");
    favBtn.textContent = isFav ? "♥" : "♡";
    favBtn.classList.toggle("active", isFav);
}