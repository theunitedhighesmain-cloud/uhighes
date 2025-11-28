/**
 * Express server bootstrap for THE UNITED HIGHES (Prisma + SQLite)
 * - Demonstration starter code
 * - Run `npm install` then `npx prisma migrate dev --name init` to create DB
 */
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const rateLimit = require('express-rate-limit');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(bodyParser.json());

// Basic rate limiter
const limiter = rateLimit({ windowMs: 60*1000, max: 120 });
app.use(limiter);

// Utility: ticket generator
const { generateTicketID } = require('./utils/ticket');

// Routes
const complaintsRouter = require('./routes/complaints');
app.use('/api/complaints', complaintsRouter);

app.get('/', (req,res)=> res.json({ ok:true, message:'THE UNITED HIGHES backend (Prisma demo)'}));

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=>{
  console.log('Backend (Prisma) running on port', PORT);
});

process.on('SIGINT', async () => { await prisma.$disconnect(); process.exit(0); });
