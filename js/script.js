// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            // Toggle menu icon
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinksItems = document.querySelectorAll('.nav-links a');
    navLinksItems.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.nav-container') && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });
});

// Quote Slider
let currentQuote = 0;
const quotes = document.querySelectorAll('.quote');
const totalQuotes = quotes.length;

function showQuote(index) {
    quotes.forEach(quote => quote.classList.remove('active'));
    if (quotes[index]) {
        quotes[index].classList.add('active');
        currentQuote = index;
    }
}

function nextQuote() {
    currentQuote = (currentQuote + 1) % totalQuotes;
    showQuote(currentQuote);
}

function prevQuote() {
    currentQuote = (currentQuote - 1 + totalQuotes) % totalQuotes;
    showQuote(currentQuote);
}

// Initialize quote slider if it exists
const quoteSlider = document.querySelector('.quote-slider');
if (quoteSlider) {
    // Auto slide quotes every 5 seconds
    setInterval(nextQuote, 5000);

    // Add event listeners for quote controls
    const quoteNext = document.querySelector('.quote-next');
    const quotePrev = document.querySelector('.quote-prev');
    
    if (quoteNext) quoteNext.addEventListener('click', nextQuote);
    if (quotePrev) quotePrev.addEventListener('click', prevQuote);
}

// Songs Filter Functionality
function initializeSongsFilter() {
    const searchInput = document.querySelector('.search-box input');
    const categoryFilter = document.querySelector('select[name="category"]');
    const sortFilter = document.querySelector('select[name="sort"]');
    const filterBtn = document.querySelector('.filter-btn');
    const songCards = document.querySelectorAll('.song-card');
    
    if (!searchInput || !songCards.length) return;
    
    function filterSongs() {
        const searchTerm = searchInput.value.toLowerCase();
        const category = categoryFilter ? categoryFilter.value : 'all';
        const sortBy = sortFilter ? sortFilter.value : 'default';
        
        let visibleCount = 0;
        
        songCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const description = card.querySelector('.song-description').textContent.toLowerCase();
            const songCategory = card.querySelector('.song-category').textContent.toLowerCase();
            
            const matchesSearch = title.includes(searchTerm) || description.includes(searchTerm);
            const matchesCategory = category === 'all' || songCategory.includes(category);
            
            if (matchesSearch && matchesCategory) {
                card.style.display = 'block';
                visibleCount++;
                // Add animation delay for staggered appearance
                card.style.animationDelay = `${visibleCount * 0.1}s`;
                card.classList.add('animate-card');
            } else {
                card.style.display = 'none';
            }
        });
        
        // Show no results message if needed
        const noResults = document.querySelector('.no-results');
        if (visibleCount === 0) {
            if (!noResults) {
                const noResultsDiv = document.createElement('div');
                noResultsDiv.className = 'no-results';
                noResultsDiv.innerHTML = `
                    <i class="fas fa-music"></i>
                    <h3>কোন গান পাওয়া যায়নি</h3>
                    <p>আপনার অনুসন্ধানের সাথে মিলছে এমন কোন গান নেই।</p>
                `;
                document.querySelector('.songs-grid').appendChild(noResultsDiv);
            }
        } else if (noResults) {
            noResults.remove();
        }
        
        // Sort songs if needed
        if (sortBy !== 'default') {
            sortSongs(sortBy);
        }
    }
    
    function sortSongs(sortBy) {
        const grid = document.querySelector('.songs-grid');
        const cards = Array.from(songCards).filter(card => card.style.display !== 'none');
        
        cards.sort((a, b) => {
            if (sortBy === 'duration') {
                const durationA = getDurationInSeconds(a.querySelector('.song-duration').textContent);
                const durationB = getDurationInSeconds(b.querySelector('.song-duration').textContent);
                return durationA - durationB;
            } else if (sortBy === 'name') {
                const nameA = a.querySelector('h3').textContent.toLowerCase();
                const nameB = b.querySelector('h3').textContent.toLowerCase();
                return nameA.localeCompare(nameB);
            }
            return 0;
        });
        
        // Reappend cards in sorted order
        cards.forEach(card => grid.appendChild(card));
    }
    
    function getDurationInSeconds(durationText) {
        const parts = durationText.split(':');
        if (parts.length === 2) {
            return parseInt(parts[0]) * 60 + parseInt(parts[1]);
        }
        return 0;
    }
    
    // Event listeners
    searchInput.addEventListener('input', filterSongs);
    if (categoryFilter) categoryFilter.addEventListener('change', filterSongs);
    if (sortFilter) sortFilter.addEventListener('change', filterSongs);
    if (filterBtn) filterBtn.addEventListener('click', filterSongs);
    
    // Initialize filter on page load
    filterSongs();
}

// Video Playback Control
function initializeVideoControls() {
    const videos = document.querySelectorAll('.song-media video');
    
    videos.forEach(video => {
        const card = video.closest('.song-card');
        const playOverlay = card.querySelector('.play-overlay');
        
        if (playOverlay) {
            playOverlay.addEventListener('click', function() {
                if (video.paused) {
                    video.play();
                    playOverlay.innerHTML = '<i class="fas fa-pause"></i>';
                } else {
                    video.pause();
                    playOverlay.innerHTML = '<i class="fas fa-play"></i>';
                }
            });
        }
        
        video.addEventListener('play', function() {
            if (playOverlay) {
                playOverlay.innerHTML = '<i class="fas fa-pause"></i>';
                playOverlay.style.opacity = '1';
            }
        });
        
        video.addEventListener('pause', function() {
            if (playOverlay) {
                playOverlay.innerHTML = '<i class="fas fa-play"></i>';
            }
        });
        
        video.addEventListener('ended', function() {
            if (playOverlay) {
                playOverlay.innerHTML = '<i class="fas fa-play"></i>';
            }
        });
    });
}

// Song Actions (Like, Share, Download)
function initializeSongActions() {
    const likeButtons = document.querySelectorAll('.action-btn.like');
    const shareButtons = document.querySelectorAll('.action-btn.share');
    
    likeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('i');
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                icon.style.color = '#e74c3c';
                this.classList.add('liked');
                
                // Show temporary feedback
                const originalHTML = this.innerHTML;
                this.innerHTML = '<i class="fas fa-heart"></i> লাইক করা হয়েছে';
                this.style.color = '#e74c3c';
                
                setTimeout(() => {
                    this.innerHTML = originalHTML;
                }, 2000);
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                icon.style.color = '';
                this.classList.remove('liked');
            }
        });
    });
    
    shareButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const songTitle = this.closest('.song-card').querySelector('h3').textContent;
            const songUrl = window.location.href;
            
            if (navigator.share) {
                navigator.share({
                    title: songTitle,
                    text: 'লালন শাহের এই গানটি শুনুন:',
                    url: songUrl,
                });
            } else {
                // Fallback for browsers that don't support Web Share API
                navigator.clipboard.writeText(songUrl).then(() => {
                    const originalHTML = this.innerHTML;
                    this.innerHTML = '<i class="fas fa-check"></i> কপি হয়েছে';
                    this.style.color = '#27ae60';
                    
                    setTimeout(() => {
                        this.innerHTML = originalHTML;
                        this.style.color = '';
                    }, 2000);
                });
            }
        });
    });
}

// Counter Animation for Statistics
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000; // 2 seconds
    const step = target / (duration / 16); // 60fps
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target.classList.contains('stat-number')) {
                animateCounter(entry.target);
            }
            if (entry.target.classList.contains('animate-on-scroll')) {
                entry.target.style.animationPlayState = 'running';
            }
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe elements
document.addEventListener('DOMContentLoaded', function() {
    // Observe animated elements
    document.querySelectorAll('.animate-card, .stat-number, .animate-on-scroll').forEach(el => {
        if (el) observer.observe(el);
    });
    
    // Initialize songs page specific functionality
    if (document.querySelector('.songs-section')) {
        initializeSongsFilter();
        initializeVideoControls();
        initializeSongActions();
        
        // Animate hero stats
        const heroStats = document.querySelectorAll('.hero-stat .number');
        heroStats.forEach(stat => {
            observer.observe(stat);
        });
    }
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar && window.scrollY > 100) {
        navbar.style.background = 'rgba(44, 85, 48, 0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
    } else if (navbar) {
        navbar.style.background = 'var(--primary-color)';
        navbar.style.backdropFilter = 'none';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});

// Smooth scrolling for anchor links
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

// Scroll to top functionality
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Add scroll to top button dynamically
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
scrollToTopBtn.setAttribute('title', 'Scroll to top');

document.body.appendChild(scrollToTopBtn);

// Show/hide scroll to top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
});

scrollToTopBtn.addEventListener('click', scrollToTop);

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Close mobile menu on Escape key
    if (e.key === 'Escape') {
        const navLinks = document.querySelector('.nav-links');
        const menuToggle = document.querySelector('.menu-toggle');
        if (navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    }
});

// Page load animations
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add loading animation removal
    const loader = document.querySelector('.loading');
    if (loader) {
        loader.style.display = 'none';
    }
});

// Error handling for videos
document.querySelectorAll('video').forEach(video => {
    video.addEventListener('error', function() {
        console.error('Video loading error:', this.src);
        const card = this.closest('.song-card');
        if (card) {
            const errorMsg = document.createElement('div');
            errorMsg.className = 'video-error';
            errorMsg.innerHTML = `
                <i class="fas fa-exclamation-triangle"></i>
                <p>ভিডিও লোড করতে সমস্যা হচ্ছে</p>
            `;
            errorMsg.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                text-align: center;
                color: #e74c3c;
                background: rgba(255,255,255,0.9);
                padding: 20px;
                border-radius: 10px;
            `;
            this.parentElement.appendChild(errorMsg);
        }
    });
});
const galleryImages = document.querySelectorAll('.gallery-grid img');
const lightbox = document.createElement('div');
lightbox.classList.add('gallery-lightbox');
document.body.appendChild(lightbox);

const lightboxImg = document.createElement('img');
const closeBtn = document.createElement('span');
closeBtn.classList.add('close-lightbox');
closeBtn.textContent = '×';
lightbox.appendChild(lightboxImg);
lightbox.appendChild(closeBtn);

galleryImages.forEach(img => {
    img.addEventListener('click', () => {
        lightbox.style.display = 'flex';
        lightboxImg.src = img.src;
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

lightbox.addEventListener('click', e => {
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
    }
});
