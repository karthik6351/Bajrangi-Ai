/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,jsx}"
    ],
    theme: {
        extend: {
            colors: {
                sindhoor: "#FF3C00",
                saffron: "#FF6A2A",
                cream: "#FFF5E8"
            }
        },
    },
    plugins: [],
}
