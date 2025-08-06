module.exports = {
  content: ["./src/**/*.{html,js}"],
  themes: [
    {
      mytheme: {
        primary: "#FBBD23",
        secondary: "#FBBD23",
        accent: "#FBBD23",
        neutral: "#3d4451",
        "base-100": "#ffffff",
      },
    },
    "dark",
    
  ],
  plugins: [require("daisyui")],
}
