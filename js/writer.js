class Writer {
    constructor() {
        this.notes = this.loadNotes();
        this.noteCounter = 0;
        this.initializeNotes();
        this.BackButton();
        this.startAutoSave();
    }

    initializeNotes() {
        const noteContainer = document.getElementById("noteContainer");
        const addButton = document.getElementById("addNoteBtn");

        if (this.notes.length > 0) {
            this.notes.forEach((note) => {
                this.createNoteElement(note.content, noteContainer, addButton);
            });
        }
    }

    startAutoSave() {
        setInterval(() => {
            this.saveCurrentNotes();
        }, 2000);
    }

    saveCurrentNotes() {
        const notesBoxs = document.querySelectorAll(".note");
        const notes = [];

        notesBoxs.forEach((noteEl, index) => {
            const content = noteEl.textContent.trim();
            if (content) {
                notes.push({
                    id: index + 1,
                    content: content,
                    timestamp: new Date().toISOString()
                });
            }
        });

        this.notes = notes;
        const notesInJSON = JSON.stringify(notes, null, 2);
        localStorage.setItem("notes", notesInJSON);

        const lastSavedDiv = document.getElementById("lastSaved");
        const now = new Date().toLocaleTimeString();
        lastSavedDiv.textContent = `updated at: ${now}`;
    }

  
    createNoteElement(content = "", noteContainer, addButton) {
        this.noteCounter++;

        const noteRow = document.createElement("div");
        noteRow.className = "noteRow";

        const noteElement = document.createElement("div");
        noteElement.className = "note";
        noteElement.id = `note${this.noteCounter}`;
        noteElement.contentEditable = "true";
        noteElement.textContent = content;

        const removeButton = document.createElement("button");
        removeButton.className = "noteBtn";
        removeButton.textContent = "remove";

        removeButton.addEventListener('click', () => {
            noteRow.remove();
            this.saveCurrentNotes();
        });

        noteRow.appendChild(noteElement);
        noteRow.appendChild(removeButton);

        noteContainer.insertBefore(noteRow, addButton);

        return noteElement;
    }

    addNoteBlock() {
        const noteContainer = document.getElementById("noteContainer");
        const addButton = document.getElementById("addNoteBtn");

        const noteElement = this.createNoteElement("", noteContainer, addButton);
        noteElement.focus();
    }

    loadNotes() {
        const savedNotes = localStorage.getItem('notes');
        return savedNotes ? JSON.parse(savedNotes) : [];
    }

    BackButton() {
        const goBack = document.getElementById("backButton");
        goBack.addEventListener("click", () => {
            window.location.href = "../index.html";
        });
    }
}

const writer = new Writer();

document.getElementById('addNoteBtn').addEventListener('click', () => {
    writer.addNoteBlock();
});