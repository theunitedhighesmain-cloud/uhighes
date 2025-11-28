const path = require('path');
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const bodyParser = require('body-parser');
const morgan = require('morgan');

const APP_ROOT = path.join(__dirname, '..');
const DB_FILE = path.join(__dirname, 'data.sqlite');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(bodyParser.json({ limit: '5mb' }));
app.use(morgan('dev'));

// Serve static frontend files (project root)
app.use(express.static(APP_ROOT));

// Initialize SQLite DB
const db = new sqlite3.Database(DB_FILE, (err) => {
  if (err) console.error('DB open error', err);
  else console.log('Connected to SQLite DB at', DB_FILE);
});

// Create tables
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS complaints (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ticket TEXT UNIQUE,
    name TEXT,
    email TEXT,
    phone TEXT,
    category TEXT,
    description TEXT,
    status TEXT DEFAULT 'New',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    message TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS callbacks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    phone TEXT,
    note TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});

function generateTicketID(){
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth()+1).padStart(2,'0');
  const dd = String(now.getDate()).padStart(2,'0');
  const rand = Math.floor(1000 + Math.random()*9000);
  return `TUH-${yyyy}${mm}${dd}-${rand}`;
}

// APIs
app.post('/api/complaints', (req, res) => {
  const { name, email, phone, category, description } = req.body || {};
  if(!name || !email || !category || !description) return res.status(400).json({ error: 'Missing required fields' });
  const ticket = generateTicketID();
  const stmt = db.prepare(`INSERT INTO complaints (ticket,name,email,phone,category,description,status) VALUES (?,?,?,?,?,?,?)`);
  stmt.run(ticket, name, email, phone || '', category, description, 'New', function(err){
    if(err) return res.status(500).json({ error: 'DB insert error' });
    const id = this.lastID;
    const payload = { id, ticket, name, email, phone, category, description, status: 'New', created_at: new Date().toISOString() };
    // Broadcast new ticket event
    io.emit('ticket_created', payload);
    return res.status(201).json(payload);
  });
  stmt.finalize();
});

app.get('/api/complaints/:ticket', (req, res) => {
  const ticket = req.params.ticket;
  db.get(`SELECT * FROM complaints WHERE ticket = ?`, [ticket], (err,row) => {
    if(err) return res.status(500).json({ error: 'DB error' });
    if(!row) return res.status(404).json({ error: 'Not found' });
    return res.json(row);
  });
});

app.get('/api/complaints', (req, res) => {
  const status = req.query.status;
  const q = status ? `SELECT * FROM complaints WHERE status = ? ORDER BY created_at DESC` : `SELECT * FROM complaints ORDER BY created_at DESC`;
  const params = status ? [status] : [];
  db.all(q, params, (err, rows) => {
    if(err) return res.status(500).json({ error: 'DB error' });
    return res.json(rows);
  });
});

app.post('/api/feedback', (req,res) => {
  const { name, email, message } = req.body || {};
  if(!message) return res.status(400).json({ error: 'Message required' });
  const stmt = db.prepare(`INSERT INTO feedback (name,email,message) VALUES (?,?,?)`);
  stmt.run(name||'', email||'', message, function(err){
    if(err) return res.status(500).json({ error: 'DB insert error' });
    res.status(201).json({ id: this.lastID });
  });
});

app.post('/api/callback', (req,res) => {
  const { name, phone, note } = req.body || {};
  if(!phone) return res.status(400).json({ error: 'Phone required' });
  const stmt = db.prepare(`INSERT INTO callbacks (name,phone,note) VALUES (?,?,?)`);
  stmt.run(name||'', phone, note||'', function(err){
    if(err) return res.status(500).json({ error: 'DB insert error' });
    res.status(201).json({ id: this.lastID });
  });
});

// Admin route to update ticket status (insecure — add auth in production)
app.post('/api/complaints/:ticket/status', (req,res) => {
  const ticket = req.params.ticket;
  const { status } = req.body || {};
  if(!status) return res.status(400).json({ error: 'Status required' });
  db.run(`UPDATE complaints SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE ticket = ?`, [status, ticket], function(err){
    if(err) return res.status(500).json({ error: 'DB update error' });
    io.emit('ticket_updated', { ticket, status });
    return res.json({ ticket, status });
  });
});

// Socket.IO
io.on('connection', (socket) => {
  console.log('Socket connected', socket.id);
  socket.on('subscribe_ticket', (ticket) => {
    // join a room for that ticket
    socket.join(ticket);
  });
  socket.on('unsubscribe_ticket', (ticket) => {
    socket.leave(ticket);
  });
});

// Broadcast to specific ticket rooms when updated
// Wrap io.emit to also send to rooms if needed in future

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Support portal backend running on port ${PORT}`);
});
