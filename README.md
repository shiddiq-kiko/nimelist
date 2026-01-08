# AniManga - Comprehensive Anime & Manga Library

**AniManga** is a modern, responsive React application that serves as a discovery hub for anime and manga enthusiasts. Built with the **Jikan API v4** (unofficial MyAnimeList API), it offers a rich user experience for browsing, searching, and exploring detailed information about your favorite titles, characters, and voice actors.

## 🚀 Features

### 🏠 Home & Discovery
*   **Dynamic Home Page**: Features horizontal scrolling lists for "Top Airing Anime", "Top Upcoming Anime", and "Top Popular Manga".
*   **Dedicated Lists**: Full pagination support for browsing all Airing and Upcoming titles via dedicated pages.
*   **Search & Filtering**:
    *   **Infinite Scrolling**: Seamlessly browse extensive lists of anime and manga.
    *   **Advanced Filtering**: Filter by **Genre** and **Status** (Airing, Completed, Publishing, etc.).
    *   **Sorting**: Order results by **Score**, **Popularity**, **Favorites**, **Name**, **Newest**, or **Oldest**.
    *   **Real-time Search**: Responsive search bar integrated with filters.

### 📄 Rich Details
*   **Anime & Manga Details**:
    *   **Synopsis**: Expandable text for in-depth plot summaries.
    *   **Metadata**: Studio, Author, Publisher, Genres, Score, Rank, and more.
    *   **Trailers**: Embedded YouTube player for anime trailers.
    *   **Characters & Cast**: Scrollable list of main characters with their voice actors (for anime).
    *   **News**: Latest news updates fetched dynamically for each title.
*   **Character Profiles**: Detailed biographies, nicknames, and visual lists of their anime/manga roles and voice actors.
*   **Person/Staff Profiles**: Biographies and a comprehensive list of their voice acting roles.

### 🎨 UI/UX & Design
*   **Responsive Design**: Fluid layouts that adapt perfectly to Mobile, Tablet, and Desktop screens.
*   **Theme Support**:
    *   **Dark/Light Mode**: Toggleable themes with persistence (saved in `localStorage`).
    *   **Auto-Detection**: Automatically respects the user's system preference (`prefers-color-scheme`).
*   **Modern Aesthetics**:
    *   Portfolio-inspired clean and professional design.
    *   Smooth transitions, hover effects, and skeleton/loading animations.
    *   Custom scrollbars and shadow depth for a polished feel.

---

## 🛠️ Infrastructure & Technologies

*   **Frontend Framework**: [React.js](https://reactjs.org/) (Hooks, Functional Components)
*   **State Management**: `useState`, `useEffect`, `useContext` (via Props/Local State)
*   **Routing**: `react-router-dom` (v5)
*   **Styling**:
    *   Custom CSS with **CSS Variables** for theming.
    *   Bootstrap 4 (Grid system & Utility classes).
    *   FontAwesome (Icons).
*   **API Integration**: [Axios](https://axios-http.com/) for HTTP requests.
*   **Notifications**: `toastify-js` for user feedback.

---

## 📡 Endpoints (Jikan API v4)

The application communicates with the following Jikan API endpoints via `src/services/jikanService.js`:

| Feature | Method | Endpoint | Description |
| :--- | :--- | :--- | :--- |
| **Search Anime** | `GET` | `/anime` | Search with query, filters, sorting, and pagination. |
| **Search Manga** | `GET` | `/manga` | Search with query, filters, sorting, and pagination. |
| **Top Anime** | `GET` | `/top/anime` | Fetch top airing, upcoming, or popular anime. |
| **Top Manga** | `GET` | `/top/manga` | Fetch top popular manga. |
| **Details** | `GET` | `/{type}/{id}/full` | Get full details for anime or manga. |
| **Characters** | `GET` | `/{type}/{id}/characters` | Get character list for a title. |
| **News** | `GET` | `/{type}/{id}/news` | Get related news articles. |
| **Character Info** | `GET` | `/characters/{id}/full` | Get detailed character bio and roles. |
| **Person Info** | `GET` | `/people/{id}/full` | Get staff/VA bio and roles. |
| **Genres** | `GET` | `/genres/{type}` | Fetch list of available genres. |

---

## 📂 Project Structure

```
src/
├── components/          # React Components
│   ├── Anime.js         # Anime Browser (Infinite Scroll)
│   ├── AnimeList.js     # Single Anime Card
│   ├── Manga.jsx        # Manga Browser (Infinite Scroll)
│   ├── MangaList.jsx    # Single Manga Card
│   ├── Home.jsx         # Landing Page
│   ├── Data.jsx         # Detail Page Container
│   ├── DataDetail.jsx   # Detail Page Presentation
│   ├── Character.jsx    # Character Profile Page
│   ├── Person.jsx       # Staff/VA Profile Page
│   ├── Airing.jsx       # Full Airing List Page
│   ├── Upcoming.jsx     # Full Upcoming List Page
│   ├── Navbar.jsx       # Navigation Bar
│   ├── ThemeToggle.jsx  # Dark/Light Mode Switch
│   └── Loading.jsx      # Spinner Component
├── services/
│   └── jikanService.js  # API Service Layer
├── App.js               # Main App Component & Routes
├── App.css              # Global Layout Styles
└── index.css            # Global Theme Variables & Component Styles
```

---

## 🚀 How to Run Locally

### Prerequisites
*   [Node.js](https://nodejs.org/) (v14 or higher recommended)
*   [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/animanga-library.git
    cd animanga-library
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    # or
    yarn install
    ```

3.  **Start the development server**:
    ```bash
    npm start
    # or
    yarn start
    ```

4.  **Open in Browser**:
    The app should run automatically at `http://localhost:3000`.

---

## 📦 How to Deploy (Firebase Hosting)

1.  **Install Firebase CLI**:
    ```bash
    npm install -g firebase-tools
    ```

2.  **Login to Firebase**:
    ```bash
    firebase login
    ```

3.  **Initialize Project**:
    ```bash
    firebase init
    ```
    *   Select **Hosting**.
    *   Select your Firebase project (or create a new one).
    *   **Public directory**: Type `build`.
    *   **Configure as a single-page app**: Type `y` (Yes).
    *   **Overwrites**: Type `N` (No) if asked to overwrite existing files (unless you know what you are doing).

4.  **Build the Application**:
    ```bash
    npm run build
    # or
    yarn build
    ```

5.  **Deploy**:
    ```bash
    firebase deploy
    ```

---

## 🧪 Business Logic Highlights

*   **Responsive Layouts**: Uses a combination of Bootstrap Grid (`col-lg`, `col-md`, etc.) and CSS Flexbox to ensure content reflows naturally. For example, the **Latest News** section on the Detail page stays on the left sidebar on desktops but moves to the bottom on mobile devices.
*   **Theme Persistence**: Checks `localStorage` on boot. If no preference is found, it queries `window.matchMedia('(prefers-color-scheme: dark)')` to apply the system default.
*   **Infinite Scroll**: Utilizes the `IntersectionObserver` API to detect when the user scrolls to the last element of a list, triggering a fetch for the next page of results.
*   **Debounced Search**: Search inputs are debounced (500ms) to prevent excessive API calls while typing.

---

## 📝 License

This project is open-source and available under the [MIT License](LICENSE).
