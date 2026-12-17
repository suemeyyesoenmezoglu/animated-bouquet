
const SVG_NS = "http://www.w3.org/2000/svg";

const starsContainer = document.getElementById("stars");
const berriesLayer = document.getElementById("berries-layer");
const bouquetSparkles = document.getElementById("bouquet-sparkles");
const bouquet = document.getElementById("bouquet");
const replayButton = document.getElementById("replay-button");
const goldenLight = document.getElementById("golden-light");

// Kokina meyvelerinin konumları [x, y, yarıçap]
const berryCoords = [
    // En üst sol-orta tepe salkımı
    [252, 86, 10.5], [268, 76, 11], [282, 88, 10.5], [260, 100, 10],
    [275, 104, 11], [248, 102, 9.5], [266, 90, 10.5],

    // Üst orta-sağ tepe salkımı
    [314, 108, 10.5], [328, 100, 11], [336, 116, 10.5],
    [322, 124, 10.5], [312, 134, 9.5],

    // Sol üst salkım
    [186, 178, 10], [202, 168, 10.5], [210, 184, 10], [195, 194, 9.5],

    // Orta-sol belirgin salkım
    [232, 200, 10.5], [248, 194, 11], [262, 202, 10.5],
    [244, 212, 10.5], [256, 216, 10],

    // En sol dış yoğun salkım
    [144, 245, 10.5], [160, 236, 11], [174, 248, 10.5],
    [150, 262, 10.5], [168, 265, 11], [158, 278, 10], [174, 280, 9.5],

    // Sol alt küçük salkım
    [206, 305, 9.5], [200, 322, 10], [214, 328, 9.5], [228, 322, 8.5],

    // Alt orta-sol serpiştirilmiş ikili meyve
    [264, 265, 10], [292, 272, 9.5],

    // Sağ üst yoğun salkım
    [364, 146, 11], [380, 138, 11], [395, 150, 11],
    [374, 162, 10.5], [390, 168, 11], [405, 165, 10.5], [384, 154, 10.5],

    // Sağ orta-iç büyük salkım
    [354, 218, 10.5], [370, 208, 11], [386, 216, 11],
    [362, 234, 10.5], [378, 232, 11], [392, 234, 10],
    [370, 248, 10.5], [358, 250, 9.5],

    // Sağ orta-dış salkım
    [418, 192, 10.5], [434, 186, 11], [446, 200, 10.5],
    [428, 210, 10.5], [414, 212, 10],

    // En sağ dış salkım
    [460, 224, 10.5], [476, 216, 11], [488, 232, 10.5],
    [470, 242, 11], [456, 244, 10],

    // Sağ alt serpiştirilmiş meyveler
    [406, 265, 10], [402, 284, 10], [430, 272, 9.5],
    [462, 278, 10.5], [476, 274, 10.5], [460, 296, 10]
];

// SAPLARIN GERÇEK UZUNLUKLARINI HESAPLA
function prepareStems() {
    const stemPaths = document.querySelectorAll("#stems path");

    stemPaths.forEach((path) => {
        const length = path.getTotalLength();

        path.style.setProperty("--stem-length", length);
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;
    });
}

// KOKİNA MEYVELERİNİ OLUŞTUR
function renderBerries() {
    berriesLayer.innerHTML = "";

    berryCoords.forEach(([cx, cy, r]) => {
        const group = document.createElementNS(SVG_NS, "g");

        const berry = document.createElementNS(SVG_NS, "circle");
        berry.setAttribute("cx", cx);
        berry.setAttribute("cy", cy);
        berry.setAttribute("r", r);
        berry.setAttribute("fill", "url(#berryGrad)");
        berry.setAttribute("stroke", "#ff9ca6");
        berry.setAttribute("stroke-width", "1");

        const highlight = document.createElementNS(SVG_NS, "ellipse");
        highlight.setAttribute("cx", cx - r * 0.32);
        highlight.setAttribute("cy", cy - r * 0.32);
        highlight.setAttribute("rx", r * 0.28);
        highlight.setAttribute("ry", r * 0.2);
        highlight.setAttribute("fill", "#ffffff");
        highlight.setAttribute("opacity", "0.88");
        highlight.setAttribute(
            "transform",
            `rotate(-25 ${cx - r * 0.32} ${cy - r * 0.32})`
        );

        group.appendChild(berry);
        group.appendChild(highlight);
        berriesLayer.appendChild(group);
    });
}

// DÖRT KÖŞELİ PARILTI ŞEKLİ OLUŞTUR
function createSparklePath(x, y, size) {
    const star = document.createElementNS(SVG_NS, "path");

    const d = `
        M ${x} ${y - size}
        Q ${x} ${y} ${x + size * 0.22} ${y - size * 0.22}
        Q ${x} ${y} ${x + size} ${y}
        Q ${x} ${y} ${x + size * 0.22} ${y + size * 0.22}
        Q ${x} ${y} ${x} ${y + size}
        Q ${x} ${y} ${x - size * 0.22} ${y + size * 0.22}
        Q ${x} ${y} ${x - size} ${y}
        Q ${x} ${y} ${x - size * 0.22} ${y - size * 0.22}
        Q ${x} ${y} ${x} ${y - size}
        Z
    `;

    star.setAttribute("d", d);
    return star;
}

// BUKET ÜZERİNDEKİ IŞILTILARI OLUŞTUR
function renderBouquetSparkles() {
    bouquetSparkles.innerHTML = "";

    const sparkles = [
        // YAPRAKLAR ÜZERİNDEKİ IŞIKLAR
        { x: 190, y: 290, size: 4, type: "leaf" },
        { x: 230, y: 250, size: 5, type: "leaf" },
        { x: 265, y: 170, size: 4, type: "leaf" },
        { x: 300, y: 130, size: 5, type: "leaf" },
        { x: 345, y: 190, size: 4, type: "leaf" },
        { x: 400, y: 250, size: 5, type: "leaf" },
        { x: 440, y: 300, size: 4, type: "leaf" },
        { x: 205, y: 345, size: 4, type: "leaf" },
        { x: 365, y: 330, size: 4, type: "leaf" },
        { x: 285, y: 290, size: 3.5, type: "leaf" },

        // KIRMIZI KOKİNA MEYVELERİ ÜZERİNDEKİ IŞIKLAR
        { x: 268, y: 76, size: 5, type: "berry" },
        { x: 328, y: 100, size: 4, type: "berry" },
        { x: 202, y: 168, size: 4.5, type: "berry" },
        { x: 248, y: 194, size: 5, type: "berry" },
        { x: 160, y: 236, size: 4.5, type: "berry" },
        { x: 380, y: 138, size: 5, type: "berry" },
        { x: 395, y: 150, size: 4, type: "berry" },
        { x: 370, y: 208, size: 5, type: "berry" },
        { x: 434, y: 186, size: 4.5, type: "berry" },
        { x: 476, y: 216, size: 5, type: "berry" },
        { x: 462, y: 278, size: 4, type: "berry" },

        // KURDELE ÜZERİNDEKİ ALTIN IŞIKLAR
        { x: 238, y: 345, size: 5, type: "ribbon" },
        { x: 270, y: 337, size: 4, type: "ribbon" },
        { x: 300, y: 340, size: 5, type: "ribbon" },
        { x: 330, y: 337, size: 4, type: "ribbon" },
        { x: 362, y: 345, size: 5, type: "ribbon" },
        { x: 275, y: 425, size: 4, type: "ribbon" },
        { x: 325, y: 425, size: 4, type: "ribbon" },
        { x: 300, y: 365, size: 3.5, type: "ribbon" }
    ];

    sparkles.forEach((item, index) => {
        const star = createSparklePath(item.x, item.y, item.size);

        star.classList.add("bouquet-glint", `glint-${item.type}`);

        // Her ışığın farklı zamanda parlaması
        star.style.setProperty(
            "--glint-delay",
            `${(index * 0.31) % 3.8}s`
        );

        // Her ışığın farklı hızda sönüp yanması
        star.style.setProperty(
            "--glint-duration",
            `${2.2 + (index % 4) * 0.45}s`
        );

        bouquetSparkles.appendChild(star);
    });
}

// ARKA PLAN YILDIZLARINI OLUŞTUR
function createStars() {
    starsContainer.innerHTML = "";

    // 90 adet yuvarlak yıldız
    for (let i = 0; i < 90; i++) {
        const star = document.createElement("div");

        star.classList.add("star");
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        const size = Math.random() * 2.5 + 1;

        star.style.width = size + "px";
        star.style.height = size + "px";
        star.style.animationDuration = (Math.random() * 3 + 2) + "s";
        star.style.animationDelay = (Math.random() * 4) + "s";

        starsContainer.appendChild(star);
    }

    // 22 adet dört köşeli parıltılı yıldız
    for (let i = 0; i < 22; i++) {
        const sparkle = document.createElement("div");

        sparkle.classList.add("sparkle-star");
        sparkle.style.left = Math.random() * 100 + "%";
        sparkle.style.top = Math.random() * 100 + "%";

        const size = Math.random() * 10 + 7;

        sparkle.style.width = size + "px";
        sparkle.style.height = size + "px";
        sparkle.style.animationDuration = (Math.random() * 3 + 2.5) + "s";
        sparkle.style.animationDelay = (Math.random() * 4) + "s";

        starsContainer.appendChild(sparkle);
    }
}

// AÇILMA ANİMASYONUNU OYNAT
function playBloomAnimation() {
    bouquet.classList.remove("bloom");
    goldenLight.classList.remove("show");

    // Animasyonların sıfırlanmasını sağla
    void bouquet.offsetWidth;

    goldenLight.classList.add("show");
    bouquet.classList.add("bloom");
}

// BAŞLAT
prepareStems();
renderBerries();
renderBouquetSparkles();
createStars();
playBloomAnimation();

// YENİDEN OYNAT
replayButton.addEventListener("click", () => {
    playBloomAnimation();
});
