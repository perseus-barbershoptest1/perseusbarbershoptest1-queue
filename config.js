/**
 * ============================================================
 * SHOP CONFIGURATION FILE
 * ============================================================
 * 
 * This is the ONLY file you need to edit for each new client.
 * All other files (dashboard, check-in, QR generator) read from here.
 * 
 * Instructions:
 * 1. Copy this entire folder for each new client
 * 2. Edit the values below to match the client's needs
 * 3. Deploy to GitHub Pages
 * 
 * ============================================================
 */

const SHOP_CONFIG = {

    // ============================================================
    // SHOP IDENTITY & BRANDING
    // ============================================================

    shopName: "Perseus Barbershop",                    // Display name shown in headers
    shopTagline: "Walk-In Queue",            // Subtitle text

    // Set to null to hide logo, or provide URL to display
    logoUrl: null,                           // Example: "https://example.com/logo.png"

    // Set to true for generic "Barber Dashboard" / "Walk-In Check-In" titles
    useGenericBranding: false,

    // Links for SMS messages
    reviewLink: "https://reviewthis.biz/kiyoio",      // Google review link
    bookingLink: "https://reviewthis.biz/kiyoio",    // Rebooking link for no-shows


    // ============================================================
    // THEME COLORS
    // ============================================================
    // Change these to match the shop's brand colors

    theme: {
        primary: "#EE4B2B",                  // Main accent color (buttons, highlights)
        primaryGlow: "rgba(238, 75, 43, 0.5)",
        secondary: "#E07B00",                // Secondary accent color
        secondaryGlow: "rgba(244, 123, 0, 0.5)",
        success: "#34d399",                  // Success states (green)
        successGlow: "rgba(52, 211, 153, 0.5)",
        danger: "#f87171",                   // Error/danger states (red)
        warning: "#fbbf24",                  // Warning states (yellow)
        info: "#60a5fa",                     // Info states (blue)
        bgDark: "#801319",                   // Background color
        textMain: "#f8fafc",                 // Primary text color
        textMuted: "#cbd5e1",                // Muted text color
        glassBg: "rgba(255, 255, 255, 0.08)",
        glassBorder: "rgba(255, 255, 255, 0.15)",
    },


    // ============================================================
    // SHOP LOCATION (for geofencing check-in)
    // ============================================================
    // Get coordinates from Google Maps: Right-click location > "What's here?"

    location: {
        enabled: true,                       // Set to false to disable location check
        latitude: 51.1026335,                 // Shop latitude
        longitude: -113.9356586,              // Shop longitude
        maxDistanceMeters: 100,              // How close customer must be (in meters)
    },


    // ============================================================
    // BARBERS / STAFF
    // ============================================================
    // Add or remove barbers as needed. Each barber needs:
    // - id: unique identifier (lowercase, no spaces)
    // - name: display name
    // - avatar: emoji to represent them
    // - color: hex color for their avatar background

    barbers: [
        { id: 'richie', name: 'richie', avatar: '👨', color: '#FF5A1F' },
        { id: 'nate', name: 'nate', avatar: '👨‍🦱', color: '#8b5cf6' },
        { id: 'nick', name: 'nick', avatar: '👨‍🦱', color: '#1FE9FF' },
	{ id: 'matt', name: 'matt', avatar: '👨‍🦱', color: '#E5D543' },
        // Always keep "Next Available" as the last option
        { id: 'next_available', name: 'Next Available', avatar: '⚡', color: '#10b981' }
    ],


    // ============================================================
    // SERVICES MENU
    // ============================================================
    // Add or modify services as needed. Each service needs:
    // - id: unique identifier (lowercase, hyphens)
    // - name: display name
    // - duration: time in minutes
    // - price: price in dollars (number only)
    // - description: optional extra info

    services: [
        { id: 'mens-regular', name: "Men's Regular Cut", duration: 30, price: 30 },
        { id: 'skin-fade', name: "Skin Fade (Only)", duration: 25, price: 30 },
        { id: 'skin-fade-beard', name: "Skin Fade + Beard Trim & Line Up", duration: 40, price: 40 },
        { id: 'taper-fade', name: "Taper Fade + Beard Line Up", duration: 60, price: 35 },
        { id: 'hair-beard-only', name: "Hair + Beard Line Up (Only)", duration: 20, price: 20 },
        { id: 'womens-cut', name: "Women's Hair Cut", duration: 40, price: 30 },
        { id: 'seniors', name: "Seniors' Haircut", duration: 30, price: 25 },
        { id: 'kids-cut', name: "Kids' Cut", duration: 30, price: 20 },
    ],


    // ============================================================
    // API ENDPOINTS (n8n Webhooks)
    // ============================================================
    // Update baseUrl to match the client's n8n instance

    api: {
        baseUrl: "https://n8n.srv1146840.hstgr.cloud/webhook",

        // These paths usually don't change unless workflow is customized
        checkin: "/checkin",
        queue: "/api/queue",
        startService: "/start-service",
        completeService: "/complete-service",
        noShow: "/no-show",
        callback: "/customer-callback",
        cancel: "/customer-cancel",
    },


    // ============================================================
    // SECURITY SETTINGS
    // ============================================================

    security: {
        // Password for barber dashboard access
        dashboardPassword: "perseus2026",

        // Token required in QR code URL (must match between QR generator and check-in)
        qrAccessToken: "perseus_qr_2026",

        // How long check-in session lasts after scanning QR (milliseconds)
        sessionTimeout: 3 * 60 * 1000,       // 3 minutes

        // How long dashboard stays logged in (milliseconds)
        dashboardSessionDuration: 8 * 60 * 60 * 1000,  // 8 hours
    },


    // ============================================================
    // SMS / TWILIO SETTINGS
    // ============================================================
    // Note: Actual Twilio credentials are configured in n8n, not here
    // This is just for display/formatting purposes

    sms: {
        fromNumber: "+15879121963",          // Twilio phone number
        countryCode: "+1",                   // Country code for phone input
    },


    // ============================================================
    // DISPLAY SETTINGS
    // ============================================================

    display: {
        // Currency symbol for prices
        currency: "$",

        // Time format (12 or 24)
        timeFormat: 12,

        // Show prices in check-in form
        showPrices: true,

        // Show estimated wait times in check-in form
        showWaitTimes: true,
    },

};


// ============================================================
// HELPER FUNCTIONS (Do not edit below this line)
// ============================================================

/**
 * Get full API URL for an endpoint
 */
function getApiUrl(endpoint) {
    const path = SHOP_CONFIG.api[endpoint] || endpoint;
    return SHOP_CONFIG.api.baseUrl + path;
}

/**
 * Apply theme colors to CSS variables
 */
function applyTheme() {
    const root = document.documentElement;
    const theme = SHOP_CONFIG.theme;

    root.style.setProperty('--primary', theme.primary);
    root.style.setProperty('--primary-glow', theme.primaryGlow);
    root.style.setProperty('--secondary', theme.secondary);
    root.style.setProperty('--secondary-glow', theme.secondaryGlow);
    root.style.setProperty('--success', theme.success);
    root.style.setProperty('--success-glow', theme.successGlow);
    root.style.setProperty('--danger', theme.danger);
    root.style.setProperty('--warning', theme.warning);
    root.style.setProperty('--info', theme.info);
    root.style.setProperty('--bg-dark', theme.bgDark);
    root.style.setProperty('--text-main', theme.textMain);
    root.style.setProperty('--text-muted', theme.textMuted);
    root.style.setProperty('--glass-bg', theme.glassBg);
    root.style.setProperty('--glass-border', theme.glassBorder);

    // Also update body background
    document.body.style.background = theme.bgDark;
}

/**
 * Get formatted shop name based on branding settings
 */
function getShopTitle(defaultTitle) {
    if (SHOP_CONFIG.useGenericBranding) {
        return defaultTitle;
    }
    return SHOP_CONFIG.shopName;
}

/**
 * Format price with currency symbol
 */
function formatPrice(amount) {
    return SHOP_CONFIG.display.currency + amount;
}

/**
 * Format duration for display
 */
function formatDuration(minutes) {
    if (minutes < 60) {
        return `${minutes} mins`;
    } else if (minutes === 60) {
        return "1 Hr";
    } else {
        const hrs = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return mins > 0 ? `${hrs} Hr ${mins} mins` : `${hrs} Hr`;
    }
}

// Auto-apply theme when config loads
if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyTheme);
    } else {
        applyTheme();
    }
}
