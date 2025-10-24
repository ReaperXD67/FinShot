# 🚀 FinShot Production Deployment Guide

## 📋 Prerequisites

- GitHub repository with your FinShot code
- MongoDB Atlas account (free tier available)
- Railway account (for backend) - [railway.app](https://railway.app)
- Vercel account (for frontend) - [vercel.com](https://vercel.com)
- Cloudinary account (for file uploads) - [cloudinary.com](https://cloudinary.com)
- Resend account (for emails) - [resend.com](https://resend.com)

## 🗄️ Step 1: MongoDB Atlas Setup

1. **Create MongoDB Atlas Account**:
   - Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Sign up for free
   - Create a new project

2. **Create Database Cluster**:
   - Click "Build a Database"
   - Choose "M0 Sandbox" (free tier)
   - Select a region close to your users
   - Create cluster

3. **Configure Database Access**:
   - Go to "Database Access"
   - Add new database user
   - Username: `finshot-user`
   - Password: Generate secure password
   - Database User Privileges: "Read and write to any database"

4. **Configure Network Access**:
   - Go to "Network Access"
   - Add IP Address
   - For production: Add `0.0.0.0/0` (allow all IPs)
   - For development: Add your current IP

5. **Get Connection String**:
   - Go to "Database" → "Connect"
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database user password
   - Example: `mongodb+srv://finshot-user:yourpassword@cluster0.abc123.mongodb.net/finshot?retryWrites=true&w=majority`

## 🖥️ Step 2: Backend Deployment (Railway)

1. **Sign up at Railway**:
   - Go to [Railway.app](https://railway.app)
   - Sign up with GitHub

2. **Deploy Backend**:
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your FinShot repository
   - Set root directory to `backend`
   - Railway will auto-detect Node.js

3. **Configure Environment Variables**:
   ```
   NODE_ENV=production
   PORT=8000
   MONGO_URI=mongodb+srv://finshot-user:yourpassword@cluster0.abc123.mongodb.net/finshot?retryWrites=true&w=majority
   JWT_SECRET=your-super-secure-jwt-secret-minimum-32-characters
   JWT_REFRESH_SECRET=your-super-secure-refresh-secret-minimum-32-characters
   JWT_EXPIRES_IN=15m
   JWT_REFRESH_EXPIRES_IN=7d
   GEMINI_API_KEY=your-gemini-api-key-here
   CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
   CLOUDINARY_API_KEY=your-cloudinary-api-key
   CLOUDINARY_API_SECRET=your-cloudinary-api-secret
   RESEND_API_KEY=your-resend-api-key
   RESEND_MAILER_SENDER=noreply@yourdomain.com
   FRONTEND_ORIGIN=https://your-frontend-domain.vercel.app
   ```

4. **Get Backend URL**:
   - After deployment, Railway will provide a URL like: `https://your-app-name.railway.app`
   - Your API will be available at: `https://your-app-name.railway.app/api`

## 🌐 Step 3: Frontend Deployment (Vercel)

1. **Sign up at Vercel**:
   - Go to [Vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Deploy Frontend**:
   - Click "New Project"
   - Import your FinShot repository
   - Set root directory to `client`
   - Vercel will auto-detect Vite React app

3. **Configure Environment Variables**:
   ```
   VITE_API_URL=https://your-app-name.railway.app/api
   VITE_REDUX_PERSIST_SECRET_KEY=your-secure-persist-key-here
   ```

4. **Get Frontend URL**:
   - After deployment, Vercel will provide a URL like: `https://your-app-name.vercel.app`

## 🔧 Step 4: Optional Services Setup

### Cloudinary (File Uploads)
1. **Create Cloudinary Account**:
   - Go to [Cloudinary.com](https://cloudinary.com)
   - Sign up for free
   - Go to Dashboard

2. **Get Credentials**:
   - Cloud Name: Found in Dashboard
   - API Key: Found in Dashboard
   - API Secret: Found in Dashboard

### Resend (Email Service)
1. **Create Resend Account**:
   - Go to [Resend.com](https://resend.com)
   - Sign up for free
   - Verify your domain (optional for testing)

2. **Get API Key**:
   - Go to API Keys section
   - Create new API key
   - Copy the key

### Google Gemini (AI Features)
1. **Get Gemini API Key**:
   - Go to [Google AI Studio](https://aistudio.google.com)
   - Sign in with Google account
   - Create new API key
   - Copy the key

## 🧪 Step 5: Testing Your Deployment

1. **Test Backend Health**:
   - Visit: `https://your-backend-url.railway.app`
   - Should return: `{"message": "Finora API is running successfully", "status": "healthy"}`

2. **Test Frontend**:
   - Visit: `https://your-frontend-url.vercel.app`
   - Should show the login/signup page

3. **Test Full Flow**:
   - Create a new user account
   - Login with credentials
   - Add some transactions
   - Check if analytics work
   - Test file uploads (if Cloudinary configured)

## 🔒 Step 6: Security Checklist

- [ ] Changed all default JWT secrets
- [ ] Used strong, unique passwords
- [ ] Configured proper CORS origins
- [ ] Set up HTTPS (automatic with Railway/Vercel)
- [ ] Database access restricted to necessary IPs
- [ ] Environment variables not exposed in code

## 🚀 Step 7: Domain Setup (Optional)

### Custom Domain for Frontend (Vercel)
1. Go to your Vercel project settings
2. Add your custom domain
3. Update DNS records as instructed
4. Update `FRONTEND_ORIGIN` in Railway with your custom domain

### Custom Domain for Backend (Railway)
1. Go to your Railway project settings
2. Add custom domain
3. Update DNS records
4. Update `VITE_API_URL` in Vercel with your custom domain

## 📊 Monitoring & Maintenance

1. **Railway Monitoring**:
   - Check deployment logs
   - Monitor resource usage
   - Set up alerts for downtime

2. **Vercel Analytics**:
   - Enable Vercel Analytics
   - Monitor frontend performance
   - Check for errors

3. **MongoDB Atlas Monitoring**:
   - Monitor database performance
   - Check connection metrics
   - Set up alerts

## 🆘 Troubleshooting

### Common Issues:

1. **CORS Errors**:
   - Ensure `FRONTEND_ORIGIN` matches your Vercel domain
   - Check for trailing slashes in URLs

2. **Database Connection Issues**:
   - Verify MongoDB Atlas IP whitelist
   - Check connection string format
   - Ensure database user has correct permissions

3. **Build Failures**:
   - Check build logs in Railway/Vercel
   - Ensure all dependencies are in package.json
   - Verify environment variables are set

4. **Environment Variable Issues**:
   - Ensure all required variables are set
   - Check for typos in variable names
   - Verify values are correct

## 📞 Support

If you encounter issues:
1. Check the deployment logs in Railway/Vercel
2. Verify all environment variables are correctly set
3. Test the backend API endpoints directly
4. Check MongoDB Atlas connection
5. Review the troubleshooting section above

## 🎉 Success!

Once deployed, you'll have:
- ✅ Live backend API: `https://your-backend.railway.app`
- ✅ Live frontend: `https://your-frontend.vercel.app`
- ✅ Cloud database with MongoDB Atlas
- ✅ File uploads with Cloudinary
- ✅ Email notifications with Resend
- ✅ AI features with Google Gemini

Your FinShot application will be fully functional and accessible to users worldwide!
