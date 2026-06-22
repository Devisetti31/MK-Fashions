// ==========================================================================
// MAMAKODAL TRENDS - COMPLETE PLATFORM ARCHITECTURE ENGINE
// ==========================================================================

// 1. PRODUCT & STYLING OBJECT REPOSITORY DATABASE
const PRODUCT_CATALOG_DATABASE = [
    { id: "p1", name: "Royal Maroon Bridal Silk Saree", category: "Traditional", originalPrice: 14500, discountPrice: 11999, rating: 5, image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=400&auto=format&fit=crop", tag: "Handloom Exclusive" },
    { id: "p2", name: "Luxury Gold-Embroidered Sherwani", category: "Men", originalPrice: 28000, discountPrice: 22500, rating: 4.9, image: "https://plus.unsplash.com/premium_photo-1682090778813-3938ba76ee57?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8THV4dXJ5JTIwR29sZC1FbWJyb2lkZXJlZCUyMFNoZXJ3YW5pfGVufDB8fDB8fHww", tag: "Elite Collection" },
    { id: "p3", name: "Anarkali Designer Pastel Gown", category: "Women", originalPrice: 9500, discountPrice: 7999, rating: 4.8, image: "https://images.unsplash.com/photo-1649930308240-0a4ae421ff77?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8RGVzaWduZXIlMjBQYXN0ZWwlMjBHb3dufGVufDB8fDB8fHww", tag: "Trending Now" },
    { id: "p4", name: "Artisan Zari Weave Banarasi Kurti", category: "Traditional", originalPrice: 4500, discountPrice: 3200, rating: 4.7, image: "https://images.unsplash.com/photo-1669197799093-99130a664336?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nzh8fEFydGlzYW4lMjBaYXJpJTIwV2VhdmUlMjBCYW5hcmFzaSUyMEt1cnRpfGVufDB8fDB8fHww", tag: "New Arrival" },
    { id: "p5", name: "Kids Ethnic Brocade Lehenga Set", category: "Kids", originalPrice: 5800, discountPrice: 4500, rating: 5, image: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=400&auto=format&fit=crop", tag: "Festive Joy" },
    { id: "p6", name: "Prestige Chronograph Gold Watch", category: "Accessories", originalPrice: 18500, discountPrice: 15999, rating: 4.9, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=400&auto=format&fit=crop", tag: "Timeless Luxe" },
    { id: "p7", name: "Raw Silk Contemporary Mens Kurta", category: "Men", originalPrice: 5200, discountPrice: 3999, rating: 4.6, image: "https://images.unsplash.com/photo-1744551358303-46edae8b374b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWVucyUyMGt1cnRhfGVufDB8fDB8fHww", tag: "Casual Luxury" },
    { id: "p8", name: "Handcrafted Luxury Embellished Clutch", category: "Accessories", originalPrice: 6500, discountPrice: 4800, rating: 4.8, image: "https://images.unsplash.com/photo-1630534592550-bc740a0c5704?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDR8fEhhbmRjcmFmdGVkJTIwTHV4dXJ5JTIwRW1iZWxsaXNoZWQlMjBDbHV0Y2h8ZW58MHx8MHx8fDA%3D", tag: "Limited Run" }
];

// 2. LIFECYCLE MANAGEMENT STATES
let shoppingCartState = [];
let customerWishlistState = [];
let clientActiveReviewIndex = 0;

document.addEventListener("DOMContentLoaded", () => {
    initializePlatformCore();
});

function initializePlatformCore() {
    loadCachedStorageState();
    registerComponentEventWiring();
    renderProductGrid(PRODUCT_CATALOG_DATABASE);
    generateHeroFloatingParticles();
    initializeTestimonialEngine();
    executeSequentialHeroAnimation();
}

// 3. PERSISTENT MEMORY STORAGE LAYER CONTROL
function loadCachedStorageState() {
    try {
        const cachedCart = localStorage.getItem("mamakodal_cart");
        if (cachedCart) shoppingCartState = JSON.parse(cachedCart);

        const cachedWishlist = localStorage.getItem("mamakodal_wishlist");
        if (cachedWishlist) customerWishlistState = JSON.parse(cachedWishlist);

        const cachedProfile = localStorage.getItem("mamakodal_user_profile");
        if (cachedProfile) {
            const data = JSON.parse(cachedProfile);
            document.getElementById("profName").value = data.name || "";
            document.getElementById("profEmail").value = data.email || "";
            document.getElementById("profMobile").value = data.mobile || "";
            document.getElementById("profAddress").value = data.address || "";
            synchronizeProfileDataDisplay(data.name, data.email);
        }

        const cachedTheme = localStorage.getItem("mamakodal_dark_theme");
        if (cachedTheme === "active") {
            document.body.classList.add("dark-theme-active");
            const icon = document.querySelector("#themeToggle i");
            if (icon) icon.className = "fas fa-sun";
        }

        synchronizeCartCounters();
    } catch (e) {
        console.error("Memory initialization track mapping fault encountered: ", e);
    }
}

function updateLocalStorageToken(tokenKey, evaluationState) {
    localStorage.setItem(tokenKey, JSON.stringify(evaluationState));
}

// 4. FRONT-END EVENT DISPATCH ROUTERS (SPA View Controls)
function registerComponentEventWiring() {
    // Top Navigation Micro-Scroll Tracker
    window.addEventListener("scroll", () => {
        const nav = document.getElementById("navbar");
        const topBtn = document.getElementById("scrollToTopBtn");
        const progress = document.getElementById("scrollProgress");

        // Handle background color shifts
        if (window.scrollY > 50) {
            nav.classList.add("scrolled");
            topBtn.classList.add("visible");
        } else {
            nav.classList.remove("scrolled");
            topBtn.classList.remove("visible");
        }

        // Handle structural progress computations
        const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolledPercentage = (winScroll / height) * 100;
        progress.style.width = scrolledPercentage + "%";

        synchronizeActiveViewportLink();
    });

    // Mobile Hamburger Menu Trigger Panel Routing
    const burger = document.getElementById("hamburger");
    const menu = document.getElementById("navMenu");
    burger.addEventListener("click", () => {
        burger.classList.toggle("open");
        menu.classList.toggle("mobile-open");
    });

    // Single Page Application Dynamic View Switching Controllers
    document.querySelectorAll(".spa-trigger").forEach(element => {
        element.addEventListener("click", function (e) {
            const destinationHash = this.getAttribute("href");
            if (destinationHash.startsWith("#")) {
                e.preventDefault();

                // Clear any utility screens and focus on standard view
                document.getElementById("view-cart").classList.remove("active");
                document.getElementById("view-profile").classList.remove("active");
                document.getElementById("view-marketplace").classList.add("active");

                // Drop mobile overlay blocks safely
                burger.classList.remove("open");
                menu.classList.remove("mobile-open");

                const targetNode = document.querySelector(destinationHash);
                if (targetNode) {
                    const offset = document.getElementById("navbar").offsetHeight || 80;
                    const coordinatePosition = targetNode.getBoundingClientRect().top + window.pageYOffset - offset;
                    window.scrollTo({ top: coordinatePosition, behavior: "smooth" });
                }
            }
        });
    });

    // Handle dashboard panel rendering overrides (Cart, Profile view)
    document.querySelectorAll(".id-view-trigger").forEach(element => {
        element.addEventListener("click", function () {
            const functionalTargetView = this.getAttribute("data-target");
            document.getElementById("view-marketplace").classList.remove("active");
            document.getElementById("view-cart").classList.remove("active");
            document.getElementById("view-profile").classList.remove("active");

            const targetedViewNode = document.getElementById(`view-${functionalTargetView}`);
            targetedViewNode.classList.add("active");
            window.scrollTo({ top: 0, behavior: "smooth" });

            if (functionalTargetView === "cart") renderCartWorkspaceItems();
        });
    });

    document.querySelectorAll(".id-view-closer").forEach(element => {
        element.addEventListener("click", () => {
            document.getElementById("view-cart").classList.remove("active");
            document.getElementById("view-profile").classList.remove("active");
            document.getElementById("view-marketplace").classList.add("active");
            const collectionsNode = document.getElementById("collections");
            if (collectionsNode) {
                const offset = document.getElementById("navbar").offsetHeight || 80;
                window.scrollTo({ top: collectionsNode.offsetTop - offset, behavior: "smooth" });
            }
        });
    });

    // Global Search Bar Controls
    document.getElementById("searchToggle").addEventListener("click", () => {
        document.getElementById("searchDropdownBar").classList.toggle("open");
    });
    document.getElementById("closeSearchBtn").addEventListener("click", () => {
        document.getElementById("searchDropdownBar").classList.remove("open");
    });

    // Wishlist Sliding Drawer Control Interface Handles
    document.getElementById("wishlistToggleBtn").addEventListener("click", () => {
        renderWishlistItemsDrawer();
        document.getElementById("wishlistDrawer").classList.add("open");
        document.getElementById("drawerOverlay").classList.add("visible");
    });

    const dismissWishlistHandler = () => {
        document.getElementById("wishlistDrawer").classList.remove("open");
        document.getElementById("drawerOverlay").classList.remove("visible");
    };
    document.getElementById("closeWishlistBtn").addEventListener("click", dismissWishlistHandler);
    document.getElementById("drawerOverlay").addEventListener("click", dismissWishlistHandler);

    // Live Product Sorting and Substring Filtering Pipelines
    document.getElementById("catalogSortSelector").addEventListener("change", executionCatalogPipelineFilterAndSort);
    document.getElementById("catalogSearchInput").addEventListener("input", executionCatalogPipelineFilterAndSort);

    // Core Tab Category Sorting Controllers
    document.querySelectorAll("#categoryTabsRow .tab-btn").forEach(tabButton => {
        tabButton.addEventListener("click", function () {
            document.querySelectorAll("#categoryTabsRow .tab-btn").forEach(b => b.classList.remove("active"));
            this.classList.add("active");
            executionCatalogPipelineFilterAndSort();
        });
    });

    // Live Shortcut Interface Filtering Routing Actions
    document.body.addEventListener("click", function (e) {
        const shortLink = e.target.closest(".id-filter-shortcut");
        if (shortLink) {
            e.preventDefault();
            const filterToken = shortLink.getAttribute("data-filter");

            document.getElementById("view-cart").classList.remove("active");
            document.getElementById("view-profile").classList.remove("active");
            document.getElementById("view-marketplace").classList.add("active");

            if (filterToken === "trending") {
                document.getElementById("catalogSortSelector").value = "rating";
                const targetTab = document.querySelector(`#categoryTabsRow .tab-btn[data-category="all"]`);
                if (targetTab) targetTab.click();
            } else {
                document.getElementById("catalogSortSelector").value = "default";
                const targetTab = document.querySelector(`#categoryTabsRow .tab-btn[data-category="${filterToken}"]`);
                if (targetTab) targetTab.click();
            }

            const targetSection = document.getElementById("collections");
            if (targetSection) {
                const offset = document.getElementById("navbar").offsetHeight || 80;
                window.scrollTo({ top: targetSection.offsetTop - offset, behavior: "smooth" });
            }
        }
    });

    // Global Search Dynamic Logic Router Tracking Execution Hook
    document.getElementById("globalSearchInput").addEventListener("keyup", function (e) {
        if (e.key === "Enter") {
            const lookupValue = this.value.trim().toLowerCase();
            if (lookupValue) {
                document.getElementById("searchDropdownBar").classList.remove("open");
                document.getElementById("catalogSearchInput").value = lookupValue;
                document.getElementById("view-cart").classList.remove("active");
                document.getElementById("view-profile").classList.remove("active");
                document.getElementById("view-marketplace").classList.add("active");

                const masterAllCategoryTab = document.querySelector(`#categoryTabsRow .tab-btn[data-category="all"]`);
                if (masterAllCategoryTab) masterAllCategoryTab.click();

                const targetSection = document.getElementById("collections");
                if (targetSection) {
                    const offset = document.getElementById("navbar").offsetHeight || 80;
                    window.scrollTo({ top: targetSection.offsetTop - offset, behavior: "smooth" });
                }
            }
        }
    });

    // Secure Concierge Validation Pipeline Interceptors
    document.getElementById("secureConciergeForm").addEventListener("submit", function (e) {
        e.preventDefault();
        let validationPassCode = true;

        this.querySelectorAll("[required]").forEach(input => {
            const wrapper = input.closest(".form-input-wrapper");
            if (!input.value.trim()) {
                wrapper.classList.add("invalid");
                validationPassCode = false;
            } else {
                wrapper.classList.remove("invalid");
                if (input.type === "email") {
                    const patternRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!patternRx.test(input.value.trim())) {
                        wrapper.classList.add("invalid");
                        validationPassCode = false;
                    }
                }
            }
        });

        if (validationPassCode) {
            alert("Concierge Transmission Securely Dispatched! Your reference agent will connect shortly.");
            this.reset();
            this.querySelectorAll(".form-input-wrapper").forEach(w => w.classList.remove("invalid"));
        }
    });

    // Profile Modals Mutation Execution Hooks
    document.getElementById("profileMutationForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const updatedProfilePackage = {
            name: document.getElementById("profName").value.trim(),
            email: document.getElementById("profEmail").value.trim(),
            mobile: document.getElementById("profMobile").value.trim(),
            address: document.getElementById("profAddress").value.trim()
        };
        updateLocalStorageToken("mamakodal_user_profile", updatedProfilePackage);
        synchronizeProfileDataDisplay(updatedProfilePackage.name, updatedProfilePackage.email);
        alert("Profile Metrics Updated Successfully.");
    });

    // Local Storage Image Upload Stream
    document.getElementById("avatarUploadInput").addEventListener("change", function () {
        const file = this.files[0];
        if (file) {
            const fileReader = new FileReader();
            fileReader.onload = function (event) {
                document.getElementById("profileDisplayImage").src = event.target.result;
                localStorage.setItem("mamakodal_user_avatar", event.target.result);
            };
            fileReader.readAsDataURL(file);
        }
    });

    const cachedAvatarImage = localStorage.getItem("mamakodal_user_avatar");
    if (cachedAvatarImage) {
        document.getElementById("profileDisplayImage").src = cachedAvatarImage;
    }

    // Profile Settings Tabs Controllers
    document.querySelectorAll(".profile-nav-headers .pro-tab-btn").forEach(btn => {
        btn.addEventListener("click", function () {
            document.querySelectorAll(".profile-nav-headers .pro-tab-btn").forEach(b => b.classList.remove("active"));
            document.querySelectorAll(".profile-sub-panel").forEach(p => p.classList.remove("active"));

            this.classList.add("active");
            const panelId = this.getAttribute("data-sub");
            document.getElementById(`pro-panel-${panelId}`).classList.add("active");
            if (panelId === "orders") renderCustomerOrdersLedger();
        });
    });

    // Dark Mode Core Switch Motor Mechanisms
    document.getElementById("themeToggle").addEventListener("click", () => {
        document.body.classList.toggle("dark-theme-active");
        const containsDarkTheme = document.body.classList.contains("dark-theme-active");
        document.querySelector("#themeToggle i").className = containsDarkTheme ? "fas fa-sun" : "fas fa-moon";
        localStorage.setItem("mamakodal_dark_theme", containsDarkTheme ? "active" : "inactive");
    });

    // Footer Newsletter Actions Handler
    document.getElementById("newsletterForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const inputMail = document.getElementById("newsletterEmail");
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inputMail.value.trim())) {
            alert("Subscribed Successfully! Welcome to the Mamakodal Insider Guild.");
            inputMail.value = "";
        } else {
            alert("Please supply a valid email configuration token.");
        }
    });

    // Scroll to Top Motor Button Actions Hook
    document.getElementById("scrollToTopBtn").addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Interactive Button Visual Component Effects Layer
    document.body.addEventListener("click", function (e) {
        const btnNode = e.target.closest(".btn");
        if (btnNode) {
            const ripple = document.createElement("span");
            ripple.classList.add("ripple-wave");
            const rect = btnNode.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
            ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
            btnNode.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        }
    });

    // Order Execution Processing Loop Action Integration
    document.getElementById("checkoutExecutionBtn").addEventListener("click", executeCheckoutSimulationSequence);
}

// 5. PROFILE SYNCHRONIZATION HELPERS
function synchronizeProfileDataDisplay(name, email) {
    document.getElementById("sidebarDisplayName").textContent = name || "Connoisseur Guest";
    document.getElementById("sidebarDisplayEmail").textContent = email || "guest@mamakodaltrends.com";
}

// 6. DYNAMIC SYSTEM ENGINE DISPLAY DRAWERS (Product Rendering Platform Architecture)
function renderProductGrid(productSetArray) {
    const outputTargetFrame = document.getElementById("productGridDestination");
    if (!outputTargetFrame) return;

    if (productSetArray.length === 0) {
        outputTargetFrame.innerHTML = `<p class="empty-msg" style="grid-column: 1/-1;">No matching luxury items identified inside this specific subset index.</p>`;
        return;
    }

    outputTargetFrame.innerHTML = productSetArray.map(item => {
        const itemIsInWishlist = customerWishlistState.some(w => w.id === item.id);
        const iconHeartClass = itemIsInWishlist ? "fas fa-heart" : "far fa-heart";

        return `
            <div class="product-card text-reveal" data-id="${item.id}">
                <div class="product-image-frame">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                    <span class="badge-tag">${item.tag}</span>
                    <div class="card-hover-actions">
                        <button class="action-icon-btn id-add-wish" title="Add to Wishlist"><i class="${iconHeartClass}" style="${itemIsInWishlist ? 'color:#8B0000;' : ''}"></i></button>
                        <button class="action-icon-btn id-quick-view" title="Quick Insights View"><i class="fas fa-eye"></i></button>
                        <button class="action-icon-btn id-add-cart" title="Add to Luxury Bag"><i class="fas fa-shopping-bag"></i></button>
                    </div>
                </div>
                <div class="product-meta-details">
                    <h4>${item.name}</h4>
                    <div class="product-stars">
                        ${generateRatingStarsLayoutString(item.rating)}
                        <span style="font-size:0.75rem; color:var(--text-muted);">(${item.rating})</span>
                    </div>
                    <div class="price-ledger-line">
                        <span class="original-amt">₹${item.originalPrice.toLocaleString('en-IN')}</span>
                        <span class="discount-amt">₹${item.discountPrice.toLocaleString('en-IN')}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    // Trigger visual reveals immediately after populating DOM fragments
    setTimeout(() => {
        outputTargetFrame.querySelectorAll(".text-reveal").forEach(el => el.classList.add("reveal-active"));
    }, 50);

    registerProductCardClickInterceptors(outputTargetFrame);
}

function generateRatingStarsLayoutString(score) {
    let fullIconsCount = Math.floor(score);
    let halfIconExists = score % 1 !== 0;
    let starsCodeBlockString = "";

    for (let i = 0; i < fullIconsCount; i++) starsCodeBlockString += `<i class="fas fa-star"></i>`;
    if (halfIconExists) starsCodeBlockString += `<i class="fas fa-star-half-alt"></i>`;
    while (fullIconsCount + (halfIconExists ? 1 : 0) < 5) {
        starsCodeBlockString += `<i class="far fa-star"></i>`;
        fullIconsCount++;
    }
    return starsCodeBlockString;
}

// 7. REAL-TIME MULTI-DIMENSIONAL DATA PIPELINE LOGIC FILTER
function executionCatalogPipelineFilterAndSort() {
    const categoryTargetToken = document.querySelector("#categoryTabsRow .tab-btn.active").getAttribute("data-category");
    const searchStringFilterToken = document.getElementById("catalogSearchInput").value.trim().toLowerCase();
    const activeSortingTokenIndex = document.getElementById("catalogSortSelector").value;

    let processingOutputArray = [...PRODUCT_CATALOG_DATABASE];

    // Execution Logic Dimension A: Categorization Matching
    if (categoryTargetToken !== "all") {
        processingOutputArray = processingOutputArray.filter(prod => prod.category === categoryTargetToken);
    }

    // Execution Logic Dimension B: Direct String Query Inclusion Matching
    if (searchStringFilterToken) {
        processingOutputArray = processingOutputArray.filter(prod =>
            prod.name.toLowerCase().includes(searchStringFilterToken) ||
            prod.category.toLowerCase().includes(searchStringFilterToken)
        );
    }

    // Execution Logic Dimension C: Hardware Fast Price Sort Sequence Arrays
    if (activeSortingTokenIndex === "price-low") {
        processingOutputArray.sort((first, second) => first.discountPrice - second.discountPrice);
    } else if (activeSortingTokenIndex === "price-high") {
        processingOutputArray.sort((first, second) => second.discountPrice - first.discountPrice);
    } else if (activeSortingTokenIndex === "rating") {
        processingOutputArray.sort((first, second) => second.rating - first.rating);
    }

    renderProductGrid(processingOutputArray);
}

// 8. SHOPPING CART INTERACTION MATRIX MECHANISMS
function registerProductCardClickInterceptors(gridContextNode) {
    gridContextNode.addEventListener("click", (e) => {
        const targetsProductCard = e.target.closest(".product-card");
        if (!targetsProductCard) return;

        const assignedProdId = targetsProductCard.getAttribute("data-id");
        const foundProductObject = PRODUCT_CATALOG_DATABASE.find(item => item.id === assignedProdId);

        if (e.target.closest(".id-add-cart")) {
            addItemToShoppingCartBag(foundProductObject);
        } else if (e.target.closest(".id-add-wish")) {
            toggleItemInsideCustomerWishlist(foundProductObject, e.target.closest(".id-add-wish").querySelector("i"));
        } else if (e.target.closest(".id-quick-view")) {
            executeQuickInsightsModalDisplay(foundProductObject);
        }
    });
}

function addItemToShoppingCartBag(prodInstanceObj) {
    const exactExistingCartItem = shoppingCartState.find(item => item.id === prodInstanceObj.id);
    if (exactExistingCartItem) {
        exactExistingCartItem.quantity += 1;
    } else {
        shoppingCartState.push({ ...prodInstanceObj, quantity: 1 });
    }
    updateLocalStorageToken("mamakodal_cart", shoppingCartState);
    synchronizeCartCounters();
    alert(`"${prodInstanceObj.name}" added to shopping bag.`);
}

function toggleItemInsideCustomerWishlist(prodInstanceObj, htmlIconElementNode) {
    const existingIndexPositionToken = customerWishlistState.findIndex(w => w.id === prodInstanceObj.id);
    if (existingIndexPositionToken > -1) {
        customerWishlistState.splice(existingIndexPositionToken, 1);
        if (htmlIconElementNode) {
            htmlIconElementNode.className = "far fa-heart";
            htmlIconElementNode.style.color = "";
        }
        alert(`"${prodInstanceObj.name}" removed from wishlist.`);
    } else {
        customerWishlistState.push(prodInstanceObj);
        if (htmlIconElementNode) {
            htmlIconElementNode.className = "fas fa-heart";
            htmlIconElementNode.style.color = "#8B0000";
        }
        alert(`"${prodInstanceObj.name}" saved to wishlist.`);
    }
    updateLocalStorageToken("mamakodal_wishlist", customerWishlistState);
    synchronizeCartCounters();
}

function executeQuickInsightsModalDisplay(prodInstanceObj) {
    alert(`[Luxury Quick Insights View]\n\nProduct Designation: ${prodInstanceObj.name}\nDesign Tier Group: ${prodInstanceObj.category} Masterpiece Line\nMarket Pricing Matrix Valuation: ₹${prodInstanceObj.discountPrice.toLocaleString('en-IN')}\n\nExquisite premium textiles designed specifically to capture elegant silhouettes. Order track matches immediate priority fulfillment parameters.`);
}

function synchronizeCartCounters() {
    const aggregateCartItemsCount = shoppingCartState.reduce((acc, curr) => acc + curr.quantity, 0);
    document.getElementById("cartCount").textContent = aggregateCartItemsCount;
    document.getElementById("wishlistCount").textContent = customerWishlistState.length;
}

// 9. BACKEND UTILITY GENERATION ROUTINES (Cart Rendering Engines)
function renderCartWorkspaceItems() {
    const targetOutputNode = document.getElementById("cartManifestTarget");
    if (!targetOutputNode) return;

    if (shoppingCartState.length === 0) {
        targetOutputNode.innerHTML = `<p class="empty-msg">Your digital shopping bag contains no active statements. Return to our master catalog collections to inject designs.</p>`;
        calculateLedgerFinancialTotals();
        return;
    }

    targetOutputNode.innerHTML = shoppingCartState.map(item => `
        <div class="cart-item-row" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p class="cart-item-price">₹${item.discountPrice.toLocaleString('en-IN')}</p>
                <div class="cart-quantity-controls">
                    <button class="qty-btn id-qty-reduce">-</button>
                    <span class="qty-val">${item.quantity}</span>
                    <button class="qty-btn id-qty-expand">+</button>
                </div>
            </div>
            <button class="remove-item-btn id-item-delete" title="Purge Statement"><i class="fas fa-trash-alt"></i></button>
        </div>
    `).join('');

    registerCartWorkspaceActionListeners(targetOutputNode);
    calculateLedgerFinancialTotals();
}

function registerCartWorkspaceActionListeners(cartContainerContextNode) {
    cartContainerContextNode.addEventListener("click", (e) => {
        const assignedRowNode = e.target.closest(".cart-item-row");
        if (!assignedRowNode) return;

        const rowIdToken = assignedRowNode.getAttribute("data-id");
        const indexedItemObject = shoppingCartState.find(item => item.id === rowIdToken);

        if (e.target.classList.contains("id-qty-expand")) {
            indexedItemObject.quantity += 1;
            updateCartPlatformStateChanges();
        } else if (e.target.classList.contains("id-qty-reduce")) {
            if (indexedItemObject.quantity > 1) {
                indexedItemObject.quantity -= 1;
            } else {
                shoppingCartState = shoppingCartState.filter(item => item.id !== rowIdToken);
            }
            updateCartPlatformStateChanges();
        } else if (e.target.closest(".id-item-delete")) {
            shoppingCartState = shoppingCartState.filter(item => item.id !== rowIdToken);
            updateCartPlatformStateChanges();
        }
    });
}

function updateCartPlatformStateChanges() {
    updateLocalStorageToken("mamakodal_cart", shoppingCartState);
    synchronizeCartCounters();
    renderCartWorkspaceItems();
}

function calculateLedgerFinancialTotals() {
    const itemsSubtotalValuation = shoppingCartState.reduce((acc, curr) => acc + (curr.discountPrice * curr.quantity), 0);
    const taxGstValuation = Math.floor(itemsSubtotalValuation * 0.12);
    const shippingValuationRate = itemsSubtotalValuation > 0 ? 500 : 0; // Flat luxury prioritised handling matrix allocation
    const absoluteGrandAggregateTotal = itemsSubtotalValuation + taxGstValuation + shippingValuationRate;

    document.getElementById("ledgerSubtotal").textContent = `₹${itemsSubtotalValuation.toLocaleString('en-IN')}`;
    document.getElementById("ledgerTax").textContent = `₹${taxGstValuation.toLocaleString('en-IN')}`;
    document.getElementById("ledgerShipping").textContent = `₹${shippingValuationRate.toLocaleString('en-IN')}`;
    document.getElementById("ledgerGrandTotal").textContent = `₹${absoluteGrandAggregateTotal.toLocaleString('en-IN')}`;
}

// 10. WISHLIST INTEGRATION DRAWER RENDERS
function renderWishlistItemsDrawer() {
    const targetNode = document.getElementById("wishlistDrawerItems");
    if (!targetNode) return;

    if (customerWishlistState.length === 0) {
        targetNode.innerHTML = `<p class="empty-msg">Your wishlist is currently empty.</p>`;
        return;
    }

    targetNode.innerHTML = customerWishlistState.map(item => `
        <div class="cart-item-row" style="padding:10px; margin-bottom:10px;" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" style="width:60px; height:80px;" class="cart-item-img">
            <div class="cart-item-info">
                <h4 style="font-size:0.9rem;">${item.name}</h4>
                <p class="cart-item-price" style="font-size:0.85rem;">₹${item.discountPrice.toLocaleString('en-IN')}</p>
                <button class="btn btn-hero-maroon id-wish-bag-transfer" style="padding:6px 12px; font-size:0.65rem; margin-top:8px;">Move to Bag</button>
            </div>
            <button class="remove-item-btn id-wish-purge" style="font-size:0.9rem;"><i class="fas fa-times"></i></button>
        </div>
    `).join('');

    targetNode.addEventListener("click", function handleWishClicks(e) {
        const row = e.target.closest(".cart-item-row");
        if (!row) return;
        const id = row.getAttribute("data-id");
        const obj = PRODUCT_CATALOG_DATABASE.find(i => i.id === id);

        if (e.target.classList.contains("id-wish-bag-transfer")) {
            addItemToShoppingCartBag(obj);
            customerWishlistState = customerWishlistState.filter(i => i.id !== id);
            updateLocalStorageToken("mamakodal_wishlist", customerWishlistState);
            synchronizeCartCounters();
            renderWishlistItemsDrawer();
            executionCatalogPipelineFilterAndSort();
        } else if (e.target.closest(".id-wish-purge")) {
            customerWishlistState = customerWishlistState.filter(i => i.id !== id);
            updateLocalStorageToken("mamakodal_wishlist", customerWishlistState);
            synchronizeCartCounters();
            renderWishlistItemsDrawer();
            executionCatalogPipelineFilterAndSort();
        }
    });
}

// 11. IN-MEMORY ORDER ENGINE PLACEMENTS (Simulated Checkout)
function executeCheckoutSimulationSequence() {
    if (shoppingCartState.length === 0) {
        alert("Your shopping bag is completely empty. Order operations cannot be executed.");
        return;
    }

    const verificationPromptCode = confirm("Confirm premium order secure allocation routing path processing execution?");
    if (!verificationPromptCode) return;

    const generatedOrderReferenceString = "MKT-" + Math.floor(100000 + Math.random() * 900000);
    const finalizedTotalAmount = document.getElementById("ledgerGrandTotal").textContent;

    const singleNewOrderLoggedObjectInstance = {
        orderId: generatedOrderReferenceString,
        date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }),
        total: finalizedTotalAmount,
        itemsCount: shoppingCartState.reduce((acc, curr) => acc + curr.quantity, 0)
    };

    try {
        let existingOrdersLogHistory = [];
        const cachedOrdersLogs = localStorage.getItem("mamakodal_orders_history");
        if (cachedOrdersLogs) existingOrdersLogHistory = JSON.parse(cachedOrdersLogs);

        existingOrdersLogHistory.unshift(singleNewOrderLoggedObjectInstance);
        localStorage.setItem("mamakodal_orders_history", JSON.stringify(existingOrdersLogHistory));

        // Wipe baseline application transactional buffers clean post validation
        shoppingCartState = [];
        updateLocalStorageToken("mamakodal_cart", shoppingCartState);
        synchronizeCartCounters();

        alert(`Transaction Authenticated and Completed Successfully!\nYour Exclusive Order tracking sequence token code reference is: ${generatedOrderReferenceString}`);

        // Dynamic structural auto view redirecting sequence directly into customer panel tracking logs
        const profileTriggerNode = document.querySelector('.id-view-trigger[data-target="profile"]');
        if (profileTriggerNode) profileTriggerNode.click();

        const internalOrdersTabTrigger = document.querySelector('.pro-tab-btn[data-sub="orders"]');
        if (internalOrdersTabTrigger) internalOrdersTabTrigger.click();

    } catch (err) {
        console.error("Order pipeline allocation sequence breakdown failure: ", err);
    }
}

function renderCustomerOrdersLedger() {
    const targetContainerNode = document.getElementById("ordersHistoryContainerTarget");
    if (!targetContainerNode) return;

    let ordersCollectionArray = [];
    const cachedLogs = localStorage.getItem("mamakodal_orders_history");
    if (cachedLogs) ordersCollectionArray = JSON.parse(cachedLogs);

    if (ordersCollectionArray.length === 0) {
        targetContainerNode.innerHTML = `<p class="empty-msg">No structural purchase orders identified inside this token profile.</p>`;
        return;
    }

    targetContainerNode.innerHTML = ordersCollectionArray.map(log => `
        <div class="order-log-card">
            <div class="order-log-header">
                <span>Order Identifier Reference Token: <strong style="color:var(--maroon-primary);">${log.orderId}</strong></span>
                <span>Dispatched: ${log.date}</span>
            </div>
            <div class="order-log-summary-line">
                <span>Item Ensembles Secured: <strong>${log.itemsCount}</strong> units</span>
                <span>Aggregate Ledger Remittance: <strong style="color:#8B0000;">${log.total}</strong></span>
            </div>
            <div style="margin-top:12px; font-size:0.75rem; color:#4caf50; font-weight:600;"><i class="fas fa-shipping-fast"></i> Premium Courier Route Transit Routing Locked - Signature Delivery Mandatory</div>
        </div>
    `).join('');
}

// 12. TESTIMONIAL SLIDER MOTOR CONTROL
function initializeTestimonialEngine() {
    const track = document.getElementById("testimonialSliderTrack");
    const nextBtn = document.getElementById("slideNextBtn");
    const prevBtn = document.getElementById("slidePrevBtn");
    if (!track || !nextBtn || !prevBtn) return;

    const executeSliderMovementTransform = () => {
        const structuralSlideCardsArray = track.querySelectorAll(".testimonial-card");
        if (clientActiveReviewIndex >= structuralSlideCardsArray.length) clientActiveReviewIndex = 0;
        if (clientActiveReviewIndex < 0) clientActiveReviewIndex = structuralSlideCardsArray.length - 1;
        track.style.transform = `translateX(-${clientActiveReviewIndex * 100}%)`;
    };

    nextBtn.addEventListener("click", () => {
        clientActiveReviewIndex++;
        executeSliderMovementTransform();
    });

    prevBtn.addEventListener("click", () => {
        clientActiveReviewIndex--;
        executeSliderMovementTransform();
    });

    // Integrated automated continuous review rotation motor cycle logic
    setInterval(() => {
        clientActiveReviewIndex++;
        executeSliderMovementTransform();
    }, 7000);
}

// 13. ADVANCED LUXURY CINEMATIC HARDWARE BACKGROUND ENHANCEMENTS (Hero Particles & Scroll Highlighting)
function generateHeroFloatingParticles() {
    const destinationCanvasNode = document.getElementById("heroParticlesContainer");
    if (!destinationCanvasNode) return;

    const allocationParticlesCeilingLimit = 15;
    for (let idx = 0; idx < allocationParticlesCeilingLimit; idx++) {
        const instanceParticleElementNode = document.createElement("div");
        instanceParticleElementNode.classList.add("hero-floating-particle");

        // Distribute dimensional metrics over random layout variants safely
        const randomWidthMetricsScale = Math.floor(Math.random() * 6) + 4;
        const offsetLeftCoordinatePosition = Math.random() * 100;
        const offsetTopCoordinatePosition = Math.random() * 100;
        const computationalDelayInterval = Math.random() * 6;
        const rotationalCycleDuration = Math.random() * 8 + 8;

        instanceParticleElementNode.style.width = `${randomWidthMetricsScale}px`;
        instanceParticleElementNode.style.height = `${randomWidthMetricsScale}px`;
        instanceParticleElementNode.style.left = `${offsetLeftCoordinatePosition}%`;
        instanceParticleElementNode.style.top = `${offsetTopCoordinatePosition}%`;
        instanceParticleElementNode.style.animationDelay = `${computationalDelayInterval}s`;
        instanceParticleElementNode.style.animationDuration = `${rotationalCycleDuration}s`;

        destinationCanvasNode.appendChild(instanceParticleElementNode);
    }
}

function executeSequentialHeroAnimation() {
    setTimeout(() => {
        const loader = document.getElementById("preloader");
        if (loader) loader.classList.add("fade-out");

        const textNodesToReveal = document.querySelectorAll(".hero-editorial-content .text-reveal");
        textNodesToReveal.forEach(node => node.classList.add("reveal-active"));

        triggerStaticBrandCountersAnimationEngine();
    }, 1200);
}

function triggerStaticBrandCountersAnimationEngine() {
    const numbersArrayElements = document.querySelectorAll(".stat-num");
    numbersArrayElements.forEach(item => {
        const targetValueStopLimit = parseInt(item.getAttribute("data-stop"), 10);
        let currentStepStartPointValue = 0;
        const durationWindowRate = 2000;
        const calculatedTickResolutionSteps = Math.ceil(durationWindowRate / 30);
        const incrementalStepFactor = Math.ceil(targetValueStopLimit / calculatedTickResolutionSteps);

        const countdownTickInterval = setInterval(() => {
            currentStepStartPointValue += incrementalStepFactor;
            if (currentStepStartPointValue >= targetValueStopLimit) {
                item.textContent = targetValueStopLimit.toLocaleString('en-IN');
                clearInterval(countdownTickInterval);
            } else {
                item.textContent = currentStepStartPointValue.toLocaleString('en-IN');
            }
        }, 30);
    });
}

function synchronizeActiveViewportLink() {
    const marketplaceSectionsArray = document.querySelectorAll("#view-marketplace section[id]");
    let primaryVisibleSectionId = "home";
    const verticalOffsetWindowMargin = window.scrollY + 150;

    marketplaceSectionsArray.forEach(section => {
        const topBound = section.offsetTop;
        const floorBound = topBound + section.offsetHeight;
        if (verticalOffsetWindowMargin >= topBound && verticalOffsetWindowMargin < floorBound) {
            primaryVisibleSectionId = section.getAttribute("id");
        }
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${primaryVisibleSectionId}`) {
            link.classList.add("active");
        }
    });
}