document.addEventListener('DOMContentLoaded', () => {
    createHearts();
    setupMusicPlayer();
    setupQuotes();
});

/* --- Floating Hearts Animation --- */
function createHearts() {
    const container = document.querySelector('.background-animation');
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 3 + 3 + 's'; // 3-6s
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);
    }, 300);
}

/* --- Music Player Logic --- */
function setupMusicPlayer() {
    const playBtn = document.getElementById('play-btn');
    const audio = document.getElementById('audio-player');
    const disk = document.getElementById('disk');
    const statusText = document.querySelector('.now-playing');
    let isPlaying = false;

    playBtn.addEventListener('click', () => {
        if (isPlaying) {
            audio.pause();
            disk.classList.remove('playing');
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
            statusText.textContent = 'اضغطي للتشغيل';
        } else {
            audio.play().then(() => {
                disk.classList.add('playing');
                playBtn.innerHTML = '<i class="fas fa-pause"></i>';
                statusText.textContent = 'يعمل الآن 🎵';
            }).catch(error => {
                console.log("Audio play failed, likely user interaction required first or file missing.");
                statusText.textContent = '⚠️ الملف الصوتي مفقود';
            });
        }
        isPlaying = !isPlaying;
    });
}

/* --- Quotes Logic --- */
const quotes = [
    "عيناكِ بلائي، وإني أُحب بلائي.",
    "أنتِ النعمة التي أدعو الله أن لا تفارقني أبدًا.",
    "يا غدير، وجودك يغنيني عن العالم بأسره.",
    "كل يوم معك هو عيد حب جديد.",
    "في قلبي حب لك لا يكتبه قلم ولا ينطق به لسان.",
    "أحبك في كل وقت، وفي كل مكان، وفي كل حال.",
    "ضحكتك هي موسيقاي المفضلة.",
    "أنتِ استثنائية، وجمالك لا يشبه أحدًا."
];

let currentQuoteIndex = 0;

function setupQuotes() {
    const quoteText = document.getElementById('quote-text');
    const nextBtn = document.querySelector('.next');
    const prevBtn = document.querySelector('.prev');

    function updateQuote() {
        quoteText.style.opacity = 0;
        setTimeout(() => {
            quoteText.textContent = `"${quotes[currentQuoteIndex]}"`;
            quoteText.style.opacity = 1;
        }, 300);
    }

    nextBtn.addEventListener('click', () => {
        currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
        updateQuote();
    });

    prevBtn.addEventListener('click', () => {
        currentQuoteIndex = (currentQuoteIndex - 1 + quotes.length) % quotes.length;
        updateQuote();
    });
}

/* --- Activities Logic --- */

// 1. Love Meter
function measureLove() {
    const fill = document.getElementById('love-fill');
    fill.style.width = '0%';
    setTimeout(() => {
        fill.style.width = '100%';
        fill.textContent = '∞ لا نهائي';
    }, 100);
}

// 2. Gift Box
function openGift() {
    const giftBox = document.querySelector('.gift-box');
    if (!giftBox.classList.contains('open')) {
        giftBox.classList.add('open');
    } else {
        giftBox.classList.remove('open');
    }
}

// 3. Reasons Generator
const reasons = [
    "لأنكِ حنونة وطيبة القلب.",
    "لأن ضحكتك تنور حياتي.",
    "لأنكِ تفهميني من نظرة عيني.",
    "لأنكِ السند والأمان.",
    "لأن جمالك يسحرني كل يوم.",
    "لأنكِ ذكية وطموحة.",
    "لأنكِ غدير، وكفى بذلك سببًا!"
];

function showReason() {
    const reasonText = document.getElementById('reason-text');
    const randomReason = reasons[Math.floor(Math.random() * reasons.length)];
    reasonText.style.opacity = 0;
    setTimeout(() => {
        reasonText.textContent = randomReason;
        reasonText.style.opacity = 1;
    }, 300);
}

// 4. Heart Clicker
let clickCount = 0;
function clickHeart() {
    clickCount++;
    document.getElementById('click-count').textContent = clickCount;

    // Create mini floating heart effect on click
    const heart = document.getElementById('click-heart');
    const mini = document.createElement('div');
    mini.innerHTML = '❤️';
    mini.style.position = 'absolute';
    mini.style.left = '50%';
    mini.style.top = '50%';
    mini.style.transform = 'translate(-50%, -50%)';
    mini.style.animation = 'floatMinus 1s forwards';
    mini.style.pointerEvents = 'none';
    heart.parentElement.appendChild(mini);

    setTimeout(() => mini.remove(), 1000);
}

// 5. Message in a Bottle
const bottleMessages = [
    "أنتِ روحي التي أحيا بها.",
    "كل أغاني الحب تذكرني بكِ.",
    "سأختارك دائمًا وأبدًا.",
    "عيناكِ وطن وأنا المغترب العائد.",
    "أحب تفاصيلك الصغيرة التي لا ينتبه لها أحد غيري."
];

function openBottle() {
    const msgElem = document.getElementById('bottle-msg');
    const randomMsg = bottleMessages[Math.floor(Math.random() * bottleMessages.length)];

    // Animation reset
    msgElem.style.opacity = 0;
    setTimeout(() => {
        msgElem.textContent = randomMsg;
        msgElem.style.opacity = 1;
    }, 200);
}

// Add CSS keyframe for mini heart float dynamically if needed, 
// or rely on existing styles. Let's add a style for it in JS for simplicity.
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes floatMinus {
    0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
    100% { transform: translate(-50%, -150%) scale(2); opacity: 0; }
}
`;
document.head.appendChild(styleSheet);

// 6. Dua Generator
const duas = [
    "اللهم إني استودعتك قلبها وصحتها وسعادتها.",
    "اللهم اجعلها من أسعد خلقك وأقربهم إليك.",
    "يا رب لا تريني فيها مكروهًا يبكيني.",
    "اللهم اجمع بيننا في خير واحفظ حبنا من كل شر.",
    "اللهم جملني في عينها وجملها في عيني.",
    "اللهم بارك في عمرها وارزقها راحة البال.",
    "يا رب ارزقها الفرح من حيث لا تحتسب.",
    "اللهم اجعلنا رفقاء في الدنيا والآخرة."
];

function showDua() {
    const duaText = document.getElementById('dua-text');
    const randomDua = duas[Math.floor(Math.random() * duas.length)];
    duaText.style.opacity = 0;
    setTimeout(() => {
        duaText.textContent = randomDua;
        duaText.style.opacity = 1;
    }, 300);
}

// 7. Global Love
const loveLanguages = [
    { text: "أحبك", lang: "Arabic" },
    { text: "I Love You", lang: "English" },
    { text: "Ti amo", lang: "Italian" },
    { text: "Je t'aime", lang: "French" },
    { text: "Te amo", lang: "Spanish" },
    { text: "Ich liebe dich", lang: "German" },
    { text: "愛してる (Aishiteru)", lang: "Japanese" },
    { text: "사랑해 (Saranghae)", lang: "Korean" },
    { text: "Seni seviyorum", lang: "Turkish" },
    { text: "Я тебя люблю (Ya tebya lyublyu)", lang: "Russian" },
    { text: "Eu te amo", lang: "Portuguese" },
    { text: "Aku cinta kamu", lang: "Indonesian" },
    { text: "我爱你 (Wǒ ài nǐ)", lang: "Chinese (Mandarin)" },
    { text: "मैं आपसे प्यार करता हूँ (Main aapse pyaar karta hoon)", lang: "Hindi" },
    { text: "আমি তোমাকে ভালোবাসি (Ami tomake bhalobashi)", lang: "Bengali" },
    { text: "Mahal kita", lang: "Filipino" },
    { text: "Tôi yêu bạn", lang: "Vietnamese" },
    { text: "ฉันรักคุณ (Chan rak khun)", lang: "Thai" },
    { text: "Nakupenda", lang: "Swahili" },
    { text: "Ik hou van jou", lang: "Dutch" },
    { text: "Jag älskar dig", lang: "Swedish" },
    { text: "Jeg elsker deg", lang: "Norwegian" },
    { text: "Jeg elsker dig", lang: "Danish" },
    { text: "Minä rakastan sinua", lang: "Finnish" },
    { text: "Kocham cię", lang: "Polish" },
    { text: "Σ' αγαπώ (S'agapó)", lang: "Greek" },
    { text: "Miluji tě", lang: "Czech" },
    { text: "Szeretlek", lang: "Hungarian" },
    { text: "Te iubesc", lang: "Romanian" },
    { text: "Obicham te", lang: "Bulgarian" },
    { text: "Volim te", lang: "Croatian" },
    { text: "Ľúbim ťa", lang: "Slovak" },
    { text: "Ljubim te", lang: "Slovenian" },
    { text: "Të dua", lang: "Albanian" },
    { text: "Es tevi mīlu", lang: "Latvian" },
    { text: "Aš tave myliu", lang: "Lithuanian" },
    { text: "Ma armastan sind", lang: "Estonian" },
    { text: "Ani ohev otach", lang: "Hebrew" },
    { text: "Doo-set daaram", lang: "Persian" },
    { text: "S'agapo", lang: "Greek" },
    { text: "M'bi fe", lang: "Bambara" },
    { text: "Ndie obim", lang: "Igbo" },
    { text: "Mo ni fe re", lang: "Yoruba" },
    { text: "Ina son ki", lang: "Hausa" },
    { text: "Ke a go rata", lang: "Tswana" },
    { text: "Niyakuthanda", lang: "Zulu" },
    { text: "Ndiyakuthanda", lang: "Xhosa" },
    { text: "Aroha nui", lang: "Maori" },
    { text: "Aloha wau ia 'oe", lang: "Hawaiian" },
    { text: "Ua here vau ia oe", lang: "Tahitian" },
    { text: "Kuv hlub koj", lang: "Hmong" },
    { text: "S'agapo", lang: "Greek" },
    { text: "M'bi fe", lang: "Bambara" },
    { text: "Aishite imasu", lang: "Japanese (Formal)" },
    { text: "Saranghapnida", lang: "Korean (Formal)" },
    { text: "Wo ai ni", lang: "Chinese (Cantonese)" },
    { text: "Gua ai di", lang: "Taiwanese" },
    { text: "Nalingi yo", lang: "Lingala" },
    { text: "Nan unnai kadhalikkiren", lang: "Tamil" },
    { text: "Nannu ninnu premistunnanu", lang: "Telugu" },
    { text: "Njan ninne snehikkunnu", lang: "Malayalam" },
    { text: "Naanu ninna preethisuve", lang: "Kannada" },
    { text: "Mone tuke bhalobashi", lang: "Sylheti" },
    { text: "Tu t'enui", lang: "Berber" },
    { text: "Tangsinul sarang ha yo", lang: "Korean" },
    { text: "Phom rak khun", lang: "Thai" },
    { text: "Ch'an rak khun", lang: "Thai" },
    { text: "Khom rak khun", lang: "Thai" },
    { text: "Bon sro lanh oon", lang: "Cambodian" },
    { text: "Kh_nhaum soro_lahn nhee_ah", lang: "Cambodian" },
    { text: "Soro lahn nhee ah", lang: "Cambodian" },
    { text: "Nhim syeu thngmwi shng", lang: "Burmese" },
    { text: "Chit pa de", lang: "Burmese" },
    { text: "Kuv hlub koj", lang: "Hmong" },
    { text: "Khoi huk chau", lang: "Laotian" },
    { text: "Ayor anosh'ni", lang: "Navajo" },
    { text: "T'estimate", lang: "Catalan" },
    { text: "T'estimo", lang: "Catalan" },
    { text: "Ik haud van d", lang: "Frisian" },
    { text: "Ik hald fan dy", lang: "Frisian" },
    { text: "Eu amo-te", lang: "Portuguese" },
    { text: "Amo-te", lang: "Portuguese" },
    { text: "Seni seviyorum", lang: "Turkish" },
    { text: "Seni begeniyorum", lang: "Turkish" },
    { text: "Seni cok seviyorum", lang: "Turkish" },
    { text: "Men seni sevaman", lang: "Uzbek" },
    { text: "Men seni suyemen", lang: "Kazakh" },
    { text: "Men seni süyöm", lang: "Kyrgyz" },
    { text: "Men seni söyýärin", lang: "Turkmen" },
    { text: "Men seni yaratam", lang: "Tatar" },
    { text: "M'en s'eni s'yar'am", lang: "Uyghur" }
];

function showGlobalLove() {
    const langText = document.getElementById('lang-text');
    const langName = document.getElementById('lang-name');
    const random = loveLanguages[Math.floor(Math.random() * loveLanguages.length)];

    langText.style.opacity = 0;
    langName.style.opacity = 0;

    setTimeout(() => {
        langText.textContent = random.text;
        langName.textContent = `(${random.lang})`;
        langText.style.opacity = 1;
        langName.style.opacity = 1;
    }, 300);
}

// 8. Date Night Ideas
const dateIdeas = [
    "عشاء رومانسي تحت النجوم ✨",
    "مشاهدة فيلم مع فشار 🍿",
    "تمشية طويلة على البحر 🌊",
    "طبخ وجبة جديدة معًا 🍝",
    "ليلة ألعاب فيديو/طاولة 🎮",
    "نزهة في حديقة هادئة 🌳",
    "كتابة رسائل لبعضنا 💌",
    "يوم كامل بدون هواتف 📵"
];

function showDateIdea() {
    const dateText = document.getElementById('date-text');
    const randomDate = dateIdeas[Math.floor(Math.random() * dateIdeas.length)];

    dateText.style.opacity = 0;
    setTimeout(() => {
        dateText.textContent = randomDate;
        dateText.style.opacity = 1;
    }, 300);
}

// 9. Planet Reveal
function revealPlanetName() {
    const container = document.querySelector('.planet-container');
    container.classList.toggle('revealed');
}

// 10. Clam Reveal
function openClam() {
    const container = document.querySelector('.clam-container');
    container.classList.toggle('open');
    if (container.classList.contains('open')) {
        launchFireworks();
    }
}

// 11. 3D Tilt Effect
document.querySelectorAll('.glass-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// 12. Fireworks Celebration
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function createFirework(x, y) {
    const particleCount = 100;
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(x, y));
    }
}

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.speed = Math.random() * 5 + 1;
        this.angle = Math.random() * Math.PI * 2;
        this.vx = Math.cos(this.angle) * this.speed;
        this.vy = Math.sin(this.angle) * this.speed;
        this.alpha = 1;
        this.decay = Math.random() * 0.02 + 0.01;
        this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;
    }

    draw() {
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fill();
    }
}

function animateFireworks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((particle, index) => {
        particle.update();
        particle.draw();
        if (particle.alpha <= 0) particles.splice(index, 1);
    });
    requestAnimationFrame(animateFireworks);
}
animateFireworks();

function launchFireworks() {
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createFirework(
                Math.random() * canvas.width,
                Math.random() * canvas.height / 2
            );
        }, i * 300);
    }
}

// 13. Floating Lanterns
function releaseLantern() {
    const sky = document.querySelector('.sky-container');
    const lantern = document.createElement('div');
    lantern.classList.add('lantern');
    lantern.textContent = "غدير";

    // Random position horizontal
    const randomX = Math.random() * (sky.clientWidth - 20);
    lantern.style.left = randomX + 'px';

    sky.appendChild(lantern);

    setTimeout(() => {
        lantern.remove();
    }, 4000); // Remove after animation
}

// 14. Magic Mouse Trail
document.addEventListener('mousemove', (e) => {
    const dot = document.createElement('div');
    dot.classList.add('trail-dot');
    dot.style.left = e.clientX + 'px';
    dot.style.top = e.clientY + 'px';
    document.body.appendChild(dot);

    setTimeout(() => {
        dot.remove();
    }, 500);
});

// 15. Blooming Bouquet
// 15. Magic Love Potion
function mixPotion() {
    const container = document.querySelector('.potion-container');
    if (container.classList.contains('mixed')) return;

    container.classList.add('mixed');

    // Add extra sparkle effect randomly around
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            createFirework(
                container.getBoundingClientRect().left + Math.random() * 100,
                container.getBoundingClientRect().top + Math.random() * 100
            );
        }, i * 100);
    }
}




// 16. Magic Mirror
function revealMirror() {
    const container = document.querySelector('.mirror-container');
    container.classList.add('revealed');

    // Sparkle effect
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            createFirework(
                container.getBoundingClientRect().left + 70,
                container.getBoundingClientRect().top + 90
            );
        }, i * 200);
    }
}
