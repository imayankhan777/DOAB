// Sample book data
const booksData = [
    {
        title: "Machine Learning Fundamentals",
        author: "John Smith",
        publisher: "Open Science Press",
        year: 2024,
        subject: "science"
    },
    {
        title: "Digital Humanities",
        author: "Maria Garcia",
        publisher: "University Press",
        year: 2023,
        subject: "humanities"
    },
    {
        title: "Social Media Analytics",
        author: "David Johnson",
        publisher: "Tech Books",
        year: 2024,
        subject: "social"
    },
    {
        title: "Quantum Computing",
        author: "Emma Wilson",
        publisher: "Science Press",
        year: 2023,
        subject: "science"
    },
    {
        title: "Philosophy of Technology",
        author: "Robert Brown",
        publisher: "Academic Press",
        year: 2024,
        subject: "humanities"
    },
    {
        title: "AI Ethics",
        author: "Lisa Chen",
        publisher: "Ethics Press",
        year: 2023,
        subject: "technology"
    }
];

// Animate stats
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const increment = target / 100;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current).toLocaleString();
            }
        }, 20);
    });
}

// Render books
function renderBooks(books = booksData) {
    const booksGrid = document.getElementById('booksGrid');
    booksGrid.innerHTML = books.map(book => `
        <div class="book-card">
            <div class="book-cover">
                <i class="fas fa-book"></i>
            </div>
            <div class="book-info">
                <div class="book-title">${book.title}</div>
                <div class="book-author">by ${book.author}</div>
                <div class="book-meta">
                    <span><i class="fas fa-building"></i> ${book.publisher}</span>
                    <span><i class="fas fa-calendar"></i> ${book.year}</span>
                </div>
                <div class="book-actions">
                    <a href="#" class="btn btn-primary">Read Online</a>
                    <a href="#" class="btn btn-secondary">Download</a>
                </div>
            </div>
        </div>
    `).join('');
}

// Search functionality
document.getElementById('searchInput').addEventListener('input', performSearch);
document.getElementById('subjectFilter').addEventListener('change', performSearch);
document.querySelector('.search-btn').addEventListener('click', performSearch);

function performSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const subject = document.getElementById('subjectFilter').value;
    
    const filteredBooks = booksData.filter(book => {
        const matchesQuery = book.title.toLowerCase().includes(query) ||
                           book.author.toLowerCase().includes(query);
        const matchesSubject = !subject || book.subject === subject;
        return matchesQuery && matchesSubject;
    });
    
    renderBooks(filteredBooks);
}

// Smooth scrolling for navigation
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

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderBooks();
    animateStats();
    
    // Intersection Observer for hero stats animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                observer.unobserve(entry.target);
            }
        });
    });
    
    observer.observe(document.querySelector('.hero'));
});