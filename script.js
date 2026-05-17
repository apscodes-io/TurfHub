/* ===========================================
   TurfHub – script.js
   All functionality for the turf booking app
   =========================================== */

// ============================================================
//  1. TURF DATA  (acts like our "database")
//     Each turf object holds all the info we need.
// ============================================================
const turfsData = [
  {
    id: "t1",
    name: "GreenField Arena",
    location: "Kakkanad, Kochi",
    city: "kochi",
    sports: ["Football", "Cricket"],
    rating: "⭐ 4.8",
    price: "₹800/hr",
    timings: "6:00 AM – 11:00 PM",
    phone: "+91 98000 11111",
    badge: "Top Rated",
    desc: "A premium multi-sport arena with natural grass turf, floodlights for night play, and a covered stand for spectators. Loved by local football clubs.",
    img: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=600&q=80"
  },
  {
    id: "t2",
    name: "SportZone Turf",
    location: "Palarivattom, Kochi",
    city: "kochi",
    sports: ["Football", "Badminton"],
    rating: "⭐ 4.5",
    price: "₹600/hr",
    timings: "5:30 AM – 10:30 PM",
    phone: "+91 98000 22222",
    badge: "Popular",
    desc: "Synthetic turf with FIFA-standard quality. Ideal for 5-a-side football and has two covered badminton courts with shuttle-ready flooring.",
    img: "https://images.unsplash.com/photo-1556056504-5c7696c4c28d?w=600&q=80"
  },
  {
    id: "t3",
    name: "Victory Cricket Ground",
    location: "Thrippunithura, Kochi",
    city: "kochi",
    sports: ["Cricket"],
    rating: "⭐ 4.6",
    price: "₹1200/hr",
    timings: "7:00 AM – 9:00 PM",
    phone: "+91 98000 33333",
    badge: "Best Pitch",
    desc: "A full-size cricket ground with red-soil pitch preparation, net practice facility, and a pavilion. Host of many inter-school tournaments.",
    img: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&q=80"
  },
  {
    id: "t4",
    name: "Smash Badminton Club",
    location: "Edappally, Kochi",
    city: "kochi",
    sports: ["Badminton", "Tennis"],
    rating: "⭐ 4.7",
    price: "₹400/hr",
    timings: "6:00 AM – 10:00 PM",
    phone: "+91 98000 44444",
    badge: "AC Courts",
    desc: "Air-conditioned indoor courts with wooden flooring. Four badminton courts and two tennis courts with coaching available on weekends.",
    img: "https://images.unsplash.com/photo-1617526738882-1ea945ce3e56?w=600&q=80"
  },
  {
    id: "t5",
    name: "Hoop Dreams Basketball",
    location: "Kalamassery, Kochi",
    city: "kochi",
    sports: ["Basketball"],
    rating: "⭐ 4.4",
    price: "₹500/hr",
    timings: "6:00 AM – 11:00 PM",
    phone: "+91 98000 55555",
    badge: "New",
    desc: "Professional-grade hardwood basketball courts with 24/7 security and CCTV. Hosts regular weekend leagues for all age groups.",
    img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=80"
  },
  {
    id: "t6",
    name: "Ace Tennis Academy",
    location: "Vytilla, Kochi",
    city: "kochi",
    sports: ["Tennis", "Badminton"],
    rating: "⭐ 4.9",
    price: "₹700/hr",
    timings: "5:00 AM – 11:00 PM",
    phone: "+91 98000 66666",
    badge: "Premium",
    desc: "State-of-the-art tennis academy with clay and hard courts. Features a fully equipped gym, locker rooms, and a café for players.",
    img: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=600&q=80"
  },
  {
    id: "t7",
    name: "PlayOn Multi Sports",
    location: "Trivandrum Central",
    city: "trivandrum",
    sports: ["Football", "Basketball", "Tennis"],
    rating: "⭐ 4.3",
    price: "₹650/hr",
    timings: "6:30 AM – 10:30 PM",
    phone: "+91 98000 77777",
    badge: "Multi-Sport",
    desc: "A one-stop destination for all sports lovers. Spacious complex with separate zones for football, basketball, and tennis.",
    img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&q=80"
  },
  {
    id: "t8",
    name: "Champions Cricket Hub",
    location: "Palayam, Trivandrum",
    city: "trivandrum",
    sports: ["Cricket", "Football"],
    rating: "⭐ 4.6",
    price: "₹900/hr",
    timings: "7:00 AM – 9:30 PM",
    phone: "+91 98000 88888",
    badge: "Coaching Available",
    desc: "Well-maintained cricket and football facility with certified coaches available for group and personal training sessions.",
    img: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=600&q=80"
  }
];

// ============================================================
//  2. TIME SLOTS  (12 slots per day, 1 hour each)
// ============================================================
const timeSlots = [
  "6:00–7:00 AM",  "7:00–8:00 AM",  "8:00–9:00 AM",  "9:00–10:00 AM",
  "10:00–11:00 AM","11:00–12:00 PM","12:00–1:00 PM", "1:00–2:00 PM",
  "2:00–3:00 PM",  "3:00–4:00 PM",  "4:00–5:00 PM",  "5:00–6:00 PM",
  "6:00–7:00 PM",  "7:00–8:00 PM",  "8:00–9:00 PM",  "9:00–10:00 PM"
];

// ============================================================
//  3. STATE  (what our app remembers while running)
// ============================================================
let filteredTurfs   = [...turfsData]; // Currently visible turfs
let activeSport     = "all";          // Selected sport chip
let searchQuery     = "";             // Current search text
let currentTurf     = null;           // The turf whose modal is open
let selectedSlot    = null;           // Slot the user clicked
let nearbyCity      = null;           // City detected via geolocation

// ============================================================
//  4. LOCALSTORAGE HELPERS
//     Bookings are saved as an array of objects.
// ============================================================

/** Load all bookings from LocalStorage */
function loadBookings() {
  const raw = localStorage.getItem("turfhub_bookings");
  return raw ? JSON.parse(raw) : [];
}

/** Save all bookings back to LocalStorage */
function saveBookings(bookings) {
  localStorage.setItem("turfhub_bookings", JSON.stringify(bookings));
}

/** Get bookings for a specific turf on a specific date */
function getBookedSlots(turfId, date) {
  return loadBookings()
    .filter(b => b.turfId === turfId && b.date === date)
    .map(b => b.slot);
}

// ============================================================
//  5. RENDER TURF CARDS
//     Creates and injects turf cards into the grid.
// ============================================================
function renderTurfs(list) {
  const grid     = document.getElementById("turfsGrid");
  const noRes    = document.getElementById("noResults");
  const heading  = document.getElementById("turfsHeading");

  grid.innerHTML = ""; // Clear old cards

  if (list.length === 0) {
    noRes.style.display = "block";
    return;
  }

  noRes.style.display = "none";

  // Update heading based on context
  if (nearbyCity) {
    heading.textContent = `Turfs Near You`;
  } else if (activeSport !== "all") {
    heading.textContent = `${activeSport} Turfs`;
  } else {
    heading.textContent = "Featured Turfs";
  }

  list.forEach((turf, i) => {
    const card = document.createElement("div");
    card.className = "turf-card";
    card.style.animationDelay = `${i * 0.07}s`; // Staggered animation

    card.innerHTML = `
      <div class="card-img-wrap">
        <img src="${turf.img}" alt="${turf.name}" loading="lazy" />
        <span class="card-badge">${turf.badge}</span>
        <span class="card-rating">${turf.rating}</span>
      </div>
      <div class="card-body">
        <h3 class="card-name">${turf.name}</h3>
        <p class="card-location">📍 ${turf.location}</p>
        <div class="card-sports">
          ${turf.sports.map(s => `<span class="sport-tag">${s}</span>`).join("")}
        </div>
        <div class="card-footer">
          <div class="card-price">${turf.price} <span>per hour</span></div>
          <div class="card-timings">🕐 ${turf.timings.split("–")[0]}</div>
        </div>
      </div>
    `;

    // Click → open detail modal
    card.addEventListener("click", () => openModal(turf));
    grid.appendChild(card);
  });
}

// ============================================================
//  6. FILTERING  (combines search + sport + city)
// ============================================================
function applyFilters() {
  let result = turfsData;

  // Filter by city (if location detected)
  if (nearbyCity) {
    result = result.filter(t => t.city.toLowerCase() === nearbyCity.toLowerCase());
  }

  // Filter by sport chip
  if (activeSport !== "all") {
    result = result.filter(t => t.sports.includes(activeSport));
  }

  // Filter by search text
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    result = result.filter(t =>
      t.name.toLowerCase().includes(q) ||
      t.location.toLowerCase().includes(q)
    );
  }

  filteredTurfs = result;
  renderTurfs(filteredTurfs);
}

// ============================================================
//  7. OPEN TURF DETAIL MODAL
// ============================================================
function openModal(turf) {
  currentTurf  = turf;
  selectedSlot = null;

  // Populate modal fields
  document.getElementById("modalImg").src       = turf.img;
  document.getElementById("modalName").textContent    = turf.name;
  document.getElementById("modalLocation").textContent = "📍 " + turf.location;
  document.getElementById("modalRating").textContent   = turf.rating;
  document.getElementById("modalPrice").textContent    = turf.price;
  document.getElementById("modalTimings").textContent  = turf.timings;
  document.getElementById("modalPhone").textContent    = turf.phone;
  document.getElementById("modalDesc").textContent     = turf.desc;

  // Sport tags
  document.getElementById("modalSports").innerHTML =
    turf.sports.map(s => `<span class="sport-tag">${s}</span>`).join("");

  // Set date picker to today
  const today = new Date().toISOString().split("T")[0];
  const dateInput = document.getElementById("slotDate");
  dateInput.value = today;
  dateInput.min   = today;

  // Render slots for today
  renderSlots(turf.id, today);

  // Reset confirm button
  document.getElementById("confirmBookBtn").disabled = true;

  // Show modal
  document.getElementById("turfModal").classList.add("open");
  document.body.style.overflow = "hidden"; // Prevent background scroll
}

// ============================================================
//  8. RENDER SLOTS  (available vs. booked)
// ============================================================
function renderSlots(turfId, date) {
  const grid       = document.getElementById("slotsGrid");
  const bookedList = getBookedSlots(turfId, date);
  selectedSlot     = null;
  document.getElementById("confirmBookBtn").disabled = true;

  grid.innerHTML = "";

  timeSlots.forEach(slot => {
    const btn    = document.createElement("button");
    const booked = bookedList.includes(slot);

    btn.className   = `slot-btn ${booked ? "booked" : "available"}`;
    btn.textContent = slot;
    btn.disabled    = booked;

    if (!booked) {
      btn.addEventListener("click", () => selectSlot(btn, slot));
    }

    grid.appendChild(btn);
  });
}

// ============================================================
//  9. SELECT A SLOT
// ============================================================
function selectSlot(btnEl, slot) {
  // Deselect previously selected slot
  document.querySelectorAll(".slot-btn.selected").forEach(b => {
    b.classList.remove("selected");
    b.classList.add("available");
  });

  // Select new slot
  btnEl.classList.remove("available");
  btnEl.classList.add("selected");

  selectedSlot = slot;
  document.getElementById("confirmBookBtn").disabled = false;
}

// ============================================================
// 10. CONFIRM BOOKING
//     Saves to LocalStorage and shows success popup.
// ============================================================
function confirmBooking() {
  if (!currentTurf || !selectedSlot) return;

  const date = document.getElementById("slotDate").value;

  // Create booking record
  const booking = {
    id:       Date.now().toString(), // Unique ID using timestamp
    turfId:   currentTurf.id,
    turfName: currentTurf.name,
    location: currentTurf.location,
    slot:     selectedSlot,
    date:     date,
    bookedAt: new Date().toLocaleString()
  };

  // Save to LocalStorage
  const allBookings = loadBookings();
  allBookings.push(booking);
  saveBookings(allBookings);

  // Re-render slots so the booked one turns red
  renderSlots(currentTurf.id, date);

  // Show confirmation popup
  document.getElementById("confirmMsg").textContent =
    `${currentTurf.name} • ${selectedSlot} on ${formatDate(date)}`;
  document.getElementById("confirmPopup").classList.add("open");

  // Update my bookings section in background
  renderMyBookings();
}

// ============================================================
// 11. RENDER MY BOOKINGS SECTION
// ============================================================
function renderMyBookings() {
  const list       = document.getElementById("bookingsList");
  const noBookings = document.getElementById("noBookings");
  const allBookings = loadBookings();

  list.innerHTML = "";

  if (allBookings.length === 0) {
    noBookings.style.display = "block";
    return;
  }

  noBookings.style.display = "none";

  // Show newest first
  [...allBookings].reverse().forEach((b, i) => {
    const item = document.createElement("div");
    item.className = "booking-item";
    item.style.animationDelay = `${i * 0.05}s`;

    item.innerHTML = `
      <div class="booking-info">
        <h4>🏟️ ${b.turfName}</h4>
        <p>📍 ${b.location} &nbsp;|&nbsp; 📅 ${formatDate(b.date)} &nbsp;|&nbsp; 🕐 ${b.slot}</p>
        <p style="font-size:0.75rem;color:#555;margin-top:2px;">Booked on: ${b.bookedAt}</p>
      </div>
      <span class="booking-badge">Confirmed ✓</span>
    `;

    list.appendChild(item);
  });
}

// ============================================================
// 12. GEOLOCATION  (Nearby Turfs)
// ============================================================
function findNearbyTurfs() {
  if (!navigator.geolocation) {
    alert("Geolocation is not supported by your browser.");
    return;
  }

  const btn = document.getElementById("locationBtn");
  btn.textContent = "⏳ Locating…";
  btn.disabled    = true;

  navigator.geolocation.getCurrentPosition(
    (position) => {
      // In a real app we'd call a reverse-geocode API.
      // Here we simulate: if latitude is in Kerala range → "kochi"
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;

      // Simple simulation: we pretend the user is in Kochi
      // (since our sample data is Kochi-based)
      nearbyCity = detectCity(lat, lng);

      // Show the nearby banner
      document.getElementById("userCity").textContent = nearbyCity + ", Kerala";
      document.getElementById("nearbyBanner").style.display = "flex";

      btn.textContent = "📍 Near Me";
      btn.disabled    = false;

      applyFilters();

      // Smooth scroll to turfs
      document.getElementById("turfs").scrollIntoView({ behavior: "smooth" });
    },
    (error) => {
      alert("Could not get your location. Please enable location access.");
      btn.textContent = "📍 Near Me";
      btn.disabled    = false;
    }
  );
}

/** Simulate city detection from lat/lng (Kerala range) */
function detectCity(lat, lng) {
  // Kerala latitude: roughly 8°N to 12°N, longitude: 76°E to 77.5°E
  if (lat >= 9.5 && lat <= 10.5 && lng >= 76.1 && lng <= 77.0) return "kochi";
  if (lat >= 8.3 && lat <= 9.0 && lng >= 76.5 && lng <= 77.3) return "trivandrum";
  // Default to kochi for demo purposes
  return "kochi";
}

// ============================================================
// 13. UTILITY: Format date nicely
// ============================================================
function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
}

// ============================================================
// 14. EVENT LISTENERS  (wiring up all interactive elements)
// ============================================================

// -- Sticky navbar on scroll --
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// -- Hamburger menu (mobile) --
document.getElementById("hamburger").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

// Close menu when a link is clicked
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("open");
  });
});

// -- Search input --
document.getElementById("searchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value.trim();
  applyFilters();
});

// -- Location button --
document.getElementById("locationBtn").addEventListener("click", findNearbyTurfs);

// -- Sport filter chips --
document.querySelectorAll(".sport-chip").forEach(chip => {
  chip.addEventListener("click", () => {
    // Remove active from all chips
    document.querySelectorAll(".sport-chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    activeSport = chip.dataset.sport;
    applyFilters();
  });
});

// -- Clear location --
document.getElementById("clearLocation").addEventListener("click", () => {
  nearbyCity = null;
  document.getElementById("nearbyBanner").style.display = "none";
  applyFilters();
});

// -- Modal close button --
document.getElementById("modalClose").addEventListener("click", closeModal);

// -- Close modal when clicking outside the box --
document.getElementById("turfModal").addEventListener("click", (e) => {
  if (e.target === document.getElementById("turfModal")) closeModal();
});

function closeModal() {
  document.getElementById("turfModal").classList.remove("open");
  document.body.style.overflow = ""; // Restore scroll
  currentTurf  = null;
  selectedSlot = null;
}

// -- Date picker change → re-render slots --
document.getElementById("slotDate").addEventListener("change", (e) => {
  if (currentTurf) renderSlots(currentTurf.id, e.target.value);
});

// -- Confirm booking button --
document.getElementById("confirmBookBtn").addEventListener("click", confirmBooking);

// -- Confirmation popup OK button --
document.getElementById("confirmOk").addEventListener("click", () => {
  document.getElementById("confirmPopup").classList.remove("open");
});

// ============================================================
// 15. INITIALISE THE APP
// ============================================================
(function init() {
  renderTurfs(turfsData);   // Show all turfs on load
  renderMyBookings();       // Load saved bookings
})();
