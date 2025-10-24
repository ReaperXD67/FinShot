# 🔧 Environment Variables Setup Guide

## 🚨 Current Issue
Your deployment is failing because the `MONGO_URI` environment variable is not set in your deployment platform.

## ✅ Quick Fix

### Step 1: Get MongoDB Atlas Connection String

1. **Go to MongoDB Atlas**: [cloud.mongodb.com](https://cloud.mongodb.com)
2. **Select your cluster** (or create one if you haven't)
3. **Click "Connect"** → **"Connect your application"**
4. **Copy the connection string** (it looks like this):
   ```
   mongodb+srv://username:password@cluster0.abc123.mongodb.net/finshot?retryWrites=true&w=majority
   ```

### Step 2: Set Environment Variables in Your Deployment Platform

**For Render:**
1. Go to your Render dashboard
2. Click on your FinShot backend service
3. Go to "Environment" tab
4. Add these variables:

```
MONGO_URI=mongodb+srv://username:password@cluster0.abc123.mongodb.net/finshot?retryWrites=true&w=majority
NODE_ENV=production
PORT=8000
JWT_SECRET=your-super-secure-jwt-secret-minimum-32-characters
JWT_REFRESH_SECRET=your-super-secure-refresh-secret-minimum-32-characters
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
FRONTEND_ORIGIN=https://your-frontend-domain.vercel.app
```

**For Railway:**
1. Go to your Railway dashboard
2. Click on your FinShot project
3. Go to "Variables" tab
4. Add the same variables

**For Heroku:**
1. Go to your Heroku dashboard
2. Click on your app
3. Go to "Settings" → "Config Vars"
4. Add the same variables

### Step 3: Redeploy

After adding the environment variables:
1. **Render**: Click "Manual Deploy" → "Deploy latest commit"
2. **Railway**: The app will automatically redeploy
3. **Heroku**: Run `git push heroku main`

## 🔐 Required Environment Variables

### Essential (Required for basic functionality):
```
MONGO_URI=mongodb+srv://username:password@cluster0.abc123.mongodb.net/finshot?retryWrites=true&w=majority
NODE_ENV=production
PORT=8000
JWT_SECRET=your-super-secure-jwt-secret-minimum-32-characters
JWT_REFRESH_SECRET=your-super-secure-refresh-secret-minimum-32-characters
FRONTEND_ORIGIN=https://your-frontend-domain.vercel.app
```

### Optional (For enhanced features):
```
GEMINI_API_KEY=your-gemini-api-key-here
CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret
RESEND_API_KEY=your-resend-api-key
RESEND_MAILER_SENDER=noreply@yourdomain.com
```

## 🛠️ How to Get Optional Service Keys

### Google Gemini (AI Features)
1. Go to [Google AI Studio](https://aistudio.google.com)
2. Sign in with Google account
3. Create new API key
4. Copy the key

### Cloudinary (File Uploads)
1. Go to [Cloudinary.com](https://cloudinary.com)
2. Sign up for free account
3. Go to Dashboard
4. Copy:
   - Cloud Name
   - API Key
   - API Secret

### Resend (Email Service)
1. Go to [Resend.com](https://resend.com)
2. Sign up for free account
3. Go to API Keys section
4. Create new API key
5. Copy the key

## 🧪 Testing Your Fix

After setting the environment variables and redeploying:

1. **Check Backend Health**:
   - Visit: `https://your-backend-url.com`
   - Should return: `{"message": "Finora API is running successfully", "status": "healthy"}`

2. **Check Logs**:
   - Look for successful database connection messages
   - No more "MONGO_URI is not set" errors

3. **Test Frontend Connection**:
   - Your frontend should now be able to connect to the backend
   - No more CORS errors

## 🚨 Common Issues & Solutions

### Issue: "MONGO_URI is not set"
**Solution**: Add the MONGO_URI environment variable to your deployment platform

### Issue: "Database connection failed"
**Solution**: 
- Check your MongoDB Atlas IP whitelist (add 0.0.0.0/0 for all IPs)
- Verify the connection string format
- Ensure username/password are correct

### Issue: "CORS errors"
**Solution**: 
- Set FRONTEND_ORIGIN to your actual frontend URL
- Make sure there are no trailing slashes

### Issue: "JWT secret too weak"
**Solution**: 
- Use a longer, more secure JWT secret (minimum 32 characters)
- Use a different secret for JWT_REFRESH_SECRET

## 📞 Need Help?

If you're still having issues:
1. Check the deployment logs for specific error messages
2. Verify all environment variables are set correctly
3. Test your MongoDB connection string locally first
4. Make sure your deployment platform supports Node.js applications

## 🎉 Success!

Once you've set the environment variables and redeployed, your FinShot application should be fully functional with:
- ✅ Database connectivity
- ✅ User authentication
- ✅ Transaction management
- ✅ Financial analytics
- ✅ All core features working
