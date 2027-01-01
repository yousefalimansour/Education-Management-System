
let modules = [
{
    title: "Getting started",
    lessons: [
        {title: "What is JavaScript?", type: "Video", duration: 12, videoUrl: "", pdfUrl: "", textContent: "", order: 1},
        {title: "Variables and types", type: "Text", duration: 8, videoUrl: "", pdfUrl: "", textContent: "", order: 2},
        {title: "Practice: your first script", type: "PDF", duration: 15, videoUrl: "", pdfUrl: "", textContent: "", order: 3},
        {title: "Operators and expressions", type: "Video", duration: 14, videoUrl: "", pdfUrl: "", textContent: "", order: 4}
    ]
},
{title: "Functions and scope", lessons: []},
{title: "Working with the DOM", lessons: []}
];

let form = document.getElementById("lessonForm");
let list = document.querySelector(".modules");
let select = document.getElementById("moduleSelect");

let editModule = -1;
let editLesson = -1;

if (localStorage.getItem("courseModules")) {
modules = JSON.parse(localStorage.getItem("courseModules"));
}

function save() {
localStorage.setItem("courseModules", JSON.stringify(modules));
}

function show() {
let oldModules = list.querySelectorAll(".module");

for (let i = 0; i < oldModules.length; i++) {
    oldModules[i].remove();
}

select.innerHTML = "";

for (let i = 0; i < modules.length; i++) {
    select.innerHTML += `<option>Module ${i + 1} · ${modules[i].title}</option>`;

    let box = document.createElement("div");
    box.className = "module";

    box.innerHTML = `
        <div class="module-header">
            <div>
                <span class="module-badge">Module ${i + 1}</span>
                <strong>${modules[i].title}</strong>
                <small>· ${modules[i].lessons.length} lessons</small>
            </div>
            <div class="module-actions">
                <button class="up">↑</button>
                <button class="down">↓</button>
                <button class="edit-module">Edit</button>
                <button class="delete-module">Delete</button>
            </div>
        </div>
        <div class="lessons"></div>
        <button class="add-lesson">+ Add lesson</button>
    `;

    for (let j = 0; j < modules[i].lessons.length; j++) {
        let lesson = modules[i].lessons[j];
        let img = "../assets/design-assets/icons/book.png";

        if (lesson.type === "Video") {
            img = "../assets/design-assets/icons/video.png";
        }

        if (lesson.type === "PDF") {
            img = "../assets/design-assets/icons/assignment.png";
        }

        box.querySelector(".lessons").innerHTML += `
            <div class="lesson">
                <div class="lesson-info">
                    <div>
                        <img src="${img}">
                        <strong>${lesson.title}</strong>
                        <br>
                        <small>${lesson.type} · ${lesson.duration} min</small>
                    </div>
                </div>
                <div class="lesson-actions">
                    <span class="type ${lesson.type.toLowerCase()}">${lesson.type}</span>
                    <button class="edit-lesson">Edit</button>
                    <button class="delete-btn">Delete</button>
                </div>
            </div>
        `;
    }

    list.insertBefore(box, list.querySelector(".add-module"));
}

let total = 0;

for (let i = 0; i < modules.length; i++) {
    total += modules[i].lessons.length;
}

document.querySelector(".intro p").innerText =
    modules.length + " Module · " + total + " Lessons · Published";

save();
}

list.onclick = function(event) {
let button = event.target;
let box = button.closest(".module");

if (button.classList.contains("add-module")) {
    let title = prompt("Module name:");

    if (title) {
        modules.push({title: title, lessons: []});
        show();
    }
}

if (box) {
    let boxes = list.querySelectorAll(".module");
    let i = 0;

    while (boxes[i] !== box) {
        i++;
    }

    if (button.classList.contains("edit-module")) {
        let title = prompt("Module name:", modules[i].title);

        if (title) {
            modules[i].title = title;
            show();
        }
    }

    if (button.classList.contains("delete-module")) {
        if (confirm("Delete module?")) {
            modules.splice(i, 1);
            show();
        }
    }

    if (button.classList.contains("up") && i > 0) {
        let temp = modules[i];
        modules[i] = modules[i - 1];
        modules[i - 1] = temp;
        show();
    }

    if (button.classList.contains("down") && i < modules.length - 1) {
        let temp = modules[i];
        modules[i] = modules[i + 1];
        modules[i + 1] = temp;
        show();
    }

    if (button.classList.contains("add-lesson")) {
        select.selectedIndex = i;
        editModule = -1;
        editLesson = -1;
        form.reset();

        document.querySelector(".lesson-form h3").innerText = "Add lesson";
        document.querySelector(".save-btn").innerText = "Save lesson";
    }

    if (button.classList.contains("delete-btn")) {
        let lessonBox = button.closest(".lesson");
        let lessons = box.querySelectorAll(".lesson");
        let j = 0;

        while (lessons[j] !== lessonBox) {
            j++;
        }

        modules[i].lessons.splice(j, 1);
        show();
    }

    if (button.classList.contains("edit-lesson")) {
        let lessonBox = button.closest(".lesson");
        let lessons = box.querySelectorAll(".lesson");
        let j = 0;

        while (lessons[j] !== lessonBox) {
            j++;
        }

        let lesson = modules[i].lessons[j];

        editModule = i;
        editLesson = j;
        select.selectedIndex = i;

        document.getElementById("lessonTitle").value = lesson.title;
        document.getElementById("videoUrl").value = lesson.videoUrl;
        document.getElementById("pdfUrl").value = lesson.pdfUrl;
        document.getElementById("duration").value = lesson.duration;
        document.getElementById("order").value = lesson.order;
        document.getElementById("textContent").value = lesson.textContent;

        document.querySelector(".lesson-form h3").innerText = "Edit lesson";
        document.querySelector(".save-btn").innerText = "Update lesson";
    }
}
};

form.onsubmit = function(event) {
event.preventDefault();

let i = select.selectedIndex;

let lesson = {
    title: document.getElementById("lessonTitle").value,
    videoUrl: document.getElementById("videoUrl").value,
    pdfUrl: document.getElementById("pdfUrl").value,
    duration: document.getElementById("duration").value,
    order: document.getElementById("order").value,
    textContent: document.getElementById("textContent").value,
    type: "Text"
};

if (lesson.videoUrl !== "") {
    lesson.type = "Video";
}

if (lesson.pdfUrl !== "") {
    lesson.type = "PDF";
}

if (editLesson === -1) {
    modules[i].lessons.push(lesson);
} else {
    modules[editModule].lessons[editLesson] = lesson;
}

editModule = -1;
editLesson = -1;

form.reset();

document.querySelector(".lesson-form h3").innerText = "Add lesson";
document.querySelector(".save-btn").innerText = "Save lesson";

show();
};

document.querySelector(".cancel-btn").onclick = function() {
editModule = -1;
editLesson = -1;

document.querySelector(".lesson-form h3").innerText = "Add lesson";
document.querySelector(".save-btn").innerText = "Save lesson";
};

show();
