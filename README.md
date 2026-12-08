
<div align="center">

---

<div align="center">

## Project overview

**Integration Career Institute**, led by **Om Suthar Sir & Team**, is a coaching centre in Vaishali Nagar West, Jaipur. This project gives the institute a clear online presence where students and parents can explore classes, subjects, teaching highlights, student results, facilities, location, and ways to enquire.

The website covers coaching for **Classes 1–12**, including **Science, Commerce, and Humanities** options for Classes 11–12. A prospective family can browse the centre and its offerings, then use the free-demo form to prepare an enquiry for WhatsApp.

## Why this project

Jaipur has many coaching hubs, and families need clear information to compare nearby options. This project focuses on a rising local centre and the questions students and parents may have before visiting or joining: Which classes and subjects are available? What is the teaching approach? Where is the centre? How can a family ask about a demo?

The project was selected by Aalisha Kohli, whose senior-secondary PCM background informed her interest in how students find subject support and make coaching choices.

## Who the website is for

| Visitor                        | What they need                                           | What the site offers                                                          |
| ------------------------------ | -------------------------------------------------------- | ----------------------------------------------------------------------------- |
| Students in Classes 1–12      | Find the right class, stream, or subject support         | Course sections and class/stream choices                                      |
| Parents and guardians          | Understand the centre, teaching approach, and facilities | Institute overview, FAQs, results, gallery, and location                      |
| Families considering enrolment | Ask a question or try a class before deciding            | Three-day free-demo information, call and WhatsApp links, and an enquiry form |

## Features

- **Responsive, mobile-first layout** for browsing on phones, tablets, and desktops.
- **Courses and streams** for Classes 1–5, 6–10, and 11–12, including Science, Commerce, and Humanities.
- **Student achievement reel** highlighting board results shared by the institute.
- **Filterable photo gallery** with an accessible full-screen viewer.
- **Institute information** covering the teaching approach, small batches, weekly tests, and facilities.
- **Location tools** with an embedded map, directions, phone, and WhatsApp links.
- **Parent FAQs** and a short explanation of how the three-day free demo works.
- **Validated demo enquiry form** that prepares a message for WhatsApp.
- **Accessibility details**, including skip navigation, ARIA tabs, keyboard controls, and reduced-motion support.

## How the enquiry flow works

```mermaid
flowchart LR
    A[Browse the institute] --> B[Compare classes and streams]
    B --> C[Review results, gallery, FAQs and location]
    C --> D[Enter student name, class and parent phone]
    D --> E{Form details valid?}
    E -- No --> F[Show a helpful validation message]
    F --> D
    E -- Yes --> G[Prepare a WhatsApp enquiry]
    G --> H[Visitor reviews and chooses whether to send]
```

The form does **not** send information to a project server or save it in a database. After validation, it opens WhatsApp with a pre-filled message for the visitor to review and send.

## How the site is structured

```mermaid
flowchart TB
    Visitor[Student or parent] --> HTML[index.html<br/>Content and page sections]
    HTML --> CSS[style.css<br/>Responsive styles and visual system]
    HTML --> JS[script.js<br/>Tabs, reel, gallery, menu and form]
    JS --> Local[Images and content bundled with the site]
    JS --> WhatsApp[WhatsApp handoff after form validation]
    HTML --> Maps[Google Maps and directions links]
    HTML --> Phone[Phone and direct WhatsApp links]
```

This is a **static front-end website**. It has no separate application server or database. The JavaScript handles the page interactions in the visitor’s browser, while the website host serves the project files.

## Technology

| Area               | Technology                                      | Use in this project                                                     |
| ------------------ | ----------------------------------------------- | ----------------------------------------------------------------------- |
| Page structure     | HTML5                                           | Content, metadata, navigation, and sections                             |
| Styling            | Pre-built Tailwind CSS utilities and custom CSS | Layout, responsive behavior, and visual design in `style.css`         |
| Interactions       | Vanilla JavaScript                              | Course tabs, topper reel, gallery, menu, and demo form in `script.js` |
| Typography         | Google Fonts                                    | Website type styling                                                    |
| Map and directions | Google Maps links/embed                         | Help visitors locate the centre                                         |
| Hosting            | Vercel                                          | Live version linked above                                               |

There is no package installation or build step required for local preview.

## Repository structure

```text
END_TERM_WEBSITE_SUBMISSION/
├── images/          # Institute, classroom, poster, and student images
├── index.html       # Page structure, content, metadata, and links
├── style.css        # Pre-built utilities and custom responsive styles
├── script.js        # Toppers reel, gallery, tabs, menu, and demo form
└── README.md        # Project guide and setup notes
```

## Run it locally

1. Clone or download this repository.

   ```bash
   git clone https://github.com/aalishakohli5-cmyk/END_TERM_WEBSITE_SUBMISSION.git
   cd END_TERM_WEBSITE_SUBMISSION
   ```
2. Open `index.html` in a browser.

No dependencies or build command are needed for a basic preview.

## Deployment

The submitted live version is hosted on Vercel:

**[Open Integration Career Institute website](https://integration-institute-chi.vercel.app/)**

The repository can also be served as a static site. For GitHub Pages, choose the `main` branch and repository root in the repository’s Pages settings. If the project is deployed elsewhere, update this README’s live website badge and link to match.

## Updating the site

- Edit headings, sections, and links in `index.html`.
- Update colors, layout, and responsive styling in `style.css`.
- Update gallery entries, topper reel content, tabs, and form behavior in `script.js`.
- Add or replace approved project images in `images/` and update their paths in the page or script.
- If the centre’s phone number changes, update it everywhere it appears, including the WhatsApp handoff in `script.js`.
- If the address changes, update the page text and associated map/directions links.

## Permissions and student information

Permission has been received to use the institute as this academic case study and to include the institute materials used in the project. Student photos and result information should only be reused or republished with the appropriate permission.

## Project details

- **Student:** Aalisha Kohli
- **Roll number:** 26120015
- **Project:** Web Development Final Project
- **Business:** Integration Career Institute, Vaishali Nagar West, Jaipur
- **Address shown on the website:** 15-C, Sunder Nagar, Rangoli Garden Road, Vaishali Nagar West, Jaipur

---

<div align="center">
