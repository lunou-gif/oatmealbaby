/* ============================================================
   SHOP SETTINGS — edit these, everything else updates itself.
   ============================================================ */
const SHOP = {
  // Price and Stripe Payment Link are set per style, under "styles" below.
  // The selected style and color are sent along as client_reference_id
  // (e.g. "split_elephant") on each payment.

  contactEmail: "",
  instagram: "https://www.instagram.com/oatmealbabystore/",

  colors: [
    { id: "elephant", name: "Heather Elephant", hex: "#B9B8B6",
      imgs: {
        split:   ["elephant-features", "elephant-sleeve", "elephant-liner", "elephant-leg-modes", "elephant-back"],
        bag:     ["elephant-sack-front", "elephant-sack-features", "elephant-sack-sleeve", "elephant-sack-liner", "elephant-sack-opening", "elephant-sack-sleeve-closeup"],
      } },
    { id: "oatmeal",  name: "Heather Oatmeal",  hex: "#E7DCC8",
      imgs: { split: ["oatmeal-features", "oatmeal-sleeve", "oatmeal-liner", "oatmeal-leg-modes", "oatmeal-back"] } },
    { id: "forest",   name: "Heather Forest",   hex: "#4A5440",
      imgs: { bag: ["forest-front", "forest-features", "forest-sleeve", "forest-liner", "forest-opening", "forest-sleeve-closeup"] } },
    { id: "lake",     name: "Heather Lake",     hex: "#3A4766",
      imgs: { split: ["lake-features", "lake-sleeve", "lake-liner", "lake-leg-modes", "lake-back"] } },
  ],
  // Each style has its own price, Stripe Payment Link and colors (ids from the list above).
  // Leave checkoutUrl empty until that style's Stripe link charges the right price.
  styles: [
    { id: "split", name: "Split leg", fit: "Fits kids 35–45 in (89–114 cm) tall", price: 49, checkoutUrl: "https://buy.stripe.com/00w9AU5Rv680bTF1eX53O02", colors: ["oatmeal", "lake", "elephant"] },
    { id: "bag",   name: "Bag",       fit: "Fits kids 30–40 in (76–102 cm) tall", price: 45, checkoutUrl: "https://buy.stripe.com/8x228sa7L7c4e1Nf5N53O01", colors: ["forest", "elephant"] },
  ],

  // Creator videos (files in videos/). Shown in "Real families".
  videos: [
    { file: "olive",    name: "Olive Ningasca",  note: "Bedtime in Heather Lake" },
    { file: "shayna1",  name: "Shayna Hyman",    note: "Heather Lake at home" },
    { file: "roxanne",  name: "Roxanne Alford",  note: "Heather Forest at playtime" },
    { file: "ashlee",   name: "Ashlee Gonzales", note: "Heather Elephant review" },
    { file: "sedla",    name: "Sedla Cayir",     note: "Summer nights, sleeveless" },
    { file: "mahrukh",  name: "Mah Rukh",        note: "First look at Oatmeal" },
    { file: "rebekah",  name: "Rebekah Hedley",  note: "Every way to wear it" },
    { file: "lyanna",   name: "Lyanna Banks",    note: "Close-up on the details" },
    { file: "shayna2",  name: "Shayna Hyman",    note: "A mom's honest review" },
  ],
};

/* ============================================================ */

const $ = (s) => document.querySelector(s);
const img = (n) => `images/${n}.jpg`;
const state = { style: SHOP.styles[0], color: null, img: null };
const colorsFor = (style) => style.colors.map((id) => SHOP.colors.find((c) => c.id === id));

const fromPrice = Math.min(...SHOP.styles.map((s) => s.price));
document.querySelectorAll("[data-price]").forEach((el) => (el.textContent = "$" + fromPrice));
$("#year").textContent = new Date().getFullYear();

const contact = $("#contact");
if (SHOP.contactEmail) contact.innerHTML += `<a href="mailto:${SHOP.contactEmail}">${SHOP.contactEmail}</a>`;
if (SHOP.instagram) contact.innerHTML += `<a href="${SHOP.instagram}" target="_blank" rel="noopener">Instagram @oatmealbabystore</a>`;

document.querySelectorAll("[data-open]").forEach((a) =>
  a.addEventListener("click", () => { const d = document.getElementById(a.dataset.open); if (d) d.open = true; }));

// Hero video: respect reduced motion
const hero = $("#hero-video");
if (hero && window.matchMedia("(prefers-reduced-motion: reduce)").matches) { hero.removeAttribute("autoplay"); hero.pause(); hero.controls = true; }

/* ---------- creator videos ---------- */
const reels = $("#reels");
SHOP.videos.forEach((v) => {
  const fig = document.createElement("figure");
  fig.className = "reel";
  fig.innerHTML = `<button type="button" class="reel-frame" aria-label="Play video by ${v.name}">
      <img src="videos/${v.file}.jpg" alt="" loading="lazy"><span class="play"></span></button>
    <figcaption>${v.name}<span>${v.note}</span></figcaption>`;
  fig.querySelector("button").addEventListener("click", (e) => {
    document.querySelectorAll(".reel video").forEach((x) => x.pause());
    const frame = e.currentTarget;
    const vid = document.createElement("video");
    vid.src = `videos/${v.file}.mp4`;
    vid.poster = `videos/${v.file}.jpg`;
    vid.controls = true; vid.playsInline = true; vid.autoplay = true;
    vid.className = "reel-frame";
    vid.addEventListener("play", () => document.querySelectorAll(".reel video").forEach((x) => x !== vid && x.pause()));
    frame.replaceWith(vid);
  });
  reels.appendChild(fig);
});

/* ---------- product picker ---------- */
function pills(container, items, key) {
  container.innerHTML = "";
  items.forEach((item) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "pill"; b.textContent = item.name;
    b.setAttribute("aria-pressed", state[key] === item);
    b.onclick = () => { state[key] = item; render(); };
    container.appendChild(b);
  });
}

function render() {
  const colors = colorsFor(state.style);
  if (!colors.includes(state.color)) { state.color = colors[0]; state.img = null; }
  const sw = $("#swatches");
  sw.innerHTML = "";
  colors.forEach((c) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "swatch"; b.style.background = c.hex;
    b.title = c.name; b.setAttribute("aria-label", c.name);
    b.setAttribute("aria-pressed", state.color === c);
    b.onclick = () => { state.color = c; state.img = null; render(); };
    sw.appendChild(b);
  });
  $("#color-name").textContent = state.color.name;
  pills($("#styles"), SHOP.styles, "style");
  $("#style-fit").textContent = state.style.fit;

  const set = state.color.imgs;
  const imgs = set[state.style.id];
  if (!imgs.includes(state.img)) state.img = imgs[0];
  const main = $("#shop-img");
  main.src = img(state.img);
  main.alt = `OatmealBaby sleep sack in ${state.color.name}`;
  const th = $("#thumbs");
  th.innerHTML = "";
  imgs.forEach((n) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "thumb";
    b.setAttribute("aria-pressed", state.img === n);
    b.setAttribute("aria-label", "Show photo");
    b.innerHTML = `<img src="${img(n)}" alt="">`;
    b.onclick = () => { state.img = n; render(); };
    th.appendChild(b);
  });

  const price = state.style.price;
  $("#style-price").textContent = "$" + price;
  const summary = `${state.style.name} / ${state.color.name}`;
  const buy = $("#buy"), note = $("#buy-note");
  buy.classList.remove("disabled");
  const link = state.style.checkoutUrl;
  if (link) {
    const ref = `${state.style.id}_${state.color.id}`;
    buy.href = link + (link.includes("?") ? "&" : "?") + "client_reference_id=" + encodeURIComponent(ref);
    buy.textContent = `Buy now — $${price}`;
    buy.target = "_blank"; buy.rel = "noopener";
    note.textContent = `Selected: ${summary}`;
  } else if (SHOP.contactEmail) {
    const body = `Hi OatmealBaby! I'd like to order:\n\n${summary}\nQuantity: 1\n\nName:\nShipping address:\n`;
    buy.href = `mailto:${SHOP.contactEmail}?subject=${encodeURIComponent("Sleep sack order: " + summary)}&body=${encodeURIComponent(body)}`;
    buy.textContent = `Order — $${price}`;
    buy.removeAttribute("target");
    note.textContent = `Selected: ${summary}. We'll reply with payment details within 24 hours.`;
  } else {
    buy.href = "#shop"; buy.textContent = "Coming soon"; buy.classList.add("disabled");
    note.textContent = `Selected: ${summary}. Online ordering opens shortly.`;
  }
}

render();
