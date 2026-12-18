# QTify

QTify is a music-browsing web app built with React. You can browse top and new albums, filter songs by genre, search albums, open an album's track list and play songs from a player at the bottom of the screen.

**Live demo:** https://l-square-q-tify-neon-alpha.vercel.app

Built for Crio.Do's *Build QTify* project, from the Figma design Crio provided.

![QTify home page with the hero banner, Top Albums carousel and music player](screenshots/home.jpg)

## Screenshots

| Songs by genre | Album search |
| --- | --- |
| ![Songs section filtered to Rock, with a song playing in the bottom player](screenshots/songs.jpg) | ![Search dropdown listing matching albums with covers, artists and follows](screenshots/search.jpg) |
| **Album page** | **Feedback form** |
| ![Album page with cover, details, Shuffle and Add to library buttons, and a paginated track list](screenshots/album.jpg) | ![Feedback form pop-up over a dark backdrop](screenshots/feedback.jpg) |
| **FAQs** | |
| ![FAQ accordions with the first answer open](screenshots/faq.jpg) | |

## Features

- **Navbar** with the QTify logo, an album search bar and a "Give Feedback" button.
- **Hero** banner with a headphones illustration.
- **Top Albums and New Albums** sections. Each starts as a carousel with custom arrow buttons; **Show All** switches it to a full grid and **Collapse** switches it back.
- **Songs** section with genre tabs (All, Jazz, Rock, Pop, Blues) loaded from the API. Each song card shows its likes.
- **Search dropdown** that suggests matching albums as you type, with their cover, artists and follows. It works with the mouse or with the arrow keys and Enter.
- **Album page** (`/album/:slug`) with the cover, description, song count, total length and follows, and a track list split into pages of 13 songs. It also has **Shuffle** and **Add to library** buttons; the library is saved in the browser.
- **Music player** fixed to the bottom of every page, with play/pause and a seekable progress bar. Click any song card or track to play it.
- **Feedback form** in a pop-up over a dark backdrop.
- **FAQs** shown as expandable accordions.

> The QTify API has no audio files, so the player uses royalty-free [SoundHelix](https://www.soundhelix.com/) demo tracks. Each song always maps to the same track. The feedback form shows a thank-you message but doesn't send anything, because there is no feedback API.

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 19 (Create React App) |
| Components | Material UI 9 (Tabs, Chip, Accordion, Modal, Pagination) |
| Carousel | Swiper |
| Routing | React Router 7 |
| Data | Axios |
| Styles | CSS Modules, Poppins font |
| Tests | Jest and React Testing Library |
| Hosting | Vercel |

Data comes from Crio's QTify API at `https://qtify-backend.labs.crio.do`:

| Endpoint | Used for |
| --- | --- |
| `GET /albums/top` | Top Albums section and search |
| `GET /albums/new` | New Albums section and search |
| `GET /songs` | Songs section |
| `GET /genres` | Genre tabs |
| `GET /album/:slug` | Album page |
| `GET /faq` | FAQs |

## Run it locally

You need Node.js 18 or newer.

```bash
git clone https://github.com/Vsr4661/L-square-QTify.git
cd L-square-QTify/qtify
npm install
npm start
```

The app opens at http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm start` | Runs the development server |
| `npm test` | Runs the tests in watch mode |
| `npm run build` | Builds the production version into `qtify/build` |

## Project structure

```
qtify/
├── public/               HTML page and icons
├── vercel.json           Sends every path to index.html so album links work
└── src/
    ├── api/api.js        Calls to the QTify API
    ├── assets/           Logo, headphones and arrow images from the Figma design
    ├── components/
    │   ├── Button/       Black button with green text
    │   ├── Card/         Album or song card with a follows/likes chip
    │   ├── Carousel/     Swiper carousel and its left/right arrows
    │   ├── FAQ/          FAQ accordions
    │   ├── FeedbackModal/
    │   ├── Hero/
    │   ├── Logo/
    │   ├── Navbar/
    │   ├── Player/       Bottom music player
    │   ├── Search/       Search bar and its dropdown
    │   └── Section/      Album grid/carousel and the Songs section with tabs
    ├── context/          Player state shared across pages
    ├── pages/
    │   ├── Home/         Hero, album sections, songs and FAQs
    │   └── Album/        Album details and paginated track list
    ├── utils/format.js   Time and duration formatting
    └── App.js            Routes and layout
```

## Deployment

The app is deployed on Vercel with **Root Directory** set to `qtify`. Every push to `main` deploys a new version automatically.
