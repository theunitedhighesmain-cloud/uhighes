// Ticket ID generator: TUH-YYYYMMDD-RAND
function generateTicket() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `TUH-${yyyy}${mm}${dd}-${rand}`;
}

// Alias for backward compatibility
function generateTicketID() {
  return generateTicket();
}

module.exports = { generateTicket, generateTicketID };
