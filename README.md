# 📝 Notes App – Coding Challenge

Willkommen und schön, dass du dabei bist! 🎉

Diese kleine Aufgabe soll dir einen Einblick geben, wie wir hier arbeiten – und dir die Möglichkeit geben, zu zeigen, wie du an Probleme herangehst. Es geht nicht darum, alles perfekt zu lösen. Es ist völlig okay, wenn nicht alles fertig wird.

---

## 🗂 Projektstruktur

```
fullstack-coding-challenge/
├── backend/        → Node.js + Express + SQLite
└── frontend/       → HTML, CSS, Vanilla JavaScript
```

---

## 🚀 Setup & Start

**Backend starten:**
```bash
cd backend
npm install
node src/index.js
```
Der Server läuft dann auf **http://localhost:3001**

**Frontend öffnen:**
```
frontend/index.html einfach im Browser öffnen
```

---

## ✅ Was bereits fertig ist

- Datenbank mit Tabelle `notes` wird automatisch erstellt
- `GET /api/notes` – Notizen laden
- Frontend zeigt vorhandene Notizen an

---

## 🛠 Deine Aufgaben

### Grundfunktionalität
- [ ] **Neue Notiz anlegen**
  - Backend: `POST /api/notes` (Titel + Inhalt entgegennehmen, in DB speichern)
  - Frontend: Formular abschicken und Liste aktualisieren
- [ ] **Notiz löschen**
  - Backend: `DELETE /api/notes/:id`
  - Frontend: Löschen-Button bei jeder Notiz

### Optional (wenn noch Zeit ist)
- [ ] Notizen filtern / suchen
- [ ] Einfache Validierung (z. B. leerer Titel)
- [ ] Kleines UX-Feedback (z. B. Erfolgsmeldung nach dem Speichern)

---

## 💬 Wichtige Hinweise

- Fragen sind willkommen - frag jederzeit, wenn etwas unklar ist.
- Es ist kein Problem, wenn du nicht alles schaffst - Qualität vor Quantität.
- Du darfst alles nutzen, was dir helfen kann - wichtig ist aber, dass du verstehst, was du tust und es erklären kannst.
- Viel Spaß! 🙌
# notes-app-coding-challenge
