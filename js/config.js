const API_URL =
    location.hostname === "localhost" || location.hostname === "127.0.0.1"
        ? "http://localhost:3000/api"
        : "https://portfolio-backend-lp8h.onrender.com/api";