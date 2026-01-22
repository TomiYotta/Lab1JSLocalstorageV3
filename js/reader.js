class Reader {
    constructor() {
        this.noteCounter = 0;
        this.loadAndDisplayNotes();
        this.BackButton();
        this.startAutoRefresh();
        this.setupStorageListener();
    }

    startAutoRefresh() {
        setInterval(() => {
            this.loadAndDisplayNotes();
        }, 2000);
    }

    setupStorageListener() {
        window.addEventListener('storage', (e) => {
            if (e.key === 'notes') {
                this.loadAndDisplayNotes();
            }
        });
    }

    loadAndDisplayNotes() {
        this.notes = this.loadNotes();
        this.displayNotes();
        this.displayLastSaved();
    }

    loadNotes() {
        const notesInJSON = localStorage.getItem("notes");
        return notesInJSON ? JSON.parse(notesInJSON) : [];
    }

    displayNotes() {
        const noteContainer = document.getElementById("noteContainer");
        const existingNotes = noteContainer.querySelectorAll('.note');
        
        // Update existing notes
        existingNotes.forEach((noteEl, index) => {
            if (this.notes[index]) {
                noteEl.textContent = this.notes[index].content;
            } else {
                // Remove extra notes if we have fewer saved notes
                noteEl.closest('.noteRow').remove();
            }
        });

        // Add new notes if we have more saved notes than existing elements
        if (this.notes.length > existingNotes.length) {
            for (let i = existingNotes.length; i < this.notes.length; i++) {
                this.createNoteElement(this.notes[i].content, noteContainer);
            }
        }
    }

    createNoteElement(content, noteContainer) {
        this.noteCounter++;

        const noteRow = document.createElement("div");
        noteRow.className = "noteRow";

        const noteElement = document.createElement("div");
        noteElement.className = "note";
        noteElement.id = `note${this.noteCounter}`;
        noteElement.textContent = content;

        noteRow.appendChild(noteElement);
        noteContainer.appendChild(noteRow);
    }

    displayLastSaved() {
        const lastSaved = document.getElementById("lastSaved");
        
        if (this.notes.length > 0) {
            const lastNote = this.notes[this.notes.length - 1];
            lastSaved.textContent = 'updated at: ' + new Date(lastNote.timestamp).toLocaleTimeString();
        } else {
            lastSaved.textContent = 'No notes saved yet';
        }
    }

    BackButton() {
        const goBack = document.getElementById("backButton");
        goBack.addEventListener("click", () => {
            window.location.href = "../index.html";
        });
    }
}

new Reader();