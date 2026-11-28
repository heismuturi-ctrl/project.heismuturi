// ===== DEFAULT TRACK LIST =====
const defaultTracks = [
  { title: "1. Mali Clean", src: "audio/01-mali-clean.mp3" },
  { title: "2. Feelin ft Clay Masary", src: "audio/02-feelin.mp3" },
  { title: "3. Kaspecial ft LTK Junior", src: "audio/03-kaspecial.mp3" },
  { title: "4. Burn ft Baila", src: "audio/04-burn.mp3" },
  { title: "5. Kwa Hii Bash", src: "audio/05-kwa-hii-bash.mp3" },
  { title: "6. MZIKI", src: "audio/06-mziki.mp3" },
  { title: "7. Furahia Maisha", src: "audio/07-furahia-maisha.mp3" },
  { title: "8. Nigga Wa Kejani ft Neshry Trapan", src: "audio/08-nigga-wa-kejani.mp3" },
  { title: "9. Atlas", src: "audio/09-atlas.mp3" },
  { title: "10. Money", src: "audio/10-money.mp3" }
];

// Load tracks from admin (localStorage) or use default
function getTracks() {
  const saved = localStorage.getItem("heis_tracks");
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    } catch (e) {}
  }
  return defaultTracks;
}

// ===== CONTRIBUTION PROGRESS =====
let raised = Number(localStorage.getItem("heis_raised")) || 0;
const target = 20000;

function renderTracks() {
  const list = document.getElementById("player-list");
  if (!list) return;

  const tracks = getTracks();

  list.innerHTML = tracks.map(t => `
    <div class="track">
      <h4>${t.title}</h4>
      <audio controls preload="none">
        <source src="${t.src}" type="audio/mpeg">
        Your browser does not support the audio element.
      </audio>
    </div>
  `).join("");
}

function updateProgress() {
  const fill = document.getElementById("progress-fill");
  const text = document.getElementById("progress-text");
  if (!fill || !text) return;

  const pct = Math.min(100, Math.round((raised / target) * 100));
  fill.style.width = pct + "%";
  text.textContent = `KES ${raised.toLocaleString()} of KES ${target.toLocaleString()} raised`;
}

function showTicketInfo() {
  window.open("https://ticketblaze.co.ke/events/heismuturi", "_blank");
}

function showContribute() {
  const body = document.getElementById("modal-body");
  body.innerHTML = `
    <h3>Contribute/Donate</h3>
    <p>Target: <strong>KES 20,000</strong></p>
    <p>Suggested: KES 10 or any amount you choose.</p>
    <hr style="border:none;border-top:1px solid #333;margin:1rem 0">
    <p><strong>M-Pesa Paybill</strong><br>
    Paybill: 400200<br>
    Account: 01103247541001<br>
    Name: Joseph Muturi</p>
    <p style="margin-top:0.8rem"><strong>Pochi La Biashara</strong><br>
    Number: 0714387083<br>
    Name: Kellen Muturi</p>
    <p style="margin-top:1rem;font-size:0.9rem">
      After paying, email the receipt to heismuturimanagement@gmail.com so the progress can be updated.
    </p>
  `;
  document.getElementById("modal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal").classList.add("hidden");
}

document.getElementById("modal")?.addEventListener("click", function(e) {
  if (e.target === this) closeModal();
});

document.addEventListener("DOMContentLoaded", () => {
  renderTracks();
  updateProgress();
});


