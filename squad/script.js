const friends = [
  {
    id: "profile-1",
    slug: "prithvi",
    name: "Prithvi",
    initials: "P",
    age: 19,
    tagline: "Delhi University (DU) energy, friend-certified",
    bio: "DU guy who somehow survives on chai, chaos, and last-minute submissions. 6'1\" of Delhi drama but make it intellectual. Will debate you on anything from Nehruvian economics to which biryani place is actually the best. Looking for someone who can keep up — or at least pretend to.",
    vitals: {
      College: "Delhi University (DU)",
      Branch: "Campus intellectual",
      Height: "6'1\"",
      Location: "Delhi"
    },
    traits: [
      "Intellectually curious — will read a 40-page paper for fun",
      "Great conversationalist — can talk to anyone about anything",
      "Loyal friend energy — shows up when it counts",
      "Has opinions + can take the L gracefully in a debate",
      "Will always have chai and a backup plan ready"
    ],
    prompts: [
      [
        "Two truths and a lie",
        "I've read more books than I've attended lectures. I can name every DU canteen by smell. I genuinely enjoy 8am classes."
      ],
      [
        "I'm convinced that...",
        "Delhi Metro is the only functional relationship most of us have — always on time, no emotional damage."
      ],
      [
        "The way to win me over is...",
        "Recommend me a book or a conspiracy theory. Both get equal consideration."
      ]
    ],
    photos: [
      { label: "Main character photo", image: "assets/excel-photo-1.png", colorA: "#ff4f8b", colorB: "#ffd166" },
      { label: "Best angle", image: "assets/excel-photo-2.png", colorA: "#ff4f8b", colorB: "#ffd166" },
      { label: "Candid proof", image: "assets/excel-photo-3.png", colorA: "#ff4f8b", colorB: "#ffd166" }
    ],
    match: 94
  },
  {
    id: "profile-2",
    slug: "tanmay",
    name: "Tanmay",
    initials: "T",
    age: 19,
    tagline: "AIIMS Delhi energy, friend-certified",
    bio: "Future doctor, current menace. 5'11\" of AIIMS pressure wearing a very chill mask. Studies anatomy by day, overthinks his situationships by night. Karwar-born, Delhi-adopted — still figuring out which one broke him. Will absolutely make your headache disappear, emotionally and literally.",
    vitals: {
      College: "AIIMS Delhi",
      Branch: "Future doctor",
      Height: "5'11\"",
      Location: "Karwar"
    },
    traits: [
      "Insanely calm under pressure (AIIMS-tested, life-approved)",
      "Deeply empathetic; genuinely remembers what you said last week",
      "Low-key hilarious in a dry, deadpan way",
      "Doesn't flake — if he says he'll be there, he's there",
      "Makes you feel heard without trying too hard"
    ],
    prompts: [
      [
        "A life goal of mine",
        "To perform surgery and also to finish a full season of a show in one sitting — in that order of priority."
      ],
      [
        "We'll get along if...",
        "You think 'let's just grab chai' is a valid plan for the entire day. Bonus points if you have strong opinions about biscuits."
      ],
      [
        "Biggest green flag in a person",
        "Can sit in comfortable silence but also go full chaos mode when needed. Basically: knows the vibe."
      ]
    ],
    photos: [
      { label: "Main character photo", image: "assets/excel-photo-4.png", colorA: "#4fffc9", colorB: "#5bbcff" },
      { label: "Best angle", image: "assets/excel-photo-5.png", colorA: "#4fffc9", colorB: "#5bbcff" },
      { label: "Candid proof", image: "assets/excel-photo-6.png", colorA: "#4fffc9", colorB: "#5bbcff" }
    ],
    match: 89
  },
  {
    id: "profile-3",
    slug: "aniket",
    name: "Aniket",
    initials: "A",
    age: 18,
    tagline: "IIIT Delhi (IIITD) energy, friend-certified",
    bio: "IIITD CS bro who somehow has a personality outside of DSA. 6 feet of structured thinking and unstructured feelings. Debugs code at 2am, texts back instantly (red flag or green flag, you decide). Delhi local, globally weird. Let's vibe at 2am or not at all.",
    vitals: {
      College: "IIIT Delhi (IIITD)",
      Branch: "Computer Science",
      Height: "6'0\"",
      Location: "Delhi"
    },
    traits: [
      "Sharp problem-solver who actually explains his thinking",
      "Honest to a fault — you always know where you stand",
      "Surprisingly emotionally intelligent for a CS guy",
      "Night owl solidarity — never judges a 2am text",
      "Ambitious but weirdly chill about it — no ego trip"
    ],
    prompts: [
      [
        "My most controversial opinion",
        "Curd rice is elite comfort food and I will not be taking questions."
      ],
      [
        "The most spontaneous thing I've done",
        "Pulled an all-nighter not for a deadline but because a coding problem offended me personally."
      ],
      [
        "My simple pleasures",
        "Slow mornings, fast internet, and someone who responds to memes at 1am without making it weird."
      ]
    ],
    photos: [
      { label: "Main character photo", image: "assets/excel-photo-7.png", colorA: "#9b6bff", colorB: "#ff4f8b" },
      { label: "Best angle", image: "assets/excel-photo-8.png", colorA: "#9b6bff", colorB: "#ff4f8b" },
      { label: "Candid proof", image: "assets/excel-photo-9.png", colorA: "#9b6bff", colorB: "#ff4f8b" }
    ],
    match: 92
  }
];

const likeKey = "only-three-legends-hinge-likes";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const choiceGrid = document.querySelector("#choiceGrid");
const chooseScreen = document.querySelector("#choose");
const profileScreen = document.querySelector("#profile");
const phoneCard = document.querySelector("#phoneCard");
const photoSlider = document.querySelector("#photoSlider");
const toast = document.querySelector("#toast");
const canvas = document.querySelector("#partyCanvas");
const ctx = canvas.getContext("2d");

let activeFriend = friends[0];
let activePhoto = 0;
let confetti = [];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function getLikes() {
  const base = Object.fromEntries(friends.map((friend) => [friend.id, 0]));
  const saved = localStorage.getItem(likeKey);
  return saved ? { ...base, ...JSON.parse(saved) } : base;
}

function setLikes(likes) {
  localStorage.setItem(likeKey, JSON.stringify(likes));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1800);
}

function photoBackground(photo) {
  if (photo.image) {
    return `linear-gradient(to top, rgba(0,0,0,.82), transparent 56%), url('${photo.image}') center / cover`;
  }

  return `linear-gradient(145deg, ${photo.colorA}, ${photo.colorB})`;
}

function renderChoices() {
  choiceGrid.innerHTML = friends.map((friend) => {
    const photo = friend.photos[0];
    return `
      <button class="choice-card tilt-card" type="button" data-open="${friend.id}">
        <div class="choice-photo ${photo.image ? "has-image" : ""}" data-initials="${escapeHtml(friend.initials)}" style="--profile-art: ${photoBackground(photo)};">
          <div class="choice-copy">
            <strong>${escapeHtml(friend.name)}, ${friend.age}</strong>
            <span>${escapeHtml(friend.tagline)}</span>
          </div>
        </div>
      </button>
    `;
  }).join("");
}

function renderPhotos(friend) {
  photoSlider.innerHTML = friend.photos.map((photo, index) => `
    <button class="photo-slide ${index === activePhoto ? "active" : ""} ${photo.image ? "has-image" : ""}" type="button" data-photo="${index}" data-initials="${escapeHtml(friend.initials)}" style="--profile-art: ${photoBackground(photo)};" aria-label="Show next photo">
      <span class="photo-label">${escapeHtml(photo.label)}</span>
    </button>
  `).join("");
}

function renderProfile(friend) {
  const likes = getLikes();
  activeFriend = friend;
  activePhoto = 0;

  document.querySelector("#activeName").textContent = friend.name;
  document.querySelector("#activeTagline").textContent = friend.tagline;
  document.querySelector("#activeProfileName").textContent = friend.name;
  document.querySelector("#activeAge").textContent = friend.age;
  document.querySelector("#activeLikes").textContent = likes[friend.id];
  document.querySelector("#activeBio").textContent = friend.bio;
  document.querySelector("#matchPercent").textContent = `${friend.match}%`;
  document.querySelector("#matchMeter").value = friend.match;

  document.querySelector("#promptStack").innerHTML = friend.prompts.map(([question, answer]) => `
    <article class="prompt-card">
      <strong>${escapeHtml(question)}</strong>
      <p>${escapeHtml(answer)}</p>
    </article>
  `).join("");

  document.querySelector("#infoGrid").innerHTML = Object.entries(friend.vitals).map(([label, value]) => `
    <div>
      <span>${escapeHtml(label)}</span>
      <strong>${escapeHtml(value)}</strong>
    </div>
  `).join("");

  document.querySelector("#traitRow").innerHTML = friend.traits.map((trait) => (
    `<span>${escapeHtml(trait)}</span>`
  )).join("");

  renderPhotos(friend);
}

function renderLeaderboard() {
  const likes = getLikes();
  const ranked = [...friends].sort((a, b) => likes[b.id] - likes[a.id]);
  document.querySelector("#leaderboard").innerHTML = ranked.map((friend, index) => `
    <div class="leader-row">
      <span class="rank">#${index + 1}</span>
      <div>
        <strong>${escapeHtml(friend.name)}</strong>
        <span>${escapeHtml(friend.tagline)}</span>
      </div>
      <span class="leader-likes">${likes[friend.id]} likes</span>
    </div>
  `).join("");
}

function openProfile(friendId) {
  const friend = friends.find((item) => item.id === friendId) || friends[0];
  renderProfile(friend);
  chooseScreen.hidden = true;
  profileScreen.hidden = false;
  profileScreen.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}

function closeProfile() {
  profileScreen.hidden = true;
  chooseScreen.hidden = false;
  chooseScreen.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}

function nextPhoto() {
  activePhoto = (activePhoto + 1) % activeFriend.photos.length;
  renderPhotos(activeFriend);
}

function burstConfetti() {
  if (reduceMotion) return;
  confetti = Array.from({ length: 74 }, () => ({
    x: window.innerWidth / 2,
    y: window.innerHeight * 0.28,
    vx: (Math.random() - 0.5) * 11,
    vy: Math.random() * -9 - 3,
    size: Math.random() * 7 + 4,
    color: ["#ff4f8b", "#4fffc9", "#ffd166", "#5bbcff", "#fbfbff"][Math.floor(Math.random() * 5)],
    life: 90
  }));
}

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function drawConfetti() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  confetti = confetti.filter((piece) => piece.life > 0);
  confetti.forEach((piece) => {
    piece.x += piece.vx;
    piece.y += piece.vy;
    piece.vy += 0.28;
    piece.life -= 1;
    ctx.save();
    ctx.translate(piece.x, piece.y);
    ctx.rotate(piece.life * 0.12);
    ctx.fillStyle = piece.color;
    ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.55);
    ctx.restore();
  });
  requestAnimationFrame(drawConfetti);
}

function attachTilt() {
  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (reduceMotion) return;
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateX = ((y / rect.height) - 0.5) * -8;
      const rotateY = ((x / rect.width) - 0.5) * 8;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

choiceGrid.addEventListener("click", (event) => {
  const card = event.target.closest("[data-open]");
  if (!card) return;
  openProfile(card.dataset.open);
});

photoSlider.addEventListener("click", (event) => {
  if (!event.target.closest("[data-photo]")) return;
  nextPhoto();
});

document.querySelector("#backButton").addEventListener("click", closeProfile);

document.querySelector("#randomButton").addEventListener("click", () => {
  const options = friends.filter((friend) => friend.id !== activeFriend.id);
  const next = options[Math.floor(Math.random() * options.length)];
  renderProfile(next);
  showToast(`Randomly opened ${next.name}.`);
});

document.querySelector("#likeButton").addEventListener("click", () => {
  const likes = getLikes();
  likes[activeFriend.id] += 1;
  setLikes(likes);
  renderProfile(activeFriend);
  renderLeaderboard();
  burstConfetti();
  showToast(`${activeFriend.name} got a like.`);
});

document.querySelector("#passButton").addEventListener("click", () => {
  const currentIndex = friends.findIndex((friend) => friend.id === activeFriend.id);
  const next = friends[(currentIndex + 1) % friends.length];
  renderProfile(next);
  showToast("Passed. Next profile loaded.");
});

window.addEventListener("resize", resizeCanvas);

renderChoices();
renderLeaderboard();
attachTilt();
resizeCanvas();
drawConfetti();
