// ===== TRACK LIST =====
// Replace the paths and titles with your own uploaded files in the audio/ folder.
// Example: { title: "Track Name", src: "audio/my-song.mp3" }
const tracks = [
  { title: "Track 1 – Title Here", src: "audio/track1.mp3" },
  { title: "Track 2 – Title Here", src: "audio/track2.mp3" },
  { title: "Track 3 – Title Here", src: "audio/track3.mp3" }
];

// ===== CONTRIBUTION PROGRESS (local only – update manually or later with backend) =====
// Change this number when you receive real contributions
let raised = 0; // KES
const target = 20000;

function renderTracks() {
  const list = document.getElementById("player-list");
  if (!list) return;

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
  // Open the official TicketBlaze page in a new tab
  window.open("https://ticketblaze.co.ke/events/heismuturi", "_blank");
}

function showContribute() {
  const body = document.getElementById("modal-body");
  body.innerHTML = `
    <h3>Contribute/donate to the performance set up</h3>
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
    <p style="margin-top:1rem;font-size:0.9rem">After paying, you can email the receipt or reference to heismuturimanagement@gmail.com so we can update the progress bar.</p>
  `;
  document.getElementById("modal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modal").classList.add("hidden");
}

// Close modal on outside click
document.getElementById("modal")?.addEventListener("click", function(e) {
  if (e.target === this) closeModal();
});

// Init
document.addEventListener("DOMContentLoaded", () => {
  renderTracks();
  updateProgress();
});
