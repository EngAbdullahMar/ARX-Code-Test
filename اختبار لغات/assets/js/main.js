/**
 * Programming Level Test - Main JavaScript File
 * 
 * Developer: Abdullah Al-Asaad
 * Company: ARX-Tech
 * Copyright: © 2025 ARX-Tech. All rights reserved.
 * 
 * This file handles the main functionality for the homepage
 * including animations, navigation, and user interactions.
 */

// Main JavaScript file for the homepage

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeHomePage();
});

// Initialize homepage functionality
function initializeHomePage() {
    // Add fade-in animation to elements
    const elements = document.querySelectorAll('.welcome-section, .language-card, .feature-item');
    elements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('fade-in');
        }, index * 200);
    });

    // Add hover effects to language cards
    const languageCards = document.querySelectorAll('.language-card');
    languageCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add pulse animation to start buttons
    const startButtons = document.querySelectorAll('.start-btn');
    startButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.classList.add('pulse');
        });

        button.addEventListener('mouseleave', function() {
            this.classList.remove('pulse');
        });
    });
}

// Start test function
function startTest(language) {
    // Store selected language in localStorage
    localStorage.setItem('selectedLanguage', language);
    
    // Show loading animation
    const button = event.target.closest('.start-btn');
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التحميل...';
    button.disabled = true;

    // Simulate loading delay for better UX
    setTimeout(() => {
        // Redirect to test page
        window.location.href = 'test.html';
    }, 1000);
}

// Language information
const languageInfo = {
    cpp: {
        name: 'C++',
        icon: 'fab fa-cuttlefish',
        description: 'لغة برمجة قوية للتطبيقات عالية الأداء',
        questionsFile: 'cpp_questions.json'
    },
    python: {
        name: 'Python',
        icon: 'fab fa-python',
        description: 'لغة برمجة سهلة ومرنة للتطبيقات المتنوعة',
        questionsFile: 'python_questions.json'
    },
    javascript: {
        name: 'JavaScript',
        icon: 'fab fa-js-square',
        description: 'لغة برمجة الويب الأساسية للتفاعل',
        questionsFile: 'javascript_questions.json'
    }
};

// Get language info
function getLanguageInfo(language) {
    return languageInfo[language] || languageInfo.javascript;
}

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading states to buttons
function addLoadingState(button, text = 'جاري التحميل...') {
    const originalText = button.innerHTML;
    button.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${text}`;
    button.disabled = true;
    
    return function removeLoadingState() {
        button.innerHTML = originalText;
        button.disabled = false;
    };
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
            
            .notification.success {
                border-right: 4px solid #10b981;
                color: #059669;
            }
            
            .notification.error {
                border-right: 4px solid #ef4444;
                color: #dc2626;
            }
            
            .notification.info {
                border-right: 4px solid #3b82f6;
                color: #1e40af;
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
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

// Add CSS for slide out animation
const slideOutStyles = document.createElement('style');
slideOutStyles.textContent = `
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(slideOutStyles);

// Performance optimization: Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading when DOM is ready
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // ESC key to close modals or go back
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.modal.show');
        if (modals.length > 0) {
            modals.forEach(modal => modal.classList.remove('show'));
        }
    }
    
    // Enter key to start test when a language card is focused
    if (e.key === 'Enter') {
        const focusedCard = document.activeElement.closest('.language-card');
        if (focusedCard) {
            const language = focusedCard.dataset.language;
            if (language) {
                startTest(language);
            }
        }
    }
});

// Make language cards focusable for accessibility
document.querySelectorAll('.language-card').forEach(card => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `بدء اختبار ${card.querySelector('h4').textContent}`);
});

// Add focus styles for accessibility
const focusStyles = document.createElement('style');
focusStyles.textContent = `
    .language-card:focus {
        outline: 3px solid #3b82f6;
        outline-offset: 2px;
    }
    
    .start-btn:focus {
        outline: 3px solid #3b82f6;
        outline-offset: 2px;
    }
`;
document.head.appendChild(focusStyles);

