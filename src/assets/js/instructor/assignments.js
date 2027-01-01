
let form = document.getElementById("lessonForm");
let list = document.querySelector(".list-assign");

if (localStorage.getItem("assignments")) {
    list.innerHTML = localStorage.getItem("assignments");
}


list.onclick = function(event) {

if (event.target.classList.contains("btn-grade")) {

let grade = prompt("Enter student grade:");

if (grade != null && grade != "") {

    event.target.innerText = "Grade: " + grade;

    localStorage.setItem("assignments", list.innerHTML);

}
}
};

form.onsubmit = function(event) {
event.preventDefault();

let course = document.getElementById("moduleSelect").value;
let title = document.getElementById("lessonTitle").value;
let instructions = document.getElementById("textContent").value;
let date = document.getElementById("duration").value;
let grade = document.getElementById("order").value;
let link = document.getElementById("pdfUrl").value;

    list.innerHTML += `
        <div class="rows">
            <div class="name-assign">
                <img src="../assets/design-assets/icons/assignment.png">
                <div>
                    <h4>${title}</h4>
                    <p>${course} - Max grade is ${grade}</p>
                    <p>${instructions}</p>
                    <a href="${link}" target="_blank">${link}</a>
                </div>
            </div>

            <span>${date}</span>
            <span>0 / ${grade}</span>
            <span class="open status">Open</span>
            <span class="btn-grade">Grade</span>
        </div>
    `;

    localStorage.setItem("assignments", list.innerHTML);

    form.reset();
};


list.addEventListener("click", function(event) {

if (event.target.classList.contains("status")) {

    if (event.target.classList.contains("open")) {

        event.target.classList.remove("open");
        event.target.classList.add("close");
        event.target.innerText = "Closed";

    } else {

        event.target.classList.remove("close");
        event.target.classList.add("open");
        event.target.innerText = "Open";

    }

    localStorage.setItem("assignments", list.innerHTML);
}

});