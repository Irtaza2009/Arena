const isLocalDevelopment =
  window.location.hostname === "localhost" ||
  window.location.hostname === "127.0.0.1";
const API_BASE_URL = isLocalDevelopment
  ? "http://localhost:5000"
  : "https://backend.arena.hackclub.com";

export default API_BASE_URL;
