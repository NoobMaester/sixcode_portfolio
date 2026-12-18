window.apiRequest = async function(endpoint, options = {}) {
    
    const token = localStorage.getItem("token");

    const headers = {
        ...options.headers,
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    if (!(options.body instanceof FormData)) {
        headers["Content-Type"] = "application/json";
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers,
    });

    const result = await response.json();

    if (!response.ok || result.success === false) {
        throw new Error(result.message || "Something went wrong");
    }

    return result;
}