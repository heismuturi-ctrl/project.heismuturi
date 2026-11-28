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

// ===== NEW CONTRIBUTE FUNCTION WITH PHONE + PAYMENT METHOD =====
function showContribute() {
  const body = document.getElementById("modal-body");
  body.innerHTML = `
    <h3>Contribute to the Performance</h3>
    <p>Target: <strong>KES 20,000</strong></p>

    <div id="payment-form">
      <label style="display:block;margin:1rem 0 0.3rem;">Your Phone Number</label>
      <input type="tel" id="phone" placeholder="07XX XXX XXX" 
             style="width:100%;padding:0.7rem;border-radius:6px;border:1px solid #444;background:#222;color:#fff;font-size:1rem;">

      <label style="display:block;margin:1rem 0 0.3rem;">Payment Method</label>
      <select id="method" style="width:100%;padding:0.7rem;border-radius:6px;border:1px solid #444;background:#222;color:#fff;font-size:1rem;">
        <option value="mpesa">M-Pesa</option>
        <option value="airtel">Airtel Money</option>
        <option value="card">Visa / Mastercard / American Express</option>
      </select>

      <button onclick="processContribution()" 
              style="width:100%;margin-top:1.5rem;padding:0.8rem;background:#e63946;color:white;border:none;border-radius:6px;font-weight:600;cursor:pointer;">
        Continue
      </button>
    </div>

    <div id="payment-result" style="display:none;"></div>
  `;
  document.getElementById("modal").classList.remove("hidden");
}

function processContribution() {
  const phone = document.getElementById("phone").value.trim();
  const method = document.getElementById("method").value;

  if (!phone) {
    alert("Please enter your phone number");
    return;
  }

  let message = "";

  if (method === "mpesa" || method === "airtel") {
    message = `
      <h3>Send your contribution</h3>
      <p>Phone: <strong>${phone}</strong></p>
      <p style="margin:1rem 0;">Please send any amount (KES 10 or more) using the details below:</p>
      
      <div style="background:#222;padding:1rem;border-radius:8px;margin:1rem 0;">
        <p><strong>M-Pesa Paybill</strong></p>
        <p>Paybill: <strong>400200</strong></p>
        <p>Account: <strong>01103247541001</strong></p>
        <p>Name: Joseph Muturi</p>
        <br>
        <p><strong>Or Pochi La Biashara</strong></p>
        <p>Number: <strong>0714387083</strong></p>
        <p>Name: Kellen Muturi</p>
      </div>

      <button onclick="copyPaybill()" style="width:100%;padding:0.7rem;background:#333;color:white;border:none;border-radius:6px;margin-bottom:0.8rem;cursor:pointer;">
        Copy Paybill Details
      </button>
      <p style="font-size:0.9rem;opacity:0.8;">
        After paying, you can email the confirmation to<br>
        <a href="mailto:heismuturimanagement@gmail.com" style="color:#e63946;">heismuturimanagement@gmail.com</a>
      </p>
    `;
  } else {
    message = `
      <h3>Card Payment</h3>
      <p>Phone: <strong>${phone}</strong></p>
      <p style="margin:1rem 0;">
        For Visa, Mastercard or American Express payments, please contact us directly so we can send you a secure payment link.
      </p>
      <p>
        Email: <a href="mailto:heismuturimanagement@gmail.com" style="color:#e63946;">heismuturimanagement@gmail.com</a>
      </p>
      <p style="margin-top:1rem;font-size:0.9rem;opacity:0.8;">
        (Automated card payments require a payment gateway which will be added later.)
      </p>
    `;
  }

  document.getElementById("payment-form").style.display = "none";
  const result = document.getElementById("payment-result");
  result.innerHTML = message;
  result.style.display = "block";
}

function copyPaybill() {
  const text = `Paybill: 400200\nAccount: 01103247541001\nName: Joseph Muturi\n\nOr Pochi: 0714387083 (Kellen Muturi)`;
  navigator.clipboard.writeText(text).then(() => {
    alert("Paybill details copied!");
  }).catch(() => {
    alert("Copy failed. Please copy manually.");
  });
}

function closeModal() {
  document.getElementById("modal").classList.add("hidden");
}

// Close modal when clicking outside
document.getElementById("modal")?.addEventListener("click", function(e) {
  if (e.target === this) closeModal();
});

// Start everything when page loads
document.addEventListener("DOMContentLoaded", () => {
  renderTracks();
  updateProgress();
});





