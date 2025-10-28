import axios from 'axios';

const instance = axios.create({
  baseURL: 'http://localhost:5000/api', // позже заменим, если нужно
});

export default instance;
