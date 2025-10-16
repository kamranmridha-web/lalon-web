// Quotes Page Specific JavaScript
class QuotesManager {
    constructor() {
        this.quotes = document.querySelectorAll('.quote-card');
        this.totalQuotes = this.quotes.length;
        this.currentQuote = '';
        this.init();
    }

    init() {
        this.updateStats();
        this.setDailyQuote();
        this.setCurrentDate();
        this.setupEventListeners();
    }

    updateStats() {
        const totalQuotesElement = document.getElementById('totalQuotes');
        if (totalQuotesElement) {
            totalQuotesElement.textContent = this.totalQuotes;
        }
    }

    setDailyQuote() {
        const dailyQuotes = [
            "সব লোকে কয় লালন কি জাত সংসারে। লালন বলে জাতের কি রূপ দেখলাম না এই নজরে।",
            "মানুষ ভজলে সোনার মানুষ হবি।",
            "খাঁচার ভিতর অচিন পাখি কেমনে আসে যায়।",
            "মনরে, তুই কি রূপে মানুষ হলি, কে তোরে সৃজিল রে।",
            "মিলন হবে কতদিনে, আমার মনের মানুষ যেদিন চিনবে আমায়।"
        ];

        const today = new Date().getDate();
        const dailyQuote = dailyQuotes[today % dailyQuotes.length];
        document.getElementById('dailyQuote').textContent = dailyQuote;
    }

    setCurrentDate() {
        const options = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            weekday: 'long'
        };
        const currentDate = new Date().toLocaleDateString('bn-BD', options);
        document.getElementById('currentDate').textContent = currentDate;
    }

    setupEventListeners() {
        // Add hover effects to quote cards
        this.quotes.forEach(quote => {
            quote.addEventListener('mouseenter', this.handleCardHover);
            quote.addEventListener('mouseleave', this.handleCardLeave);
        });
    }

    handleCardHover(e) {
        e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
    }

    handleCardLeave(e) {
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
    }
}

// Filter and Search Functionality
function filterQuotes() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const quoteCards = document.querySelectorAll('.quote-card');
    const noResults = document.getElementById('noResults');
    
    let visibleCount = 0;

    quoteCards.forEach(card => {
        const quoteText = card.querySelector('.quote-text').textContent.toLowerCase();
        const quoteCategories = card.getAttribute('data-category').split(' ');
        
        const matchesSearch = quoteText.includes(searchTerm);
        const matchesCategory = category === 'all' || quoteCategories.includes(category);
        
        if (matchesSearch && matchesCategory) {
            card.style.display = 'block';
            visibleCount++;
            
            // Add highlight to search term
            if (searchTerm) {
                highlightText(card.querySelector('.quote-text'), searchTerm);
            }
        } else {
            card.style.display = 'none';
        }
    });

    // Show/hide no results message
    if (visibleCount === 0) {
        noResults.style.display = 'block';
    } else {
        noResults.style.display = 'none';
    }
}

function highlightText(element, searchTerm) {
    const text = element.textContent;
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    const highlighted = text.replace(regex, '<mark>$1</mark>');
    element.innerHTML = highlighted;
}

function toggleFilter() {
    const filterOptions = document.querySelector('.filter-options');
    filterOptions.classList.toggle('active');
}

// Share Functionality
function shareQuote(button) {
    const quoteCard = button.closest('.quote-card');
    const quoteText = quoteCard.querySelector('.quote-text').textContent;
    const quoteCategory = quoteCard.querySelector('.quote-category').textContent;
    
    document.getElementById('shareQuoteText').textContent = `"${quoteText}" - লালন শাহ (${quoteCategory})`;
    document.getElementById('shareModal').style.display = 'block';
    
    // Store current quote for sharing
    window.currentSharedQuote = quoteText;
}

function closeModal() {
    document.getElementById('shareModal').style.display = 'none';
}

function shareOnFacebook() {
    const quote = window.currentSharedQuote;
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`"${quote}" - লালন শাহ\n\n`);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`, '_blank');
}

function shareOnTwitter() {
    const quote = window.currentSharedQuote;
    const text = encodeURIComponent(`"${quote}" - লালন শাহ`);
    const url = encodeURIComponent(window.location.href);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
}

function copyQuote() {
    const quote = document.getElementById('shareQuoteText').textContent;
    navigator.clipboard.writeText(quote).then(() => {
        alert('উক্তি কপি করা হয়েছে!');
        closeModal();
    });
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('shareModal');
    if (event.target === modal) {
        closeModal();
    }
});

// Initialize Quotes Manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new QuotesManager();
    
    // Add animation to cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-card').forEach(card => {
        observer.observe(card);
    });
});