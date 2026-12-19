const titleInput = document.getElementById("titleInput");
const contentInput = document.getElementById("contentInput");
const saveBtn = document.getElementById("saveBtn");
const searchInput = document.getElementById("searchInput");
const notesList = document.getElementById("notesList");

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editId = null;

function saveToStorage() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes() {
  const query = searchInput.value.toLowerCase();
  const filtered = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(query) ||
      n.content.toLowerCase().includes(query)
  );

  notesList.innerHTML = "";

  if (filtered.length === 0) {
    notesList.innerHTML = '<p class="empty">No notes found.</p>';
    return;
  }

  filtered.forEach((note) => {
    const div = document.createElement("div");
    div.className = "note";

    const title = document.createElement("h3");
    title.textContent = note.title;

    const date = document.createElement("small");
    date.textContent = note.date;

    const content = document.createElement("p");
    content.textContent = note.content;

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit";
    editBtn.addEventListener("click", () => startEdit(note.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";
    deleteBtn.addEventListener("click", () => deleteNote(note.id));

    div.append(title, date, content, editBtn, deleteBtn);
    notesList.appendChild(div);
  });
}

function saveNote() {
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (!title && !content) return;

  if (editId !== null) {
    const note = notes.find((n) => n.id === editId);
    note.title = title || "Untitled";
    note.content = content;
    editId = null;
    saveBtn.textContent = "Add Note";
  } else {
    notes.unshift({
      id: Date.now(),
      title: title || "Untitled",
      content: content,
      date: new Date().toLocaleString()
    });
  }

  titleInput.value = "";
  contentInput.value = "";
  saveToStorage();
  renderNotes();
}

function startEdit(id) {
  const note = notes.find((n) => n.id === id);
  titleInput.value = note.title;
  contentInput.value = note.content;
  editId = id;
  saveBtn.textContent = "Update Note";
  titleInput.focus();
}

function deleteNote(id) {
  notes = notes.filter((n) => n.id !== id);
  if (editId === id) {
    editId = null;
    saveBtn.textContent = "Add Note";
    titleInput.value = "";
    contentInput.value = "";
  }
  saveToStorage();
  renderNotes();
}

saveBtn.addEventListener("click", saveNote);
searchInput.addEventListener("input", renderNotes);

renderNotes();
