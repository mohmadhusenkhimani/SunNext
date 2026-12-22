const TOKEN_KEY = 'sunnext_token';

const JWTService = {

    // Save authentication token
    setToken(token) {
        localStorage.setItem(TOKEN_KEY, token);
    },

    // Get authentication token
    getToken() {
        return localStorage.getItem(TOKEN_KEY);
    },

    // Check whether user is logged in
    isAuthenticated() {
        return !!this.getToken();
    },

    // Remove authentication token
    removeToken() {
        localStorage.removeItem(TOKEN_KEY);
    },

    // Logout user
    logout() {
        this.removeToken();
    }

};

export default JWTService;
