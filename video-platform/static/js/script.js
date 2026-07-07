// Sample video data
const videoData = [
    {
        id: 1,
        title: "Amazing Nature Documentary - 4K Ultra HD",
        channel: "Nature Channel",
        views: "2.5M",
        timestamp: "2 days ago",
        duration: "45:23",
        thumbnail: "https://picsum.photos/seed/video1/400/225.jpg",
        channelAvatar: "https://picsum.photos/seed/channel1/36/36.jpg",
        category: "nature"
    },
    {
        id: 2,
        title: "Learn Web Development - Complete Course 2024",
        channel: "Code Academy",
        views: "850K",
        timestamp: "1 week ago",
        duration: "3:24:15",
        thumbnail: "https://picsum.photos/seed/video2/400/225.jpg",
        channelAvatar: "https://picsum.photos/seed/channel2/36/36.jpg",
        category: "education"
    },
    {
        id: 3,
        title: "Best Gaming Moments of 2024",
        channel: "Gamer Pro",
        views: "5.2M",
        timestamp: "3 days ago",
        duration: "18:45",
        thumbnail: "https://picsum.photos/seed/video3/400/225.jpg",
        channelAvatar: "https://picsum.photos/seed/channel3/36/36.jpg",
        category: "gaming"
    },
    {
        id: 4,
        title: "Relaxing Music for Study and Focus",
        channel: "Calm Music",
        views: "1.8M",
        timestamp: "1 month ago",
        duration: "2:15:30",
        thumbnail: "https://picsum.photos/seed/video4/400/225.jpg",
        channelAvatar: "https://picsum.photos/seed/channel4/36/36.jpg",
        category: "music"
    },
    {
        id: 5,
        title: "Latest Technology News and Innovations",
        channel: "Tech Weekly",
        views: "420K",
        timestamp: "5 hours ago",
        duration: "12:18",
        thumbnail: "https://picsum.photos/seed/video5/400/225.jpg",
        channelAvatar: "https://picsum.photos/seed/channel5/36/36.jpg",
        category: "technology"
    },
    {
        id: 6,
        title: "Workout Routine - Full Body Training",
        channel: "Fitness Guru",
        views: "980K",
        timestamp: "4 days ago",
        duration: "35:42",
        thumbnail: "https://picsum.photos/seed/video6/400/225.jpg",
        channelAvatar: "https://picsum.photos/seed/channel6/36/36.jpg",
        category: "sports"
    },
    {
        id: 7,
        title: "Breaking News - World Update",
        channel: "News Network",
        views: "3.1M",
        timestamp: "2 hours ago",
        duration: "8:15",
        thumbnail: "https://picsum.photos/seed/video7/400/225.jpg",
        channelAvatar: "https://picsum.photos/seed/channel7/36/36.jpg",
        category: "news"
    },
    {
        id: 8,
        title: "Comedy Special - Stand Up Show",
        channel: "Laugh Factory",
        views: "6.7M",
        timestamp: "1 day ago",
        duration: "58:32",
        thumbnail: "https://picsum.photos/seed/video8/400/225.jpg",
        channelAvatar: "https://picsum.photos/seed/channel8/36/36.jpg",
        category: "entertainment"
    },
    {
        id: 9,
        title: "Cooking Masterclass - Italian Cuisine",
        channel: "Chef's Table",
        views: "560K",
        timestamp: "6 days ago",
        duration: "22:10",
        thumbnail: "https://picsum.photos/seed/video9/400/225.jpg",
        channelAvatar: "https://picsum.photos/seed/channel9/36/36.jpg",
        category: "education"
    },
    {
        id: 10,
        title: "Epic Movie Trailers 2024",
        channel: "Movie Zone",
        views: "4.2M",
        timestamp: "12 hours ago",
        duration: "15:28",
        thumbnail: "https://picsum.photos/seed/video10/400/225.jpg",
        channelAvatar: "https://picsum.photos/seed/channel10/36/36.jpg",
        category: "entertainment"
    },
    {
        id: 11,
        title: "Electronic Music Festival 2024",
        channel: "EDM Life",
        views: "2.9M",
        timestamp: "3 days ago",
        duration: "1:45:20",
        thumbnail: "https://picsum.photos/seed/video11/400/225.jpg",
        channelAvatar: "https://picsum.photos/seed/channel11/36/36.jpg",
        category: "music"
    },
    {
        id: 12,
        title: "Science Experiments You Can Do at Home",
        channel: "Science Kids",
        views: "1.2M",
        timestamp: "2 weeks ago",
        duration: "28:45",
        thumbnail: "https://picsum.photos/seed/video12/400/225.jpg",
        channelAvatar: "https://picsum.photos/seed/channel12/36/36.jpg",
        category: "education"
    }
];

// Category mapping
const categoryMap = {
    'music': 'music',
    'gaming': 'gaming', 
    'news': 'news',
    'education': 'education',
    'sports': 'sports',
    'entertainment': 'entertainment',
    'technology': 'technology',
    'nature': 'nature'
};

// DOM Elements
const videoGrid = document.getElementById('videoGrid');
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const tabBtns = document.querySelectorAll('.tab-btn');
const videoModal = document.getElementById('videoModal');
const closeModal = document.getElementById('closeModal');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.querySelector('.search-btn');

// Current filter state
let currentCategory = 'all';
let currentSearchTerm = '';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    renderVideos(videoData);
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Menu toggle
    menuBtn.addEventListener('click', toggleSidebar);
    
    // Category tabs
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.category;
            setActiveCategory(category);
            filterVideos();
        });
    });
    
    // Modal controls
    closeModal.addEventListener('click', closeVideoModal);
    videoModal.addEventListener('click', function(e) {
        if (e.target === videoModal) {
            closeVideoModal();
        }
    });
    
    // Search functionality
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    // Escape key to close modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && videoModal.classList.contains('active')) {
            closeVideoModal();
        }
    });
}

// Toggle sidebar
function toggleSidebar() {
    sidebar.classList.toggle('active');
    sidebar.classList.toggle('hidden');
}

// Set active category
function setActiveCategory(category) {
    currentCategory = category;
    tabBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === category) {
            btn.classList.add('active');
        }
    });
}

// Filter videos based on category and search
function filterVideos() {
    let filteredVideos = videoData;
    
    // Filter by category
    if (currentCategory !== 'all') {
        filteredVideos = filteredVideos.filter(video => 
            categoryMap[video.category] === currentCategory
        );
    }
    
    // Filter by search term
    if (currentSearchTerm) {
        filteredVideos = filteredVideos.filter(video =>
            video.title.toLowerCase().includes(currentSearchTerm.toLowerCase()) ||
            video.channel.toLowerCase().includes(currentSearchTerm.toLowerCase())
        );
    }
    
    renderVideos(filteredVideos);
}

// Perform search
function performSearch() {
    currentSearchTerm = searchInput.value.trim();
    filterVideos();
}

// Render videos to the grid
function renderVideos(videos) {
    videoGrid.innerHTML = '';
    
    if (videos.length === 0) {
        videoGrid.innerHTML = `
            <div class="no-results">
                <h3>No videos found</h3>
                <p>Try adjusting your filters or search terms</p>
            </div>
        `;
        return;
    }
    
    videos.forEach(video => {
        const videoCard = createVideoCard(video);
        videoGrid.appendChild(videoCard);
    });
}

// Create video card element
function createVideoCard(video) {
    const card = document.createElement('div');
    card.className = 'video-card';
    card.innerHTML = `
        <div class="video-thumbnail">
            <img src="${video.thumbnail}" alt="${video.title}">
            <div class="video-duration">${video.duration}</div>
            <div class="play-button">
                <i class="fas fa-play"></i>
            </div>
        </div>
        <div class="video-info">
            <img src="${video.channelAvatar}" alt="${video.channel}" class="channel-avatar">
            <div class="video-details">
                <h3 class="video-title">${video.title}</h3>
                <div class="video-metadata">
                    <a href="#" class="channel-name">${video.channel}</a>
                    <div>${video.views} views • ${video.timestamp}</div>
                </div>
            </div>
        </div>
    `;
    
    // Add click event to open modal
    card.addEventListener('click', function() {
        openVideoModal(video);
    });
    
    return card;
}

// Open video modal
function openVideoModal(video) {
    document.getElementById('modalVideoThumbnail').src = video.thumbnail;
    document.getElementById('modalVideoTitle').textContent = video.title;
    document.getElementById('modalVideoViews').textContent = video.views;
    document.getElementById('modalVideoDate').textContent = video.timestamp;
    
    videoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close video modal
function closeVideoModal() {
    videoModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Simulate loading more videos (infinite scroll)
window.addEventListener('scroll', function() {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 1000) {
        loadMoreVideos();
    }
});

// Load more videos (simulated)
function loadMoreVideos() {
    // Show loading indicator
    const existingVideos = videoGrid.querySelectorAll('.video-card').length;
    
    // Generate more random videos
    const newVideos = generateRandomVideos(4, existingVideos);
    
    // Append new videos
    newVideos.forEach(video => {
        const videoCard = createVideoCard(video);
        videoGrid.appendChild(videoCard);
    });
}

// Generate random video data
function generateRandomVideos(count, startId) {
    const categories = ['music', 'gaming', 'news', 'education', 'sports', 'entertainment', 'technology', 'nature'];
    const channels = [
        'Tech Channel', 'Music World', 'Gaming Hub', 'News Today', 
        'Learning Lab', 'Sports Central', 'Entertainment Plus', 'Nature Docs',
        'Digital Life', 'Creative Studio', 'Science World', 'Music Beats'
    ];
    
    const videos = [];
    
    for (let i = 0; i < count; i++) {
        const id = startId + i + 1;
        const category = categories[Math.floor(Math.random() * categories.length)];
        const channel = channels[Math.floor(Math.random() * channels.length)];
        
        videos.push({
            id: id,
            title: `Amazing Video ${id} - ${category.charAt(0).toUpperCase() + category.slice(1)} Content`,
            channel: channel,
            views: generateRandomViews(),
            timestamp: generateRandomTimestamp(),
            duration: generateRandomDuration(),
            thumbnail: `https://picsum.photos/seed/video${id}/400/225.jpg`,
            channelAvatar: `https://picsum.photos/seed/channel${id}/36/36.jpg`,
            category: category
        });
    }
    
    return videos;
}

// Generate random view count
function generateRandomViews() {
    const views = Math.floor(Math.random() * 10000000);
    if (views >= 1000000) {
        return (views / 1000000).toFixed(1) + 'M';
    } else if (views >= 1000) {
        return (views / 1000).toFixed(1) + 'K';
    }
    return views.toString();
}

// Generate random timestamp
function generateRandomTimestamp() {
    const units = ['hours', 'days', 'weeks', 'months'];
    const unit = units[Math.floor(Math.random() * units.length)];
    const value = Math.floor(Math.random() * 30) + 1;
    
    if (value === 1) {
        return `1 ${unit.slice(0, -1)} ago`;
    }
    return `${value} ${unit} ago`;
}

// Generate random duration
function generateRandomDuration() {
    const minutes = Math.floor(Math.random() * 60);
    const seconds = Math.floor(Math.random() * 60);
    const hours = Math.floor(Math.random() * 4);
    
    if (hours > 0) {
        return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

// Add CSS for no results message
const noResultsStyle = document.createElement('style');
noResultsStyle.textContent = `
    .no-results {
        grid-column: 1 / -1;
        text-align: center;
        padding: 60px 20px;
        color: #aaa;
    }
    
    .no-results h3 {
        font-size: 24px;
        margin-bottom: 12px;
        color: #f1f1f1;
    }
    
    .no-results p {
        font-size: 16px;
        margin: 0;
    }
`;
document.head.appendChild(noResultsStyle);
