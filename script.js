// Ambil elemen yang diperlukan
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const buttonContainer = document.getElementById('buttonContainer');
const hiddenMessage = document.getElementById('hiddenMessage');
const scatteredPhotos = document.getElementById('scatteredPhotos');
const card = document.querySelector('.card');

// ===== FOTO DARI FILE LOKAL (SUDAH DISIMPAN) =====
// !!! GANTI DENGAN NAMA FILE FOTO KAMU !!!
const photoFileName = "IMG-20260213-WA0022.jpg"; // <-- Ganti sesuai nama file foto kamu

// ===== FITUR HATI BERJATUHAN =====
function createFallingHearts() {
  const heartsContainer = document.querySelector('.falling-hearts');
  const heartTypes = ['❤️', '💖', '💕', '💗', '💓', '💘'];
  
  for (let i = 0; i < 25; i++) {
    const heart = document.createElement('span');
    const randomType = heartTypes[Math.floor(Math.random() * heartTypes.length)];
    const randomLeft = Math.random() * 100;
    const randomDuration = 5 + Math.random() * 10;
    const randomDelay = Math.random() * 5;
    const randomSize = 1 + Math.random() * 1.2;
    
    heart.textContent = randomType;
    heart.style.position = 'absolute';
    heart.style.left = randomLeft + '%';
    heart.style.fontSize = (1.5 * randomSize) + 'rem';
    heart.style.opacity = '0.3';
    heart.style.animation = `fall ${randomDuration}s linear infinite`;
    heart.style.animationDelay = randomDelay + 's';
    heart.style.pointerEvents = 'none';
    
    heartsContainer.appendChild(heart);
  }
}

// ===== FITUR FOTO BERTEBARAN =====
function getCardBounds() {
  const cardRect = card.getBoundingClientRect();
  return {
    left: cardRect.left,
    right: cardRect.right,
    top: cardRect.top,
    bottom: cardRect.bottom
  };
}

function isOverlappingCard(left, top, size, cardBounds) {
  const fotoRight = left + size;
  const fotoBottom = top + size;
  const margin = 20;
  
  const overlapX = (left < cardBounds.right + margin) && (fotoRight > cardBounds.left - margin);
  const overlapY = (top < cardBounds.bottom + margin) && (fotoBottom > cardBounds.top - margin);
  
  return overlapX && overlapY;
}

function createScatteredPhotos() {
  // Hapus foto sebelumnya
  scatteredPhotos.innerHTML = '';
  
  const cardBounds = getCardBounds();
  const windowWidth = window.innerWidth;
  const windowHeight = window.innerHeight;
  
  // Buat 8-12 foto bertebaran
  const photoCount = 8 + Math.floor(Math.random() * 5);
  let photosPlaced = 0;
  let attempts = 0;
  const maxAttempts = 200;
  
  while (photosPlaced < photoCount && attempts < maxAttempts) {
    attempts++;
    
    // Posisi random (tidak di dalam card)
    const randomLeft = 20 + Math.floor(Math.random() * (windowWidth - 200 - 40));
    const randomTop = 20 + Math.floor(Math.random() * (windowHeight - 200 - 40));
    const randomSize = 100 + Math.floor(Math.random() * 120);
    const randomRotation = (Math.random() * 40) - 20;
    
    // Cek apakah menutupi card
    if (!isOverlappingCard(randomLeft, randomTop, randomSize, cardBounds)) {
      // Buat foto
      const photo = document.createElement('div');
      photo.className = 'scattered-photo';
      
      const img = document.createElement('img');
      img.src = photoFileName; // LANGSUNG panggil file foto
      img.alt = 'Foto Spesial';
      
      photo.style.left = randomLeft + 'px';
      photo.style.top = randomTop + 'px';
      photo.style.width = randomSize + 'px';
      photo.style.height = randomSize + 'px';
      photo.style.setProperty('--rotation', randomRotation + 'deg');
      photo.style.transform = `rotate(${randomRotation}deg)`;
      
      // Variasi bentuk
      if (Math.random() < 0.3) {
        photo.style.borderRadius = '50%';
      } else if (Math.random() < 0.5) {
        photo.style.borderRadius = '30px 10px 30px 10px';
      }
      
      photo.appendChild(img);
      scatteredPhotos.appendChild(photo);
      photosPlaced++;
    }
  }
  
  // Tambah foto di pinggir
  setTimeout(() => {
    for (let i = 0; i < 3; i++) {
      const randomLeft = Math.random() * (windowWidth - 150);
      const randomTop = Math.random() * (windowHeight - 150);
      const randomSize = 80 + Math.random() * 100;
      const randomRotation = (Math.random() * 40) - 20;
      
      if (!isOverlappingCard(randomLeft, randomTop, randomSize, cardBounds)) {
        const photo = document.createElement('div');
        photo.className = 'scattered-photo';
        
        const img = document.createElement('img');
        img.src = photoFileName;
        img.alt = 'Foto Spesial';
        
        photo.style.left = randomLeft + 'px';
        photo.style.top = randomTop + 'px';
        photo.style.width = randomSize + 'px';
        photo.style.height = randomSize + 'px';
        photo.style.setProperty('--rotation', randomRotation + 'deg');
        photo.style.transform = `rotate(${randomRotation}deg)`;
        
        scatteredPhotos.appendChild(photo);
      }
    }
  }, 200);
}

// ===== FITUR TOMBOL NO KABUR =====
function moveNoButton() {
  const containerRect = buttonContainer.getBoundingClientRect();
  const noBtnRect = noBtn.getBoundingClientRect();
  
  const maxX = containerRect.width - noBtnRect.width - 20;
  const maxY = containerRect.height - noBtnRect.height - 20;
  
  if (maxX > 30 && maxY > 30) {
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);
    
    noBtn.style.position = 'absolute';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
  } else {
    const directions = ['translateX(40px)', 'translateX(-40px)', 'translateY(40px)', 'translateY(-40px)'];
    const randomDir = directions[Math.floor(Math.random() * directions.length)];
    noBtn.style.transform = randomDir;
  }
  
  const noTexts = ['NO 😢', 'jangan 😭', 'plisss', 'gak mau', '😝', 'kejauhan'];
  noBtn.textContent = noTexts[Math.floor(Math.random() * noTexts.length)];
}

// ===== EVENT LISTENERS =====
createFallingHearts();

// Tombol YES - LANGSUNG munculin foto (tanpa pilih file)
yesBtn.addEventListener('click', function() {
  // Foto bertebaran di background
  createScatteredPhotos();
  
  // Sembunyikan tombol dan pertanyaan
  document.querySelector('.question-text').style.display = 'none';
  buttonContainer.style.display = 'none';
  
  // Tampilkan pesan
  hiddenMessage.style.display = 'block';
  
  setTimeout(() => {
    alert('💕 Selamat Hari Valentine! 💕');
  }, 300);
});

noBtn.addEventListener('click', function(e) {
  e.preventDefault();
  moveNoButton();
});

// Easter egg
card.addEventListener('dblclick', function() {
  alert('❤️ I love you! ❤️');
});