# Vintage Blog

A retro Apple II inspired blog with a vintage computing aesthetic.

## Features

- **Apple II Inspired Design**: Dark background with off-white text (#e8e8e8 on #1a1a1a) for an authentic vintage feel
- **CRT Scanline Effects**: Visual authenticity with subtle scanline effects
- **Client-Side Search**: Instant search through post titles and content
- **Simple & Lightweight**: Pure HTML, CSS, and JavaScript - no dependencies
- **Responsive Design**: Works on modern browsers while maintaining retro look

## Getting Started

### Setup

1. Clone this repository:
   ```bash
   git clone https://github.com/fujiwhitewebsite/green-screen-blog.git
   cd green-screen-blog
   ```

2. Open `index.html` in your browser to view locally

3. To deploy on GitHub Pages:
   - Go to repository Settings → Pages
   - Set source to `main` branch
   - Your blog will be live at `https://fujiwhitewebsite.github.io/green-screen-blog/`

## Adding Blog Posts

Edit `index.html` and add new articles in the main section:

```html
<article class="post">
    <h2 class="post-title">] Your Post Title</h2>
    <p class="post-date">2026-02-18</p>
    <p class="post-content">Your post content here...</p>
</article>
```

## Search Functionality

The search feature is built into `script.js` and searches through:
- Post titles
- Post content

Simply type in the search bar to filter posts in real-time (client-side, no server required).

## Customization

### Change Colors
Edit `styles.css` and modify:
- `background-color: #1a1a1a;` - Change the dark background color
- `color: #e8e8e8;` - Change the off-white text color

### Adjust Scanline Effect
Modify the `@keyframes scanlines` animation in `styles.css` for different intensities.

### Change Font
Update the `font-family` property in `styles.css` to use different monospace fonts.

## Browser Support

Works on all modern browsers (Chrome, Firefox, Safari, Edge).

## License

Free to use and modify. Enjoy your retro computing experience! 🍎💚