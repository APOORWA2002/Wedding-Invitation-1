document.addEventListener("DOMContentLoaded", () => {
  const c = WEDDING_CONFIG;
  const byId = id => document.getElementById(id);
  byId("brideName").textContent = c.brideName;
  byId("groomName").textContent = c.groomName;
  byId("footerNames").textContent = `${c.brideName} & ${c.groomName}`;
  byId("heroDate").textContent = c.displayDate;
  byId("eventDate").textContent = c.displayDate;
  byId("eventTime").textContent = c.eventTime;
  byId("heroVenue").textContent = c.venue;
  byId("eventVenue").textContent = c.venue;
  byId("locationName").textContent = c.venue;
  const mapQuery = encodeURIComponent(c.mapSearch);
  byId("mapFrame").src = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
  byId("mapLink").href = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
  setExternalLink("rsvpLink", c.rsvpFormUrl);
  setExternalLink("wishesLink", c.wishesFormUrl);
  setExternalLink("uploadLink", c.photoUploadFormUrl);

  function setExternalLink(id, url) {
    const el = byId(id);
    if (url && url.trim()) el.href = url;
    else {
      el.href = "#";
      el.addEventListener("click", e => {
        e.preventDefault();
        alert("Add the relevant Google Form URL in config.js first.");
      });
    }
  }

  function updateCountdown() {
    const target = new Date(c.weddingDate).getTime();
    const now = Date.now();
    let diff = Math.max(0, target - now);
    const day = Math.floor(diff / 86400000); diff %= 86400000;
    const hour = Math.floor(diff / 3600000); diff %= 3600000;
    const minute = Math.floor(diff / 60000); diff %= 60000;
    const second = Math.floor(diff / 1000);
    byId("days").textContent = String(day).padStart(2, "0");
    byId("hours").textContent = String(hour).padStart(2, "0");
    byId("minutes").textContent = String(minute).padStart(2, "0");
    byId("seconds").textContent = String(second).padStart(2, "0");
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  let sinhala = false;
  byId("languageButton").addEventListener("click", () => {
    sinhala = !sinhala;
    document.documentElement.lang = sinhala ? "si" : "en";
    document.querySelectorAll("[data-en][data-si]").forEach(el => {
      el.textContent = sinhala ? el.dataset.si : el.dataset.en;
    });
    byId("languageButton").textContent = sinhala ? "English" : "සිංහල";
    document.body.style.fontFamily = sinhala
      ? '"Noto Serif Sinhala", serif'
      : 'Montserrat, Arial, sans-serif';
  });

  function searchGuest() {
    const value = byId("guestSearch").value.trim().toLowerCase();
    const result = byId("seatResult");
    if (!value) { result.textContent = "Please enter your name."; return; }
    const guest = c.guests.find(g => g.name.toLowerCase() === value);
    result.textContent = guest
      ? `Your table: ${guest.table}`
      : "Name not found. Please check the spelling or contact the hosts.";
  }
  byId("searchButton").addEventListener("click", searchGuest);
  byId("guestSearch").addEventListener("keydown", e => {
    if (e.key === "Enter") searchGuest();
  });
});