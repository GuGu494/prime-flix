import axios from "axios";

// BASE DA URL: https://api.themoviedb.org/3/
// /movie/now_playing?api_key=be12dc8b0351394327e9c0bf6a0b3e67

const api = axios.create({
    baseURL:'https://api.themoviedb.org/3/'
});

export default api;