# TourApp - Vercel Deployment Guide

## Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **MongoDB Atlas Account**: Sign up at [mongodb.com/atlas](https://mongodb.com/atlas)
3. **GitHub Account**: For code repository hosting

## Step 1: Set up MongoDB Atlas

### 1.1 Create MongoDB Atlas Cluster
1. Go to [MongoDB Atlas](https://mongodb.com/atlas)
2. Sign up or log in
3. Click "Create a new cluster"
4. Choose the free tier (M0 Sandbox)
5. Select a region close to your users
6. Name your cluster (e.g., "tourapp-cluster")
7. Click "Create Cluster"

### 1.2 Configure Database Access
1. Go to "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Create a username and password (save these!)
4. Set privileges to "Read and write to any database"
5. Click "Add User"

### 1.3 Configure Network Access
1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
4. Click "Confirm"

### 1.4 Get Connection String
1. Go to "Clusters" in the left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string
5. Replace `<password>` with your database user password
6. Replace `<dbname>` with `tourapp`

Example connection string:
```
mongodb+srv://username:password@cluster0.mongodb.net/tourapp?retryWrites=true&w=majority
```

## Step 2: Deploy to Vercel

### 2.1 Push Code to GitHub
```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit: TourApp with all features"

# Create GitHub repository and push
git remote add origin https://github.com/yourusername/tourapp.git
git branch -M main
git push -u origin main
```

### 2.2 Deploy from Vercel Dashboard
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your GitHub repository
4. Vercel will automatically detect it's a Next.js project
5. Configure environment variables (see Step 3)
6. Click "Deploy"

### 2.3 Deploy using Vercel CLI (Alternative)
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy from project directory
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - What's your project's name? tourapp
# - In which directory is your code located? ./
```

## Step 3: Configure Environment Variables

In Vercel Dashboard, go to your project → Settings → Environment Variables:

### Required Variables:
```
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/tourapp?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-here-change-in-production
NEXTAUTH_URL=https://your-app-name.vercel.app
NEXTAUTH_SECRET=your-nextauth-secret-key
```

### Optional Variables:
```
GOOGLE_MAPS_API_KEY=your-google-maps-api-key
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

## Step 4: Verify Deployment

1. **Check Build Logs**: Go to Vercel Dashboard → Deployments → View Function Logs
2. **Test the Application**: Visit your deployed URL
3. **Test API Endpoints**:
   - `https://your-app.vercel.app/api/hotels`
   - `https://your-app.vercel.app/api/cabs`
   - `https://your-app.vercel.app/api/maps/geocode`

## Step 5: Set up Custom Domain (Optional)

1. Go to Vercel Dashboard → Project → Settings → Domains
2. Add your custom domain
3. Configure DNS records as instructed
4. Wait for SSL certificate to be issued

## Step 6: Monitor and Maintain

### 6.1 Vercel Analytics
- Enable Vercel Analytics in your project settings
- Monitor performance and user behavior

### 6.2 MongoDB Atlas Monitoring
- Monitor database performance in Atlas dashboard
- Set up alerts for unusual activity
- Monitor storage usage

### 6.3 Error Monitoring
Consider adding error monitoring services:
- Sentry
- LogRocket
- Bugsnag

## Troubleshooting

### Common Issues:

#### 1. Build Failures
```bash
# Check build logs in Vercel dashboard
# Common fixes:
npm install
npm run build
```

#### 2. Database Connection Issues
- Verify MongoDB Atlas IP whitelist includes Vercel IPs
- Check connection string format
- Ensure database user has correct permissions

#### 3. Environment Variables Not Working
- Verify variable names match exactly
- Check for typos in values
- Redeploy after adding new variables

#### 4. API Routes Not Working
- Check function logs in Vercel dashboard
- Verify API route file structure
- Check for TypeScript compilation errors

### Performance Optimization:

#### 1. Enable Vercel Edge Functions
```javascript
// For API routes that don't need Node.js features
export const config = {
  runtime: 'edge',
}
```

#### 2. Optimize Images
- Use Next.js Image component
- Enable Vercel Image Optimization
- Use WebP format when possible

#### 3. Database Optimization
- Add database indexes
- Use connection pooling
- Implement caching strategies

## Production Checklist

- [ ] Environment variables configured
- [ ] MongoDB Atlas cluster running
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate active
- [ ] Error monitoring set up
- [ ] Analytics enabled
- [ ] Performance monitoring active
- [ ] Backup strategy implemented
- [ ] Security headers configured
- [ ] Rate limiting implemented

## Security Considerations

1. **Environment Variables**: Never commit sensitive data to git
2. **Database Security**: Use strong passwords and IP whitelisting
3. **API Security**: Implement rate limiting and input validation
4. **HTTPS**: Always use HTTPS in production
5. **CORS**: Configure CORS properly for API endpoints

## Scaling Considerations

1. **Database**: Upgrade MongoDB Atlas plan as needed
2. **CDN**: Vercel automatically provides global CDN
3. **Functions**: Monitor function execution limits
4. **Bandwidth**: Monitor Vercel bandwidth usage

## Support

- **Vercel Documentation**: [vercel.com/docs](https://vercel.com/docs)
- **MongoDB Atlas Documentation**: [docs.atlas.mongodb.com](https://docs.atlas.mongodb.com)
- **Next.js Documentation**: [nextjs.org/docs](https://nextjs.org/docs)

## Cost Estimation

### Vercel (Free Tier):
- 100GB bandwidth/month
- 100GB-hours function execution
- Unlimited static deployments
- Custom domains

### MongoDB Atlas (Free Tier):
- 512MB storage
- Shared clusters
- Basic monitoring

### Total Monthly Cost: $0 (for small to medium applications)

---

Your TourApp is now ready for production! 🚀
