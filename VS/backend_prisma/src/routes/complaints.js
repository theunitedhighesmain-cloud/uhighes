const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { generateTicket } = require('../utils/ticket');
const router = express.Router();
const prisma = new PrismaClient();

// POST /api/complaints - File a complaint
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, category, description, attachment } = req.body;

    // Validation
    if (!name || !email || !category || !description) {
      return res.status(400).json({
        status: 'error',
        message: 'Missing required fields: name, email, category, description'
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid email format'
      });
    }

    const ticket = generateTicket();

    const complaint = await prisma.complaint.create({
      data: {
        ticket,
        name: name.trim(),
        email: email.trim(),
        phone: phone?.trim() || null,
        category: category.trim(),
        description: description.trim(),
        attachment: attachment || null,
        status: 'open'
      }
    });

    res.status(201).json({
      status: 'success',
      message: 'Complaint filed successfully',
      data: {
        id: complaint.id,
        ticket: complaint.ticket,
        status: complaint.status,
        created_at: complaint.created_at
      }
    });
  } catch (err) {
    console.error('POST /api/complaints error:', err);
    res.status(500).json({
      status: 'error',
      message: 'Failed to file complaint'
    });
  }
});

// GET /api/complaints/:ticket - Get complaint by ticket
router.get('/:ticket', async (req, res) => {
  try {
    const { ticket } = req.params;

    const complaint = await prisma.complaint.findUnique({
      where: { ticket }
    });

    if (!complaint) {
      return res.status(404).json({
        status: 'error',
        message: 'Complaint not found'
      });
    }

    res.json({
      status: 'success',
      data: complaint
    });
  } catch (err) {
    console.error('GET /api/complaints/:ticket error:', err);
    res.status(500).json({
      status: 'error',
      message: 'Failed to retrieve complaint'
    });
  }
});

// GET /api/complaints - List all complaints (admin)
router.get('/', async (req, res) => {
  try {
    const complaints = await prisma.complaint.findMany({
      orderBy: { created_at: 'desc' },
      take: 50
    });

    res.json({
      status: 'success',
      data: complaints,
      count: complaints.length
    });
  } catch (err) {
    console.error('GET /api/complaints error:', err);
    res.status(500).json({
      status: 'error',
      message: 'Failed to retrieve complaints'
    });
  }
});

// PATCH /api/complaints/:ticket - Update complaint status
router.patch('/:ticket', async (req, res) => {
  try {
    const { ticket } = req.params;
    const { status, notes } = req.body;

    if (!status) {
      return res.status(400).json({
        status: 'error',
        message: 'Status is required'
      });
    }

    const updated = await prisma.complaint.update({
      where: { ticket },
      data: {
        status,
        notes: notes || undefined
      }
    });

    res.json({
      status: 'success',
      message: 'Complaint updated',
      data: updated
    });
  } catch (err) {
    console.error('PATCH /api/complaints/:ticket error:', err);
    res.status(500).json({
      status: 'error',
      message: 'Failed to update complaint'
    });
  }
});

module.exports = router;
