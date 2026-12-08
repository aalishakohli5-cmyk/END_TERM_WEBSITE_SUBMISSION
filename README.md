# Integration Career Institute Website

A responsive static website for **Integration Career Institute**, led by **Om Suthar Sir & Team** in Vaishali Nagar West, Jaipur.

The site promotes courses for Classes 1–12, highlights board results, showcases the institute, and provides a 3-day free-demo enquiry flow through WhatsApp.

<p align="center">
  <img src="images/building.jpg" alt="Front view of Integration Career Institute" width="720">
</p>

## Features

- Mobile-first, responsive layout
- Courses for Classes 1–5, 6–10, and 11–12
- Science, Commerce, and Humanities sections
- Animated board-toppers reel
- Filterable gallery with an accessible full-screen lightbox
- Google Maps embed, directions, phone, and WhatsApp links
- Validated demo form that opens a pre-filled WhatsApp message
- Frequently asked questions and demo process
- Skip navigation, ARIA tabs, keyboard controls, and reduced-motion support

## Technology

| Area | Technology |
| --- | --- |
| Structure | HTML5 |
| Styling | Pre-built Tailwind CSS utilities and custom CSS |
| Interactivity | Vanilla JavaScript |
| Typography | Google Fonts |
| Location | Google Maps |
| Hosting | GitHub Pages or another static host |

There is no build process or package installation required.

## Project Structure

```text
.
├── index.html    # Page structure, content, metadata, and external links
├── style.css     # Pre-built Tailwind utilities and custom styles
├── script.js     # Toppers reel, gallery, tabs, menu, and demo form
└── images/       # Institute, classroom, poster, and student images
```

## Run Locally

1. Open `index.html` directly in a browser, or
2. Start a local static server:

```bash
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000).

## Deploy to GitHub Pages

1. Push the project to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the `main` branch and the repository root.
5. Save and wait for GitHub Pages to publish the site.

The project can also be deployed to Netlify, Vercel, Cloudflare Pages, or another static hosting provider.

## Demo Booking

The demo form validates:

- Student name
- Class or stream
- A 10-digit Indian mobile number

After successful validation, it opens WhatsApp with a pre-filled enquiry addressed to:

**Phone / WhatsApp:** +91 95874 88284

The form does not submit or store personal information on a server.

## Customization

- Edit page content and section layout in `index.html`.
- Change colors and visual styles in `style.css`.
- Update topper data and gallery entries in `script.js`.
- Replace or add assets in `images/`.
- Update the WhatsApp number consistently in `index.html` and `script.js`.
- Update the address and Google Maps links in `index.html`.

## Content and Assets

Institute, classroom, gallery, and student-result assets should only be used with appropriate permission. Do not publish or reuse student images or result information without consent.

## Location

**Integration Career Institute**  
15-C, Sunder Nagar, Rangoli Garden Road  
Vaishali Nagar West, Jaipur
