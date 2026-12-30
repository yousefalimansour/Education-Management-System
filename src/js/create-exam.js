

// Get HTML elements
const questionsContainer = document.getElementById("questions-container");
const addQuestionBtn = document.getElementById("add-question");

// Get question templates
const questionTemplates = {
    mcq: document.getElementById("mcq-template"),
    "true-false": document.getElementById("true-false-template"),
    essay: document.getElementById("essay-template")
};

// Question counter
let questionCount = 0;


// Render question content
function renderQuestion(questionCard, type) {

    const questionContent = questionCard.querySelector(".question-content");

    const template = questionTemplates[type];

    questionContent.innerHTML = "";

    const templateContent = template.content.cloneNode(true);

    // Give each question its own radio group
    templateContent.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.name = `correct-answer-${questionCard.dataset.questionId}`;
    });

    questionContent.appendChild(templateContent);
}


// Add new question
addQuestionBtn.addEventListener("click", function () {

    questionCount++;

    const questionCard = document.createElement("div");

    questionCard.classList.add("question-card");

    questionCard.dataset.questionId = questionCount;

    questionCard.innerHTML = `
        <div class="question-header">

            <h3 class="text-h2">Question ${questionCount}</h3>

            <div class="field">
                <label>Question Type</label>

                <select class="question-type">
                    <option value="mcq">Multiple Choice</option>
                    <option value="true-false">True / False</option>
                    <option value="essay">Essay</option>
                </select>
            </div>

            <div class="field">
                <label>Marks</label>
                <input type="number" class="question-marks" min="1" value="1">
            </div>

            <button type="button" class="delete-question danger-btn">
                Delete
            </button>

        </div>

        <div class="field">
            <label>Question Text</label>
            <textarea class="question-text" placeholder="Enter your question"></textarea>
        </div>

        <div class="question-content"></div>
    `;

    questionsContainer.appendChild(questionCard);

    renderQuestion(questionCard, "mcq");
});


// Change question type
questionsContainer.addEventListener("change", function (event) {

    if (event.target.classList.contains("question-type")) {

        const questionCard = event.target.closest(".question-card");

        const selectedType = event.target.value;

        renderQuestion(questionCard, selectedType);
    }

});


// Delete question
questionsContainer.addEventListener("click", function (event) {

    if (event.target.classList.contains("delete-question")) {

        const questionCard = event.target.closest(".question-card");

        questionCard.remove();
        
    }

});
