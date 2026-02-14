const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();

app.use(cors());
app.use(express.json({ limit: '50mb' })); // Increased limit for media uploads
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// In-memory storage (in production, use a database)
let questions = [];
let studentAnswers = [];
let mediaFiles = [];
let studentPhones = {};

// ============ QUESTIONS ENDPOINTS ============

// Get all questions
app.get("/questions", (req, res) => {
    res.json(questions);
});

// Post a new question
app.post("/questions", (req, res) => {
    const { question, answer } = req.body;
    
    if (!question) {
        return res.status(400).json({ error: "Question is required" });
    }
    
    // If answer is provided, update the last question's answer
    if (answer && questions.length > 0) {
        questions[questions.length - 1].answer = answer;
    }
    
    // Add new question
    const newQuestion = {
        id: Date.now(),
        question,
        answer: null,
        date: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
    };
    
    questions.push(newQuestion);
    
    res.json({ 
        success: true, 
        message: "Question posted successfully",
        question: newQuestion
    });
});

// Get a specific question by ID
app.get("/questions/:id", (req, res) => {
    const question = questions.find(q => q.id === parseInt(req.params.id));
    if (question) {
        res.json(question);
    } else {
        res.status(404).json({ error: "Question not found" });
    }
});

// Update a question's answer
app.put("/questions/:id/answer", (req, res) => {
    const { answer } = req.body;
    const question = questions.find(q => q.id === parseInt(req.params.id));
    
    if (question) {
        question.answer = answer;
        res.json({ success: true, question });
    } else {
        res.status(404).json({ error: "Question not found" });
    }
});

// Delete all questions (admin only - use with caution)
app.delete("/questions/reset", (req, res) => {
    questions = [];
    res.json({ success: true, message: "All questions deleted" });
});

// ============ STUDENT ANSWERS ENDPOINTS ============

// Get all student answers
app.get("/answers", (req, res) => {
    res.json(studentAnswers);
});

// Get answers for a specific question
app.get("/answers/question/:questionId", (req, res) => {
    const answers = studentAnswers.filter(a => a.questionId === parseInt(req.params.questionId));
    res.json(answers);
});

// Submit a student answer
app.post("/answers", (req, res) => {
    const { questionId, studentPin, studentName, answer } = req.body;
    
    if (!questionId || !studentPin || !studentName || !answer) {
        return res.status(400).json({ error: "All fields are required" });
    }
    
    // Check if student already answered this question
    const existingAnswer = studentAnswers.find(
        a => a.questionId === questionId && a.studentPin === studentPin
    );
    
    if (existingAnswer) {
        return res.status(400).json({ 
            error: "You have already answered this question" 
        });
    }
    
    const newAnswer = {
        id: Date.now(),
        questionId,
        studentPin,
        studentName,
        answer,
        date: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
    };
    
    studentAnswers.push(newAnswer);
    
    res.json({ 
        success: true, 
        message: "Answer submitted successfully",
        answer: newAnswer
    });
});

// ============ MEDIA FILES ENDPOINTS ============

// Get all media files
app.get("/media", (req, res) => {
    res.json(mediaFiles);
});

// Upload media file (with opinion)
app.post("/media", (req, res) => {
    const { type, data, fileName, opinion } = req.body;
    
    if (!type || !data || !fileName || !opinion) {
        return res.status(400).json({ error: "All fields are required" });
    }
    
    const newMedia = {
        id: Date.now(),
        type,
        data,
        fileName,
        opinion,
        date: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
    };
    
    mediaFiles.push(newMedia);
    
    res.json({ 
        success: true, 
        message: "Media uploaded successfully",
        media: newMedia
    });
});

// Get latest media file
app.get("/media/latest", (req, res) => {
    if (mediaFiles.length > 0) {
        res.json(mediaFiles[mediaFiles.length - 1]);
    } else {
        res.status(404).json({ error: "No media files found" });
    }
});

// Delete a media file
app.delete("/media/:id", (req, res) => {
    const mediaIndex = mediaFiles.findIndex(m => m.id === parseInt(req.params.id));
    
    if (mediaIndex !== -1) {
        mediaFiles.splice(mediaIndex, 1);
        res.json({ success: true, message: "Media deleted successfully" });
    } else {
        res.status(404).json({ error: "Media not found" });
    }
});

// ============ STUDENT PHONES ENDPOINTS ============

// Get all student phone numbers
app.get("/phones", (req, res) => {
    res.json(studentPhones);
});

// Register/Update student phone
app.post("/phones", (req, res) => {
    const { pin, name, phone } = req.body;
    
    if (!pin || !name || !phone) {
        return res.status(400).json({ error: "All fields are required" });
    }
    
    studentPhones[pin] = {
        name,
        phone,
        lastLogin: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
    };
    
    res.json({ 
        success: true, 
        message: "Phone registered successfully" 
    });
});

// ============ STATISTICS ENDPOINTS ============

// Get statistics
app.get("/stats", (req, res) => {
    const stats = {
        totalQuestions: questions.length,
        totalAnswers: studentAnswers.length,
        totalMedia: mediaFiles.length,
        totalStudents: Object.keys(studentPhones).length,
        uniqueStudents: [...new Set(studentAnswers.map(a => a.studentPin))].length,
        latestQuestionDate: questions.length > 0 ? questions[questions.length - 1].date : null,
        latestMediaDate: mediaFiles.length > 0 ? mediaFiles[mediaFiles.length - 1].date : null
    };
    
    res.json(stats);
});

// ============ ADMIN/RESET ENDPOINTS ============

// Reset all data (use with extreme caution!)
app.post("/admin/reset-all", (req, res) => {
    const { confirmPassword } = req.body;
    
    // Add a safety password check
    if (confirmPassword !== "RESET_ALL_DATA_TEJAPRATAP") {
        return res.status(403).json({ error: "Incorrect confirmation password" });
    }
    
    questions = [];
    studentAnswers = [];
    mediaFiles = [];
    studentPhones = {};
    
    res.json({ 
        success: true, 
        message: "All data has been reset" 
    });
});

// ============ HEALTH CHECK & INFO ============

// Root endpoint
app.get("/", (req, res) => {
    res.json({ 
        message: "TEJAPRATAP'S QUIZ API",
        status: "running",
        version: "2.0.0",
        description: "Learn something new every day!",
        endpoints: {
            questions: "/questions",
            answers: "/answers",
            media: "/media",
            phones: "/phones",
            stats: "/stats"
        }
    });
});

// Health check
app.get("/health", (req, res) => {
    res.json({ 
        status: "OK", 
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        memory: process.memoryUsage()
    });
});

// Serve index.html for the root path
app.get("/app", (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ 
        error: "Endpoint not found",
        message: "Please check the API documentation",
        requestedPath: req.path
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({ 
        error: "Internal server error",
        message: err.message 
    });
});

// ============ SERVER START ============

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════╗
║     TEJAPRATAP'S QUIZ SERVER              ║
║     Learn something new every day!        ║
║     Server running on port ${PORT}          ║
╚═══════════════════════════════════════════╝
    `);
    console.log(`\n📡 API URL: http://localhost:${PORT}`);
    console.log(`🌐 Web App: http://localhost:${PORT}/app`);
    console.log(`\n📊 Available Endpoints:`);
    console.log(`   GET  /questions - Get all questions`);
    console.log(`   POST /questions - Post new question`);
    console.log(`   GET  /answers - Get all answers`);
    console.log(`   POST /answers - Submit answer`);
    console.log(`   GET  /media - Get all media`);
    console.log(`   POST /media - Upload media`);
    console.log(`   GET  /phones - Get student phones`);
    console.log(`   POST /phones - Register phone`);
    console.log(`   GET  /stats - Get statistics`);
    console.log(`   GET  /health - Health check\n`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    app.close(() => {
        console.log('HTTP server closed');
    });
});
