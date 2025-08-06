const popupBox = document.querySelector(".popup");
const popupTitle = popupBox.querySelector(".pop-head p");
const closeIcon = popupBox.querySelector(".pop-head svg");
const titleTag = popupBox.querySelector("input");
const descTag = popupBox.querySelector("textarea");
const addBtn = popupBox.querySelector("button");

const closeNoteBtn = document.getElementById("closeicon");
const deleteNoteBtn = document.getElementById("deleteicon");

const Note_Add = document.getElementById("popup");
const Note_Show = document.getElementById("shownotes");

const noteHead = document.getElementById("noteHead");
const noteText = document.getElementById("noteText");

const notesListContainer = document.getElementById("notes_list");
const noteListItem = notesListContainer.querySelector("li");

const updateBtn = document.getElementById("UpdateBtn");

// Variables to store data
let noteid;

// Event Listeners for Features
document.addEventListener("DOMContentLoaded", function () {
    FetchNotes();
});

closeNoteBtn.addEventListener("click", () => {
    titleTag.value = descTag.value = "";
    HideNote();
});

deleteNoteBtn.addEventListener("click", async () => {
    HideNote();
    try {
        const response = await axios.delete(`http://localhost:4000/api/v1/notes/${noteid}`, {
            headers: {
                'Content-Type': 'application/json',
            },
            withCredentials: true,
        });

        if (response.status >= 200 && response.status < 300) {
            console.log("Deleted Successfully!");
            titleTag.value = descTag.value = "";
            alert("Deleted Successfully!");
        }
        FetchNotes();
    } catch (error) {
        console.log("Can't delete note", error);
    }
});

addBtn.addEventListener("click", async (e) => {
    e.preventDefault();
    const title = titleTag.value.trim();
    const description = descTag.value.trim();

    if (title || description) {

        const noteInfo = { title, description };

        try {
            const response = await axios.post('http://localhost:4000/api/v1/notes/new', noteInfo, {
                headers: {
                    'Content-Type': 'application/json',
                },
                withCredentials: true,
            });

            if (response.status >= 200 && response.status < 300) {
                console.log('Registration successful:', response.data);
                titleTag.value = descTag.value = "";
                // alert("Note Added Successfully!");
            } else {
                throw new Error('Unable to save note. Status: ' + response.status);
            }

            FetchNotes();

        } catch (error) {
            console.error('Error saving note:', error);
            window.location.pathname = '/frontend/pages/login.html';
        }
    }
});

updateBtn.addEventListener("click", async () => {
    const title = titleTag.value;
    const description = descTag.value;

    const noteInfo = { title, description };
    console.log(noteid);

    try {
        const response = await axios.put(`http://localhost:4000/api/v1/notes/${noteid}`, noteInfo, {
            headers: {
                'Content-Type': 'application/json',
            },
            withCredentials: true,
        });

        if (response.status >= 200 && response.status < 300) {
            console.log("Update Successfully!");
            titleTag.value = descTag.value = "";
            alert("Update Successfully!");
        }
        FetchNotes();
        HideNote();
    } catch (error) {
        console.log("Note not found", error);
    }
})

notesListContainer.addEventListener("click", async (event) => {
    const liElement = event.target.closest('li');
    // noteid = document.getElementById('notes_list').querySelector('li').getAttribute("id");
    noteid = liElement.getAttribute("id");
    console.log(noteid);

    try {
        const response = await axios.get(`http://localhost:4000/api/v1/notes/${noteid}`, {
            headers: {
                'Content-Type': 'application/json',
            },
            withCredentials: true,
        });

        if (response.status >= 200 && response.status < 300) {
            ShowNote();
            console.log('Note Found!:', response.data);

            let oneNote = response.data.note;
            titleTag.value = noteHead.textContent = oneNote.title;
            descTag.value = noteText.textContent = oneNote.description;

        } else {
            HideNote();
            throw new Error('Note Not Found! ' + response.status);
        }
    } catch (error) {
        console.log('Note Not Found!', error);
    }
});


// Functions for Features

function HideNote() {
    Note_Add.style.display = "flex";
    Note_Show.style.display = "none";
    addBtn.style.display = 'flex';
    updateBtn.style.display = 'none';
    popupTitle.textContent = "Add a note";
    console.log("hidenotes")
}

function ShowNote() {
    Note_Add.style.display = "none";
    Note_Show.style.display = "flex";
    console.log("shownotes")
}

async function FetchNotes() {
    try {
        const response = await axios.get('http://localhost:4000/api/v1/notes/all', {
            headers: {
                'Content-Type': 'application/json',
            },
            withCredentials: true,
        });

        if (response.status >= 200 && response.status < 300) {
            console.log('Fetching Successful:', response.data);
            notesListContainer.innerHTML = "";
            let notesList = response.data.notes;

            if (notesList.length === 0) {
                // No notes found, display a message
                const li = document.createElement("li");
                li.textContent = "No notes found";
                notesListContainer.appendChild(li);
            } else {
                notesList.forEach(note => {
                    const li = document.createElement("li");
                    li.innerHTML = `
                    <h4>${(note.title).length > 20 ? (note.title).slice(0, 9) + "..." : (note.title)}</h4>
                    <p>${(note.description).length > 30 ? (note.description).slice(0, 9) + "..." : (note.description)}</p>`;
                    li.setAttribute("id", note._id);
                    notesListContainer.appendChild(li);
                });
            }
        } else {
            throw new Error('Unable to fetch notes. Status: ' + response.status);
        }

    } catch (error) {
        console.log('Error fetching notes:', error);
        window.location.pathname = '/frontend/pages/login.html';
    }
}

async function EditNote() {
    HideNote();
    updateBtn.style.display = 'flex';
    addBtn.style.display = 'none';
    popupTitle.textContent = "Update a note";
}


