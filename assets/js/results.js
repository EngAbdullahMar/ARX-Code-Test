/**
 * Programming Level Test - Results JavaScript File
 * 
 * Developer: Abdullah Al-Asaad
 * Company: ARX-Tech
 * Copyright: © 2025 ARX-Tech. All rights reserved.
 * 
 * This file handles the results page functionality including:
 * - Results display and animations
 * - Performance analysis
 * - Level determination
 * - Recommendations generation
 * - Social sharing features
 * - Certificate generation
 */

// Results JavaScript functionality

// Global variables
let testResults = null;

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeResults();
});

// Initialize results page
function initializeResults() {
    // Load test results from localStorage
    loadTestResults();
    
    // Display results
    displayResults();
    
    // Animate score circle
    animateScoreCircle();
    
    // Generate recommendations
    generateRecommendations();
    
    // Update progress comparison
    updateProgressComparison();
}

// Load test results
function loadTestResults() {
    const resultsData = localStorage.getItem('testResults');
    
    if (!resultsData) {
        // Redirect to homepage if no results found
        window.location.href = 'index.html';
        return;
    }
    
    testResults = JSON.parse(resultsData);
}

// Display results
function displayResults() {
    const languageNames = {
        cpp: 'C++',
        python: 'Python',
        javascript: 'JavaScript'
    };
    
    // Update language name
    document.getElementById('language-name').textContent = languageNames[testResults.language];
    
    // Update score
    document.getElementById('score-percentage').textContent = testResults.percentage;
    document.getElementById('correct-answers').textContent = testResults.correctAnswers;
    document.getElementById('total-questions').textContent = testResults.totalQuestions;
    
    // Update level information
    const levelBadge = document.getElementById('level-badge');
    const levelName = document.getElementById('level-name');
    const levelTitle = document.getElementById('level-title');
    const levelDescription = document.getElementById('level-description');
    
    levelBadge.className = `level-badge ${testResults.level}`;
    levelName.textContent = testResults.levelName;
    levelTitle.textContent = `مستوى ${testResults.levelName}`;
    levelDescription.textContent = testResults.levelDescription;
    
    // Update level icon
    const levelIcon = document.getElementById('level-icon');
    const levelIcons = {
        beginner: 'fas fa-seedling',
        intermediate: 'fas fa-star',
        advanced: 'fas fa-trophy',
        expert: 'fas fa-crown'
    };
    levelIcon.className = levelIcons[testResults.level];
    
    // Update analysis data
    document.getElementById('time-taken').textContent = testResults.timeTaken;
    document.getElementById('accuracy-rate').textContent = `${testResults.percentage}%`;
    
    // Update strengths and improvements
    updateAnalysisData();
}

// Update analysis data
function updateAnalysisData() {
    const strengthsElement = document.getElementById('strengths');
    const improvementsElement = document.getElementById('improvements');
    
    // Analyze performance by question difficulty/topic
    const analysis = analyzePerformance();
    
    strengthsElement.textContent = analysis.strengths.join('، ');
    improvementsElement.textContent = analysis.improvements.join('، ');
}

// Analyze performance
function analyzePerformance() {
    const { correctAnswers, totalQuestions } = testResults;
    
    let strengths = [];
    let improvements = [];
    
    // Basic analysis based on score
    if (correctAnswers >= 15) {
        strengths = ['المفاهيم المتقدمة', 'حل المشاكل', 'التطبيق العملي'];
    } else if (correctAnswers >= 10) {
        strengths = ['الأساسيات', 'المفاهيم الوسطة'];
        improvements = ['المفاهيم المتقدمة', 'التطبيق العملي'];
    } else if (correctAnswers >= 5) {
        strengths = ['الأساسيات'];
        improvements = ['المفاهيم الوسطة', 'المفاهيم المتقدمة', 'الممارسة العملية'];
    } else {
        improvements = ['الأساسيات', 'المفاهيم الأساسية', 'الممارسة المكثفة'];
    }
    
    // Language-specific analysis
    const languageSpecific = getLanguageSpecificAnalysis(testResults.language, correctAnswers);
    
    return {
        strengths: strengths.length > 0 ? strengths : languageSpecific.strengths,
        improvements: improvements.length > 0 ? improvements : languageSpecific.improvements
    };
}

// Get language-specific analysis
function getLanguageSpecificAnalysis(language, correctAnswers) {
    const analyses = {
        cpp: {
            strengths: correctAnswers >= 10 ? ['المؤشرات', 'الفئات'] : ['بناء الجملة'],
            improvements: correctAnswers < 15 ? ['إدارة الذاكرة', 'القوالب', 'STL'] : ['التحسين المتقدم']
        },
        python: {
            strengths: correctAnswers >= 10 ? ['هياكل البيانات', 'الدوال'] : ['بناء الجملة'],
            improvements: correctAnswers < 15 ? ['البرمجة الكائنية', 'المكتبات', 'المولدات'] : ['الأداء والتحسين']
        },
        javascript: {
            strengths: correctAnswers >= 10 ? ['DOM', 'الأحداث'] : ['المتغيرات والدوال'],
            improvements: correctAnswers < 15 ? ['البرمجة غير المتزامنة', 'ES6+', 'الإطارات'] : ['الأنماط المتقدمة']
        }
    };
    
    return analyses[language] || analyses.javascript;
}

// Animate score circle
function animateScoreCircle() {
    const circle = document.getElementById('score-circle');
    const percentage = testResults.percentage;
    const circumference = 2 * Math.PI * 90; // radius = 90
    const offset = circumference - (percentage / 100) * circumference;
    
    // Set initial state
    circle.style.strokeDashoffset = circumference;
    
    // Animate to final state
    setTimeout(() => {
        circle.style.strokeDashoffset = offset;
        
        // Animate number counting
        animateNumberCounting();
    }, 500);
}

// Animate number counting
function animateNumberCounting() {
    const scoreElement = document.getElementById('score-percentage');
    const targetScore = testResults.percentage;
    let currentScore = 0;
    
    const increment = targetScore / 50; // 50 steps
    const timer = setInterval(() => {
        currentScore += increment;
        if (currentScore >= targetScore) {
            currentScore = targetScore;
            clearInterval(timer);
        }
        scoreElement.textContent = Math.round(currentScore);
    }, 30);
}

// Generate recommendations
function generateRecommendations() {
    const recommendationsList = document.getElementById('recommendations-list');
    const recommendations = getRecommendations();
    
    recommendationsList.innerHTML = '';
    
    recommendations.forEach((recommendation, index) => {
        const item = document.createElement('div');
        item.className = 'recommendation-item';
        item.style.animationDelay = `${index * 0.1}s`;
        
        item.innerHTML = `
            <div class="recommendation-icon">
                <i class="${recommendation.icon}"></i>
            </div>
            <div class="recommendation-content">
                <h4>${recommendation.title}</h4>
                <p>${recommendation.description}</p>
            </div>
        `;
        
        recommendationsList.appendChild(item);
    });
}

// Get recommendations based on performance
function getRecommendations() {
    const { level, language, correctAnswers } = testResults;
    
    const baseRecommendations = {
        beginner: [
            {
                icon: 'fas fa-book',
                title: 'ابدأ بالأساسيات',
                description: 'راجع المفاهيم الأساسية للغة وتأكد من فهمها جيداً قبل الانتقال للمواضيع المتقدمة.'
            },
            {
                icon: 'fas fa-code',
                title: 'مارس البرمجة يومياً',
                description: 'خصص وقتاً يومياً لكتابة الكود وحل التمارين البسيطة لتقوية مهاراتك.'
            },
            {
                icon: 'fas fa-video',
                title: 'شاهد الدروس التعليمية',
                description: 'استفد من الدروس المرئية والدورات المجانية المتاحة على الإنترنت.'
            }
        ],
        intermediate: [
            {
                icon: 'fas fa-project-diagram',
                title: 'اعمل على مشاريع صغيرة',
                description: 'ابدأ بتطوير مشاريع بسيطة لتطبيق ما تعلمته وكسب خبرة عملية.'
            },
            {
                icon: 'fas fa-users',
                title: 'انضم للمجتمعات البرمجية',
                description: 'شارك في المنتديات والمجتمعات لتبادل الخبرات والحصول على المساعدة.'
            },
            {
                icon: 'fas fa-book-open',
                title: 'اقرأ الكود المصدري',
                description: 'ادرس كود المطورين الآخرين لتعلم أفضل الممارسات والتقنيات الجديدة.'
            }
        ],
        advanced: [
            {
                icon: 'fas fa-rocket',
                title: 'تحدى نفسك بمشاريع معقدة',
                description: 'اعمل على مشاريع أكثر تعقيداً واستخدم تقنيات وأدوات متقدمة.'
            },
            {
                icon: 'fas fa-chalkboard-teacher',
                title: 'علم الآخرين',
                description: 'شارك معرفتك من خلال كتابة المقالات أو إعطاء الدروس للمبتدئين.'
            },
            {
                icon: 'fas fa-cogs',
                title: 'تعلم أدوات التطوير المتقدمة',
                description: 'اكتشف أدوات وتقنيات جديدة لتحسين كفاءتك في التطوير.'
            }
        ],
        expert: [
            {
                icon: 'fas fa-crown',
                title: 'قد المشاريع الكبيرة',
                description: 'تولى قيادة المشاريع الكبيرة وساعد في توجيه الفرق التقنية.'
            },
            {
                icon: 'fas fa-lightbulb',
                title: 'ابتكر حلول جديدة',
                description: 'ركز على الابتكار وتطوير حلول جديدة للمشاكل المعقدة.'
            },
            {
                icon: 'fas fa-graduation-cap',
                title: 'شارك في المؤتمرات',
                description: 'شارك خبرتك في المؤتمرات التقنية وساهم في تطوير المجتمع البرمجي.'
            }
        ]
    };
    
    return baseRecommendations[level] || baseRecommendations.beginner;
}

// Update progress comparison
function updateProgressComparison() {
    const { correctAnswers } = testResults;
    const levelItems = document.querySelectorAll('.level-item');
    
    levelItems.forEach(item => {
        const level = item.dataset.level;
        const ranges = {
            beginner: [0, 6],
            intermediate: [7, 13],
            advanced: [14, 17],
            expert: [18, 20]
        };
        
        if (ranges[level] && correctAnswers >= ranges[level][0] && correctAnswers <= ranges[level][1]) {
            item.classList.add('current');
        }
    });
}

// Action button functions
function retakeTest() {
    // Clear previous results
    localStorage.removeItem('testResults');
    
    // Redirect to test page
    window.location.href = 'test.html';
}

function tryAnotherLanguage() {
    // Clear previous data
    localStorage.removeItem('testResults');
    localStorage.removeItem('selectedLanguage');
    
    // Redirect to homepage
    window.location.href = 'index.html';
}

function shareResults() {
    document.getElementById('share-modal').classList.add('show');
}

function closeShareModal() {
    document.getElementById('share-modal').classList.remove('show');
}

function downloadCertificate() {
    // Generate certificate (simplified version)
    generateCertificate();
}

// Social sharing functions
function shareOnTwitter() {
    const text = `لقد حصلت على ${testResults.percentage}% في اختبار ${getLanguageName(testResults.language)}! مستواي: ${testResults.levelName}`;
    const url = encodeURIComponent(window.location.origin);
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${url}`, '_blank');
}

function shareOnFacebook() {
    const url = encodeURIComponent(window.location.origin);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
}

function shareOnLinkedIn() {
    const url = encodeURIComponent(window.location.origin);
    const title = encodeURIComponent(`نتائج اختبار ${getLanguageName(testResults.language)}`);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}&title=${title}`, '_blank');
}

function copyLink() {
    navigator.clipboard.writeText(window.location.origin).then(() => {
        showNotification('تم نسخ الرابط بنجاح!', 'success');
        closeShareModal();
    }).catch(() => {
        showNotification('فشل في نسخ الرابط', 'error');
    });
}

// Generate certificate
function generateCertificate() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = 800;
    canvas.height = 600;
    
    // Background
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Border
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);
    
    // Title
    ctx.fillStyle = '#1e3a8a';
    ctx.font = 'bold 36px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('شهادة إتمام الاختبار', canvas.width / 2, 100);
    
    // Content
    ctx.font = '24px Arial';
    ctx.fillText(`اختبار ${getLanguageName(testResults.language)}`, canvas.width / 2, 200);
    
    ctx.font = '20px Arial';
    ctx.fillText(`النتيجة: ${testResults.percentage}%`, canvas.width / 2, 300);
    ctx.fillText(`المستوى: ${testResults.levelName}`, canvas.width / 2, 340);
    ctx.fillText(`الإجابات الصحيحة: ${testResults.correctAnswers} من ${testResults.totalQuestions}`, canvas.width / 2, 380);
    
    // Date
    ctx.font = '16px Arial';
    ctx.fillText(`التاريخ: ${new Date().toLocaleDateString('ar-SA')}`, canvas.width / 2, 500);
    
    // Download
    const link = document.createElement('a');
    link.download = `certificate-${testResults.language}-${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
    
    showNotification('تم تحميل الشهادة بنجاح!', 'success');
}

// Helper function to get language name
function getLanguageName(language) {
    const names = {
        cpp: 'C++',
        python: 'Python',
        javascript: 'JavaScript'
    };
    return names[language] || 'JavaScript';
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
    if (e.key === 'Escape') {
        closeShareModal();
    }
});

// Add animation classes to elements
document.addEventListener('DOMContentLoaded', function() {
    const elements = document.querySelectorAll('.results-summary, .analysis-section, .recommendations-section');
    elements.forEach((element, index) => {
        setTimeout(() => {
            element.style.animation = `slideUp 0.6s ease ${index * 0.2}s both`;
        }, 100);
    });
});

