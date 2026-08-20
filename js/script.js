/**
 * Alfred John – Personal Portfolio
 * Phase 2 External JavaScript
 * js/script.js
 *
 * Contains:
 *   1. Dynamic Greeting
 *   2. Contact Form Validation
 *   3. jQuery Interactive Projects Gallery
 *   4. DEV.to / Technology Feed (fetch)
 *   5. Live Weather (fetch + OpenWeatherMap)
 */

/* ============================================================
   1. DYNAMIC GREETING
   Uses: getElementById, textContent, template literals,
         Date, if/else, arrow functions
   ============================================================ */

/**
 * Returns a greeting phrase based on the current hour.
 * 05-11 → Morning, 12-17 → Afternoon, 18-04 → Evening
 */
const getGreetingPhrase = () => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'Good Morning';
  if (hour >= 12 && hour < 18) return 'Good Afternoon';
  return 'Good Evening';
};

/**
 * Writes the personalised greeting into #greeting-text on the Home page.
 */
const initGreeting = () => {
  const greetingEl = document.getElementById('greeting-text');
  if (!greetingEl) return; // Only runs on index.html
  const phrase = getGreetingPhrase();
  greetingEl.textContent = `${phrase}, Alfred!`;
};

initGreeting();


/* ============================================================
   2. CONTACT FORM VALIDATION
   Uses: querySelector, getElementById, addEventListener,
         submit, preventDefault, .value, .textContent, .style,
         arrow functions, template literals, if/else, regex
   ============================================================ */

/**
 * Validates a single field and sets / clears the adjacent error message.
 * Returns true if valid, false otherwise.
 */
const validateField = (fieldId, errorId, rules) => {
  const field = document.getElementById(fieldId);
  const errorEl = document.getElementById(errorId);
  if (!field || !errorEl) return true; // element not on this page

  const val = field.value.trim();
  let message = '';

  if (rules.required && val === '') {
    message = rules.requiredMsg || 'This field is required.';
  } else if (rules.minLength && val.length < rules.minLength) {
    message = rules.minLengthMsg || `Must be at least ${rules.minLength} characters.`;
  } else if (rules.pattern && !rules.pattern.test(val)) {
    message = rules.patternMsg || 'Invalid format.';
  }

  if (message) {
    errorEl.textContent = message;
    errorEl.style.display = 'block';
    field.classList.add('field-error');
    return false;
  }

  errorEl.textContent = '';
  errorEl.style.display = 'none';
  field.classList.remove('field-error');
  return true;
};

/**
 * Wires up the enhanced contact form validation.
 */
const initContactForm = () => {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return; // Only runs on contact.html

  // Show inline error on blur (live feedback)
  const nameField = document.getElementById('contact-name');
  const emailField = document.getElementById('contact-email');
  const messageField = document.getElementById('contact-message');

  if (nameField) {
    nameField.addEventListener('blur', () => {
      validateField('contact-name', 'error-name', {
        required: true, requiredMsg: 'Name is required.',
        minLength: 2, minLengthMsg: 'Name must contain at least 2 characters.'
      });
    });
  }

  if (emailField) {
    emailField.addEventListener('blur', () => {
      validateField('contact-email', 'error-email', {
        required: true, requiredMsg: 'Email is required.',
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        patternMsg: 'Please enter a valid email address.'
      });
    });
  }

  if (messageField) {
    messageField.addEventListener('blur', () => {
      validateField('contact-message', 'error-message', {
        required: true, requiredMsg: 'Message is required.',
        minLength: 10, minLengthMsg: 'Message must contain at least 10 characters.'
      });
    });
  }

  // Full validation on submit
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameOk    = validateField('contact-name', 'error-name', {
      required: true, requiredMsg: 'Name is required.',
      minLength: 2,  minLengthMsg: 'Name must contain at least 2 characters.'
    });
    const emailOk   = validateField('contact-email', 'error-email', {
      required: true, requiredMsg: 'Email is required.',
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      patternMsg: 'Please enter a valid email address.'
    });
    const messageOk = validateField('contact-message', 'error-message', {
      required: true, requiredMsg: 'Message is required.',
      minLength: 10, minLengthMsg: 'Message must contain at least 10 characters.'
    });

    const statusEl = document.getElementById('form-status');
    if (!statusEl) return;

    if (nameOk && emailOk && messageOk) {
      statusEl.textContent  = 'Message validated successfully!';
      statusEl.style.color  = 'var(--green)';
      statusEl.style.display = 'block';
      form.reset();
      // Hide all error labels after reset
      document.querySelectorAll('.field-error-msg').forEach(el => {
        el.textContent = '';
        el.style.display = 'none';
      });
    } else {
      statusEl.textContent  = 'Please fix the highlighted fields and try again.';
      statusEl.style.color  = '#9f1f17';
      statusEl.style.display = 'block';
    }
  });
};

initContactForm();


/* ============================================================
   3. JQUERY INTERACTIVE PROJECTS GALLERY
   Uses: jQuery, array of objects, loop, click event,
         .on(), .text(), .attr(), .css(), template literals
   ============================================================ */

/**
 * Array of project objects – demonstrates arrays, objects,
 * template literals, const/let.
 */
const projectItems = [
  {
    id: 1,
    title: 'Image Captioning App',
    category: 'AI / Data',
    description: 'A project that generates simple captions for uploaded images while practising model integration and frontend interaction. Built using Python and a pre-trained vision model.',
    image: 'images/project-ai.png',
    alt: 'Image Captioning App preview'
  },
  {
    id: 2,
    title: 'Airline Chatbot',
    category: 'AI / Web',
    description: 'A question-answering chatbot prototype built to understand retrieval, response flow and user interface design. Demonstrates basic NLP concepts in a practical interface.',
    image: 'images/project-chatbot.png',
    alt: 'Airline Chatbot preview'
  },
  {
    id: 3,
    title: 'Data Dashboard',
    category: 'Data',
    description: 'An exploratory data analysis dashboard created with Python and visualisation libraries. Displays patterns, trends and key metrics from sample datasets.',
    image: 'images/project-data.png',
    alt: 'Data Dashboard preview'
  },
  {
    id: 4,
    title: 'Personal Portfolio',
    category: 'Web',
    description: 'This portfolio website itself – designed and built as a Phase 1 and Phase 2 project. Demonstrates HTML, CSS, JavaScript, jQuery and external API integration.',
    image: 'images/project-web.png',
    alt: 'Personal Portfolio preview'
  }
];

/**
 * Builds the jQuery interactive gallery section on projects.html.
 * Renders thumbnails, handles click events, updates main display.
 */
const initJQueryGallery = () => {
  // Guard: only run when the container exists (projects.html)
  if (!document.getElementById('jquery-gallery')) return;
  if (typeof $ === 'undefined') return; // jQuery not loaded

  const $mainImg   = $('#gallery-main-img');
  const $mainTitle = $('#gallery-main-title');
  const $mainCat   = $('#gallery-main-cat');
  const $mainDesc  = $('#gallery-main-desc');
  const $thumbList = $('#gallery-thumbs');

  // Build thumbnails from the projectItems array using a loop
  projectItems.forEach((project, index) => {
    const isActive = index === 0 ? 'jq-thumb-active' : '';
    const thumbHtml = `
      <button class="jq-thumb ${isActive}" data-index="${index}"
              type="button" aria-label="View ${project.title}">
        <img src="${project.image}" alt="${project.alt}" loading="lazy">
        <span class="jq-thumb-label">${project.title}</span>
      </button>`;
    $thumbList.append(thumbHtml);
  });

  // Set initial main display to first project
  const first = projectItems[0];
  $mainImg.attr('src', first.image).attr('alt', first.alt);
  $mainTitle.text(first.title);
  $mainCat.text(first.category);
  $mainDesc.text(first.description);

  // jQuery click event on thumbnails
  $thumbList.on('click', '.jq-thumb', function () {
    const idx = parseInt($(this).attr('data-index'), 10);
    const selected = projectItems[idx];

    // Update active state
    $('.jq-thumb').removeClass('jq-thumb-active');
    $(this).addClass('jq-thumb-active');

    // Fade-style update using jQuery .css() and .attr() / .text()
    $mainImg.css('opacity', 0);
    setTimeout(() => {
      $mainImg.attr('src', selected.image).attr('alt', selected.alt);
      $mainTitle.text(selected.title);
      $mainCat.text(selected.category);
      $mainDesc.text(selected.description);
      $mainImg.css('opacity', 1);
    }, 180);
  });

  // Mouseover highlight effect using jQuery
  $thumbList.on('mouseover', '.jq-thumb', function () {
    $(this).css('box-shadow', '0 8px 28px rgba(23,61,43,.18)');
  }).on('mouseout', '.jq-thumb', function () {
    $(this).css('box-shadow', '');
  });
};

// Wait for jQuery to be ready
if (typeof $ !== 'undefined') {
  $(document).ready(initJQueryGallery);
} else {
  // Fallback: run after DOM loaded (jQuery may not be on this page)
  document.addEventListener('DOMContentLoaded', initJQueryGallery);
}


/* ============================================================
   4. DEV.to / TECHNOLOGY FEED  (fetch + async/await)
   Uses: fetch, async/await, try/catch, template literals,
         innerHTML, querySelector, loop, arrow functions
   ============================================================ */

/**
 * Fetches technology articles from the DEV.to public API.
 * Shows a loading state, then renders titles + links.
 * Gracefully handles network and API errors.
 */
const fetchArticles = async () => {
  const container = document.getElementById('articles-list');
  if (!container) return; // Only runs on articles.html

  // Show loading message
  container.innerHTML = '<p class="articles-loading">Loading articles...</p>';

  // Use a popular JavaScript tag to guarantee results
  const API_URL = 'https://dev.to/api/articles?tag=javascript&top=5&per_page=8';

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`API responded with status ${response.status}`);
    }

    const articles = await response.json();

    if (!Array.isArray(articles) || articles.length === 0) {
      container.innerHTML = '<p class="articles-empty">No articles found at this time. Please try again later.</p>';
      return;
    }

    // Build article cards using a loop and template literals
    let html = '';
    articles.slice(0, 8).forEach((article) => {
      const title     = article.title   || 'Untitled Article';
      const url       = article.url     || '#';
      const author    = article.user?.name || 'Unknown Author';
      const tags      = Array.isArray(article.tag_list) ? article.tag_list.slice(0, 3) : [];
      const reactions = article.positive_reactions_count || 0;
      const readTime  = article.reading_time_minutes || '—';
      const cover     = article.cover_image || article.social_image || '';

      const tagsHtml = tags.map(t => `<span class="article-tag">${t}</span>`).join('');
      const coverHtml = cover
        ? `<div class="article-cover"><img src="${cover}" alt="${title}" loading="lazy"></div>`
        : '';

      html += `
        <article class="article-card reveal">
          ${coverHtml}
          <div class="article-body">
            <div class="article-meta">
              <span class="article-author">${author}</span>
              <span class="article-dot">·</span>
              <span class="article-read">${readTime} min read</span>
              <span class="article-dot">·</span>
              <span class="article-reactions">♥ ${reactions}</span>
            </div>
            <h3 class="article-title">
              <a href="${url}" target="_blank" rel="noopener noreferrer">${title}</a>
            </h3>
            <div class="article-tags">${tagsHtml}</div>
          </div>
        </article>`;
    });

    container.innerHTML = html;

    // Re-trigger scroll reveal on newly added elements
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('in-view');
            observer.unobserve(e.target);
          }
        });
      }, { threshold: 0.1 });
      container.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    } else {
      container.querySelectorAll('.reveal').forEach(el => el.classList.add('in-view'));
    }

  } catch (error) {
    console.error('Articles fetch error:', error);
    container.innerHTML = `
      <p class="articles-error">
        Unable to load articles right now. Please check your connection and try again.<br>
        <small>${error.message}</small>
      </p>`;
  }
};

// Run on articles.html
document.addEventListener('DOMContentLoaded', fetchArticles);


/* ============================================================
   5. LIVE WEATHER  (fetch + OpenWeatherMap API)
   Uses: fetch, async/await, try/catch, template literals,
         getElementById, querySelector, addEventListener (click, change),
         .textContent, .innerHTML, .style, .value, if/else
   ============================================================ */

/**
 * IMPORTANT: Replace the placeholder below with your own
 * restricted/demo OpenWeatherMap API key.
 * See README.md for security guidance.
 */
const WEATHER_API_KEY = 'b8da37af560ac294f3c37e403a88e901';
const WEATHER_BASE    = 'https://api.openweathermap.org/data/2.5/weather';

/**
 * Fetches current weather for the given city and renders the result.
 */
const fetchWeather = async (city) => {
  const displayEl  = document.getElementById('weather-display');
  const loadingEl  = document.getElementById('weather-loading');
  const errorEl    = document.getElementById('weather-error');

  if (!displayEl || !loadingEl || !errorEl) return;

  // Reset previous state
  displayEl.style.display  = 'none';
  errorEl.style.display    = 'none';
  loadingEl.style.display  = 'block';
  loadingEl.textContent    = 'Fetching weather…';

  // Guard: empty city
  if (!city || city.trim() === '') {
    loadingEl.style.display = 'none';
    errorEl.style.display   = 'block';
    errorEl.textContent     = 'Please enter a city name.';
    return;
  }

  const url = `${WEATHER_BASE}?q=${encodeURIComponent(city.trim())}&appid=${WEATHER_API_KEY}&units=metric`;

  try {
    const response = await fetch(url);

    loadingEl.style.display = 'none';

    if (response.status === 401) {
      errorEl.style.display = 'block';
      errorEl.textContent   = 'API key invalid or missing. Please add your OpenWeatherMap key to js/script.js.';
      return;
    }

    if (response.status === 404) {
      errorEl.style.display = 'block';
      errorEl.textContent   = 'City not found. Please check the spelling and try again.';
      return;
    }

    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }

    const data = await response.json();

    // Extract weather data from API response object
    const cityName    = data.name;
    const country     = data.sys?.country || '';
    const temp        = Math.round(data.main?.temp);
    const feelsLike   = Math.round(data.main?.feels_like);
    const description = data.weather?.[0]?.description || '';
    const iconCode    = data.weather?.[0]?.icon || '';
    const humidity    = data.main?.humidity;
    const wind        = data.wind?.speed;
    const iconUrl     = iconCode
      ? `https://openweathermap.org/img/wn/${iconCode}@2x.png`
      : '';

    // Build display using template literals and DOM
    document.getElementById('weather-city').textContent        = `${cityName}, ${country}`;
    document.getElementById('weather-temp').textContent        = `${temp}°C`;
    document.getElementById('weather-feels').textContent       = `Feels like ${feelsLike}°C`;
    document.getElementById('weather-desc').textContent        = description.charAt(0).toUpperCase() + description.slice(1);
    document.getElementById('weather-humidity').textContent    = `Humidity: ${humidity}%`;
    document.getElementById('weather-wind').textContent        = `Wind: ${wind} m/s`;

    const iconEl = document.getElementById('weather-icon');
    if (iconEl && iconUrl) {
      iconEl.src = iconUrl;
      iconEl.alt = description;
      iconEl.style.display = 'block';
    }

    displayEl.style.display = 'block';

  } catch (error) {
    console.error('Weather fetch error:', error);
    loadingEl.style.display = 'none';
    errorEl.style.display   = 'block';
    errorEl.textContent     = 'Unable to retrieve weather right now. Please try again.';
  }
};

/**
 * Initialises the weather section event listeners.
 */
const initWeather = () => {
  const cityInput  = document.getElementById('weather-city-input');
  const getBtn     = document.getElementById('weather-get-btn');

  if (!cityInput || !getBtn) return; // Only runs on weather.html

  // Click event on button
  getBtn.addEventListener('click', () => {
    fetchWeather(cityInput.value);
  });

  // Allow pressing Enter in the input
  cityInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      fetchWeather(cityInput.value);
    }
  });

  // Change event: clear error when user starts typing again
  cityInput.addEventListener('change', () => {
    const errorEl = document.getElementById('weather-error');
    if (errorEl) {
      errorEl.style.display = 'none';
      errorEl.textContent   = '';
    }
  });
};

document.addEventListener('DOMContentLoaded', initWeather);
