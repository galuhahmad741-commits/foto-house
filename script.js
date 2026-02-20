// Array Quotes Lucu
const quotes = [
    "\"Hidup itu singkat, jadi buatlah banyak lelucon! 😂\"",
    "\"Jangan pernah menyerah, kecuali saat tidur! 😴\"",
    "\"hari ini adalah hari yang super fantastic! 🎉\"",
    "\"Kalau gagal, cobain lagi. Kalau masih gagal, makan dulu! 🍕\"",
    "\"Tertawa adalah olahraga terbaik untuk wajah! 🏃‍♂️\"",
    "\"Siapa bilang dewasa itu sulit? Justru anak-anak yang sulit! 👶\"",
    "\"Stress adalah pilihan. Pilih untuk tertawa! 😄\"",
    "\"hari without coffee is like breakfast without smile! ☕\"",
    "\"Stay positive, work hard, make it happen! 💪\"",
    "\"Nobody is perfect, that's why pencils have erasers! ✏️\""
];

// Emoji Array
const emojis = ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '😊', '😇', '🥰', '😍', '🤩', '😎', '🤗', '🤔', '😮', '😯', '🥳', '🤠'];

//Quotes Baru
function newQuote() {
    const quoteText = document.getElementById('quote-text');
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteText.style.opacity = 0;
    
    setTimeout(() => {
        quoteText.textContent = quotes[randomIndex];
        quoteText.style.opacity = 1;
    }, 300);
    
    // Animasi
    quoteText.style.transition = 'opacity 0.3s';
    createParticles();
}

// Toggle Dark Mode
let isDarkMode = false;
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    isDarkMode = !isDarkMode;
    
    // Efek suara simulasi
    playClickSound();
}