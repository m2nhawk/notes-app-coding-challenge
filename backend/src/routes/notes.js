const express = require('express');
const router = express.Router();

// Datenbankinstanz wird von außen übergeben
let db;

const initRouter = (database) => {
  db = database;
  return router;
};

// GET / – Alle Notizen zurückgeben, sortiert nach Erstellungsdatum (neueste zuerst)
router.get('/', (req, res) => {
  const notes = db.prepare('SELECT * FROM notes ORDER BY created_at DESC').all();
  res.json(notes);
});

// POST / – Neue Notiz anlegen
router.post('/', (req, res) => {
  const { title, content } = req.body;

  // Titel ist Pflichtfeld
  if (!title) {
    return res.status(400).json({ error: 'Titel ist erforderlich' });
  }

  // Notiz in die Datenbank einfügen
  const result = db.prepare('INSERT INTO notes (title, content) VALUES (?, ?)').run(title, content || null);

  // Neu erstellte Notiz aus der DB lesen und zurückgeben
  const newNote = db.prepare('SELECT * FROM notes WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(newNote);
});

// DELETE /:id – Notiz löschen
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  // Notiz aus der Datenbank löschen
  const result = db.prepare('DELETE FROM notes WHERE id = ?').run(id);

  // Prüfen ob die Notiz gefunden und gelöscht wurde
  if (result.changes === 0) {
    return res.status(404).json({ error: 'Notiz nicht gefunden' });
  }

  res.json({ message: 'Notiz gelöscht' });
});

module.exports = initRouter;
