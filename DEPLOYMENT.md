# 🚀 DEPLOYMENT GUIDE - TEJAPRATAP'S QUIZ

## Quick Start Guide for GitHub + Render Deployment

### Step 1: Prepare Your Files

All your files are ready! You have:
- ✅ `index.html` - Frontend application
- ✅ `server.js` - Backend server
- ✅ `package.json` - Dependencies
- ✅ `.gitignore` - Git ignore rules
- ✅ `README.md` - Documentation

### Step 2: Create GitHub Repository

1. **Go to GitHub**
   - Visit https://github.com
   - Login to your account
   - Click the "+" icon in top-right corner
   - Select "New repository"

2. **Configure Repository**
   - Repository name: `tejapratap-quiz`
   - Description: "TEJAPRATAP'S QUIZ - Daily Learning Platform"
   - Set to "Public" (required for free Render deployment)
   - DO NOT check "Initialize with README" (we already have one)
   - Click "Create repository"

### Step 3: Upload Code to GitHub

**Option A: Using Git Command Line**

1. Open terminal in your project folder
2. Run these commands:

```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit - TEJAPRATAP'S QUIZ"

# Rename branch to main
git branch -M main

# Add remote repository (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/tejapratap-quiz.git

# Push to GitHub
git push -u origin main
```

**Option B: Using GitHub Desktop**

1. Download and install GitHub Desktop
2. Click "Add" → "Add Existing Repository"
3. Select your project folder
4. Click "Publish repository"
5. Name it `tejapratap-quiz`
6. Click "Publish Repository"

**Option C: Upload Files Directly**

1. On GitHub repository page, click "uploading an existing file"
2. Drag and drop all files
3. Add commit message: "Initial commit"
4. Click "Commit changes"

### Step 4: Deploy to Render

1. **Sign Up for Render**
   - Go to https://render.com
   - Click "Get Started for Free"
   - Sign up with GitHub account (recommended)

2. **Create New Web Service**
   - Click "New +" button in top-right
   - Select "Web Service"
   - Click "Connect account" to link GitHub
   - Find and select your `tejapratap-quiz` repository

3. **Configure Web Service**
   
   Fill in these details:
   - **Name**: `tejapratap-quiz` (or any name you prefer)
   - **Region**: Choose closest to your location
   - **Branch**: `main`
   - **Root Directory**: (leave empty)
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

4. **Advanced Settings** (expand this section)
   - Add environment variable (optional):
     - Key: `NODE_ENV`
     - Value: `production`

5. **Create Web Service**
   - Click "Create Web Service" button
   - Wait 2-5 minutes for deployment
   - You'll see build logs in real-time

### Step 5: Update API URL

After deployment, Render will provide a URL like:
`https://tejapratap-quiz.onrender.com`

1. **Update index.html**
   - Open `index.html` in your code editor
   - Find line ~350:
   ```javascript
   const API_URL = window.location.hostname === 'localhost' 
       ? 'http://localhost:3000' 
       : 'https://your-app-name.onrender.com';
   ```
   - Replace `your-app-name` with your actual Render app name
   - Example: `https://tejapratap-quiz.onrender.com`

2. **Push Update to GitHub**
   ```bash
   git add index.html
   git commit -m "Update API URL with Render endpoint"
   git push
   ```

3. **Render Auto-Deploys**
   - Render detects the push and automatically redeploys
   - Wait 1-2 minutes for redeployment

### Step 6: Test Your Application

1. **Visit Your App**
   - Go to: `https://YOUR-APP-NAME.onrender.com`
   - The login page should load

2. **Test Student Login**
   - Enter a test name
   - Enter a 10-digit phone number
   - Enter PIN in format: `23007-CS-001`
   - Click "Login as Student"

3. **Test Teacher Login**
   - Click "Are you TEJAPRATAP? Login here"
   - Enter password: `tejapratap123`
   - Click "Login as TEJAPRATAP"

4. **Post a Test Question**
   - In teacher dashboard, go to "Questions" tab
   - Enter a test question
   - Click "Post Question"

5. **Answer as Student**
   - Logout and login as student again
   - You should see the question
   - Submit an answer

6. **Check Teacher Dashboard**
   - Login as teacher
   - Go to "Questions" tab
   - You should see the student's answer with name, PIN, and phone

### Step 7: Important Post-Deployment Tasks

1. **Change Teacher Password**
   - Login as teacher
   - Click "Change Password"
   - Set a strong, secure password

2. **Share the URL**
   - Your app URL: `https://YOUR-APP-NAME.onrender.com`
   - Share with students
   - Provide them with PIN format instructions

3. **Monitor Usage**
   - Check Render dashboard for:
     - Server uptime
     - Error logs
     - Resource usage

### Common Issues & Solutions

**Issue 1: App shows "Service Unavailable"**
- Solution: Wait 2-3 minutes, free Render apps sleep after inactivity
- First request wakes it up (takes ~30 seconds)

**Issue 2: API calls fail**
- Solution: Check API_URL in index.html matches your Render URL
- Make sure there's no trailing slash

**Issue 3: Can't login as teacher**
- Solution: Default password is `tejapratap123`
- Check for typos

**Issue 4: Students can't see questions**
- Solution: Teacher must post a question first
- Check browser console for errors (F12)

**Issue 5: Media won't upload**
- Solution: File size limit is 50MB
- Try smaller files first
- Check file format (images: jpg, png; audio: mp3, wav)

### Free Tier Limitations

Render Free Tier includes:
- ✅ 750 hours/month (enough for 24/7)
- ✅ Sleeps after 15 min of inactivity
- ✅ Auto-wakes on request (30 sec delay)
- ✅ Custom domain support
- ⚠️ Data stored in memory (resets on restart)

**Important**: Free apps restart every 7 days. All questions, answers, and media will be lost. To prevent this:
- Upgrade to paid plan ($7/month) for persistent storage
- Add database integration (MongoDB Atlas free tier)

### Upgrading to Database (Optional)

To add persistent storage:

1. Create MongoDB Atlas account (free)
2. Get connection string
3. Add to Render environment variables
4. Update server.js to use MongoDB
5. Redeploy

### Custom Domain (Optional)

1. Buy a domain (e.g., from Namecheap, GoDaddy)
2. In Render dashboard:
   - Go to your service
   - Click "Settings"
   - Scroll to "Custom Domain"
   - Add your domain
   - Follow DNS configuration instructions

### Getting Help

If you encounter issues:

1. **Check Render Logs**
   - In Render dashboard → Your service → Logs
   - Look for error messages

2. **Check Browser Console**
   - Press F12 in browser
   - Go to Console tab
   - Look for red error messages

3. **Common Commands**
   ```bash
   # Check Git status
   git status
   
   # View commit history
   git log --oneline
   
   # Update from GitHub
   git pull
   
   # Force push (careful!)
   git push -f
   ```

### Success Checklist

- ✅ GitHub repository created
- ✅ Code pushed to GitHub
- ✅ Render web service created
- ✅ Build completed successfully
- ✅ App accessible at Render URL
- ✅ API_URL updated in index.html
- ✅ Student login works
- ✅ Teacher login works
- ✅ Questions can be posted
- ✅ Students can answer
- ✅ Teacher can see responses
- ✅ Media upload works
- ✅ Phone numbers are collected
- ✅ Teacher password changed

### Congratulations! 🎉

Your TEJAPRATAP'S QUIZ platform is now live and ready to use!

**Your Live URL**: `https://YOUR-APP-NAME.onrender.com`

Share this with your students and start learning together!

---

**Need Help?** Check the main README.md for more information.
