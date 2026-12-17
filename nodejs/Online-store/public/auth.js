function getToken()
{ 
    return localStorage.getItem('token'); 
}
function getRole()     
{ 
    return localStorage.getItem('role'); 
}
function getUserName() 
{ 
    return localStorage.getItem('name'); 
}

// Logout
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('name');
    localStorage.removeItem('cart');

    window.location.href = 'login.html';
}

// page guard: send the person to login if the role doesn't match
function requireRole(role) {
    if (!getToken() || getRole() !== role) {
        window.location.href = 'login.html';
    }
}

// stops HTML injection (XSS) when showing database text on the page
function escapeHtml(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// fetch that automatically sends the token
async function authFetch(url, options = {}) {
    const headers = { 
        'Content-Type': 'application/json', ...(options.headers || {}) };
    const token = getToken();
    if (token) {headers['Authorization'] = 'Bearer ' + token;}

    const response = await fetch(url, { ...options, headers });
    if (response.status === 401){ logout();}    // token missing or expired
    return response;
}