# 🚀 Finora - Setup Instructions

## Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- Git

## 📋 Step-by-Step Setup

### 1. Environment Configuration

**Backend Environment:**
1. Copy `backend/env.example` to `backend/.env`
2. Update the following values in `backend/.env`:

```env
# Database Configuration
MONGO_URI=mongodb://localhost:27017/finora

# JWT Configuration (CHANGE THESE IN PRODUCTION!)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_REFRESH_SECRET=your-refresh-secret-key-change-this-in-production

# AI Configuration (Optional for testing)
GEMINI_API_KEY=your-gemini-api-key-here

# Cloudinary Configuration (Optional for testing)
CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret

# Email Configuration (Optional for testing)
RESEND_API_KEY=your-resend-api-key
RESEND_MAILER_SENDER=your-email@domain.com
```

**Frontend Environment:**
1. Copy `client/env.example` to `client/.env`
2. Update the following values in `client/.env`:

```env
VITE_API_URL=http://localhost:8000/api
VITE_REDUX_PERSIST_SECRET_KEY=your-persist-secret-key-here
```

### 2. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd client
npm install
```

### 3. Database Setup

**Option A: Local MongoDB**
1. Install MongoDB locally
2. Start MongoDB service
3. Update `MONGO_URI` in backend `.env` to: `mongodb://localhost:27017/finora`

**Option B: MongoDB Atlas (Recommended)**
1. Create a free MongoDB Atlas account
2. Create a new cluster
3. Get your connection string
4. Update `MONGO_URI` in backend `.env`

### 4. Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### 5. Test the Application

1. **Backend Health Check:**
   - Visit: `http://localhost:8000`
   - Should return: `{"message": "Finora API is running successfully", "status": "healthy"}`

2. **Frontend:**
   - Visit: `http://localhost:5173`
   - Should show the login/signup page

### 6. Create Your First User

1. Go to `http://localhost:5173`
2. Click "Sign Up"
3. Fill in the registration form
4. Login with your credentials

## 🔧 Optional Services Setup

### AI Features (Gemini)
1. Get API key from Google AI Studio
2. Add to `GEMINI_API_KEY` in backend `.env`
3. Enables receipt scanning and AI categorization

### File Upload (Cloudinary)
1. Create Cloudinary account
2. Get your cloud name, API key, and secret
3. Add to backend `.env`
4. Enables profile picture and receipt uploads

### Email Service (Resend)
1. Create Resend account
2. Get API key and verify domain
3. Add to backend `.env`
4. Enables email reports and notifications

## 🐛 Troubleshooting

### Common Issues:

1. **MongoDB Connection Error:**
   - Ensure MongoDB is running
   - Check connection string in `.env`
   - Verify network access (for Atlas)

2. **Port Already in Use:**
   - Change `PORT` in backend `.env`
   - Update `VITE_API_URL` in frontend `.env`

3. **CORS Errors:**
   - Ensure `FRONTEND_ORIGIN` in backend `.env` matches your frontend URL

4. **TypeScript Errors:**
   - Run `npm install` in both directories
   - Check for missing dependencies

## 📱 Testing Checklist

- [ ] Backend starts without errors
- [ ] Frontend loads successfully
- [ ] User registration works
- [ ] User login works
- [ ] Dashboard loads after login
- [ ] Can create transactions
- [ ] Can view analytics
- [ ] File uploads work (if Cloudinary configured)

## 🚀 Production Deployment

For production deployment:
1. Change all default secrets in `.env` files
2. Use environment-specific database
3. Configure proper CORS origins
4. Set up SSL certificates
5. Use process managers like PM2
6. Set up monitoring and logging

## 📞 Support

If you encounter issues:
1. Check the console for error messages
2. Verify all environment variables are set
3. Ensure all dependencies are installed
4. Check MongoDB connection
5. Review the troubleshooting section above
