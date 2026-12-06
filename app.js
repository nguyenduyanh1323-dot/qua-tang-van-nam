const FALLBACK_DATA = {
  nickname: "VĂN NAM",
  displayName: "Văn Nam",
  followers: "1,6K người theo dõi • 901 đang theo dõi",
  bio: "“Happiness is not by chance, but by choice.”",
  category: "Người sáng tạo nội dung số",
  location: "Bình Phước",
  education: [
    "Trường Cao đẳng Sư phạm Bình Phước",
    "Trường THPT Đồng Xoài"
  ],
  facebookUrl: "https://www.facebook.com/nam.nghiem.5623",
  fanpageUrl: "",
  avatar: "./assets/images/avatar.jpg",
  cover: "./assets/images/cover.jpg",
  gallery: [
    "./assets/images/post_1.jpg",
    "./assets/images/post_2.jpg",
    "./assets/images/post_3.jpg",
    "./assets/images/post_4.jpg",
    "./assets/images/post_5.jpg",
    "./assets/images/post_6.jpg",
    "./assets/images/post_7.jpg",
    "./assets/images/post_8.jpg",
    "./assets/images/post_9.jpg",
    "./assets/images/post_10.jpg",
    "./assets/images/post_11.jpg"
  ],
  posts: [
    {
      id: 1,
      text: "Lâu lâu chém gió còn tín lắm",
      time: "1 tuần",
      url: "https://www.facebook.com/nam.nghiem.5623",
      images: []
    },
    {
      id: 2,
      text: "Sau một tuần nắng cháy, Công trình ống tưới đã hoàn thiện.",
      time: "5 tuần",
      url: "https://www.facebook.com/100014473185296/videos/pcb.2595878740904540/1681328520382767",
      images: ["./assets/images/post_1.jpg", "./assets/images/post_2.jpg", "./assets/images/post_3.jpg"]
    },
    {
      id: 3,
      text: "Tiếp tục trồng mới cùng Văn Nam",
      time: "5 tuần",
      url: "https://www.facebook.com/nam.nghiem.5623",
      images: []
    },
    {
      id: 4,
      text: "Thêm một mảnh vườn nho nhỏ nữa",
      time: "14 tuần",
      url: "https://www.facebook.com/nam.nghiem.5623",
      images: ["./assets/images/post_4.jpg", "./assets/images/post_5.jpg", "./assets/images/post_6.jpg"]
    },
    {
      id: 5,
      text: "Chúc mừng ông chủ Văn Nam có em nó công việc thuận lợi hơn, chúc mừng chúc mừng",
      time: "15 tuần",
      url: "https://www.facebook.com/100014473185296/videos/pcb.2524795504679531/1861130988193504",
      images: ["./assets/images/post_7.jpg", "./assets/images/post_8.jpg"]
    },
    {
      id: 6,
      text: "Đã xong một lô, còn 3 lô nữa, chúc ông chủ Văn Nam một mùa mới nhiều khởi sắc",
      time: "19 tuần",
      url: "https://www.facebook.com/100014473185296/videos/pcb.2501596610332754/1315378247029107",
      images: ["./assets/images/post_9.jpg", "./assets/images/post_10.jpg", "./assets/images/post_11.jpg"]
    },
    {
      id: 7,
      text: "Quen biết anh từ những ngày cây còn nhỏ xíu đến nay khoảng 4 năm rồi. Hôm nay nhìn lại, Queen farm đã từng bước khẳng định vị thế của mình trong nước và bạn bè quốc tế...",
      time: "21 tuần",
      url: "https://www.facebook.com/nam.nghiem.5623",
      images: []
    },
    {
      id: 8,
      text: "KHÔNG CÓ GÌ LÀ HOÀN MỸ — luôn giữ tinh thần cầu tiến và lạc quan mỗi ngày.",
      time: "Kỷ niệm",
      url: "https://www.facebook.com/nam.nghiem.5623",
      images: []
    }
  ]
};

let galleryImages = [];
let currentIndex = 0;

function renderProfile(data) {
  document.getElementById("profileName").textContent = data.displayName || data.nickname;
  document.getElementById("profileBio").textContent = data.bio || "";
  document.getElementById("profileStats").textContent = data.followers || "";
  document.getElementById("profileCategory").textContent = data.category || "Bạn bè";
  document.getElementById("profileLocation").textContent = `📍 ${data.location || "Việt Nam"}`;

  if (data.avatar) document.getElementById("avatarImg").src = data.avatar;
  if (data.cover) document.getElementById("coverImg").src = data.cover;

  const fbBtn = document.getElementById("fbBtn");
  if (data.facebookUrl) fbBtn.href = data.facebookUrl;

  if (data.fanpageUrl) {
    const actions = document.getElementById("heroActions");
    const fpLink = document.createElement("a");
    fpLink.href = data.fanpageUrl;
    fpLink.target = "_blank";
    fpLink.rel = "noopener noreferrer";
    fpLink.className = "btn btn-outline";
    fpLink.textContent = "🌐 Xem Fanpage";
    actions.insertBefore(fpLink, actions.lastElementChild);
  }

  const eduList = document.getElementById("eduList");
  if (Array.isArray(data.education) && data.education.length) {
    eduList.innerHTML = data.education.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  }

  renderPosts(data.posts || []);
  renderGallery(data.gallery || []);
}

function renderPosts(posts) {
  const grid = document.getElementById("postsGrid");
  if (!posts.length) {
    grid.innerHTML = `<p class="muted">Chưa có bài viết nào được hiển thị.</p>`;
    return;
  }

  grid.innerHTML = posts
    .map((post) => {
      const hasImg = Array.isArray(post.images) && post.images.length > 0;
      const firstImg = hasImg ? post.images[0] : "";
      const extraCount = hasImg && post.images.length > 1 ? `+${post.images.length - 1} ảnh` : "";
      return `
        <article class="post-card">
          ${
            hasImg
              ? `<div class="post-media" data-img="${escapeHtml(firstImg)}">
                  <img src="${escapeHtml(firstImg)}" alt="Ảnh bài viết của Văn Nam" />
                  ${extraCount ? `<span class="media-count">${extraCount}</span>` : ""}
                </div>`
              : ""
          }
          <div class="post-body">
            <div class="post-meta">
              <span><strong>Văn Nam</strong></span>
              ${post.time ? `<span class="post-time">${escapeHtml(post.time)}</span>` : ""}
            </div>
            <p class="post-text">${escapeHtml(post.text || "Khoảnh khắc đáng nhớ")}</p>
            <a class="post-link" href="${escapeHtml(post.url || "https://www.facebook.com/nam.nghiem.5623")}" target="_blank" rel="noopener noreferrer">
              Xem bài gốc trên Facebook →
            </a>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll(".post-media").forEach((el) => {
    el.addEventListener("click", () => {
      const src = el.getAttribute("data-img");
      const idx = galleryImages.indexOf(src);
      openLightbox(idx >= 0 ? idx : 0, src);
    });
  });
}

function renderGallery(images) {
  galleryImages = images;
  const grid = document.getElementById("galleryGrid");
  if (!images.length) {
    grid.innerHTML = `<p class="muted">Chưa có hình ảnh trong thư viện.</p>`;
    return;
  }

  grid.innerHTML = images
    .map(
      (src, index) => `
      <div class="gallery-item" data-index="${index}">
        <img src="${escapeHtml(src)}" alt="Kỷ niệm Văn Nam ${index + 1}" />
      </div>
    `
    )
    .join("");

  grid.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const idx = Number(item.getAttribute("data-index"));
      openLightbox(idx);
    });
  });
}

function openLightbox(index, fallbackSrc = "") {
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCaption = document.getElementById("lbCaption");
  currentIndex = index;
  const src = galleryImages[currentIndex] || fallbackSrc;
  if (!src) return;
  lbImg.src = src;
  lbCaption.textContent = galleryImages.length ? `Ảnh ${currentIndex + 1} / ${galleryImages.length}` : "";
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

document.addEventListener("DOMContentLoaded", async () => {
  // Mobile menu
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("active"));
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navLinks.classList.remove("active"));
  });

  // Lightbox controls
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", () => {
    if (!galleryImages.length) return;
    openLightbox((currentIndex - 1 + galleryImages.length) % galleryImages.length);
  });
  document.getElementById("lbNext").addEventListener("click", () => {
    if (!galleryImages.length) return;
    openLightbox((currentIndex + 1) % galleryImages.length);
  });
  document.getElementById("lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // Cheer button
  const cheerBtn = document.getElementById("cheerBtn");
  const cheerText = document.getElementById("cheerText");
  let cheered = false;
  cheerBtn.addEventListener("click", () => {
    if (!cheered) {
      cheerText.textContent = "❤️ Đã gửi lời chúc thành công!";
      cheered = true;
    }
    const emojis = ["🎉", "✨", "🌿", "❤️", "🌟"];
    for (let i = 0; i < 8; i++) {
      const span = document.createElement("span");
      span.className = "floating-heart";
      span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      span.style.left = `${25 + Math.random() * 50}vw`;
      span.style.animationDelay = `${Math.random() * 0.35}s`;
      document.body.appendChild(span);
      setTimeout(() => span.remove(), 2500);
    }
  });

  // Load JSON data with fallback
  try {
    const res = await fetch("./data/profile_data.json");
    if (!res.ok) throw new Error("Fetch failed");
    const data = await res.json();
    renderProfile(data);
  } catch {
    renderProfile(FALLBACK_DATA);
  }
});
