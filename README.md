# Alfred John – Personal Portfolio

A minimal, spacious, Apple-inspired personal portfolio with a restrained green palette.
Built as a two-phase academic project demonstrating HTML, CSS, JavaScript, jQuery and external APIs.

---

## Design Direction
- Warm off-white and soft sage backgrounds
- Deep forest green accents
- Spacious editorial layouts
- Abstract identity visual instead of a profile photograph
- Minimal gallery as a small visual journal

---

## Phase 1 – Core Website
All pages built with semantic HTML5 and a single CSS stylesheet.

### Pages
- **Home** (`index.html`) – Hero section with dynamic greeting
- **Profile** (`profile.html`) – About and interests
- **CV** (`cv.html`) – Education, skills and print support
- **Education** (`education.html`) – Academic timeline
- **Projects** (`projects.html`) – Filterable project cards + jQuery gallery
- **Gallery** (`gallery.html`) – Photo grid with lightbox
- **Contact** (`contact.html`) – Validated contact form
- **Articles** (`articles.html`) – Live DEV.to technology feed
- **Weather** (`weather.html`) – Live weather via OpenWeatherMap

### Phase 1 JavaScript (`js/effects.js`)
- Mobile navigation toggle
- Active page highlighting
- Sticky navbar on scroll
- Scroll-reveal animations (IntersectionObserver)
- Dynamic greeting (time-based)
- Skill bar animations
- Parallax card hover effect
- CV print and focus toggle
- Project category filters
- Gallery lightbox (click to enlarge)
- Basic contact form validation

---

## PHASE 2 – FEATURES

All Phase 2 student-written JavaScript is in `js/script.js` (external file).
jQuery is loaded via CDN on `projects.html` only.

### 1. Dynamic Greeting
Time-based greeting displayed on the Home page using `getElementById` and `textContent`.
- 05:00–11:59 → **Good Morning, Alfred!**
- 12:00–17:59 → **Good Afternoon, Alfred!**
- 18:00–04:59 → **Good Evening, Alfred!**

Uses: `new Date().getHours()`, `if/else`, template literals, `getElementById`.

### 2. DOM Manipulation
The implementation naturally demonstrates all required DOM methods:
- `getElementById()` – reading greeting element, weather fields, form status
- `querySelector()` – contact form, gallery items
- `.textContent` – dynamic text updates
- `.innerHTML` – injecting article cards
- `.style` – showing/hiding elements (weather card, error messages)
- `.value` – reading form inputs and city field

### 3. Event Handling
- `addEventListener("submit", ...)` – contact form submission
- `addEventListener("click", ...)` – weather button
- `addEventListener("keydown", ...)` – Enter key in weather input
- `addEventListener("blur", ...)` – live field validation
- `addEventListener("change", ...)` – clear weather error on new input
- jQuery `.on("click", ...)` – interactive gallery thumbnails
- jQuery `.on("mouseover"/"mouseout", ...)` – thumbnail hover effect

### 4. Contact Form Validation (`contact.html` + `js/script.js`)
Client-side validation using `addEventListener` and `preventDefault()`.

| Field   | Rule                              | Error message shown |
|---------|-----------------------------------|---------------------|
| Name    | Required, ≥ 2 characters          | "Name is required." / "Name must contain at least 2 characters." |
| Email   | Required, valid format (regex)    | "Email is required." / "Please enter a valid email address." |
| Message | Required, ≥ 10 characters         | "Message is required." / "Message must contain at least 10 characters." |

On success: **"Message validated successfully!"** is displayed in green.
Fields are validated on both `blur` (live) and `submit`.

Uses: `validateField()` function, `const`/`let`, arrow functions, regex, `.value`, `.textContent`, `.style`.

### 5. jQuery Interactive Gallery (`projects.html` + `js/script.js`)
An interactive project showcase below the existing project list.

**How it works:**
1. A `projectItems` array of objects stores title, category, description and image for each project.
2. A `forEach` loop renders thumbnail buttons into `#gallery-thumbs` using `$(...).append()`.
3. jQuery `.on("click", ".jq-thumb", ...)` handles thumbnail selection.
4. On click: the main image, title, category and description update without a page reload using `.attr()`, `.text()`.
5. A CSS opacity fade (via `.css()`) smoothly transitions between items.
6. Mouseover/mouseout events apply a hover shadow using jQuery `.css()`.

Uses: `$()`, `.on()`, `.text()`, `.attr()`, `.css()`, `.append()`, `forEach`, array of objects.

### 6. DEV.to API / fetch() (`articles.html` + `js/script.js`)
Fetches the latest JavaScript articles from the public DEV Community API.

```javascript
const response = await fetch('https://dev.to/api/articles?tag=javascript&top=5&per_page=8');
const articles = await response.json();
```

- Displays: title (clickable link), author, read time, reactions, tags, cover image
- Shows a loading message while fetching
- Handles: empty results, HTTP errors, network failures
- Uses: `async/await`, `try/catch`, `Array.forEach`, template literals, `.innerHTML`

### 7. OpenWeatherMap API / fetch() (`weather.html` + `js/script.js`)
Fetches current weather for any city the user types.

```javascript
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`;
const response = await fetch(url);
const data = await response.json();
```

Displays: city name + country, temperature °C, feels like °C, weather description, weather icon, humidity, wind speed.

### 8. Error Handling
All API calls use `try/catch` with friendly user-facing messages:
- Empty city → "Please enter a city name."
- City not found (404) → "City not found. Please check the spelling and try again."
- Invalid API key (401) → Instructs user to add their key.
- Network failure → "Unable to retrieve weather right now. Please try again."
- Articles API failure → "Unable to load articles right now."

### 9. Responsive Design
- Navigation collapses to a hamburger menu on mobile (≤ 930px)
- jQuery gallery switches from side-by-side to stacked layout on tablet
- Thumbnails wrap into a 2-column grid on tablet, single column on mobile
- Weather card stats switch to single column on mobile
- No horizontal overflow on any screen size

### 10. JavaScript Constructs Used
| Construct | Where used |
|-----------|-----------|
| `const` | Every variable that does not reassign |
| `let` | Loop counters, mutable state |
| Arrays | `projectItems`, `articles`, `tag_list` |
| Objects | Each entry in `projectItems`, API response objects |
| `if/else` | Greeting, validation, API error handling |
| `for` / `forEach` | Rendering thumbnails and article cards |
| Functions | `initGreeting`, `validateField`, `initContactForm`, `fetchWeather`, etc. |
| Arrow functions | Event handlers, `forEach` callbacks |
| Template literals | URLs, HTML strings, greeting text |

---

## API Key Configuration

### OpenWeatherMap (Live Weather)

1. Register for a free account at https://openweathermap.org/
2. Copy your API key from the dashboard
3. Open `js/script.js`
4. Replace the placeholder on this line:
   ```javascript
   const WEATHER_API_KEY = 'YOUR_OPENWEATHERMAP_API_KEY';
   ```
5. Save the file. The weather page will now work locally.

> **Security Note:** Because this is a client-side educational demonstration, the API key
> is visible in the JavaScript source. A production application should **never** expose
> API credentials in client-side code. Instead, use a server-side backend (Node.js, Python,
> etc.) or a secure serverless function to proxy API requests, keeping the key private.
> Alternatively, use environment variables with a build tool (Vite, Webpack) that injects
> keys at build time and restricts them to specific domains in the API provider dashboard.

The DEV.to API requires **no key** – it is completely public.

---

## GitHub Pages Deployment

1. Push the project folder to a GitHub repository.
2. Go to **Settings → Pages** in your repository.
3. Under **Source**, select the branch (e.g. `main`) and folder (`/ (root)`).
4. Click **Save**. GitHub Pages will publish the site at:
   `https://your-username.github.io/your-repo-name/`
5. Before pushing, replace `YOUR_OPENWEATHERMAP_API_KEY` in `js/script.js`
   with your restricted key (restrict it to your GitHub Pages domain in the
   OpenWeatherMap dashboard for extra safety).

---

## File Structure

```
personal-website/
├── index.html          Home page
├── profile.html        Profile / About
├── cv.html             Curriculum Vitae
├── education.html      Education timeline
├── projects.html       Projects + jQuery interactive gallery
├── gallery.html        Photo gallery with lightbox
├── articles.html       Live DEV.to technology feed (Phase 2)
├── weather.html        Live weather via OpenWeatherMap (Phase 2)
├── contact.html        Contact form with enhanced validation
├── css/
│   └── style.css       All styles (Phase 1 + Phase 2 appended)
├── js/
│   ├── effects.js      Phase 1 UI effects (navigation, lightbox, etc.)
│   └── script.js       Phase 2 JavaScript (greeting, validation, jQuery gallery, APIs)
├── images/             All portfolio images
└── README.md           This file
```
