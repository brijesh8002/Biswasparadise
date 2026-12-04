const IMG = {
  "Lory Foods": "lory",
  "Maintenance Pellets": "maintenance",
  "Breeding Pellets": "breeding",
  "Breeding Support": "support",
  Complementary: "complementary",
  Handfeeds: "handfeed",
  Supplements: "supplements",
  Accessories: "accessories",
};
const RAW = `Lory Foods|Lory Diet|13|5|3.7|5kg@2450,15kg@6900|Complete, sugar-rich food with dehydrated apple and whole egg.
Lory Foods|Lory Pearls|16|7|4|800gm@690,3kg@2250,12kg@7900|Micro-extruded food that firms up feces.
Lory Foods|Lory Nectar|7|3|4.8|1kg@890,3kg@2400,5kg@3800|Dry or wet complementary nectar for Loriini.
Lory Foods|Lory Gel|17|8|4.3|1kg@950,3kg@2600,5kg@4100|Complementary gel food for lories and lorikeets.
Maintenance Pellets|Minor Pellets|18|10|4|450gm@420,3kg@2100,12kg@7400|For lovebirds, small conures, parrotlets.
Maintenance Pellets|Mini Pellets|15.1|7.5|4.3|450gm@420,3kg@2100,12kg@7400|For cockatiels, galahs, rosellas.
Maintenance Pellets|Omega Pellets|23.5|15|5.1|800gm@780,3kg@2700,12kg@9400|For young medium and large parrots.
Maintenance Pellets|High Energy Maintenance|17|11|4.4|800gm@760,3kg@2600,12kg@9100|For greys, macaws and Piocephalus.
Maintenance Pellets|Parrot Maintenance|15.5|7|4.5|3kg@2300,15kg@9800|For medium to large parrots off-season.
Maintenance Pellets|High Protein Maintenance|21.5|8|5.1|800gm@760,3kg@2600,12kg@9100|For Amazons, cockatoos, pionites.
Maintenance Pellets|Medium Frugivore Maintenance|16.5|8|5.3|3kg@2900,15kg@12500|Low-iron diet for toucans and tauracos.
Breeding Pellets|High Protein Breeding|24.5|12|5.2|12kg@9900|For breeding Amazons, cockatoos, pionites.
Breeding Pellets|High Energy Breeding|23.5|15|5.1|3kg@2900,12kg@10200|For macaws, palm cockatoos, greys.
Breeding Pellets|Parrot Breeder Pellets|21.6|11|4.9|3kg@2800,15kg@11900|For greys, cockatoos, amazons, caiques.
Breeding Pellets|Medium Frugivore Breeding|21|9|5.1|3kg@3100,15kg@13500|Low-iron breeding feed for toucans, minas.
Breeding Support|Soft Eggfood|18|15|4|1kg@820,5kg@3600|Soft egg food for breeding season.
Breeding Support|Specific Eggfood|22|15|3.5|1kg@880,5kg@3900|High-protein food for raising chicks.
Breeding Support|Wet & Dry Micro Spheres|20|10|4|800gm@720,3kg@2500|Micro-extruded, mix with water.
Complementary|Fruit Gel|24|4.5|7.2|350gm@690|Powdered fruit mix that sets as a gel.
Complementary|Salad Gel|24|4.5|9|350gm@690|Powdered vegetable mix that sets as a gel.
Handfeeds|Psittacine Crop Milk|44|40|2.4|500gm@1450|First-phase formula, hatching to 5-9 days.
Handfeeds|Frugivorous Crop Milk|39|29.5|2.8|500gm@1550|First-phase formula for lories and lorikeets.
Handfeeds|Neonatal Handfeeding|24|20|4.1|1kg@1650|Second-phase early-age formula.
Handfeeds|Frugivorous Neonatal|29|19|3.8|1kg@1750|Second-phase formula for lories.
Handfeeds|Mini Hand Feeding|21.5|10|4|350gm@520,1kg@1200,5kg@5200|For cockatiels, lovebirds, parrotlets.
Handfeeds|Parrot Handfeeding|22|14|4|1kg@1150,3kg@3200,5kg@5100|Versatile formula for common parrots.
Handfeeds|High Protein Hand Feeding|21|10|4|1kg@1200,3kg@3300,5kg@5300|Low-fat formula for amazons, conures.
Handfeeds|High Energy Hand Feeding|18|20|4|1kg@1250,3kg@3400,5kg@5500|High-fat formula for greys, macaws.
Supplements|General Recovery|35|19|0.2|100gm@690,700gm@3900|Support feed for sick and injured birds.
Supplements|Soluble Calcium|0|0|0|100gm@450,700gm@2600|Water-soluble calcium source.
Supplements|Vitamin Mineral Supplement|0|0|0|100gm@520,700gm@3100|Corrects vitamin and mineral deficits.
Supplements|Silex Grit Fine|0|0|0|1kg@480|Calibrated flint sand for the gizzard.
Accessories|Red & Serinus Soft Tube|0|0|0|1ml@90,5ml@110,10ml@130,20ml@160,50ml@220|Soft rounded-tip feeding tubes.`;
const P = RAW.split("\n").map((l, i) => {
  const a = l.split("|");
  return {
    id: i + 1,
    cat: a[0],
    name: a[1],
    pr: +a[2],
    fa: +a[3],
    fi: +a[4],
    sz: a[5].split(",").map((s) => {
      const [n, p] = s.split("@");
      return { n, p: +p };
    }),
    d: a[6],
    img: "assets/img/p" + (i + 1) + ".svg",
    cim: "assets/img/" + IMG[a[0]] + ".svg",
  };
});
const $ = (s, r = document) => r.querySelector(s),
  inr = (n) => "\u20B9" + n.toLocaleString("en-IN");
const cart = () => JSON.parse(localStorage.getItem("bp_cart") || "[]"),
  save = (c) => {
    localStorage.setItem("bp_cart", JSON.stringify(c));
    badge();
  };
function badge() {
  document
    .querySelectorAll(".cb")
    .forEach((e) => (e.textContent = cart().reduce((s, i) => s + i.q, 0)));
}
function toast(t) {
  let e = $(".toast-x");
  if (!e) {
    e = document.createElement("div");
    e.className = "toast-x";
    document.body.appendChild(e);
  }
  e.innerHTML = '<i class="bi bi-bag-check me-2"></i>' + t;
  e.classList.add("show");
  setTimeout(() => e.classList.remove("show"), 2200);
}
function add(id, si = 0, q = 1) {
  const c = cart(),
    p = P[id - 1],
    k = c.find((i) => i.id == id && i.s == si);
  k ? (k.q += q) : c.push({ id: +id, s: +si, q });
  save(c);
  toast(p.name + " added to cart");
}
const nut = (p) =>
  p.pr ? `Protein ${p.pr}% &middot; Fat ${p.fa}% &middot; Fiber ${p.fi}%` : p.d;
const card = (p, d = 0) =>
  `<div class="col-6 col-md-4 col-lg-3" data-aos="fade-up" data-aos-delay="${d}"><div class="pc"><div class="im"><a href="product.html?id=${p.id}"><img loading="lazy" src="${p.img}" alt="${p.name}"></a>${p.id % 5 == 1 ? '<span class="tag">Best seller</span>' : ""}<button class="hb" onclick="toast('Saved to wishlist')" aria-label="Wishlist"><i class="bi bi-heart"></i></button></div><div class="b"><small>${p.cat}</small><h6>${p.name}</h6><div class="n">${nut(p)}</div><div class="d-flex justify-content-between align-items-center mt-2"><b>from ${inr(p.sz[0].p)}</b><button class="btn btn-p btn-sm px-3" onclick="add(${p.id})" aria-label="Add ${p.name}"><i class="bi bi-bag-plus"></i></button></div></div></div></div>`;
const q = new URLSearchParams(location.search);
function shop() {
  const g = $("#grid");
  if (!g) return;
  let cat = q.get("cat") || "",
    s = q.get("q") || "";
  const render = () => {
    const l = P.filter(
      (p) =>
        (!cat || p.cat == cat) &&
        p.name.toLowerCase().includes(s.toLowerCase()),
    );
    g.innerHTML = l.length
      ? l.map((p, i) => card(p, (i % 4) * 60)).join("")
      : '<p class="text-center py-5">No products match. Try another category.</p>';
    $("#cnt").textContent = l.length + " products";
    AOS.refresh();
  };
  const f = $("#filters");
  f.innerHTML = ["", ...Object.keys(IMG)]
    .map(
      (c) =>
        `<button class="btn ${c == cat ? "btn-p" : "btn-outline-secondary"} rounded-pill btn-sm m-1" data-c="${c}">${c || "All"}</button>`,
    )
    .join("");
  f.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    cat = b.dataset.c;
    [...f.children].forEach(
      (x) =>
        (x.className =
          "btn rounded-pill btn-sm m-1 " +
          (x == b ? "btn-p" : "btn-outline-secondary")),
    );
    render();
  };
  $("#search").oninput = (e) => {
    s = e.target.value;
    render();
  };
  $("#search").value = s;
  render();
}
function prod() {
  const w = $("#prod");
  if (!w) return;
  const p = P[(q.get("id") || 1) - 1];
  document.title = p.name + " | Biswas Paradise";
  w.innerHTML = `<div class="col-md-5" data-aos="fade-right"><div class="glass p-2 rounded-4"><img id="mi" class="img-fluid rounded-4" src="${p.img}" alt="${p.name}"></div><div class="d-flex gap-2 mt-3 flex-wrap">${[p.img, p.cim, "assets/img/g1.svg", "assets/img/g2.svg"].map((s) => `<img class="th" src="${s}" onclick="mi.src='${s}'" alt="Preview">`).join("")}</div></div><div class="col-md-7" data-aos="fade-left"><small class="text-danger fw-bold">${p.cat}</small><h1>${p.name}</h1><p>${p.d}</p><p class="n">${nut(p)}</p><h3 id="pp">${inr(p.sz[0].p)}</h3><label class="mb-1">Pack size</label><select id="sz" class="form-select w-auto mb-3">${p.sz.map((s, i) => `<option value="${i}">${s.n}</option>`).join("")}</select><div class="d-flex gap-2 flex-wrap"><input id="qty" type="number" min="1" value="1" class="form-control" style="width:90px"><button class="btn btn-p" id="ab"><i class="bi bi-bag-plus me-2"></i>Add to cart</button><button class="btn btn-outline-danger rounded-pill" onclick="toast('Saved to wishlist')"><i class="bi bi-heart"></i></button></div><ul class="list-unstyled mt-4 small"><li><i class="bi bi-truck text-info me-2"></i>Ships across India</li><li><i class="bi bi-shield-check text-info me-2"></i>Sealed, authentic Psittacus stock</li></ul></div>`;
  $("#sz").onchange = (e) =>
    ($("#pp").textContent = inr(p.sz[e.target.value].p));
  $("#ab").onclick = () => add(p.id, $("#sz").value, +$("#qty").value || 1);
  $("#rel").innerHTML = P.filter((x) => x.cat == p.cat && x.id != p.id)
    .slice(0, 4)
    .map(card)
    .join("");
  $("#tabs").innerHTML =
    `<ul class="nav nav-pills mb-3 gap-1"><li><button class="nav-link active" data-bs-toggle="pill" data-bs-target="#t1">Description</button></li><li><button class="nav-link" data-bs-toggle="pill" data-bs-target="#t2">Nutrition</button></li><li><button class="nav-link" data-bs-toggle="pill" data-bs-target="#t3">Delivery</button></li></ul><div class="tab-content card-x"><div class="tab-pane fade show active" id="t1">${p.d} Feed as directed on the pack and store sealed in a cool, dry place.</div><div class="tab-pane fade" id="t2">${
      p.pr
        ? [
            ["Protein", p.pr],
            ["Fat", p.fa],
            ["Fiber", p.fi],
          ]
            .map(
              ([k, v]) =>
                `<div class="d-flex justify-content-between small"><span>${k}</span><b>${v}%</b></div><div class="bar mb-3"><i style="width:${Math.min(v * 2.2, 100)}%"></i></div>`,
            )
            .join("")
        : "See the pack label for composition."
    }</div><div class="tab-pane fade" id="t3">Ships in 1-2 working days. Delivery in 3-7 days across India. Free shipping above &#8377;2,999.</div></div>`;
}
function cartPage() {
  const w = $("#cartbody");
  if (!w) return;
  const r = () => {
    const c = cart();
    let t = 0;
    w.innerHTML = c.length
      ? c
          .map((i, x) => {
            const p = P[i.id - 1],
              s = p.sz[i.s];
            t += s.p * i.q;
            return `<div class="card-x d-flex gap-3 align-items-center flex-wrap mb-3"><img src="${p.img}" width="84" class="rounded-3" alt="${p.name}"><div class="flex-grow-1"><b>${p.name}</b><div class="n small text-muted">${s.n} &middot; ${inr(s.p)}</div></div><input type="number" min="1" value="${i.q}" data-x="${x}" class="form-control qn" style="width:80px"><b>${inr(s.p * i.q)}</b><button class="btn text-danger" data-r="${x}" aria-label="Remove"><i class="bi bi-trash"></i></button></div>`;
          })
          .join("")
      : '<div class="text-center py-5"><img src="assets/img/accessories.svg" width="160" class="rounded-4 mb-3" alt="Empty cart"><h4>Your cart is empty</h4><a href="shop.html" class="btn btn-p mt-2">Browse products</a></div>';
    const ship = t > 2999 || !t ? 0 : 149;
    ["#sub", "#tot"].forEach((s, k) => {
      const e = $(s);
      if (e) e.textContent = inr(k ? t + ship : t);
    });
    const e = $("#ship");
    if (e) e.textContent = ship ? inr(ship) : "Free";
  };
  r();
  w.onclick = (e) => {
    const b = e.target.closest("[data-r]");
    if (b) {
      const c = cart();
      c.splice(b.dataset.r, 1);
      save(c);
      r();
    }
  };
  w.onchange = (e) => {
    if (e.target.dataset.x) {
      const c = cart();
      c[e.target.dataset.x].q = Math.max(1, +e.target.value);
      save(c);
      r();
    }
  };
}
function forms() {
  document.querySelectorAll("form[data-go]").forEach(
    (f) =>
      (f.onsubmit = (e) => {
        e.preventDefault();
        if (!f.checkValidity()) {
          f.classList.add("was-validated");
          return;
        }
        let g = f.dataset.go;
        const em = (f.querySelector("[type=email]") || {}).value || "";
        if (g == "login" && em.includes("admin")) g = "admin-dashboard.html";
        else if (g == "login") g = "user-dashboard.html";
        if (f.dataset.clear) save([]);
        if (f.dataset.msg) {
          toast(f.dataset.msg);
          setTimeout(() => (location = g), 1200);
        } else location = g;
      }),
  );
}
document.addEventListener("DOMContentLoaded", () => {
  AOS.init({ duration: 700, once: true, offset: 60 });
  badge();
  shop();
  prod();
  cartPage();
  forms();
  const hs = $("#hs");
  if (hs)
    hs.onsubmit = (e) => {
      e.preventDefault();
      location = "shop.html?q=" + encodeURIComponent($("#hq").value);
    };
  const f = $("#feat");
  if (f)
    f.innerHTML = P.filter((p) => [1, 7, 12, 20, 26, 23, 29, 15].includes(p.id))
      .map((p, i) => card(p, (i % 4) * 80))
      .join("");
});
window.addEventListener("scroll", () => {
  const h = document.querySelector(".gnav");
  if (h) h.classList.toggle("sm", scrollY > 30);
  const d = document.documentElement,
    p = $("#pg"),
    u = $("#up");
  if (p)
    p.style.width = (scrollY / (d.scrollHeight - innerHeight || 1)) * 100 + "%";
  if (u) u.style.display = scrollY > 400 ? "block" : "none";
});
