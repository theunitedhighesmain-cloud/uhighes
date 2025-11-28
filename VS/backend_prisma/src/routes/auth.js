const express = require('express');
const router = express.Router();

// Mock JWT auth routes (placeholder)
// In production, integrate with Sanctum or JWT libraries

// POST /api/auth/login - User login
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({
      status: 'error',
      message: 'Email and password required'
    });
  }

  // Mock token (replace with real JWT)
  const token = Buffer.from(`${email}:${Date.now()}`).toString('base64');

  res.json({
    status: 'success',
    message: 'Login successful',
    data: {
      token,
      expires_in: 86400
    }
  });
});

// POST /api/auth/logout - User logout
router.post('/logout', (req, res) => {
  res.json({
    status: 'success',
    message: 'Logged out successfully'
  });
});

// POST /api/auth/register - User registration (placeholder)
router.post('/register', (req, res) => {
  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({
      status: 'error',
      message: 'Email, password, and name required'
    });
  }

  res.status(201).json({
    status: 'success',
    message: 'Registration successful',
    data: {
      email,
      name
    }
  });
});

module.exports = router;
