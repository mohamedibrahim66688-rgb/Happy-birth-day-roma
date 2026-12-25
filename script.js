function confetti() {
  const colors = ['#c77f98', '#ba9b61', '#d9c8e4', '#f3dce3', '#765c82'];
  for (let i = 0; i < 55; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.animationDuration = 2 + Math.random() * 3 + 's';
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 5500);
  }
}

function balloons() {
  for (let i = 0; i < 12; i++) {
    const b = document.createElement('div');
    b.className = 'balloon';
    b.textContent = '🎈';
    b.style.left = Math.random() * 90 + 'vw';
    b.style.animationDelay = Math.random() * 1.5 + 's';
    document.body.appendChild(b);
    setTimeout(() => b.remove(), 6000);
  }
}

if (document.querySelector('.hero')) confetti();

const entranceScreen = document.getElementById('entranceScreen');
const enterSiteButton = document.getElementById('enterSite');
if (entranceScreen && enterSiteButton) {
  enterSiteButton.addEventListener('click', () => {
    entranceScreen.classList.add('is-hidden');
    entranceScreen.setAttribute('aria-hidden', 'true');
    document.querySelector('.hero .btn').focus();
  });
}

const giftBtn = document.getElementById('giftBtn');
if (giftBtn) {
  const passwordForm = document.getElementById('passwordForm');
  const passwordInput = document.getElementById('giftPassword');
  const passwordError = document.getElementById('passwordError');
  const giftMsg = document.getElementById('giftMsg');
  const musicPlayer = document.getElementById('musicPlayer');
  const songFrame = document.getElementById('songFrame');

  giftBtn.addEventListener('click', () => {
    passwordForm.classList.remove('hidden');
    giftBtn.disabled = true;
    passwordInput.focus();
  });

  passwordForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (passwordInput.value.trim() !== '25122006❤️') {
      passwordError.textContent = 'كلمة السر مش صحيحة، حاولي تاني ♡';
      passwordInput.select();
      return;
    }

    passwordForm.classList.add('hidden');
    giftMsg.classList.remove('hidden');
    musicPlayer.classList.remove('hidden');
    songFrame.src = 'https://www.youtube-nocookie.com/embed/wNut8QshEx0?autoplay=1&start=10&playsinline=1&rel=0';
    balloons();
    confetti();
  });
}

const blowBtn = document.getElementById('blowBtn');
if (blowBtn) {
  blowBtn.addEventListener('click', () => {
    document.getElementById('flame').classList.add('out');
    document.getElementById('wishMsg').classList.remove('hidden');
    confetti();
  });
}
