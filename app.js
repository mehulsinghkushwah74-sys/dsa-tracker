const STORAGE_KEY = "dsa_tracker_problems";

const starterProblems = [
    {
        id: 1,
        title: "Two Sum",
        topic: "Arrays",
        difficulty: "Easy",
        status: "Solved",
        url: "https://leetcode.com/problems/two-sum/",
        notes: "Hash map se complement check karo"
    },
    {
        id: 2,
        title: "Sqrt(x)",
        topic: "Binary Search",
        difficulty: "Easy",
        status: "Revision",
        url: "https://leetcode.com/problems/sqrtx/",
        notes: "Use long long for mid * mid to avoid overflow"
    },
    {
        id: 3,
        title: "Fruit Into Baskets",
        topic: "Sliding Window",
        difficulty: "Medium",
        status: "Solved",
        url: "https://leetcode.com/problems/fruit-into-baskets/",
        notes: "Window me max 2 unique types rakho"
    },
    {
        id: 4,
        title: "",
        topic: "Sliding Window",
        difficulty: "Medium",
        status: "Revision",
        url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
        notes: "Last seen index store karke left pointer jump karao"
    },
    {
        id: 5,
        title: "Trapping Rain Water",
        topic: "Two Pointers",
        difficulty: "Hard",
        status: "Todo",
        url: "https://leetcode.com/problems/trapping-rain-water/",
        notes: ""
    }
];


function saveProblems(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function loadProblems() {
    try {
        const rawData = localStorage.getItem(STORAGE_KEY);

        if (!rawData) {
            return starterProblems.map((p) => ({ ...p }));
        }

        const parsedData = JSON.parse(rawData);

        if (!Array.isArray(parsedData)) {
            return starterProblems.map((p) => ({ ...p }));
        }

        return parsedData;
    } catch {
        return starterProblems.map((p) => ({ ...p }));
    }
}


let problems = loadProblems();
saveProblems(problems);
console.log(problems);

const modal = document.querySelector(".modal");
const add = document.querySelector("#add");
const closeBtn = document.querySelector("#modal-close")
const cancelBtn = document.querySelector("#btn-cancel");
const inputTitle = document.querySelector("#input-title");
const totalStat = document.querySelector("#stat-total");
const solvedStat = document.querySelector("#stat-solved");
const revisionStat = document.querySelector("#stat-revision");
const todoStat = document.querySelector("#stat-todo");
const tablebody = document.querySelector("tbody");
const emptyState = document.querySelector("#empty-state");
const inputTopic = document.querySelector("#input-topic");
const inputDifficulty = document.querySelector("#input-difficulty");
const inputStatus = document.querySelector("#input-status");
const inputURL = document.querySelector("#input-url");
const inputNotes = document.querySelector("#input-notes");
const saveBtn = document.querySelector("#btn-save");
const form = document.querySelector("form");
const modalTitle = document.querySelector("#modal-title");
// 1. Top pe (let problems ke paas)
let editingId = null;


add.addEventListener("click", () => {
    modalOpen();
})

closeBtn.addEventListener("click", () => {
    modalClose();
})

cancelBtn.addEventListener("click", () => {
    modalClose();
})

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
        modalClose();
    }
})

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modalClose();
    }
})

function modalOpen() {
    if (modal.hidden) {
        modal.hidden = false;
        inputTitle.focus();
    }
}

function modalClose() {
    if (!modal.hidden) {
        modal.hidden = true;
        form.reset();
        editingId = null;
        modalTitle.textContent = "Add Problem";
    }
}

function updateStats(list) {
    totalStat.textContent = list.length;
    solvedStat.textContent = list.filter((item) => item.status === "Solved").length;
    revisionStat.textContent = list.reduce((acc, item) => {
        if (item.status === "Revision") {
            acc++;
        }
        return acc;
    }, 0);
    todoStat.textContent = list.filter((item) => item.status === "Todo").length;
    // console.log(revisionStat.textContent);
    // totalStat.textContent = problems.length; 
    // totalStat.textContent = problems.length; 
}

updateStats(problems);

const hey = {};

renderTable(problems);

function renderTable(list) {
    tablebody.innerHTML = "";
    if (list.length === 0) {
        emptyState.hidden = false;
        return;
    }
    emptyState.hidden = true;
    list.forEach((p) => {

        const tr = document.createElement("tr");

        const titleId = document.createElement("td");
        titleId.textContent = p.title;

        const topicId = document.createElement("td");
        topicId.textContent = p.topic;

        const difficultyId = document.createElement("td");
        difficultyId.textContent = p.difficulty;

        const statusId = document.createElement("td");
        statusId.textContent = p.status;

        const notesId = document.createElement("td");
        notesId.textContent = p.notes;

        const actionId = document.createElement("td");
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click",() => {
            editData(p);
        })

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        editBtn.classList.add("edit");
        deleteBtn.classList.add("delete");

        
        actionId.append(editBtn, deleteBtn);
        tr.append(titleId, topicId, difficultyId, statusId, notesId, actionId);
        tablebody.appendChild(tr);
        deleteBtn.addEventListener("click",() => {
            problems = problems.filter((item) => item.id !== p.id);
            saveProblems(problems);
            render();
        })
    });
}

function render(){
    updateStats(problems);
    renderTable(problems);
}

// localStorage.removeItem("dsa_tracker_problems");
// location.reload();

function addProblem() {
    const newProblem = {
        title: inputTitle.value.trim(),
        topic: inputTopic.value.trim(),
        difficulty: inputDifficulty.value,
        status: inputStatus.value,
        url: inputURL.value.trim(),
        notes: inputNotes.value.trim()
    };
    if(!newProblem.title || !newProblem.topic){
        return;
    }
        if (editingId !== null) {
        // Edit mode: sirf matching id wali row update hogi
        problems = problems.map((item) =>
            item.id === editingId ? { ...item, ...newProblem } : item
        );
    } else {
        // Add mode: nayi row banegi
        problems.push({ id: Date.now(), ...newProblem });
    }
    // problems.push(newProblem);
    saveProblems(problems);
    render();
    // FormData.reset();
    modalClose();
    // console.log(newProblem);
}

form.addEventListener("submit",(event) => {
    event.preventDefault();
    addProblem();
});

function editData(data) {
    editingId = data.id;
    inputTitle.value = data.title;
    inputTopic.value = data.topic;
    inputURL.value = data.url;
    inputNotes.value = data.notes;
    inputDifficulty.value = data.difficulty;
    inputStatus.value = data.status;
    
    modalTitle.textContent = "Edit Problem"; // optional: agar heading select ki hai
    modalOpen();
}
