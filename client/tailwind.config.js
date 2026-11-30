/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#eff6ff',
                    100: '#dbeafe',
                    500: '#3b82f6',
                    600: '#2563eb', // Primary Brand Color
                    700: '#1d4ed8',
                },
                secondary: {
                    500: '#64748b',
                    600: '#475569',
                },
                accent: {
                    500: '#8b5cf6', // AI Specific Accent Color
                    600: '#7c3aed',
                },
                success: '#10b981',
                warning: '#f59e0b',
                danger: '#ef4444',
                surface: '#fff',
                background: '#f8fafc',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                card: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
                hover: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
            },
        },
    },
    plugins: [],
};