/**
 * Programming Level Test - Test JavaScript File
 * 
 * Developer: Abdullah Al-Asaad
 * Company: ARX-Tech
 * Copyright: © 2025 ARX-Tech. All rights reserved.
 * 
 * This file handles the test functionality including:
 * - Question loading and display
 * - Timer management
 * - Answer tracking
 * - Navigation between questions
 * - Test submission and results calculation
 */

// Test JavaScript functionality

// Global variables
let currentQuestionIndex = 0;
let questions = [];
let userAnswers = [];
let selectedLanguage = '';
let testStartTime = null;
let timerInterval = null;
let testDuration = 30 * 60; // 30 minutes in seconds

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeTest();
});

// Initialize test functionality
async function initializeTest() {
    // Get selected language from localStorage
    selectedLanguage = localStorage.getItem('selectedLanguage') || 'javascript';
    
    // Load questions
    await loadQuestions();
    
    // Initialize UI
    setupTestUI();
    
    // Start timer
    startTimer();
    
    // Load first question
    loadQuestion(0);
    
    // Initialize question navigator
    initializeQuestionNavigator();
}

// Load questions from JSON file
async function loadQuestions() {
    try {
        const languageFiles = {
            cpp: 'cpp_questions.json',
            python: 'python_questions.json',
            javascript: 'javascript_questions.json'
        };
        
        const response = await fetch(languageFiles[selectedLanguage]);
        questions = await response.json();
        
        // Initialize user answers array
        userAnswers = new Array(questions.length).fill(null);
        
    } catch (error) {
        console.error('Error loading questions:', error);
        showNotification('حدث خطأ في تحميل الأسئلة', 'error');
    }
}

// Setup test UI
function setupTestUI() {
    const languageNames = {
        cpp: 'C++',
        python: 'Python',
        javascript: 'JavaScript'
    };
    
    // Update language name in header
    document.getElementById('language-name').textContent = languageNames[selectedLanguage];
    document.getElementById('test-title').textContent = `اختبار ${languageNames[selectedLanguage]}`;
    
    // Update total questions
    document.getElementById('total-questions').textContent = questions.length;
}

// Start timer
function startTimer() {
    testStartTime = new Date();
    let timeLeft = testDuration;
    
    timerInterval = setInterval(() => {
        timeLeft--;
        
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        
        document.getElementById('timer-display').textContent = 
            `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        // Add warning classes
        const timer = document.querySelector('.timer');
        if (timeLeft <= 300) { // 5 minutes
            timer.classList.add('critical');
        } else if (timeLeft <= 600) { // 10 minutes
            timer.classList.add('warning');
        }
        
        // Auto submit when time is up
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            autoSubmitTest();
        }
    }, 1000);
}

// Load question
function loadQuestion(index) {
    if (index < 0 || index >= questions.length) return;
    
    currentQuestionIndex = index;
    const question = questions[index];
    
    // Update question text
    document.getElementById('question-text').textContent = question.question;
    
    // Update progress
    updateProgress();
    
    // Load options
    loadOptions(question.options);
    
    // Update navigation buttons
    updateNavigationButtons();
    
    // Update question navigator
    updateQuestionNavigator();
}

// Load options
function loadOptions(options) {
    const container = document.getElementById('options-container');
    container.innerHTML = '';
    
    const letters = ['أ', 'ب', 'ج', 'د'];
    
    options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.onclick = () => selectOption(index);
        
        // Check if this option was previously selected
        if (userAnswers[currentQuestionIndex] === index) {
            optionElement.classList.add('selected');
        }
        
        optionElement.innerHTML = `
            <div class="option-letter">${letters[index]}</div>
            <div class="option-text">${option}</div>
        `;
        
        container.appendChild(optionElement);
    });
}

// Select option
function selectOption(optionIndex) {
    // Remove previous selection
    document.querySelectorAll('.option').forEach(option => {
        option.classList.remove('selected');
    });
    
    // Add selection to clicked option
    event.target.closest('.option').classList.add('selected');
    
    // Store answer
    userAnswers[currentQuestionIndex] = optionIndex;
    
    // Enable next button
    document.getElementById('next-btn').disabled = false;
    
    // Update question navigator
    updateQuestionNavigator();
}

// Update progress
function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
    document.getElementById('current-question').textContent = currentQuestionIndex + 1;
}

// Update navigation buttons
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    
    // Previous button
    prevBtn.disabled = currentQuestionIndex === 0;
    
    // Next/Submit button
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'flex';
    } else {
        nextBtn.style.display = 'flex';
        submitBtn.style.display = 'none';
        nextBtn.disabled = userAnswers[currentQuestionIndex] === null;
    }
}

// Initialize question navigator
function initializeQuestionNavigator() {
    const grid = document.getElementById('questions-grid');
    grid.innerHTML = '';
    
    for (let i = 0; i < questions.length; i++) {
        const questionNumber = document.createElement('div');
        questionNumber.className = 'question-number';
        questionNumber.textContent = i + 1;
        questionNumber.onclick = () => goToQuestion(i);
        
        grid.appendChild(questionNumber);
    }
}

// Update question navigator
function updateQuestionNavigator() {
    const questionNumbers = document.querySelectorAll('.question-number');
    
    questionNumbers.forEach((element, index) => {
        element.classList.remove('current', 'answered');
        
        if (index === currentQuestionIndex) {
            element.classList.add('current');
        } else if (userAnswers[index] !== null) {
            element.classList.add('answered');
        }
    });
}

// Go to specific question
function goToQuestion(index) {
    loadQuestion(index);
}

// Previous question
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        loadQuestion(currentQuestionIndex - 1);
    }
}

// Next question
function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        loadQuestion(currentQuestionIndex + 1);
    }
}

// Submit test
function submitTest() {
    // Check for unanswered questions
    const unansweredCount = userAnswers.filter(answer => answer === null).length;
    
    if (unansweredCount > 0) {
        document.getElementById('submit-message').textContent = 
            `لديك ${unansweredCount} أسئلة لم تجب عليها. هل تريد المتابعة؟`;
    } else {
        document.getElementById('submit-message').textContent = 
            'هل أنت متأكد من أنك تريد إنهاء الاختبار؟';
    }
    
    showSubmitModal();
}

// Auto submit test (when time is up)
function autoSubmitTest() {
    showNotification('انتهى الوقت المحدد للاختبار', 'warning');
    setTimeout(() => {
        confirmSubmit();
    }, 2000);
}

// Confirm submit
function confirmSubmit() {
    // Calculate results
    const results = calculateResults();
    
    // Store results in localStorage
    localStorage.setItem('testResults', JSON.stringify(results));
    
    // Clear timer
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    // Redirect to results page
    window.location.href = 'results.html';
}

// Calculate results
function calculateResults() {
    let correctAnswers = 0;
    const totalQuestions = questions.length;
    
    // Calculate correct answers
    questions.forEach((question, index) => {
        const userAnswer = userAnswers[index];
        if (userAnswer !== null) {
            const selectedOption = question.options[userAnswer];
            if (selectedOption === question.answer) {
                correctAnswers++;
            }
        }
    });
    
    // Calculate percentage
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);
    
    // Determine level
    let level = 'beginner';
    let levelName = 'مبتدئ';
    let levelDescription = 'أنت في بداية رحلتك مع هذه اللغة. استمر في التعلم والممارسة!';
    
    if (correctAnswers >= 18) {
        level = 'expert';
        levelName = 'خبير';
        levelDescription = 'ممتاز! لديك إتقان عالي لهذه اللغة. أنت مؤهل للمشاريع المتقدمة.';
    } else if (correctAnswers >= 14) {
        level = 'advanced';
        levelName = 'متقدم';
        levelDescription = 'رائع! لديك مهارات قوية في هذه اللغة. يمكنك العمل على مشاريع معقدة.';
    } else if (correctAnswers >= 7) {
        level = 'intermediate';
        levelName = 'متوسط';
        levelDescription = 'جيد! لديك فهم جيد للمفاهيم الأساسية. استمر في التطوير.';
    }
    
    // Calculate time taken
    const endTime = new Date();
    const timeTaken = Math.floor((endTime - testStartTime) / 1000);
    const minutes = Math.floor(timeTaken / 60);
    const seconds = timeTaken % 60;
    
    return {
        language: selectedLanguage,
        correctAnswers,
        totalQuestions,
        percentage,
        level,
        levelName,
        levelDescription,
        timeTaken: `${minutes} دقيقة و ${seconds} ثانية`,
        userAnswers,
        questions
    };
}

// Modal functions
function showExitModal() {
    document.getElementById('exit-modal').classList.add('show');
}

function closeExitModal() {
    document.getElementById('exit-modal').classList.remove('show');
}

function showSubmitModal() {
    document.getElementById('submit-modal').classList.add('show');
}

function closeSubmitModal() {
    document.getElementById('submit-modal').classList.remove('show');
}

function exitTest() {
    // Clear timer
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    // Clear stored data
    localStorage.removeItem('selectedLanguage');
    
    // Redirect to homepage
    window.location.href = 'index.html';
}

// Utility function to show notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: white;
                padding: 1rem 1.5rem;
                border-radius: 10px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                display: flex;
                align-items: center;
                gap: 0.5rem;
                z-index: 1000;
                animation: slideInRight 0.3s ease;
                font-family: 'Cairo', sans-serif;
            }
            
            .notification.success { border-right: 4px solid #10b981; color: #059669; }
            .notification.error { border-right: 4px solid #ef4444; color: #dc2626; }
            .notification.info { border-right: 4px solid #3b82f6; color: #1e40af; }
            .notification.warning { border-right: 4px solid #f59e0b; color: #d97706; }
            
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    // ESC key to show exit modal
    if (e.key === 'Escape') {
        showExitModal();
    }
    
    // Arrow keys for navigation
    if (e.key === 'ArrowLeft' && !document.getElementById('next-btn').disabled) {
        nextQuestion();
    } else if (e.key === 'ArrowRight' && !document.getElementById('prev-btn').disabled) {
        previousQuestion();
    }
    
    // Number keys to select options
    if (e.key >= '1' && e.key <= '4') {
        const optionIndex = parseInt(e.key) - 1;
        const options = document.querySelectorAll('.option');
        if (options[optionIndex]) {
            selectOption(optionIndex);
        }
    }
    
    // Enter key to submit
    if (e.key === 'Enter' && currentQuestionIndex === questions.length - 1) {
        submitTest();
    }
});

// Prevent accidental page refresh
window.addEventListener('beforeunload', function(e) {
    if (timerInterval) {
        e.preventDefault();
        e.returnValue = 'هل أنت متأكد من أنك تريد مغادرة الصفحة؟ سيتم فقدان تقدمك في الاختبار.';
    }
});

// Auto-save progress
setInterval(() => {
    if (userAnswers.length > 0) {
        localStorage.setItem('testProgress', JSON.stringify({
            currentQuestionIndex,
            userAnswers,
            selectedLanguage,
            startTime: testStartTime
        }));
    }
}, 10000); // Save every 10 seconds

