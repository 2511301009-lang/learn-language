/* =============================================================
   LinguaMaster — JavaScript
   Interactivity: Navbar, Animations, Quiz, Form Validation
   ============================================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ======================== NAVBAR SCROLL EFFECT ========================
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        updateActiveNavLink();
    });

    // ======================== MOBILE HAMBURGER MENU ========================
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    // ======================== ACTIVE NAV LINK ON SCROLL ========================
    const sections = document.querySelectorAll('section[id]');
    const navLinkElements = document.querySelectorAll('.nav-link');

    function updateActiveNavLink() {
        const scrollPos = window.scrollY + 150;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinkElements.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // ======================== SCROLL ANIMATIONS (Intersection Observer) ========================
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Stagger the animation for sibling cards
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, index * 100);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    animateElements.forEach(el => observer.observe(el));


    // ======================== VOCABULARY QUIZ ========================

    // Question banks for each language
    const quizData = {
        spanish: [
            { question: 'What is "Hello" in Spanish?', options: ['Hola', 'Bonjour', 'Hallo', 'Ciao'], answer: 0 },
            { question: 'What does "Gracias" mean?', options: ['Goodbye', 'Please', 'Thank you', 'Sorry'], answer: 2 },
            { question: 'How do you say "Water" in Spanish?', options: ['Leche', 'Agua', 'Jugo', 'Café'], answer: 1 },
            { question: 'What is "Goodbye" in Spanish?', options: ['Hola', 'Adiós', 'Buenas', 'Salud'], answer: 1 },
            { question: 'What does "Amor" mean?', options: ['Friend', 'Family', 'Love', 'Peace'], answer: 2 },
            { question: 'How do you say "Book" in Spanish?', options: ['Mesa', 'Silla', 'Libro', 'Casa'], answer: 2 },
            { question: 'What is "Good morning" in Spanish?', options: ['Buenas noches', 'Buenos días', 'Buenas tardes', 'Hola'], answer: 1 },
            { question: 'What does "Casa" mean?', options: ['Car', 'House', 'School', 'Garden'], answer: 1 }
        ],
        french: [
            { question: 'What is "Thank you" in French?', options: ['Danke', 'Merci', 'Gracias', 'Obrigado'], answer: 1 },
            { question: 'What does "Bonjour" mean?', options: ['Goodbye', 'Good night', 'Hello', 'Please'], answer: 2 },
            { question: 'How do you say "Cat" in French?', options: ['Chien', 'Chat', 'Oiseau', 'Poisson'], answer: 1 },
            { question: 'What is "Yes" in French?', options: ['Non', 'Oui', 'Si', 'Da'], answer: 1 },
            { question: 'What does "Au revoir" mean?', options: ['Hello', 'Please', 'Goodbye', 'Thank you'], answer: 2 },
            { question: 'How do you say "Water" in French?', options: ['Vin', 'Lait', 'Eau', 'Jus'], answer: 2 },
            { question: 'What is "Love" in French?', options: ['Amour', 'Ami', 'Famille', 'Vie'], answer: 0 },
            { question: 'What does "Livre" mean?', options: ['Free', 'Book', 'Letter', 'Line'], answer: 1 }
        ],
        german: [
            { question: 'What is "Good day" in German?', options: ['Guten Morgen', 'Guten Tag', 'Gute Nacht', 'Tschüss'], answer: 1 },
            { question: 'What does "Danke" mean?', options: ['Please', 'Sorry', 'Hello', 'Thank you'], answer: 3 },
            { question: 'How do you say "Dog" in German?', options: ['Katze', 'Hund', 'Vogel', 'Fisch'], answer: 1 },
            { question: 'What is "Yes" in German?', options: ['Nein', 'Ja', 'Vielleicht', 'Bitte'], answer: 1 },
            { question: 'What does "Buch" mean?', options: ['Bag', 'Belly', 'Book', 'Bus'], answer: 2 },
            { question: 'How do you say "Water" in German?', options: ['Milch', 'Saft', 'Wasser', 'Bier'], answer: 2 },
            { question: 'What is "Goodbye" in German?', options: ['Hallo', 'Danke', 'Bitte', 'Tschüss'], answer: 3 },
            { question: 'What does "Liebe" mean?', options: ['Life', 'Love', 'Light', 'Luck'], answer: 1 }
        ]
    };

    const QUESTIONS_PER_QUIZ = 5;
    let currentLanguage = 'spanish';
    let currentQuestions = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let answered = false;

    // DOM elements for quiz
    const languageSelect = document.getElementById('languageSelect');
    const quizQuestion = document.getElementById('quizQuestion');
    const quizOptions = document.getElementById('quizOptions');
    const quizFeedback = document.getElementById('quizFeedback');
    const quizProgress = document.getElementById('quizProgress');
    const progressFill = document.getElementById('progressFill');
    const quizScore = document.getElementById('quizScore');
    const quizTotal = document.getElementById('quizTotal');
    const nextQuestionBtn = document.getElementById('nextQuestionBtn');
    const restartQuizBtn = document.getElementById('restartQuizBtn');

    /**
     * Shuffles an array in place using Fisher-Yates algorithm
     */
    function shuffleArray(arr) {
        const shuffled = [...arr];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    /**
     * Initialises the quiz with the selected language
     */
    function initQuiz() {
        const allQuestions = quizData[currentLanguage];
        currentQuestions = shuffleArray(allQuestions).slice(0, QUESTIONS_PER_QUIZ);
        currentQuestionIndex = 0;
        score = 0;
        answered = false;

        quizScore.textContent = score;
        quizTotal.textContent = QUESTIONS_PER_QUIZ;
        nextQuestionBtn.style.display = 'inline-flex';
        restartQuizBtn.style.display = 'none';
        nextQuestionBtn.disabled = true;

        loadQuestion();
    }

    /**
     * Loads the current question into the DOM
     */
    function loadQuestion() {
        answered = false;
        const q = currentQuestions[currentQuestionIndex];

        // Update progress
        quizProgress.textContent = `Question ${currentQuestionIndex + 1} / ${QUESTIONS_PER_QUIZ}`;
        progressFill.style.width = `${((currentQuestionIndex + 1) / QUESTIONS_PER_QUIZ) * 100}%`;

        // Set question text
        quizQuestion.textContent = q.question;

        // Clear feedback
        quizFeedback.textContent = '';
        quizFeedback.className = 'quiz-feedback';

        // Generate option buttons
        quizOptions.innerHTML = '';
        q.options.forEach((option, index) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-option-btn';
            btn.textContent = option;
            btn.addEventListener('click', () => handleAnswer(index, btn));
            quizOptions.appendChild(btn);
        });

        nextQuestionBtn.disabled = true;
    }

    /**
     * Handles an answer selection
     */
    function handleAnswer(selectedIndex, btnElement) {
        if (answered) return;
        answered = true;

        const q = currentQuestions[currentQuestionIndex];
        const allBtns = quizOptions.querySelectorAll('.quiz-option-btn');

        // Disable all buttons
        allBtns.forEach(btn => btn.disabled = true);

        if (selectedIndex === q.answer) {
            // Correct
            btnElement.classList.add('correct');
            quizFeedback.textContent = '✅ Correct! Great job!';
            quizFeedback.className = 'quiz-feedback correct';
            score++;
            quizScore.textContent = score;
        } else {
            // Incorrect — highlight correct answer
            btnElement.classList.add('incorrect');
            allBtns[q.answer].classList.add('correct');
            quizFeedback.textContent = `❌ Incorrect. The answer is "${q.options[q.answer]}".`;
            quizFeedback.className = 'quiz-feedback incorrect';
        }

        // Show next button or restart
        if (currentQuestionIndex < QUESTIONS_PER_QUIZ - 1) {
            nextQuestionBtn.disabled = false;
        } else {
            // Quiz finished
            nextQuestionBtn.style.display = 'none';
            restartQuizBtn.style.display = 'inline-flex';
            quizFeedback.textContent += ` — Final Score: ${score}/${QUESTIONS_PER_QUIZ}`;
        }
    }

    // Event listeners for quiz
    languageSelect.addEventListener('change', (e) => {
        currentLanguage = e.target.value;
        initQuiz();
    });

    nextQuestionBtn.addEventListener('click', () => {
        currentQuestionIndex++;
        loadQuestion();
    });

    restartQuizBtn.addEventListener('click', () => {
        initQuiz();
    });

    // Start the quiz on page load
    initQuiz();


    // ======================== AUTH TABS & FORM VALIDATION ========================

    const authTabs = document.querySelectorAll('.auth-tab');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    // Tab switching
    authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            authTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const target = tab.getAttribute('data-tab');
            if (target === 'login') {
                loginForm.classList.add('active');
                signupForm.classList.remove('active');
            } else {
                signupForm.classList.add('active');
                loginForm.classList.remove('active');
            }

            // Clear previous validation states
            clearFormErrors(loginForm);
            clearFormErrors(signupForm);
        });
    });

    /**
     * Validates an email address format
     */
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    /**
     * Shows an error message for a form field
     */
    function showError(inputId, errorId, message) {
        const input = document.getElementById(inputId);
        const error = document.getElementById(errorId);
        input.classList.add('error');
        error.textContent = message;
    }

    /**
     * Clears error state for a form field
     */
    function clearError(inputId, errorId) {
        const input = document.getElementById(inputId);
        const error = document.getElementById(errorId);
        input.classList.remove('error');
        error.textContent = '';
    }

    /**
     * Clears all errors in a form
     */
    function clearFormErrors(form) {
        form.querySelectorAll('input').forEach(input => input.classList.remove('error'));
        form.querySelectorAll('.form-error').forEach(err => err.textContent = '');
        form.querySelectorAll('.form-success').forEach(s => s.textContent = '');
    }

    // Login form validation
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;

        // Reset errors
        clearError('loginEmail', 'loginEmailError');
        clearError('loginPassword', 'loginPasswordError');
        document.getElementById('loginSuccess').textContent = '';

        // Email validation
        if (!email) {
            showError('loginEmail', 'loginEmailError', 'Email address is required.');
            valid = false;
        } else if (!isValidEmail(email)) {
            showError('loginEmail', 'loginEmailError', 'Please enter a valid email address.');
            valid = false;
        }

        // Password validation
        if (!password) {
            showError('loginPassword', 'loginPasswordError', 'Password is required.');
            valid = false;
        } else if (password.length < 6) {
            showError('loginPassword', 'loginPasswordError', 'Password must be at least 6 characters.');
            valid = false;
        }

        if (valid) {
            document.getElementById('loginSuccess').textContent = '✅ Login successful! Welcome back.';
            loginForm.reset();
        }
    });

    // Signup form validation
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        const name = document.getElementById('signupName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const password = document.getElementById('signupPassword').value;

        // Reset errors
        clearError('signupName', 'signupNameError');
        clearError('signupEmail', 'signupEmailError');
        clearError('signupPassword', 'signupPasswordError');
        document.getElementById('signupSuccess').textContent = '';

        // Name validation
        if (!name) {
            showError('signupName', 'signupNameError', 'Full name is required.');
            valid = false;
        } else if (name.length < 2) {
            showError('signupName', 'signupNameError', 'Name must be at least 2 characters.');
            valid = false;
        }

        // Email validation
        if (!email) {
            showError('signupEmail', 'signupEmailError', 'Email address is required.');
            valid = false;
        } else if (!isValidEmail(email)) {
            showError('signupEmail', 'signupEmailError', 'Please enter a valid email address.');
            valid = false;
        }

        // Password validation
        if (!password) {
            showError('signupPassword', 'signupPasswordError', 'Password is required.');
            valid = false;
        } else if (password.length < 8) {
            showError('signupPassword', 'signupPasswordError', 'Password must be at least 8 characters.');
            valid = false;
        }

        if (valid) {
            document.getElementById('signupSuccess').textContent = '✅ Account created successfully! Welcome to LinguaMaster.';
            signupForm.reset();
        }
    });

    // Real-time validation: clear error when user starts typing
    document.querySelectorAll('.auth-form input').forEach(input => {
        input.addEventListener('input', () => {
            const errorSpan = input.parentElement.querySelector('.form-error');
            input.classList.remove('error');
            if (errorSpan) errorSpan.textContent = '';
        });
    });

}); // End DOMContentLoaded
