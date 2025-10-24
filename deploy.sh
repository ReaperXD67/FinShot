#!/bin/bash

# FinShot Deployment Script
echo "🚀 Starting FinShot Deployment Process..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Please run this script from the FinShot root directory"
    exit 1
fi

echo "📋 Deployment Checklist:"
echo "1. ✅ MongoDB Atlas database set up"
echo "2. ✅ Railway account created"
echo "3. ✅ Vercel account created"
echo "4. ✅ Cloudinary account created (optional)"
echo "5. ✅ Resend account created (optional)"
echo "6. ✅ Google Gemini API key obtained (optional)"

echo ""
echo "🔧 Next Steps:"
echo "1. Push your code to GitHub"
echo "2. Deploy backend to Railway:"
echo "   - Go to railway.app"
echo "   - Connect your GitHub repo"
echo "   - Set root directory to 'backend'"
echo "   - Add environment variables (see DEPLOYMENT_GUIDE.md)"
echo ""
echo "3. Deploy frontend to Vercel:"
echo "   - Go to vercel.com"
echo "   - Connect your GitHub repo"
echo "   - Set root directory to 'client'"
echo "   - Add environment variables (see DEPLOYMENT_GUIDE.md)"
echo ""
echo "4. Update CORS and API URLs:"
echo "   - Update FRONTEND_ORIGIN in Railway with your Vercel URL"
echo "   - Update VITE_API_URL in Vercel with your Railway URL"
echo ""
echo "📖 For detailed instructions, see DEPLOYMENT_GUIDE.md"
echo ""
echo "🎉 Happy Deploying!"
