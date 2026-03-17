// API-Basis-URL
const API_URL = 'http://localhost:3001/api/notes';

// Notizen vom Server laden und anzeigen
async function loadNotes() {
  const response = await fetch(API_URL);
  const notes = await response.json();
  renderNotes(notes);
}

// Notizen im DOM anzeigen
function renderNotes(notes) {
  const list = document.getElementById('notes-list');
  list.innerHTML = '';

  notes.forEach(note => {
    const el = document.createElement('div');
    el.innerHTML = `
      <h2>${note.title}</h2>
      <p>${note.content || ''}</p>
      <small>${new Date(note.created_at).toLocaleString('de-DE')}</small>
    `;
    list.appendChild(el);
  });
}

// TODO: Logik zum Anlegen einer neuen Notiz implementieren (POST /api/notes)

// TODO: Logik zum Löschen einer Notiz implementieren (DELETE /api/notes/:id)

// Beim Laden der Seite Notizen abrufen
document.addEventListener('DOMContentLoaded', loadNotes);
