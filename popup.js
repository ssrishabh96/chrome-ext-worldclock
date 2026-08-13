/* WorldClock — Popup Logic */

// Major world cities mapped to IANA timezone strings
const TIMEZONE_DATABASE = [
  { city: 'New York', country: 'US', tz: 'America/New_York' },
  { city: 'Los Angeles', country: 'US', tz: 'America/Los_Angeles' },
  { city: 'Chicago', country: 'US', tz: 'America/Chicago' },
  { city: 'Denver', country: 'US', tz: 'America/Denver' },
  { city: 'San Francisco', country: 'US', tz: 'America/Los_Angeles' },
  { city: 'Seattle', country: 'US', tz: 'America/Los_Angeles' },
  { city: 'Miami', country: 'US', tz: 'America/New_York' },
  { city: 'Houston', country: 'US', tz: 'America/Chicago' },
  { city: 'Phoenix', country: 'US', tz: 'America/Phoenix' },
  { city: 'Honolulu', country: 'US', tz: 'America/Adak' },
  { city: 'Anchorage', country: 'US', tz: 'America/Anchorage' },
  { city: 'London', country: 'UK', tz: 'Europe/London' },
  { city: 'Paris', country: 'France', tz: 'Europe/Paris' },
  { city: 'Berlin', country: 'Germany', tz: 'Europe/Berlin' },
  { city: 'Madrid', country: 'Spain', tz: 'Europe/Madrid' },
  { city: 'Rome', country: 'Italy', tz: 'Europe/Rome' },
  { city: 'Amsterdam', country: 'Netherlands', tz: 'Europe/Amsterdam' },
  { city: 'Zurich', country: 'Switzerland', tz: 'Europe/Zurich' },
  { city: 'Moscow', country: 'Russia', tz: 'Europe/Moscow' },
  { city: 'Istanbul', country: 'Turkey', tz: 'Europe/Istanbul' },
  { city: 'Dubai', country: 'UAE', tz: 'Asia/Dubai' },
  { city: 'Mumbai', country: 'India', tz: 'Asia/Kolkata' },
  { city: 'Delhi', country: 'India', tz: 'Asia/Kolkata' },
  { city: 'Bangalore', country: 'India', tz: 'Asia/Kolkata' },
  { city: 'Kolkata', country: 'India', tz: 'Asia/Kolkata' },
  { city: 'Chennai', country: 'India', tz: 'Asia/Kolkata' },
  { city: 'Singapore', country: 'Singapore', tz: 'Asia/Singapore' },
  { city: 'Hong Kong', country: 'China', tz: 'Asia/Hong_Kong' },
  { city: 'Shanghai', country: 'China', tz: 'Asia/Shanghai' },
  { city: 'Beijing', country: 'China', tz: 'Asia/Shanghai' },
  { city: 'Tokyo', country: 'Japan', tz: 'Asia/Tokyo' },
  { city: 'Seoul', country: 'South Korea', tz: 'Asia/Seoul' },
  { city: 'Bangkok', country: 'Thailand', tz: 'Asia/Bangkok' },
  { city: 'Jakarta', country: 'Indonesia', tz: 'Asia/Jakarta' },
  { city: 'Taipei', country: 'Taiwan', tz: 'Asia/Taipei' },
  { city: 'Sydney', country: 'Australia', tz: 'Australia/Sydney' },
  { city: 'Melbourne', country: 'Australia', tz: 'Australia/Melbourne' },
  { city: 'Auckland', country: 'New Zealand', tz: 'Pacific/Auckland' },
  { city: 'Toronto', country: 'Canada', tz: 'America/Toronto' },
  { city: 'Vancouver', country: 'Canada', tz: 'America/Vancouver' },
  { city: 'São Paulo', country: 'Brazil', tz: 'America/Sao_Paulo' },
  { city: 'Buenos Aires', country: 'Argentina', tz: 'America/Argentina/Buenos_Aires' },
  { city: 'Mexico City', country: 'Mexico', tz: 'America/Mexico_City' },
  { city: 'Cairo', country: 'Egypt', tz: 'Africa/Cairo' },
  { city: 'Lagos', country: 'Nigeria', tz: 'Africa/Lagos' },
  { city: 'Nairobi', country: 'Kenya', tz: 'Africa/Nairobi' },
  { city: 'Johannesburg', country: 'South Africa', tz: 'Africa/Johannesburg' },
  { city: 'Riyadh', country: 'Saudi Arabia', tz: 'Asia/Riyadh' },
  { city: 'Doha', country: 'Qatar', tz: 'Asia/Qatar' },
  { city: 'Karachi', country: 'Pakistan', tz: 'Asia/Karachi' },
  { city: 'Dhaka', country: 'Bangladesh', tz: 'Asia/Dhaka' },
  { city: 'Kuala Lumpur', country: 'Malaysia', tz: 'Asia/Kuala_Lumpur' },
  { city: 'Manila', country: 'Philippines', tz: 'Asia/Manila' },
  { city: 'Ho Chi Minh City', country: 'Vietnam', tz: 'Asia/Ho_Chi_Minh' },
  { city: 'Lima', country: 'Peru', tz: 'America/Lima' },
  { city: 'Bogotá', country: 'Colombia', tz: 'America/Bogota' },
  { city: 'Santiago', country: 'Chile', tz: 'America/Santiago' },
  { city: 'Lisbon', country: 'Portugal', tz: 'Europe/Lisbon' },
  { city: 'Warsaw', country: 'Poland', tz: 'Europe/Warsaw' },
  { city: 'Stockholm', country: 'Sweden', tz: 'Europe/Stockholm' },
  { city: 'Oslo', country: 'Norway', tz: 'Europe/Oslo' },
  { city: 'Copenhagen', country: 'Denmark', tz: 'Europe/Copenhagen' },
  { city: 'Helsinki', country: 'Finland', tz: 'Europe/Helsinki' },
  { city: 'Athens', country: 'Greece', tz: 'Europe/Athens' },
  { city: 'Dublin', country: 'Ireland', tz: 'Europe/Dublin' },
  { city: 'UTC', country: '', tz: 'UTC' },
];

const DEFAULT_CLOCKS = [
  { city: 'Local Time', country: '', tz: Intl.DateTimeFormat().resolvedOptions().timeZone, isLocal: true },
  { city: 'New York', country: 'US', tz: 'America/New_York' },
  { city: 'London', country: 'UK', tz: 'Europe/London' },
  { city: 'Tokyo', country: 'Japan', tz: 'Asia/Tokyo' },
];

let clocks = [];
let tickInterval = null;

// DOM refs
const grid = document.getElementById('clocks-grid');
const modal = document.getElementById('modal');
const addBtn = document.getElementById('add-btn');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const modalClose = document.getElementById('modal-close');

// Init
document.addEventListener('DOMContentLoaded', async () => {
  await loadClocks();
  renderClocks();
  startTicking();
});

// Persistence
async function loadClocks() {
  try {
    const data = await chrome.storage.local.get('worldclock_cities');
    if (data.worldclock_cities && data.worldclock_cities.length > 0) {
      clocks = data.worldclock_cities;
      // Ensure local clock always has current tz
      const localIdx = clocks.findIndex(c => c.isLocal);
      if (localIdx >= 0) {
        clocks[localIdx].tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      }
    } else {
      clocks = [...DEFAULT_CLOCKS];
      await saveClocks();
    }
  } catch {
    clocks = [...DEFAULT_CLOCKS];
  }
}

async function saveClocks() {
  try {
    await chrome.storage.local.set({ worldclock_cities: clocks });
  } catch { /* ignore */ }
}

// Rendering
function renderClocks() {
  if (clocks.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <div class="emoji">🌍</div>
        <p>No clocks added yet.<br>Click <strong>＋</strong> to add a timezone.</p>
      </div>`;
    return;
  }
  grid.innerHTML = clocks.map((c, i) => buildClockCard(c, i)).join('');
  updateTimes();
}

function buildClockCard(clock, index) {
  const localClass = clock.isLocal ? ' local' : '';
  return `
    <div class="clock-card${localClass}" data-index="${index}" data-tz="${clock.tz}">
      <div class="clock-info">
        <div class="clock-city">
          <span class="day-night" id="dn-${index}"></span>${escapeHtml(clock.city)}${clock.country ? `, ${escapeHtml(clock.country)}` : ''}
        </div>
        <div class="clock-meta">
          <span id="tzname-${index}"></span>
          <span class="clock-offset" id="offset-${index}"></span>
        </div>
      </div>
      <div class="clock-time-wrap">
        <span class="clock-time" id="time-${index}"></span><span class="clock-ampm" id="ampm-${index}"></span>
        <div class="clock-date" id="date-${index}"></div>
      </div>
      ${!clock.isLocal ? `<button class="clock-remove" data-index="${index}" title="Remove">✕</button>` : ''}
    </div>`;
}

function updateTimes() {
  const now = new Date();
  const localOffset = now.getTimezoneOffset(); // minutes

  clocks.forEach((clock, i) => {
    const timeEl = document.getElementById(`time-${i}`);
    const ampmEl = document.getElementById(`ampm-${i}`);
    const dateEl = document.getElementById(`date-${i}`);
    const dnEl = document.getElementById(`dn-${i}`);
    const tzEl = document.getElementById(`tzname-${i}`);
    const offEl = document.getElementById(`offset-${i}`);

    if (!timeEl) return;

    // Format time
    const timeFmt = new Intl.DateTimeFormat('en-US', {
      timeZone: clock.tz,
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
    const parts = timeFmt.formatToParts(now);
    const h = parts.find(p => p.type === 'hour')?.value || '';
    const m = parts.find(p => p.type === 'minute')?.value || '';
    const s = parts.find(p => p.type === 'second')?.value || '';
    const dp = parts.find(p => p.type === 'dayPeriod')?.value || '';

    timeEl.textContent = `${h}:${m}:${s}`;
    ampmEl.textContent = ` ${dp}`;

    // Format date
    const dateFmt = new Intl.DateTimeFormat('en-US', {
      timeZone: clock.tz,
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
    dateEl.textContent = dateFmt.format(now);

    // Day/night indicator
    const hourFmt = new Intl.DateTimeFormat('en-US', {
      timeZone: clock.tz,
      hour: 'numeric',
      hour12: false,
    });
    const hour24 = parseInt(hourFmt.format(now));
    dnEl.textContent = (hour24 >= 6 && hour24 < 18) ? '☀️' : '🌙';

    // Timezone abbreviation
    const tzAbbrFmt = new Intl.DateTimeFormat('en-US', {
      timeZone: clock.tz,
      timeZoneName: 'short',
    });
    const tzPart = tzAbbrFmt.formatToParts(now).find(p => p.type === 'timeZoneName');
    tzEl.textContent = tzPart?.value || clock.tz;

    // Offset from local
    const targetDate = new Date(now.toLocaleString('en-US', { timeZone: clock.tz }));
    const localDate = new Date(now.toLocaleString('en-US'));
    const diffMs = targetDate - localDate;
    const diffHours = Math.round(diffMs / (1000 * 60 * 30)) / 2; // Round to half hours
    if (clock.isLocal) {
      offEl.textContent = 'Local';
      offEl.style.background = 'rgba(0, 210, 211, 0.15)';
      offEl.style.color = 'var(--success)';
    } else {
      const sign = diffHours >= 0 ? '+' : '';
      offEl.textContent = `${sign}${diffHours}h`;
    }
  });
}

function startTicking() {
  if (tickInterval) clearInterval(tickInterval);
  tickInterval = setInterval(updateTimes, 1000);
}

// Remove clock
grid.addEventListener('click', async (e) => {
  const removeBtn = e.target.closest('.clock-remove');
  if (!removeBtn) return;
  const idx = parseInt(removeBtn.dataset.index);
  clocks.splice(idx, 1);
  await saveClocks();
  renderClocks();
});

// Modal
addBtn.addEventListener('click', () => {
  modal.classList.remove('hidden');
  searchInput.value = '';
  searchInput.focus();
  showAllResults();
});

modalClose.addEventListener('click', () => {
  modal.classList.add('hidden');
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.add('hidden');
});

// Search
searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    showAllResults();
    return;
  }
  const matches = TIMEZONE_DATABASE.filter(tz =>
    tz.city.toLowerCase().includes(query) ||
    tz.country.toLowerCase().includes(query) ||
    tz.tz.toLowerCase().includes(query)
  ).slice(0, 12);
  renderSearchResults(matches);
});

function showAllResults() {
  // Show popular cities first
  const popular = ['New York', 'London', 'Tokyo', 'Mumbai', 'Singapore', 'Sydney', 'Paris', 'Berlin', 'Dubai', 'Toronto', 'UTC'];
  const sorted = [
    ...TIMEZONE_DATABASE.filter(tz => popular.includes(tz.city)),
    ...TIMEZONE_DATABASE.filter(tz => !popular.includes(tz.city)),
  ];
  renderSearchResults(sorted.slice(0, 15));
}

function renderSearchResults(results) {
  searchResults.innerHTML = results.map(tz => {
    const already = clocks.some(c => c.tz === tz.tz && c.city === tz.city);
    return `
      <li data-city="${escapeAttr(tz.city)}" data-country="${escapeAttr(tz.country)}" data-tz="${escapeAttr(tz.tz)}" ${already ? 'style="opacity:0.4"' : ''}>
        ${escapeHtml(tz.city)}${tz.country ? `, ${escapeHtml(tz.country)}` : ''}
        <span class="tz-name">${escapeHtml(tz.tz)}${already ? ' (added)' : ''}</span>
      </li>`;
  }).join('');
}

searchResults.addEventListener('click', async (e) => {
  const li = e.target.closest('li');
  if (!li) return;
  const city = li.dataset.city;
  const country = li.dataset.country;
  const tz = li.dataset.tz;
  // Don't add duplicates
  if (clocks.some(c => c.tz === tz && c.city === city)) return;
  clocks.push({ city, country, tz });
  await saveClocks();
  modal.classList.add('hidden');
  renderClocks();
});

// Helpers
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function escapeAttr(str) {
  return str.replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
