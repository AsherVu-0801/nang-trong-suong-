// ====== Data ======
const BRANCHES = [
  {
    id: "cn1",
    name: "CN1 — Nắng Trong Sương",
    photos: "https://photos.app.goo.gl/5LN7M6t9KNJxLMyw5",
    map: "https://maps.app.goo.gl/fRDdTbJPqVzBKirK9",
    blurb:
      "Căn nhà nằm cuối con dốc, nắng tràn vào buổi sớm, hợp nhóm bạn thích không gian yên tĩnh.",
    price: "250k–350k/người",
    perks: ["Máy chiếu", "Sofa chill", "Bếp đủ gia vị", "Sân BBQ"],
  },
  {
    id: "cn2",
    name: "CN2 — Nắng Trong Sương",
    photos: "https://photos.app.goo.gl/hSsGSuT7ukbRvQZ88",
    map: "https://maps.app.goo.gl/gbgoA8mRr1EwvnQd7",
    blurb: "Gần trung tâm, decor ấm áp với nhiều ánh sáng tự nhiên.",
    price: "250k–350k/người",
    perks: ["TV & loa", "Máy giặt", "Bàn ủi", "Chỗ đậu xe"],
  },
  {
    id: "cn3",
    name: "CN3 — Nắng Trong Sương",
    photos: "https://photos.app.goo.gl/Qv5Ef3Hwx7iCJDsWA",
    map: "https://maps.app.goo.gl/8hhYWBTCZqLdxxL8A",
    blurb:
      "Không gian rộng rãi cho nhóm đông, bếp lớn phù hợp nấu nướng & BBQ tối.",
    price: "250k–350k/người",
    perks: ["Sân BBQ", "Không gian sống ảo", "Tủ lạnh lớn", "View xanh"],
  },
  {
    id: "cn4",
    name: "CN4 — Nắng Trong Sương",
    photos: "https://photos.app.goo.gl/s17R3gP8JgdwpB8E7",
    map: "https://maps.app.goo.gl/JzqQUUkzmNPTqHFo9",
    blurb: "Căn nhỏ xinh, hợp cặp đôi / gia đình nhỏ, ấm cúng vừa đủ.",
    price: "250k–350k/người",
    perks: ["Giường êm", "Góc đọc sách", "Máy chiếu mini", "Bếp gọn xinh"],
  },
];

// ===== Render branch cards =====
const list = document.getElementById("branch-list");
list.innerHTML = BRANCHES.map(
  (b) => `
  <article class="card" id="${b.id}">
    <div class="media">📷 Hình xem trong album</div>
    <div class="body">
      <span class="chip">${b.price}</span>
      <h3>${b.name}</h3>
      <p>${b.blurb}</p>
      <ul>${b.perks.map((p) => `<li>${p}</li>`).join("")}</ul>
      <p>
        <a class="tab" href="${
          b.photos
        }" target="_blank" rel="noopener">Album ảnh</a>
        <a class="tab" href="${b.map}" target="_blank" rel="noopener">Bản đồ</a>
        <a class="tab" href="#contact">Liên hệ đặt phòng</a>
      </p>
    </div>
  </article>
`
).join("");

// ===== Search behavior =====
const branchEl = document.getElementById("branch");
const checkinEl = document.getElementById("checkin");
const checkoutEl = document.getElementById("checkout");
const guestsEl = document.getElementById("guests");
const summaryEl = document.getElementById("search-summary");

function formatDate(v) {
  if (!v) return "—";
  const d = new Date(v + "T00:00:00");
  return d.toLocaleDateString("vi-VN", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
  });
}

function updateSummary() {
  const nights = (() => {
    if (!checkinEl.value || !checkoutEl.value) return 0;
    const inD = new Date(checkinEl.value),
      outD = new Date(checkoutEl.value);
    const diff = (outD - inD) / (1000 * 60 * 60 * 24);
    return Math.max(0, Math.round(diff));
  })();

  summaryEl.textContent =
    `Chi nhánh: ${branchEl.options[branchEl.selectedIndex].text} • ` +
    `Ngày: ${formatDate(checkinEl.value)} → ${formatDate(checkoutEl.value)} ` +
    (nights ? `(${nights} đêm)` : "") +
    ` • Khách: ${guestsEl.value}`;
}

["change", "input"].forEach((ev) => {
  branchEl.addEventListener(ev, updateSummary);
  checkinEl.addEventListener(ev, updateSummary);
  checkoutEl.addEventListener(ev, updateSummary);
  guestsEl.addEventListener(ev, updateSummary);
});
updateSummary();

document.getElementById("go").addEventListener("click", () => {
  const target = document.getElementById(branchEl.value);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});
