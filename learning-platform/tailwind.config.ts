import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                "primary": "#135bec", // Keeping original primary for brand consistency
                "glass": {
                    "surface": "rgba(255, 255, 255, 0.05)",
                    "border": "rgba(255, 255, 255, 0.1)",
                    "highlight": "rgba(255, 255, 255, 0.2)",
                },
                "neon": {
                    "cyan": "#00f3ff",
                    "purple": "#bc13fe",
                    "pink": "#ff0099",
                },
                "background-dark": "#050511", // Deep midnight blue/black
                // ... referencing existing colors if needed
            },
            fontFamily: {
                sans: ["var(--font-inter)", "system-ui", "sans-serif"],
                display: ["var(--font-outfit)", "system-ui", "sans-serif"],
            },
            animation: {
                "fade-in": "fadeIn 0.5s ease-in-out",
                "slide-up": "slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1)", // Smooth ease out
                "slide-down": "slideDown 0.4s ease-out",
                "scale-in": "scaleIn 0.3s ease-out",
                "float": "float 6s ease-in-out infinite",
                "pulse-glow": "pulseGlow 3s infinite",
            },
            keyframes: {
                fadeIn: {
                    "0%": { opacity: "0" },
                    "100%": { opacity: "1" },
                },
                slideUp: {
                    "0%": { transform: "translateY(20px)", opacity: "0" },
                    "100%": { transform: "translateY(0)", opacity: "1" },
                },
                slideDown: {
                    "0%": { transform: "translateY(-10px)", opacity: "0" },
                    "100%": { transform: "translateY(0)", opacity: "1" },
                },
                scaleIn: {
                    "0%": { transform: "scale(0.95)", opacity: "0" },
                    "100%": { transform: "scale(1)", opacity: "1" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-10px)" },
                },
                pulseGlow: {
                    "0%, 100%": { opacity: "1", boxShadow: "0 0 20px rgba(19, 91, 236, 0.2)" },
                    "50%": { opacity: "0.8", boxShadow: "0 0 30px rgba(19, 91, 236, 0.4)" },
                }
            },
            backgroundImage: {
                "mesh-gradient": "radial-gradient(circle at 15% 50%, rgba(76, 29, 149, 0.15), transparent 25%), radial-gradient(circle at 85% 30%, rgba(139, 92, 246, 0.15), transparent 25%)",
            },
            backdropBlur: {
                xs: "2px",
            },
        },
    },
    plugins: [],
};

export default config;
