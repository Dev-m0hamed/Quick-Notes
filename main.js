const themeToggleBtn = document.getElementById("themeToggleBtn");
const notesContainer = document.getElementById("notesContainer");
const form = document.getElementById("noteForm");
const dialog = document.getElementById("noteDialog");
const titleInput = document.getElementById("noteTitle");
const contentInput = document.getElementById("noteContent");

let notes = [];
let editingNoteId = null;

function loadNotes() {
  const savedNotes = localStorage.getItem("quickNotes");
  return savedNotes ? JSON.parse(savedNotes) : [];
}

function saveNote(event) {
  event.preventDefault();
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();
  if (editingNoteId) {
    const noteIndex = notes.findIndex((note) => note.id === editingNoteId);
    notes[noteIndex] = {
      ...notes[noteIndex],
      title: title,
      content: content,
    };
  } else {
    notes.unshift({
      id: generateId(),
      title: title,
      content: content,
    });
  }
  closeNoteDialog();
  saveNotes();
  renderNotes();
}

function generateId() {
  return Date.now().toString();
}

function saveNotes() {
  localStorage.setItem("quickNotes", JSON.stringify(notes));
}

function deleteNote(noteId) {
  notes = notes.filter((note) => note.id != noteId);
  saveNotes();
  renderNotes();
}

function renderNotes() {
  if (notes.length === 0) {
    notesContainer.innerHTML = `
  <div class="empty-state">
   <h2>No notes yet</h2>
   <p>Create your first note to get started!</p>
   <button class="add-note-btn" onclick="openNoteDialog()">
      <span class="text">+ Add Note</span>
      <span class="material-symbols-rounded edit-icon">edit_square</span>
    </button>
  </div>
  `;
    return;
  }
  notesContainer.innerHTML = notes
    .map(
      (note) => `
        <div class="note-card">
         <h3 class="note-title">${note.title}</h3>
         <p class="note-content">${note.content}</p>
         <div class="note-actions">
          <button class="edit-btn" onclick="openNoteDialog('${note.id}')" title="Edit Note">
           <span class="material-icons">edit</span>
          </button>
          <button class="delete-btn" onclick="deleteNote('${note.id}')" title="Delete Note">
           <span class="material-symbols-outlined"> close </span>
          </button>
         </div>
        </div>
        `
    )
    .join("");
}

function openNoteDialog(noteId = null) {
  if (noteId) {
    const noteToEdit = notes.find((note) => note.id === noteId);
    editingNoteId = noteId;
    document.getElementById("dialogTitle").textContent = "Edit Note";
    titleInput.value = noteToEdit.title;
    contentInput.value = noteToEdit.content;
  } else {
    editingNoteId = null;
    document.getElementById("dialogTitle").textContent = "Add New Note";
    titleInput.value = "";
    contentInput.value = "";
  }
  dialog.showModal();
  titleInput.focus();
}

function closeNoteDialog() {
  dialog.close();
}

function toggleTheme() {
  const isDark = document.body.classList.toggle("dark-theme");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggleBtn.textContent = isDark ? "☀️" : "🌙";
}

function applyStoredTheme() {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-theme");
    themeToggleBtn.textContent = "☀️";
  }
}

document.addEventListener("DOMContentLoaded", function () {
  applyStoredTheme();
  notes = loadNotes();
  renderNotes();
  form.addEventListener("submit", saveNote);
  themeToggleBtn.addEventListener("click", toggleTheme);
  dialog.addEventListener("click", function (event) {
    if (event.target === this) closeNoteDialog();
  });
});
