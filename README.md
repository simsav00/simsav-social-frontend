# simsav-social-frontend

The front-end for the simsav social media web application.

**Version:** Open Beta v2026.12.2 · **Created:** 2026-06-02 · **Updated:** 2026-12-08


## Environment variables
Create an `.env` file in the root directory of the project. These variables are mandatory to define ensuring the app works as expected:

- `VITE_BACKEND_API_KEY`: API key in order to authorise the backend on every request.
- `VITE_BACKEND_URL`: The url that points to the backend server.
- `VITE_TURNSTILE_SITE_KEY`: Client-side key (SiteKey) for Cloudflare Turnstile functionallity.

## Getting started
```bash
# Install dependencies
npm i

# Run it locally
npm run dev

# Go production
npm run build
```

## Tech Stack
* React `19.3.1`
* Vite `8.4.1`
* React Compiler `1.0.0`
* React Router `7.18.7`
* i18next `26.3.1`
* Tailwind CSS `3.4.19`
* PostCSS `8.5.15`
* Autoprefixer `10.5.0`
* tw-animate-css `1.4.0`
* Class Variance Authority `0.7.1`
* clsx `2.1.1`
* tailwind-merge `3.6.0`
* Boxicons `1.0.3`
* BProgress `1.2.7`
* Cloudflare Turnstile `1.6.3`
* ESLint `10.16.0`

## Project structure (For reference only)
```
├── index.html
├── jsconfig.json
├── netlify.toml
├── package.json
├── package-lock.json
├── postcss.config.js
├── public
│   └── logo
│       ├── logo-192.png
│       ├── logo-512.png
│       ├── logo-512.webp
│       ├── logo-96.webp
│       └── react.svg
├── README.md
├── src
│   ├── app
│   │   ├── App.jsx
│   │   ├── assets
│   │   │   ├── css
│   │   │   │   ├── animations.css
│   │   │   │   ├── index.css
│   │   │   │   └── theme.css
│   │   │   └── locales
│   │   │       ├── EModEng.json
│   │   │       ├── en.json
│   │   │       ├── id.json
│   │   │       ├── my.json
│   │   │       └── tr.json
│   │   ├── context
│   │   │   ├── AuthContext.jsx
│   │   │   ├── DialogueContext.jsx
│   │   │   ├── FlashContext.jsx
│   │   │   └── ThemeContext.jsx
│   │   ├── features
│   │   │   ├── auth
│   │   │   │   ├── AuthTemplate.jsx
│   │   │   │   └── TurnstileField.jsx
│   │   │   ├── comment
│   │   │   │   └── CommentTemplate.jsx
│   │   │   ├── loading
│   │   │   │   └── LoadingScreen.jsx
│   │   │   ├── localisation
│   │   │   │   └── LanguageSwitcher.jsx
│   │   │   ├── post
│   │   │   │   ├── PostCard
│   │   │   │   │   ├── PostCard.jsx
│   │   │   │   │   ├── PostFooterButton.jsx
│   │   │   │   │   └── PostFooterSection.jsx
│   │   │   │   └── PostTemplate.jsx
│   │   │   ├── security
│   │   │   │   └── ProtectedRoute.jsx
│   │   │   ├── shared
│   │   │   │   ├── AnimatedList.jsx
│   │   │   │   ├── Badge.jsx
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Dropdown.jsx
│   │   │   │   ├── FluentCard.jsx
│   │   │   │   ├── FormCard.jsx
│   │   │   │   ├── IconButton.jsx
│   │   │   │   ├── InfiniteScroll.jsx
│   │   │   │   ├── InputField.jsx
│   │   │   │   ├── SmallText.jsx
│   │   │   │   └── Stats.jsx
│   │   │   ├── theme
│   │   │   │   └── ThemeSwitcher.jsx
│   │   │   └── user
│   │   │       ├── UserCard.jsx
│   │   │       └── UserTemplate.jsx
│   │   ├── hooks
│   │   │   ├── useInfiniteList.js
│   │   │   └── useSubmit.js
│   │   ├── i18n.js
│   │   ├── layouts
│   │   │   ├── BottomNav.jsx
│   │   │   ├── Header.jsx
│   │   │   └── Layout.jsx
│   │   ├── pages
│   │   │   ├── AllUsers.jsx
│   │   │   ├── AppSettings.jsx
│   │   │   ├── EditPost.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── NewPost.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── UserArea.jsx
│   │   │   ├── ViewPost.jsx
│   │   │   └── ViewUser.jsx
│   │   └── utils
│   │       └── AppError.js
│   ├── backend
│   │   ├── api
│   │   │   ├── api.js
│   │   │   ├── Auth.js
│   │   │   ├── Comment.js
│   │   │   ├── Post.js
│   │   │   └── User.js
│   │   └── services
│   │       ├── Auth.js
│   │       ├── Comment.js
│   │       ├── Post.js
│   │       └── User.js
│   └── main.jsx
├── tailwind.config.js
└── vite.config.js

27 directories, 78 files

28 directories, 77 files
```
### FYI, being a beta version:
<small>It contains some notable bugs that ive spotted and will plan to fix them later in my spare time.</small>
