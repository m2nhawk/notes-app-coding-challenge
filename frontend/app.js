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
      <button class="delete-btn" data-id="${note.id}">Löschen</button>
    `;
    // Löschen-Button: Klick-Event registrieren
    el.querySelector('.delete-btn').addEventListener('click', () => deleteNote(note.id));
    list.appendChild(el);
  });
}

// Neue Notiz anlegen (POST /api/notes)
async function createNote(title, content) {
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content })
  });
  loadNotes();
}

// Notiz löschen (DELETE /api/notes/:id)
async function deleteNote(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  loadNotes();
}

// Formular abschicken
document.addEventListener('DOMContentLoaded', () => {
  loadNotes();

  const form = document.getElementById('note-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value.trim();
    const content = document.getElementById('content').value.trim();
    if (!title) return;
    createNote(title, content);
    form.reset();
  });
});
