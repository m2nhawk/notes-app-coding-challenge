const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');
const path = require('path');

// Express-App initialisieren
const app = express();
const PORT = 3001;

// Middleware: CORS und JSON-Body-Parsing aktivieren
app.use(cors());
app.use(express.json());

// Datenbankverbindung herstellen (Datei liegt im backend-Ordner)
const db = new Database(path.join(__dirname, '..', 'notes.db'));

// Tabelle erstellen, falls sie noch nicht existiert
db.exec(`
  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Notes Router einbinden
const notesRouter = require('./routes/notes')(db);
app.use('/api/notes', notesRouter);

// Server starten
app.listen(PORT, () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
});
