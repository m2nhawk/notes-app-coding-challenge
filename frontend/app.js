// API-Basis-URL
const API_URL = 'http://localhost:3001/api/notes';

// Alle geladenen Notizen (für die Filterung)
let allNotes = [];

// Notizen vom Server laden und anzeigen
async function loadNotes() {
  const response = await fetch(API_URL);
  allNotes = await response.json();
  renderNotes(allNotes);
}

// Notizen im DOM anzeigen
function renderNotes(notes) {
  const list = document.getElementById('notes-list');
  list.innerHTML = '';

  if (notes.length === 0) {
    list.innerHTML = '<p class="empty-hint">Keine Notizen gefunden.</p>';
    return;
  }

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

// Notizen nach Suchbegriff filtern (Titel und Inhalt)
function filterNotes(query) {
  const q = query.toLowerCase();
  const filtered = allNotes.filter(note =>
    note.title.toLowerCase().includes(q) ||
    (note.content && note.content.toLowerCase().includes(q))
  );
  renderNotes(filtered);
}

// UX-Feedback anzeigen (Erfolgsmeldung oder Fehlermeldung)
function showFeedback(message, type = 'success') {
  const feedback = document.getElementById('feedback');
  feedback.textContent = message;
  feedback.className = `feedback ${type}`;
  // Meldung nach 3 Sekunden automatisch ausblenden
  setTimeout(() => {
    feedback.className = 'feedback hidden';
  }, 3000);
}

// Neue Notiz anlegen (POST /api/notes)
async function createNote(title, content) {
  // Validierung: Titel darf nicht leer sein
  if (!title) {
    showFeedback('Bitte einen Titel eingeben.', 'error');
    return;
  }

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content })
  });

  if (response.ok) {
    showFeedback('Notiz erfolgreich gespeichert! ✅');
    loadNotes();
  } else {
    showFeedback('Fehler beim Speichern der Notiz.', 'error');
  }
}

// Notiz löschen (DELETE /api/notes/:id)
async function deleteNote(id) {
  const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });

  if (response.ok) {
    showFeedback('Notiz gelöscht.');
    loadNotes();
  } else {
    showFeedback('Fehler beim Löschen der Notiz.', 'error');
  }
}

// Event-Listener registrieren
document.addEventListener('DOMContentLoaded', () => {
  loadNotes();

  // Formular abschicken
  const form = document.getElementById('note-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value.trim();
    const content = document.getElementById('content').value.trim();
    createNote(title, content);
    form.reset();
  });

  // Suchfeld: Notizen live filtern
  const search = document.getElementById('search');
  search.addEventListener('input', () => {
    filterNotes(search.value.trim());
  });
});
