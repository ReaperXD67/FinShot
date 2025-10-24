# 🔗 Connect Vercel Frontend to Render Backend

## 🎯 Current Status
- ✅ **Backend**: `https://finshot.onrender.com` (Live and working)
- ✅ **Frontend**: `https://fin-shot.vercel.app` (Live but needs backend connection)

## 🚀 Quick Setup Steps

### Step 1: Update Vercel Environment Variables

1. **Go to Vercel Dashboard**:
   - Visit [vercel.com](https://vercel.com)
   - Sign in and select your `fin-shot` project

2. **Update Environment Variables**:
   - Go to "Settings" → "Environment Variables"
   - Find `VITE_API_URL` 
   - Change value to: `https://finshot.onrender.com/api`
   - Click "Save"

3. **Redeploy Frontend**:
   - Go to "Deployments" tab
   - Click "Redeploy" on latest deployment
   - Wait for deployment to complete

### Step 2: Update Render Backend (Optional)

The backend CORS has been updated to allow Vercel domains, but you can also set the environment variable:

1. **Go to Render Dashboard**:
   - Visit [render.com](https://render.com)
   - Select your `finshot` backend service

2. **Update Environment Variables**:
   - Go to "Environment" tab
   - Find `FRONTEND_ORIGIN`
   - Change value to: `https://fin-shot.vercel.app`
   - Click "Save Changes"

3. **Redeploy Backend**:
   - Go to "Manual Deploy" tab
   - Click "Deploy latest commit"

## 🧪 Test the Connection

After both deployments complete:

1. **Visit your frontend**: `https://fin-shot.vercel.app`
2. **Try to login or signup**
3. **Check browser console** for any CORS errors
4. **Verify API calls** are going to `https://finshot.onrender.com/api`

## 🔧 Troubleshooting

### If you see CORS errors:
- Make sure both frontend and backend are redeployed
- Check that `VITE_API_URL` is set to `https://finshot.onrender.com/api`
- Verify backend is accessible at `https://finshot.onrender.com`

### If API calls fail:
- Check browser Network tab for failed requests
- Verify the backend URL is correct
- Make sure backend environment variables are set

## 🎉 Success!

Once connected, your FinShot app will be fully functional with:
- ✅ User authentication
- ✅ Transaction management
- ✅ Financial analytics
- ✅ All features working live

## 📱 Live URLs

- **Frontend**: https://fin-shot.vercel.app
- **Backend API**: https://finshot.onrender.com/api
- **Backend Health**: https://finshot.onrender.com
