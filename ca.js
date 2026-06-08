let currentMood = "";

const moodButtons = document.querySelectorAll(".mood");
const selectedMood = document.getElementById("selectedMood");
const saveBtn = document.getElementById("saveBtn");
const note = document.getElementById("note");
const entriesDiv = document.getElementById("entries");

moodButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        currentMood = btn.dataset.mood;
        selectedMood.textContent = currentMood;
    });
});

function displayEntries() {
    entriesDiv.innerHTML = "";

    let entries =
        JSON.parse(localStorage.getItem("catDiary")) || [];

    // newest first
    entries = entries.reverse();

    entries.forEach(entry => {

        const div = document.createElement("div");
        div.className = "entry";

        div.innerHTML = `
            <h3>${entry.mood}</h3>
            <p>${entry.note}</p>
            <small>${entry.date}</small>
        `;

        div.addEventListener("contextmenu", (e) => {
            e.preventDefault();

            if(confirm("Delete this entry?")) {

                let all =
                    JSON.parse(localStorage.getItem("catDiary")) || [];

                // remove by unique id (NOT index)
                all = all.filter(item => item.id !== entry.id);

                localStorage.setItem("catDiary", JSON.stringify(all));

                setTimeout(() => {
            displayEntries();
        }, 0);
    }
});


        entriesDiv.appendChild(div);
    });
}

saveBtn.addEventListener("click", () => {

    if(currentMood === ""){
        alert("Choose a mood!");
        return;
    }

    const text = note.value.trim();

    if(text === ""){
        alert("Write something!");
        return;
    }

    const entries =
        JSON.parse(localStorage.getItem("catDiary")) || [];

   entries.push({
    id: Date.now(),
    mood: currentMood,
    note: text,
    date: new Date().toLocaleString()
});

    localStorage.setItem(
        "catDiary",
        JSON.stringify(entries)
    );

    note.value = "";
    currentMood = "";
    selectedMood.textContent = "None";

    displayEntries();

    note.focus();
});

displayEntries();
note.value = "";
note.blur();
note.focus();