// 分類名稱對照表
const categoryNames = {
    pixel: "像素畫",
    handdrawn: "手繪插畫",
    digital: "數位繪圖",
    acrylic: "壓克力",
    craft: "手工藝"
};

// 【作品清單】
const artworks = [
    {
        title: "Merry Christmas — 聖誕圖示集",
        category: "pixel",
        file: "images/christmas_pixel_flat.png",
        medium: "像素繪製 (PNG)",
        date: "2025",
        story: "嘗試無漸層的平塗色塊與網格排版。參考了毛衣的編織圖騰感"
    },
    {
        title: "Día de Muertos",
        category: "handdrawn",
        file: "images/quetzalcoatl_pen.jpg",
        medium: "代針筆・手繪",
        date: "",
        story: "難得畫了平時不常涉獵的領域，生物的鱗片和羽毛好難畫啊！"
    },
    {
        title: "Bedewed Forest of Berries",
        category: "acrylic",
        file: "images/bedewed_forest.jpg",
        medium: "壓克力厚塗",
        date: "2025",
        story: ""
    },
    {
        title: "gift for you",
        category: "pixel",
        file: "images/gift_for_you.png",
        medium: "像素繪製 (PNG)",
        date: "2025",
        story: "Happy Valentine's Day"
    },
    {
        title: "pixel practice:crystal ball",
        category: "pixel",
        file: "images/crystal_ball.gif",
        medium: "像素繪製 (GIF)",
        date: "2026",
        story: ""
    },
        {
        title: "pixel practice_rotating coin",
        category: "pixel",
        file: "images/rotating_coin.gif",
        medium: "像素繪製(GIF)",
        date: "2026",
        story: ""
    },
    {
        title: "種子福盤-左",
        category: "craft",
        file: "images/seed_charm_r.jpg",
        medium: "種子・手工藝",
        date: "2026",
        story: ""
    },
    {
        title: "種子福盤-右",
        category: "craft",
        file: "images/seed_charm_g.jpg",
        medium: "種子・手工藝",
        date: "2026",
        story: ""
    },
    {
        title: "Hydrangeas girl in rain",
        category: "digital",
        file: "images/hydrangeas_girl_in_rain.jpg",
        medium: "數位插畫",
        date: "2025",
        story: "外には雨が降り、內には花が咲く。"
    },
];

// ================= 以下為網頁自動運作程式，通常不需修改 =================

const galleryGrid = document.getElementById("gallery-grid");
const filterBtns = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("art-modal");
const closeModalBtn = document.getElementById("close-modal");

// 1. 渲染作品卡片
function renderGallery(filter = "all") {
    galleryGrid.innerHTML = "";

    const filteredArtworks = filter === "all" 
        ? artworks 
        : artworks.filter(art => art.category === filter);

    filteredArtworks.forEach(art => {
        const card = document.createElement("div");
        // 如果是像素畫，自動加上 pixel-art 類別讓圖片保持銳利不模糊
        card.className = `art-card ${art.category === "pixel" ? "pixel-art" : ""}`;

        card.innerHTML = `
            <div class="image-wrapper">
                <img src="${art.file}" alt="${art.title}" loading="lazy" draggable="false">
                <div class="anti-theft-shield"></div>
            </div>
            <div class="card-caption">
                <div class="card-title">${art.title}</div>
                <div class="card-category">${categoryNames[art.category] || art.category}</div>
            </div>
        `;

        // 點擊卡片打開圖鑑大圖視窗
        card.addEventListener("click", () => openModal(art));
        galleryGrid.appendChild(card);
    });
}

// 2. 分類按鈕切換
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderGallery(btn.dataset.category);
    });
});

// 3. 打開 RPG 圖鑑視窗（自動隱藏沒填寫的日期或媒材）
function openModal(art) {
    const modalImg = document.getElementById("modal-img");
    modalImg.src = art.file;
    modalImg.style.imageRendering = art.category === "pixel" ? "pixelated" : "auto";

    document.getElementById("modal-category").textContent = categoryNames[art.category] || art.category;
    document.getElementById("modal-title").textContent = art.title;

    // 媒材（有填才顯示）
    const mediumRow = document.getElementById("meta-medium-row");
    if (art.medium && art.medium.trim() !== "") {
        document.getElementById("modal-medium").textContent = art.medium;
        mediumRow.style.display = "block";
    } else {
        mediumRow.style.display = "none";
    }

    // 日期（有填才顯示，忘記日期留空就會整行隱藏）
    const dateRow = document.getElementById("meta-date-row");
    if (art.date && art.date.trim() !== "") {
        document.getElementById("modal-date").textContent = art.date;
        dateRow.style.display = "block";
    } else {
        dateRow.style.display = "none";
    }

    // 如果媒材跟日期都沒填，就把整個灰底框藏起來
    const metaBox = document.querySelector(".modal-meta");
    metaBox.style.display = (mediumRow.style.display === "none" && dateRow.style.display === "none") ? "none" : "block";

    // 小故事
    document.getElementById("modal-story").textContent = art.story || "";

    modal.classList.add("show");
}

// 4. 關閉視窗
closeModalBtn.addEventListener("click", () => modal.classList.remove("show"));
modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("show");
});

// 5. 全站防右鍵選單（保護圖片與文字不被直接複製）
document.addEventListener("contextmenu", (e) => {
    e.preventDefault();
});

// 網頁載入時先顯示全部作品
renderGallery("all");

// ================= 頂部愛心裝飾條自動鋪滿一整行 =================
function renderHeartBanner() {
    const banner = document.getElementById("heart-banner");
    if (!banner) return;

    const pattern = [
        { src: "images/heart_pale.png", className: "heart-small flip" },
        { src: "images/heart_check.png", className: "heart-big" },
        { src: "images/heart_dark.png", className: "heart-small flip" }
    ];

    // 計算可用寬度（扣掉左右留白），一組 3 顆愛心加間距大約 75px
    const availableWidth = banner.clientWidth || window.innerWidth;
    const groupCount = Math.max(1, Math.floor(availableWidth / 75));
    const totalHearts = groupCount * 3;

    banner.innerHTML = "";

    for (let i = 0; i < totalHearts; i++) {
        const item = pattern[i % pattern.length];
        const img = document.createElement("img");
        img.src = item.src;
        img.className = item.className;
        img.alt = "pixel heart";
        img.draggable = false;
        banner.appendChild(img);
    }
}

// 網頁載入與視窗大小改變時自動執行
renderHeartBanner();
window.addEventListener("resize", renderHeartBanner);
