const express = require('express');
const router = express.Router();

// Datenbankinstanz wird von außen übergeben
let db;

const initRouter = (database) => {
  db = database;
  return router;
};

// GET – Alle Notizen zurückgeben, sortiert nach Erstellungsdatum (neueste zuerst)
router.get('/', (req, res) => {
  const notes = db.prepare('SELECT * FROM notes ORDER BY created_at DESC').all();
  res.json(notes);
});

// TODO: POST – Neue Notiz anlegen
// - Titel und Inhalt aus dem Request-Body lesen (req.body.title, req.body.content)
// - Notiz in die Datenbank einfügen
// - Neu erstellte Notiz als JSON zurückgeben (Status 201)

// TODO: DELETE /:id – Notiz löschen
// - ID aus der URL lesen (req.params.id)
// - Notiz aus der Datenbank löschen
// - Erfolgsmeldung zurückgeben

module.exports = initRouter;
