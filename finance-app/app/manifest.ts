export default function manifest() {
    return {
        name: "BUDGET-IQ",
        short_name: "Bud-Q",
        start_url: "/",
        display: "standalone",
        display_override: ["standalone", "minimal-ui"],
        background_color: "#000000",
        theme_color: "#000000",
        categories: ["productivity"],
        icons: [
            {
                src: "/icon-192.png",
                sizes: "192x192",
                type: "image/png"
            },
            {
                src: "/icon-512.png",
                sizes: "512x512",
                type: "image/png"
            }
        ],
        screenshots: [
            {
                src: "/screenshot.png",
                sizes: "1920x1080",
                type: "image/png",
                form_factor: "narrow"
            },
            {
                src: "/screenshot-wide.png",
                sizes: "1280x720",
                type: "image/png",
                form_factor: "wide"
            }
        ]
    }
}
