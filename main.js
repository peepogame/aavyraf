// Avyra Core Interaction Protocol

// 1. Fade-Up Observer
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));

// 2. Verification Status Revealer (formerly Diagnostic Shuffler)
class TextShuffler {
  constructor(element, targetText, duration = 1500) {
    this.element = element;
    this.targetText = targetText;
    this.duration = duration;
    this.chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    this.interval = null;
  }
  
  start() {
    let iteration = 0;
    clearInterval(this.interval);
    
    this.interval = setInterval(() => {
      this.element.innerText = this.targetText
        .split('')
        .map((letter, index) => {
          if (index < iteration) {
            return this.targetText[index];
          }
          return this.chars[Math.floor(Math.random() * this.chars.length)];
        })
        .join('');
      
      if (iteration >= this.targetText.length) {
        clearInterval(this.interval);
      }
      
      iteration += 1 / 3;
    }, 30);
  }
}

const shufflerEl = document.getElementById('el-shuffler');
if (shufflerEl) {
  const shuffler = new TextShuffler(shufflerEl, 'Portfolio Verified');
  
  const shufflerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        shuffler.start();
        shufflerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  shufflerObserver.observe(shufflerEl);
}


// 4. Protocol Scheduler
const scheduleItems = document.querySelectorAll('.schedule-item');
if (scheduleItems.length > 0) {
  const scheduleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const step = parseInt(entry.target.getAttribute('data-step'));
        setTimeout(() => {
          entry.target.classList.add('active');
        }, step * 400); // Staggered activation
      }
    });
  }, { threshold: 0.8 });

  scheduleItems.forEach(el => scheduleObserver.observe(el));
}
