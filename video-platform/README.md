# VideoHub - YouTube-Like Video Platform

A modern, responsive video platform built with HTML, CSS, and JavaScript that mimics YouTube's interface and functionality without adult content.

## Features

### 🎥 Core Features
- **YouTube-like Interface**: Clean, modern design similar to YouTube
- **Video Grid Layout**: Responsive grid showing trending videos
- **Category Filtering**: Filter videos by category (Music, Gaming, News, Education, Sports, etc.)
- **Search Functionality**: Search videos by title or channel name
- **Video Modal**: Click on any video to see details in a modal
- **Infinite Scroll**: Automatically loads more videos as you scroll
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile

### 🎨 Design Features
- **Dark Theme**: Modern dark mode interface
- **Smooth Animations**: Hover effects and transitions
- **Collapsible Sidebar**: Toggle sidebar navigation
- **Category Tabs**: Easy category switching
- **Video Cards**: Thumbnail, duration, views, and channel info

### 📱 Categories
- All Videos
- Music
- Gaming
- News
- Education
- Sports
- Entertainment
- Technology
- Nature

## Installation & Setup

### Prerequisites
- Python 3.x installed on your system
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Quick Start

1. **Navigate to the project directory:**
   ```bash
   cd projects/video-platform
   ```

2. **Start the server:**
   ```bash
   python server.py
   ```

3. **Open your browser:**
   - The server will automatically open `http://localhost:8080` in your default browser
   - If it doesn't open automatically, manually navigate to `http://localhost:8080`

### Alternative Setup (Without Python Server)

If you prefer not to use the Python server, you can:

1. **Use any local server:**
   - VS Code Live Server extension
   - Node.js http-server
   - PHP built-in server
   - Any other static file server

2. **Direct file opening (limited functionality):**
   - Open `templates/index.html` directly in your browser
   - Note: Some features may not work due to CORS restrictions

## Project Structure

```
video-platform/
├── static/
│   ├── css/
│   │   └── style.css          # Complete styling
│   ├── js/
│   │   └── script.js          # All JavaScript functionality
│   └── images/                # Image assets (if needed)
├── templates/
│   └── index.html             # Main HTML file
├── server.py                  # Python development server
└── README.md                  # This file
```

## Features Explained

### 🏠 Home Screen
- Displays a grid of trending videos
- Shows video thumbnails, titles, channels, views, and upload time
- Infinite scroll loads more content automatically

### 🔍 Search & Filter
- **Search Bar**: Find videos by title or channel
- **Category Tabs**: Filter videos by specific categories
- **Real-time Filtering**: Instant results as you type

### 📱 Responsive Design
- **Desktop**: Full sidebar, multi-column grid
- **Tablet**: Collapsible sidebar, adjusted grid
- **Mobile**: Hidden sidebar (hamburger menu), single column

### 🎯 Interactive Elements
- **Video Cards**: Hover effects with play button overlay
- **Video Modal**: Click any video to see expanded view
- **Sidebar Navigation**: Toggle menu for easy access
- **Smooth Animations**: All interactions have smooth transitions

## Sample Data

The application includes 12 sample videos across different categories:
- Nature documentaries
- Educational content
- Gaming highlights
- Music videos
- Technology news
- Sports content
- Entertainment videos
- News updates

Additional videos are automatically generated as you scroll for testing purposes.

## Browser Compatibility

✅ **Fully Supported:**
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

⚠️ **Partially Supported:**
- Internet Explorer (not recommended)

## Customization

### Adding Your Own Videos
Edit the `videoData` array in `static/js/script.js`:

```javascript
{
    id: 13,
    title: "Your Video Title",
    channel: "Your Channel Name",
    views: "1.2M",
    timestamp: "1 day ago",
    duration: "15:30",
    thumbnail: "your-thumbnail.jpg",
    channelAvatar: "your-avatar.jpg",
    category: "music"
}
```

### Changing Colors
Modify CSS variables in `static/css/style.css`:
- `#0f0f0f` - Background color
- `#f1f1f1` - Text color
- `#ff0000` - Accent color (red)

### Adding Categories
1. Add new category to the HTML in `templates/index.html`
2. Update the `categoryMap` in `static/js/script.js`
3. Add sample videos with the new category

## Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Grid and Flexbox
- **JavaScript ES6+**: Modern JavaScript features
- **Font Awesome**: Icons
- **Picsum Photos**: Placeholder images

### Performance Features
- Lazy loading simulation
- Optimized animations
- Efficient DOM manipulation
- Minimal external dependencies

## Troubleshooting

### Common Issues

**Server won't start:**
- Check if port 8080 is already in use
- Try a different port by modifying `PORT = 8080` in `server.py`

**Images not loading:**
- Check your internet connection
- Picsum Photos service might be temporarily unavailable

**Styling issues:**
- Clear browser cache
- Ensure all CSS files are properly linked
- Check browser console for errors

**JavaScript not working:**
- Check browser console for errors
- Ensure all script tags are properly closed
- Verify file paths are correct

## License

This project is for educational purposes. Feel free to modify and use as needed.

## Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

If you encounter any issues or have questions:
1. Check the troubleshooting section above
2. Verify your setup matches the requirements
3. Test in a different browser
4. Check browser console for errors
