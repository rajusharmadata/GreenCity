import axios from 'axios'

const instance = axios.create({
  // Set NEXT_PUBLIC_API_URL to the deployed backend origin + /api in production.
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})
export default instance
