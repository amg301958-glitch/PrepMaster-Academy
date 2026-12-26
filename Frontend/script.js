// Study Fields Data Array
const studyFields = [
    {
        id: 1,
        category: "Medical",
        title: "MDCAT Complete Prep",
        desc: "Comprehensive syllabus coverage for Biology, Chemistry, Physics, and Logical Reasoning.",
        duration: "3 Months"
    },
    {
        id: 2,
        category: "Engineering",
        title: "ECAT & NET Mastery",
        desc: "Focused entry test preparation for NUST, UET, and PIEAS with past paper drills.",
        duration: "3 Months"
    },
    {
        id: 3,
        category: "Civil Services",
        title: "CSS / PMS Screening",
        desc: "MPT general ability, English precis, current affairs, and Pakistan affairs modules.",
        duration: "4 Months"
    },
    {
        id: 4,
        category: "Computer Science",
        title: "IT & Software Aptitude",
        desc: "Programming fundamentals, data structures, and analytical reasoning for tech tests.",
        duration: "2 Months"
    }
];

// Quiz Questions Bank
const quizBank = {
    General: [
        { q: "1. What is the value of 15% of 200?", options: ["20", "30", "40", "25"], answer: "30" },
        { q: "2. Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], answer: "Mars" }
    ],
    Medical: [
        { q: "1. What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi Body"], answer: "Mitochondria" },
        { q: "2. Which blood group is known as the universal donor?", options: ["A+", "B+", "AB+", "O-"], answer: "O-" }
    ],
    Engineering: [
        { q: "1. What is the SI unit of Force?", options: ["Joule", "Watt", "Newton", "Pascal"], answer: "Newton" },
        { q: "2. What is the derivative of x²?", options: ["x", "2x", "x²", "2"], answer: "2x" }
    ]
};

// Initialize App on Load
document.addEventListener("DOMContentLoaded", () => {
    renderCourses();
    loadQuiz();
});

// Dynamic Multi-Page Switcher
function switchPage(pageId) {
    document.querySelectorAll('.app-page').forEach(page => page.classList.add('hidden'));
    document.getElementById(`page-${pageId}`).classList.remove('hidden');

    document.querySelectorAll('.nav-links button').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`nav-${pageId}`).classList.add('active');
    window.scrollTo(0, 0);
}

// Render Study Fields Cards
function renderCourses() {
    const grid = document.getElementById('courses-grid');
    grid.innerHTML = '';

    studyFields.forEach(course => {
        grid.innerHTML += `
            <div class="course-card">
                <div>
                    <span class="badge">${course.category}</span>
                    <h4>${course.title}</h4>
                    <p>${course.desc}</p>
                </div>
                <div>
                    <p style="font-size:13px; font-weight:bold; color:#1e3a8a;">Duration: ${course.duration}</p>
                    <button class="btn btn-primary" style="width:100%;" onclick="learnMore('${course.title}')">Learn More & Enroll</button>
                </div>
            </div>
        `;
    });
}

// Learn More Feature Redirect
function learnMore(courseTitle) {
    switchPage('register');
    alert(`You selected: ${courseTitle}. Please fill out the registration form below.`);
}

// Load Practice Quiz Questions
function loadQuiz() {
    const subject = document.getElementById('quiz-subject').value;
    const container = document.getElementById('quiz-questions-container');
    const resultBox = document.getElementById('quiz-result');
    
    resultBox.classList.add('hidden');
    container.innerHTML = '';

    const questions = quizBank[subject] || [];
    questions.forEach((item, index) => {
        let optionsHTML = '';
        item.options.forEach(opt => {
            optionsHTML += `
                <label>
                    <input type="radio" name="q${index}" value="${opt}"> ${opt}
                </label>
            `;
        });

        container.innerHTML += `
            <div class="question-item">
                <p>${item.q}</p>
                ${optionsHTML}
            </div>
        `;
    });
}

// Evaluate Quiz Score
function submitQuiz() {
    const subject = document.getElementById('quiz-subject').value;
    const questions = quizBank[subject] || [];
    let score = 0;

    questions.forEach((item, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected && selected.value === item.answer) {
            score++;
        }
    });

    const resultBox = document.getElementById('quiz-result');
    resultBox.innerText = `Test Completed! Your Score: ${score} out of ${questions.length}`;
    resultBox.classList.remove('hidden');
}

// Handle Student Registration
function handleRegistration(event) {
    event.preventDefault();
    const name = document.getElementById('stu-name').value.trim();
    const field = document.getElementById('stu-field').value;

    alert(`Congratulations ${name}! Your enrollment request for ${field} has been submitted.`);
    document.getElementById('admissionForm').reset();
    switchPage('home');
}
