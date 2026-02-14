# TEJAPRATAP'S QUIZ

**Learn something new every day!**

A dynamic quiz platform where teachers can post daily questions and students can answer them. Supports text, image, and audio uploads.

## Features

### For Students:
- 📝 View and answer daily questions
- 🎵 Access media files (images/audio) shared by TEJAPRATAP
- ✅ Track your submitted answers
- 📱 Secure login with PIN format

### For Teachers (TEJAPRATAP):
- 📋 Post daily questions
- 📊 View all student responses with names, PINs, and phone numbers
- 🎵 Upload media files (images/audio) with opinions
- 📞 Access student contact information
- 🔐 Secure password-protected dashboard

## Tech Stack

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js, Express.js
- **Database**: In-memory (can be upgraded to MongoDB/PostgreSQL)

## Installation

### Local Development

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/tejapratap-quiz.git
cd tejapratap-quiz
```

2. Install dependencies:
```bash
npm install
```

3. Run the server:
```bash
npm start
```

4. Open your browser and visit:
- API: `http://localhost:3000`
- Web App: `http://localhost:3000/app`

### Development Mode (with auto-reload)
```bash
npm run dev
```

## Deployment

### Deploy to Render

1. **Create a GitHub Repository**
   - Go to [GitHub](https://github.com) and create a new repository
   - Name it `tejapratap-quiz` or any name you prefer
   - Don't initialize with README (we already have one)

2. **Push Your Code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - TEJAPRATAP'S QUIZ"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/tejapratap-quiz.git
   git push -u origin main
   ```

3. **Deploy on Render**
   - Go to [Render.com](https://render.com) and sign up/login
   - Click "New +" → "Web Service"
   - Connect your GitHub account and select your repository
   - Configure:
     - **Name**: `tejapratap-quiz` (or your preferred name)
     - **Environment**: `Node`
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
     - **Plan**: Free
   - Click "Create Web Service"

4. **Update API URL in Frontend**
   - After deployment, Render will give you a URL like: `https://tejapratap-quiz.onrender.com`
   - Open `index.html` and update line 350:
   ```javascript
   const API_URL = window.location.hostname === 'localhost' 
       ? 'http://localhost:3000' 
       : 'https://YOUR-APP-NAME.onrender.com'; // Replace with your Render URL
   ```
   - Commit and push the changes:
   ```bash
   git add index.html
   git commit -m "Update API URL"
   git push
   ```

5. **Access Your App**
   - Your app will be live at: `https://YOUR-APP-NAME.onrender.com`
   - Default teacher password: `tejapratap123`

### Deploy to Other Platforms

#### Heroku
```bash
heroku create tejapratap-quiz
git push heroku main
```

#### Railway
- Connect your GitHub repo
- Railway will auto-detect and deploy

## API Endpoints

### Questions
- `GET /questions` - Get all questions
- `POST /questions` - Post new question
- `GET /questions/:id` - Get specific question

### Answers
- `GET /answers` - Get all answers
- `POST /answers` - Submit answer
- `GET /answers/question/:questionId` - Get answers for a question

### Media
- `GET /media` - Get all media files
- `POST /media` - Upload media
- `GET /media/latest` - Get latest media

### Student Phones
- `GET /phones` - Get all student phone numbers
- `POST /phones` - Register phone number

### Stats
- `GET /stats` - Get platform statistics

## Usage

### Student Login
1. Open the app
2. Enter your name
3. Enter your 10-digit phone number
4. Enter your PIN in format: `YYYYY-BB-XXX`
   - Example: `23007-CS-001`
5. Click "Login as Student"

### Teacher Login
1. Click "Login here" under "Are you TEJAPRATAP?"
2. Enter password (default: `tejapratap123`)
3. Click "Login as TEJAPRATAP"

### Posting Questions (Teacher)
1. Login as TEJAPRATAP
2. Go to "Questions" tab
3. Enter today's question
4. Optionally enter yesterday's answer
5. Click "Post Question"

### Uploading Media (Teacher)
1. Login as TEJAPRATAP
2. Go to "Media Files" tab
3. Choose an image or audio file
4. Write your opinion about the media
5. Click "Upload Media"

### Viewing Student Responses (Teacher)
1. Login as TEJAPRATAP
2. Go to "Questions" tab
3. Scroll down to see all student responses with:
   - Student name
   - PIN
   - Phone number
   - Answer text
   - Submission time

## Security Features

- Password-protected teacher dashboard
- PIN-based student authentication
- Phone number verification
- Secure API endpoints

## Default Credentials

- **Teacher Password**: `tejapratap123`
- Change this immediately after deployment!

## Future Enhancements

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Email notifications
- [ ] Answer analytics
- [ ] Student leaderboard
- [ ] Multiple quiz categories
- [ ] Export data to Excel/PDF

## Support

For issues or questions, please contact the administrator.

## License

ISC License

---

**Made with ❤️ by TEJAPRATAP**
