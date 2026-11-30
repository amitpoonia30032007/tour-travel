// Backend API address.
// Local development: backend runs on port 8000 (see backend/.env).
// For production, create frontend/.env.production with:
//   REACT_APP_API_URL=https://your-deployed-backend.com/api/v1
export const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api/v1'
