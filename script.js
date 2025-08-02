document.addEventListener('DOMContentLoaded', function() {
    // Trending news data (simulated API response)
    const trendingNews = [
        {
            id: 1,
            title: "New Breakthrough in Renewable Energy",
            excerpt: "Scientists discover a more efficient way to harness solar power that could revolutionize the industry.",
            category: "Science",
            date: "May 15, 2023",
            image: "https://source.unsplash.com/random/300x200/?solar"
        },
        {
            id: 2,
            title: "Tech Giant Unveils Latest Smartphone",
            excerpt: "The new device features groundbreaking camera technology and extended battery life.",
            category: "Technology",
            date: "May 14, 2023",
            image: "https://source.unsplash.com/random/300x200/?smartphone"
        },
        {
            id: 3,
            title: "Major Sports League Announces Expansion",
            excerpt: "Two new teams will join the league in the 2024 season, bringing the total to 32 franchises.",
            category: "Sports",
            date: "May 13, 2023",
            image: "https://source.unsplash.com/random/300x200/?stadium"
        },
        {
            id: 4,
            title: "Award-Winning Film Director Announces New Project",
            excerpt: "The acclaimed filmmaker reveals details about an upcoming historical drama set for release next year.",
            category: "Entertainment",
            date: "May 12, 2023",
            image: "https://source.unsplash.com/random/300x200/?movie"
        },
        {
            id: 5,
            title: "Global Climate Summit Reaches Historic Agreement",
            excerpt: "World leaders commit to ambitious new targets for reducing carbon emissions by 2030.",
            category: "News",
            date: "May 11, 2023",
            image: "https://source.unsplash.com/random/300x200/?climate"
        }
    ];

    // Load trending news
    const trendingGrid = document.getElementById('trendingGrid');
    
    trendingNews.forEach(news => {
        const newsItem = document.createElement('div');
        newsItem.className = 'trending-item';
        newsItem.innerHTML = `
            <img src="${news.image}" alt="${news.title}">
            <div class="trending-item-content">
                <h4>${news.title}</h4>
                <p>${news.excerpt}</p>
                <div class="meta">
                    <span>${news.category}</span>
                    <span>${news.date}</span>
                </div>
            </div>
        `;
        trendingGrid.appendChild(newsItem);
    });

    // Newsletter form submission
    const newsletterForm = document.getElementById('newsletterForm');
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value;
        
        // Simulate form submission
        console.log('Subscribed email:', email);
        alert('Thank you for subscribing to our newsletter!');
        emailInput.value = '';
    });

    // Mobile menu toggle (for future implementation)
    // const mobileMenuButton = document.createElement('button');
    // mobileMenuButton.className = 'mobile-menu-button';
    // mobileMenuButton.innerHTML = '<i class="fas fa-bars"></i>';
    // document.querySelector('header .container').prepend(mobileMenuButton);
    
    // mobileMenuButton.addEventListener('click', function() {
    //     document.querySelector('nav').classList.toggle('show');
    // });
});