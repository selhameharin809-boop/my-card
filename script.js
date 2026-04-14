const movies = [
    {
        title: "John Wick",
        description: "An ex-hitman comes out of retirement to track down the gangsters that took everything from him.",
        poster: "https://placehold.co/500x750/141414/E50914/png?text=John+Wick",
        trailer: "qEVUtrk8_B4",
        language: "English",
        genre: "Action",
        mood: "Exciting",
        rating: 7.4,
        year: 2014,
        cast: [
            { name: "Keanu Reeves", role: "John Wick" },
            { name: "Michael Nyqvist", role: "Viggo Tarasov" },
            { name: "Alfie Allen", role: "Iosef Tarasov" },
            { name: "Willem Dafoe", role: "Marcus" }
        ]
    },
    {
        title: "Inception",
        description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea.",
        poster: "https://placehold.co/500x750/141414/E50914/png?text=Inception",
        trailer: "YoHD9XEInc0",
        language: "English",
        genre: "Thriller",
        mood: "Tense",
        rating: 8.8,
        year: 2010,
        cast: [
            { name: "Leonardo DiCaprio", role: "Dom Cobb" },
            { name: "Joseph Gordon-Levitt", role: "Arthur" },
            { name: "Elliot Page", role: "Ariadne" },
            { name: "Tom Hardy", role: "Eames" }
        ]
    },
    {
        title: "The Hangover",
        description: "Three buddies wake up from a bachelor party in Las Vegas, with no memory of the previous night and the bachelor missing.",
        poster: "https://placehold.co/500x750/141414/E50914/png?text=The+Hangover",
        trailer: "tlize92fYUX",
        language: "English",
        genre: "Comedy",
        mood: "Happy",
        rating: 7.7,
        year: 2009,
        cast: [
            { name: "Bradley Cooper", role: "Phil" },
            { name: "Ed Helms", role: "Stu" },
            { name: "Zach Galifianakis", role: "Alan" },
            { name: "Justin Bartha", role: "Doug" }
        ]
    },
    {
        title: "Lucifer",
        description: "A political godfather suddenly dies, and a mysterious man steps in to take over the throne.",
        poster: "https://placehold.co/500x750/141414/E50914/png?text=Lucifer",
        trailer: "mkS6O-tXGfQ",
        language: "Malayalam",
        genre: "Action",
        mood: "Exciting",
        rating: 8.5,
        year: 2019,
        cast: [
            { name: "Mohanlal", role: "Stephen Nedumpally" },
            { name: "Prithviraj Sukumaran", role: "Zayed Masood" },
            { name: "Vivek Oberoi", role: "Bimal Nair" },
            { name: "Manju Warrier", role: "Priyadarshini Ramdas" }
        ]
    },
    {
        title: "Drishyam",
        description: "A man goes to extreme lengths to save his family from the punishment of an accidental crime.",
        poster: "https://placehold.co/500x750/141414/E50914/png?text=Drishyam",
        trailer: "A6O-uL-m_xY",
        language: "Malayalam",
        genre: "Thriller",
        mood: "Tense",
        rating: 8.3,
        year: 2013,
        cast: [
            { name: "Mohanlal", role: "Georgekutty" },
            { name: "Meena", role: "Rani George" },
            { name: "Ansiba Hassan", role: "Anju George" },
            { name: "Esther Anil", role: "Anumol George" }
        ]
    },
    {
        title: "Premam",
        description: "George, a young man, falls in love with different women at different stages of his life.",
        poster: "https://placehold.co/500x750/141414/E50914/png?text=Premam",
        trailer: "0G8A0_YVR08",
        language: "Malayalam",
        genre: "Comedy",
        mood: "Happy",
        rating: 8.3,
        year: 2015,
        cast: [
            { name: "Nivin Pauly", role: "George David" },
            { name: "Sai Pallavi", role: "Malar" },
            { name: "Madonna Sebastian", role: "Celine" },
            { name: "Anupama Parameswaran", role: "Mary George" }
        ]
    },
    {
        title: "Pathaan",
        description: "An Indian agent who can take down any threat to the nation takes on a rogue agent with a deadly plan.",
        poster: "https://placehold.co/500x750/141414/E50914/png?text=Pathaan",
        trailer: "vqu4zliH_u0",
        language: "Hindi",
        genre: "Action",
        mood: "Exciting",
        rating: 5.9,
        year: 2023,
        cast: [
            { name: "Shah Rukh Khan", role: "Pathaan" },
            { name: "Deepika Padukone", role: "Rubina Mohsin" },
            { name: "John Abraham", role: "Jim" },
            { name: "Dimple Kapadia", role: "Nandini Grewal" }
        ]
    },
    {
        title: "Andhadhun",
        description: "A series of mysterious events change the life of a blind pianist who must now report a crime he should not have seen.",
        poster: "https://placehold.co/500x750/141414/E50914/png?text=Andhadhun",
        trailer: "2iVYI99VGaw",
        language: "Hindi",
        genre: "Thriller",
        mood: "Tense",
        rating: 8.2,
        year: 2018,
        cast: [
            { name: "Ayushmann Khurrana", role: "Akash" },
            { name: "Tabu", role: "Simi Sinha" },
            { name: "Radhika Apte", role: "Sophie" },
            { name: "Anil Dhawan", role: "Pramod Sinha" }
        ]
    },
    {
        title: "3 Idiots",
        description: "Two friends are searching for their long lost companion. They revisit their college days and recall the memories of their friend.",
        poster: "https://placehold.co/500x750/141414/E50914/png?text=3+Idiots",
        trailer: "K0eBa6u-7tE",
        language: "Hindi",
        genre: "Comedy",
        mood: "Happy",
        rating: 8.4,
        year: 2009,
        cast: [
            { name: "Aamir Khan", role: "Ranchoddas 'Rancho' Shamaldas Chanchad" },
            { name: "R. Madhavan", role: "Farhan Qureshi" },
            { name: "Sharman Joshi", role: "Raju Rastogi" },
            { name: "Kareena Kapoor", role: "Pia Sahastrabuddhe" }
        ]
    },
    {
        title: "Mad Max: Fury Road",
        description: "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the help of a group of female prisoners.",
        poster: "https://placehold.co/500x750/141414/E50914/png?text=Mad+Max:+Fury+Road",
        trailer: "hEJnMQG9ev8",
        language: "English",
        genre: "Action",
        mood: "Exciting",
        rating: 8.1,
        year: 2015,
        cast: [
            { name: "Tom Hardy", role: "Max Rockatansky" },
            { name: "Charlize Theron", role: "Imperator Furiosa" },
            { name: "Nicholas Hoult", role: "Nux" },
            { name: "Hugh Keays-Byrne", role: "Immortan Joe" }
        ]
    },
    {
        title: "Bhool Bhulaiyaa",
        description: "When an NRI and his wife decide to stay in his ancestral home, paying no heed to the warnings about ghosts, unexplained events begin to occur.",
        poster: "https://placehold.co/500x750/141414/E50914/png?text=Bhool+Bhulaiyaa",
        trailer: "T7W_L_7i_eM",
        language: "Hindi",
        genre: "Comedy",
        mood: "Happy",
        rating: 7.4,
        year: 2007,
        cast: [
            { name: "Akshay Kumar", role: "Dr. Aditya Shrivastav" },
            { name: "Vidya Balan", role: "Avni S. Chaturvedi / Manjulika" },
            { name: "Shiney Ahuja", role: "Siddharth Chaturvedi" },
            { name: "Ameesha Patel", role: "Radha" }
        ]
    },
    {
        title: "Aavesham",
        description: "Three teenagers come to Bangalore for their engineering education and get involved in a fight with seniors. They seek help from a local gangster.",
        poster: "https://placehold.co/500x750/141414/E50914/png?text=Aavesham",
        trailer: "Z_d-rU301G0",
        language: "Malayalam",
        genre: "Action",
        mood: "Exciting",
        rating: 8.0,
        year: 2024,
        cast: [
            { name: "Fahadh Faasil", role: "Ranga" },
            { name: "Hipzster", role: "Aju" },
            { name: "Mithun Jai Sankar", role: "Bibi" },
            { name: "Roshan Shanavas", role: "Shan" }
        ]
    },
    {
        title: "The Batman",
        description: "When a sadistic serial killer begins murdering key political figures in Gotham, Batman is forced to investigate the city's hidden corruption.",
        poster: "https://placehold.co/500x750/141414/E50914/png?text=The+Batman",
        trailer: "mqqft2x_Aa4",
        language: "English",
        genre: "Action",
        mood: "Tense",
        rating: 7.8,
        year: 2022,
        cast: [
            { name: "Robert Pattinson", role: "Bruce Wayne / Batman" },
            { name: "Zoë Kravitz", role: "Selina Kyle / Catwoman" },
            { name: "Paul Dano", role: "Edward Nashton / Riddler" },
            { name: "Jeffrey Wright", role: "James Gordon" }
        ]
    },
    {
        title: "Dangal",
        description: "Former wrestler Mahavir Singh Phogat and his two wrestler daughters struggle towards glory at the Commonwealth Games.",
        poster: "https://placehold.co/500x750/141414/E50914/png?text=Dangal",
        trailer: "x_7YlGv9u1g",
        language: "Hindi",
        genre: "Action",
        mood: "Happy",
        rating: 8.3,
        year: 2016,
        cast: [
            { name: "Aamir Khan", role: "Mahavir Singh Phogat" },
            { name: "Fatima Sana Shaikh", role: "Geeta Phogat" },
            { name: "Sanya Malhotra", role: "Babita Kumari" },
            { name: "Zaira Wasim", role: "Young Geeta" }
        ]
    },
    {
        title: "Kumbalangi Nights",
        description: "The film revolves around four brothers who share a love-hate relationship with each other.",
        poster: "https://placehold.co/500x750/141414/E50914/png?text=Kumbalangi+Nights",
        trailer: "pY-Zndy2GfU",
        language: "Malayalam",
        genre: "Comedy",
        mood: "Happy",
        rating: 8.6,
        year: 2019,
        cast: [
            { name: "Fahadh Faasil", role: "Shammi" },
            { name: "Shane Nigam", role: "Bobby" },
            { name: "Soubin Shahir", role: "Saji" },
            { name: "Sreenath Bhasi", role: "Bony" }
        ]
    }
];

function handleImageError(img) {
    img.onerror = null; // Prevent infinite loop
    img.src = 'https://placehold.co/500x750/1a1a1a/ff3131.png?text=Movie+Poster';
}

// Current Filters state
let currentFilters = {
    mood: 'all',
    language: 'all',
    genre: 'all',
    search: ''
};

function renderMovies() {
    const grid = document.getElementById('movie-grid');
    grid.innerHTML = '';

    const filteredMovies = movies.filter(movie => {
        const moodMatch = currentFilters.mood === 'all' || movie.mood === currentFilters.mood;
        const langMatch = currentFilters.language === 'all' || movie.language === currentFilters.language;
        const genreMatch = currentFilters.genre === 'all' || movie.genre === currentFilters.genre;
        const searchMatch = movie.title.toLowerCase().includes(currentFilters.search.toLowerCase()) || 
                          movie.description.toLowerCase().includes(currentFilters.search.toLowerCase()) ||
                          movie.genre.toLowerCase().includes(currentFilters.search.toLowerCase()) ||
                          movie.mood.toLowerCase().includes(currentFilters.search.toLowerCase());
        return moodMatch && langMatch && genreMatch && searchMatch;
    });

    if (filteredMovies.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #666; padding: 3rem;">No movies found for these filters.</p>';
        return;
    }

    filteredMovies.forEach((movie, index) => {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="poster-container">
                <img src="${movie.poster}" alt="${movie.title}" loading="lazy" onerror="handleImageError(this)">
                <div class="card-overlay">
                    <span class="rating">★ ${movie.rating}</span>
                </div>
                <div class="card-hover-info">
                    <button class="view-btn">View Details</button>
                </div>
            </div>
            <div class="movie-info">
                <div class="movie-meta">
                    <span class="tag lang">${movie.language}</span>
                    <span class="tag">${movie.year}</span>
                </div>
                <h3 class="movie-title" title="${movie.title}">${movie.title}</h3>
                <p class="movie-desc">${movie.description}</p>
            </div>
        `;
        
        card.addEventListener('click', () => showMovieDetails(movie));
        grid.appendChild(card);
    });
}

function showMovieDetails(movie) {
    const modal = document.getElementById('movie-modal');
    const content = document.getElementById('modal-content');
    
    content.innerHTML = `
        <div class="modal-body">
            <div class="modal-poster" id="modal-poster-area">
                <img src="${movie.poster}" alt="${movie.title}" onerror="handleImageError(this)">
                <div class="play-overlay" onclick="playTrailer('${movie.trailer}')">
                    <i class="play-icon">▶</i>
                </div>
            </div>
            <div class="modal-details">
                <span class="modal-close" id="close-modal">&times;</span>
                <div class="modal-tags">
                    <span class="tag">${movie.language}</span>
                    <span class="tag">${movie.genre}</span>
                    <span class="tag">${movie.mood}</span>
                    <span class="tag rating">★ ${movie.rating}</span>
                </div>
                <h2 class="modal-title">${movie.title} (${movie.year})</h2>
                <p class="modal-desc">${movie.description}</p>
                
                <div class="modal-cast">
                    <h3>🎭 Cast</h3>
                    <div class="cast-grid">
                        ${movie.cast ? movie.cast.map(c => `
                            <div class="cast-item">
                                <span class="cast-name">${c.name}</span>
                                <span class="cast-role">${c.role}</span>
                            </div>
                        `).join('') : '<p class="cast-role" style="grid-column: 1/-1;">Cast information coming soon.</p>'}
                    </div>
                </div>

                <div class="modal-actions">
                    <button class="btn active" onclick="playTrailer('${movie.trailer}')">Watch Trailer</button>
                    <button class="btn">Add to List</button>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    
    document.getElementById('close-modal').onclick = () => {
        modal.classList.remove('active');
        content.innerHTML = ''; // Stop video if playing
    };
}

function playTrailer(videoId) {
    const posterArea = document.getElementById('modal-poster-area');
    posterArea.innerHTML = `
        <div class="video-container">
            <iframe 
                src="https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&enablejsapi=1" 
                frameborder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowfullscreen>
            </iframe>
        </div>
    `;
}

// Close modal when clicking outside
window.onclick = (event) => {
    const modal = document.getElementById('movie-modal');
    if (event.target == modal) {
        modal.classList.remove('active');
    }
}

// Search logic
const searchInput = document.getElementById('search-input');
searchInput.addEventListener('input', (e) => {
    currentFilters.search = e.target.value;
    renderMovies();
});

// Attach event listeners to all filter buttons
document.querySelectorAll('.btn').forEach(btn => {
    if (btn.getAttribute('data-filter-type')) {
        btn.addEventListener('click', () => {
            const type = btn.getAttribute('data-filter-type');
            const value = btn.getAttribute('data-value');

            // Update state
            currentFilters[type] = value;

            // Update UI (active state)
            const parent = btn.parentElement;
            parent.querySelectorAll('.btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Re-render
            renderMovies();
        });
    }
});

// Initial Render
renderMovies();

// Hero Trailer Logic
document.getElementById('hero-trailer-btn').addEventListener('click', () => {
    // Batman movie object (it's in our list)
    const batman = movies.find(m => m.title === "The Batman");
    if (batman) {
        showMovieDetails(batman);
        playTrailer(batman.trailer);
    }
});
