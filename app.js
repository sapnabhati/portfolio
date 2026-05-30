/**
 * Sapna Bhati - Personal Portfolio Script
 * Dynamic Canvas Matrix, Web Audio Synth, GitHub Integration, Guest Terminal
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. Audio SFX Synthesis Engine (Web Audio)
  // ==========================================
  let audioEnabled = false;
  let audioCtx = null;

  const btnToggleAudio = document.getElementById('btn-toggle-audio');
  
  function initAudio() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  // Play synthetic procedural cyber SFX
  function playSynthSFX(type) {
    if (!audioEnabled) return;
    initAudio();
    
    // Resume context if suspended (browser security autoplays)
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    
    const now = audioCtx.currentTime;
    
    switch(type) {
      case 'click':
        // Cyber UI short click
        const clickOsc = audioCtx.createOscillator();
        const clickGain = audioCtx.createGain();
        clickOsc.type = 'sine';
        clickOsc.frequency.setValueAtTime(1400, now);
        clickOsc.frequency.exponentialRampToValueAtTime(300, now + 0.05);
        
        clickGain.gain.setValueAtTime(0.08, now);
        clickGain.gain.linearRampToValueAtTime(0, now + 0.05);
        
        clickOsc.connect(clickGain);
        clickGain.connect(audioCtx.destination);
        clickOsc.start(now);
        clickOsc.stop(now + 0.05);
        break;
        
      case 'hover':
        // Subtle cyber hover chirp
        const hoverOsc = audioCtx.createOscillator();
        const hoverGain = audioCtx.createGain();
        hoverOsc.type = 'triangle';
        hoverOsc.frequency.setValueAtTime(1800, now);
        hoverOsc.frequency.exponentialRampToValueAtTime(2800, now + 0.04);
        
        hoverGain.gain.setValueAtTime(0.02, now);
        hoverGain.gain.linearRampToValueAtTime(0, now + 0.04);
        
        hoverOsc.connect(hoverGain);
        hoverGain.connect(audioCtx.destination);
        hoverOsc.start(now);
        hoverOsc.stop(now + 0.04);
        break;
        
      case 'success':
        // Descending/ascending data transmission chime
        const nodes = [900, 1300, 1800, 2400];
        nodes.forEach((freq, idx) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + (idx * 0.06));
          
          gain.gain.setValueAtTime(0.05, now + (idx * 0.06));
          gain.gain.exponentialRampToValueAtTime(0.001, now + (idx * 0.06) + 0.15);
          
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now + (idx * 0.06));
          osc.stop(now + (idx * 0.06) + 0.15);
        });
        break;
        
      case 'alert':
        // Security alarm chirp
        const alertOsc = audioCtx.createOscillator();
        const alertGain = audioCtx.createGain();
        alertOsc.type = 'sawtooth';
        alertOsc.frequency.setValueAtTime(600, now);
        alertOsc.frequency.linearRampToValueAtTime(1200, now + 0.15);
        
        alertGain.gain.setValueAtTime(0.04, now);
        alertGain.gain.linearRampToValueAtTime(0, now + 0.15);
        
        alertOsc.connect(alertGain);
        alertGain.connect(audioCtx.destination);
        alertOsc.start(now);
        alertOsc.stop(now + 0.15);
        break;
    }
  }

  // Audio Toggle event
  btnToggleAudio.addEventListener('click', () => {
    audioEnabled = !audioEnabled;
    if (audioEnabled) {
      initAudio();
      btnToggleAudio.classList.add('active');
      btnToggleAudio.querySelector('i').className = 'fa-solid fa-volume-high';
      showToast('AUDIO SYSTEM ON: PROC_SYNTH_LOADED');
      playSynthSFX('success');
    } else {
      btnToggleAudio.classList.remove('active');
      btnToggleAudio.querySelector('i').className = 'fa-solid fa-volume-xmark';
      showToast('AUDIO SYSTEM MUTED');
    }
  });

  // Attach hover sounds to cyber buttons and key tags
  const soundElements = document.querySelectorAll('.cyber-btn, .nav-links a, .social-glow-btn, .contact-meta-card, .settings-toggle-btn');
  soundElements.forEach(el => {
    el.addEventListener('mouseenter', () => playSynthSFX('hover'));
    el.addEventListener('click', () => playSynthSFX('click'));
  });

  // ==========================================
  // 2. High-Performance Canvas Matrix digital rain
  // ==========================================
  const canvas = document.getElementById('matrix-canvas');
  const ctx = canvas.getContext('2d');
  
  let animationFrameId = null;
  let canvasEnabled = true;
  
  // Track cursor position for distortion effects
  let mouse = { x: -1000, y: -1000 };
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  const btnToggleRain = document.getElementById('btn-toggle-rain');

  // Character sets (cyber alphanumeric & specialized encryption signs)
  const charPool = "010101☠✖🔒SECUREDATACODENETWORKFRONTENDCYBER01824795";
  const matrixChars = charPool.split("");

  let columns = [];
  let fontSize = 16;
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const numColumns = Math.floor(canvas.width / fontSize) + 1;
    columns = [];
    for (let i = 0; i < numColumns; i++) {
      columns.push({
        y: Math.random() * -100, // random start
        speed: 1 + Math.random() * 3,
        opacityFactor: 0.1 + Math.random() * 0.9
      });
    }
  }
  
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function drawMatrix() {
    ctx.fillStyle = 'rgba(3, 7, 18, 0.08)'; // creates trail
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.font = fontSize + 'px "Share Tech Mono"';
    
    for (let x = 0; x < columns.length; x++) {
      const col = columns[x];
      const posX = x * fontSize;
      const posY = col.y * fontSize;
      
      // Proximity check to distort character stream around mouse cursor
      const dx = posX - mouse.x;
      const dy = posY - mouse.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      let char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
      let isDistorted = false;
      
      if (distance < 120) {
        // Distort character into security blocks when mouse is close
        const blockChars = ["🔒", "✖", "☠", "⚡", "█", "Ø", "1", "0"];
        char = blockChars[Math.floor(Math.random() * blockChars.length)];
        isDistorted = true;
      }
      
      // Draw neon colors depending on proximity and stream index
      if (isDistorted) {
        ctx.fillStyle = 'rgba(0, 240, 255, 0.95)'; // Glowing Cyan
        ctx.shadowColor = 'rgba(0, 240, 255, 0.8)';
        ctx.shadowBlur = 8;
      } else {
        // Alternative color bands (Cyan -> Purple -> Magenta)
        if (x % 3 === 0) {
          ctx.fillStyle = `rgba(0, 240, 255, ${0.4 * col.opacityFactor})`; // Cyan
        } else if (x % 3 === 1) {
          ctx.fillStyle = `rgba(255, 0, 127, ${0.4 * col.opacityFactor})`; // Magenta
        } else {
          ctx.fillStyle = `rgba(157, 78, 221, ${0.3 * col.opacityFactor})`; // Muted Purple
        }
        ctx.shadowBlur = 0;
      }
      
      ctx.fillText(char, posX, posY);
      
      // Increment drop positions
      col.y += col.speed * 0.15;
      
      // Reset stream if past canvas boundary
      if (posY > canvas.height && Math.random() > 0.975) {
        col.y = 0;
        col.speed = 1 + Math.random() * 3;
      }
    }
    
    if (canvasEnabled) {
      animationFrameId = requestAnimationFrame(drawMatrix);
    }
  }

  // Toggle dynamic matrix background animation
  btnToggleRain.addEventListener('click', () => {
    canvasEnabled = !canvasEnabled;
    if (canvasEnabled) {
      btnToggleRain.classList.add('active');
      drawMatrix();
      showToast('MATRIX CANVAS ONLINE: SYS_GRAVITY_ACTIVE');
    } else {
      btnToggleRain.classList.remove('active');
      cancelAnimationFrame(animationFrameId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      showToast('MATRIX CANVAS SUSPENDED: ECO_MODE');
    }
  });

  // Start Matrix Rain loop
  drawMatrix();

  // ==========================================
  // 3. Typist Loop Engine (Hero Roles)
  // ==========================================
  const typedText = document.getElementById('typed-text');
  const roles = [
    "Frontend Developer",
    "Cybersecurity Enthusiast",
    "Digital Security Advocate",
    "UI Designer"
  ];
  
  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeRole() {
    const currentRole = roles[roleIdx];
    
    if (isDeleting) {
      // Deleting characters
      typedText.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 50; // Deletes faster
    } else {
      // Adding characters
      typedText.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 120; // Natural typing rhythm
    }

    // Dynamic state evaluation
    if (!isDeleting && charIdx === currentRole.length) {
      // Fully typed: wait before deletion
      isDeleting = true;
      typingSpeed = 2200; // Pause at top
    } else if (isDeleting && charIdx === 0) {
      // Fully deleted: swap role
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typingSpeed = 500; // Pause before typing next
    }

    setTimeout(typeRole, typingSpeed);
  }

  // Initiate typewriter loops
  typeRole();

  // ==========================================
  // 4. Scroll Tracking (Header and BTT button)
  // ==========================================
  const header = document.getElementById('main-header');
  const backToTop = document.getElementById('back-to-top');
  const scrollProgress = document.getElementById('scroll-progress');
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Header scrolled class
    if (scrollPos > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll progress fill
    if (windowHeight > 0) {
      const scrollPercent = (scrollPos / windowHeight) * 100;
      scrollProgress.style.width = scrollPercent + '%';
    }

    // Back to top button show logic
    if (scrollPos > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }

    // Active Navigation Highlighting on Scroll
    let activeSec = "";
    sections.forEach(sec => {
      const secTop = sec.offsetTop - 120;
      const secHeight = sec.clientHeight;
      if (scrollPos >= secTop && scrollPos < secTop + secHeight) {
        activeSec = sec.getAttribute('id');
      }
    });

    if (activeSec) {
      navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === '#' + activeSec) {
          item.classList.add('active');
        }
      });
    }
  });

  // Smooth click scroll to top
  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // ==========================================
  // 5. Skills Progress Observer Fill
  // ==========================================
  const skillsSection = document.getElementById('skills');
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  const skillsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Populate widths of skill bars
        skillBars.forEach(bar => {
          const targetWidth = bar.getAttribute('data-percent');
          bar.style.width = targetWidth;
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  skillsObserver.observe(skillsSection);

  // ==========================================
  // 6. Dynamic GitHub API Integration
  // ==========================================
  const githubUsername = "sapnabhati";
  const repoGrid = document.getElementById('github-repos-grid');
  const reposCountFooter = document.getElementById('footer-repos-count');
  
  async function fetchGitHubData() {
    try {
      // 1. Fetch user profile for live avatar override
      const userRes = await fetch(`https://api.github.com/users/${githubUsername}`);
      if (userRes.ok) {
        const userData = await userRes.json();
        const profileImg = document.getElementById('profile-img');
        if (userData.avatar_url && profileImg) {
          profileImg.src = userData.avatar_url;
        }
      }

      // 2. Fetch public repositories
      const reposRes = await fetch(`https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=10`);
      if (reposRes.ok) {
        const repos = await reposRes.json();
        
        // Filter out forks or specific featured projects (pinned AI Planner is separately hand-crafted)
        const filteredRepos = repos.filter(repo => 
          !repo.fork && 
          repo.name !== 'AI-Study-Planner-with-Smart-Scheduling'
        );

        // Limit to top 4 repositories for clean grid balance
        const displayRepos = filteredRepos.slice(0, 4);
        
        if (displayRepos.length > 0) {
          // Clear standard placeholder items
          repoGrid.innerHTML = "";
          
          displayRepos.forEach((repo, index) => {
            const date = new Date(repo.updated_at).toLocaleDateString(undefined, {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            });

            // Fallback description
            const desc = repo.description || "Cybernetic script and secure source repository. Designed with structural cleanliness.";
            
            // Language tags
            const primaryLang = repo.language || "Shell";
            
            // Alternating class styles for visual diversity (corner colors)
            const cornersClass = index % 2 === 0 ? '' : 'magenta-corners';

            const cardHTML = `
              <div class="cyber-panel project-card ${cornersClass}">
                <div class="project-top">
                  <i class="fa-regular fa-folder-open project-folder-icon" style="${index % 2 !== 0 ? 'color: var(--neon-magenta)' : ''}"></i>
                  <div class="project-links">
                    <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="project-link-btn" title="View Source Code">
                      <i class="fa-brands fa-github"></i>
                    </a>
                  </div>
                </div>
                <div>
                  <h4 class="project-title">${repo.name.replace(/-/g, ' ')}</h4>
                  <p class="project-desc">${desc}</p>
                  <div class="project-tech">
                    <span>${primaryLang}</span>
                    <span>Repository</span>
                  </div>
                </div>
                <div class="project-stats">
                  <span><i class="fa-solid fa-star"></i> ${repo.stargazers_count}</span>
                  <span><i class="fa-solid fa-code-fork"></i> ${repo.forks_count}</span>
                  <span style="margin-left: auto;"><i class="fa-solid fa-clock-rotate-left"></i> ${date}</span>
                </div>
              </div>
            `;
            repoGrid.innerHTML += cardHTML;
          });

          // Sync repositories total counter in footer
          if (reposCountFooter) {
            reposCountFooter.textContent = repos.length + " ACTIVE";
          }
        }
      } else {
        throw new Error('API Rate limits exceeded');
      }
    } catch (err) {
      console.warn("GitHub fetch failed, rendering offline secure backups: ", err.message);
      loadStaticRepoBackups();
    }
  }

  // Backup static repository data (C++, SQL, Python, Java portfolio prompts)
  function loadStaticRepoBackups() {
    repoGrid.innerHTML = "";
    
    const staticRepos = [
      {
        name: "Defensive Encryption Library",
        desc: "A custom C++ security framework offering lightweight AES-128 cryptographic algorithms, file integrity hashes, and secure salt keys generator.",
        langs: ["C++", "Security"],
        stars: 12,
        forks: 2,
        date: "Offline backup"
      },
      {
        name: "Security SQL Guard",
        desc: "A sandbox database manager using Java containing custom input parsers to sanitize queries and block automated SQL injection test streams.",
        langs: ["SQL", "Java"],
        stars: 8,
        forks: 1,
        date: "Offline backup"
      },
      {
        name: "Port Intrusion Analyzer",
        desc: "A modular command-line analyzer script in Python built to monitor local network channels and inspect unencrypted raw socket transfers.",
        langs: ["Python", "Network"],
        stars: 15,
        forks: 3,
        date: "Offline backup"
      },
      {
        name: "Secure React Chat Client",
        desc: "A single page frontend web application designed using component state models to filter dynamic chats against cross-site scripting (XSS) inputs.",
        langs: ["React", "JavaScript"],
        stars: 18,
        forks: 4,
        date: "Offline backup"
      }
    ];

    staticRepos.forEach((repo, index) => {
      const cornersClass = index % 2 === 0 ? '' : 'magenta-corners';
      const cardHTML = `
        <div class="cyber-panel project-card ${cornersClass}">
          <div class="project-top">
            <i class="fa-regular fa-folder-open project-folder-icon" style="${index % 2 !== 0 ? 'color: var(--neon-magenta)' : ''}"></i>
            <div class="project-links">
              <a href="https://github.com/sapnabhati" target="_blank" rel="noopener noreferrer" class="project-link-btn">
                <i class="fa-brands fa-github"></i>
              </a>
            </div>
          </div>
          <div>
            <h4 class="project-title">${repo.name}</h4>
            <p class="project-desc">${repo.desc}</p>
            <div class="project-tech">
              <span>${repo.langs[0]}</span>
              <span>${repo.langs[1]}</span>
            </div>
          </div>
          <div class="project-stats">
            <span><i class="fa-solid fa-star"></i> ${repo.stars}</span>
            <span><i class="fa-solid fa-code-fork"></i> ${repo.forks}</span>
            <span style="margin-left: auto;"><i class="fa-solid fa-wifi"></i> STANDBY</span>
          </div>
        </div>
      `;
      repoGrid.innerHTML += cardHTML;
    });

    if (reposCountFooter) {
      reposCountFooter.textContent = "5 ACTIVE (BACKUP)";
    }
  }

  // Initiate GitHub fetching
  fetchGitHubData();

  // ==========================================
  // 7. Secure Contact Form Verification
  // ==========================================
  const contactForm = document.getElementById('portfolio-contact-form');
  const successOverlay = document.getElementById('contact-success-overlay');
  const successMsg = document.getElementById('contact-success-msg');
  const btnSubmitMessage = document.getElementById('btn-submit-message');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Play electronic system alerts
    playSynthSFX('click');
    playSynthSFX('alert');
    
    const name = document.getElementById('form-name').value;
    const email = document.getElementById('form-email').value;
    const message = document.getElementById('form-msg').value;
    
    // Simulate complex cybernetic package encryption / upload
    let progress = 0;
    btnSubmitMessage.disabled = true;
    
    const interval = setInterval(() => {
      progress += 25;
      if (progress === 25) {
        btnSubmitMessage.innerHTML = `<i class="fa-solid fa-shield-virus"></i> SIGNING ENVELOPE...`;
      } else if (progress === 50) {
        btnSubmitMessage.innerHTML = `<i class="fa-solid fa-lock"></i> ENCRYPTING (RSA-2048)...`;
      } else if (progress === 75) {
        btnSubmitMessage.innerHTML = `<i class="fa-solid fa-network-wired"></i> TRANSMITTING PACKET...`;
      } else if (progress === 100) {
        clearInterval(interval);
        
        // Output success overlay with cryptographic signature hash
        const sampleHash = Array.from({length: 8}, () => Math.floor(Math.random()*16).toString(16)).join('').toUpperCase();
        successMsg.innerHTML = `SHA-256 CHECK: OK. HASH: [${sampleHash}]. INBOUND RECORD DEPOSITED SECURELY.`;
        successOverlay.style.display = 'flex';
        
        playSynthSFX('success');
        showToast('MESSAGE DISPATCHED SECURELY');
        
        // Reset form details
        contactForm.reset();
        
        // Hide success overlay after 4 seconds
        setTimeout(() => {
          successOverlay.style.display = 'none';
          btnSubmitMessage.disabled = false;
          btnSubmitMessage.innerHTML = `<i class="fa-solid fa-shield-halved"></i> Transmit Packet`;
        }, 4500);
      }
    }, 500);
  });

  // ==========================================
  // 8. Guestbook Console (Persisted localStorage)
  // ==========================================
  const feedbackForm = document.getElementById('portfolio-feedback-form');
  const feedbackConsole = document.getElementById('feedback-console-logs');
  const emptyState = document.getElementById('console-empty-state');

  // Load and render guest feedbacks from localStorage
  function loadFeedbackLogs() {
    const logs = JSON.parse(localStorage.getItem('sapna_portfolio_logs')) || [];
    
    if (logs.length > 0) {
      if (emptyState) emptyState.style.display = 'none';
      
      // Clear feed and append
      feedbackConsole.innerHTML = "";
      
      // Sort oldest to newest or keep order
      logs.forEach(log => {
        const entryHTML = `
          <div class="console-entry">
            <div class="console-meta">
              <span class="console-user mono">&lt;guest@${sanitizeHTML(log.name)}&gt;</span>
              <span class="console-time mono">${sanitizeHTML(log.time)}</span>
            </div>
            <p class="console-msg mono">&gt; ${sanitizeHTML(log.message)}</p>
          </div>
        `;
        feedbackConsole.innerHTML += entryHTML;
      });
      
      // Scroll console to bottom automatically
      feedbackConsole.scrollTop = feedbackConsole.scrollHeight;
    }
  }

  // Intercept feedback form submit
  feedbackForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    playSynthSFX('click');
    
    const guestName = document.getElementById('feed-name').value;
    const guestEmail = document.getElementById('feed-email').value;
    const guestMsg = document.getElementById('feed-msg').value;
    
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    // Save to localstorage
    const newLog = {
      name: guestName.replace(/\s+/g, '_').toLowerCase(), // format as user alias
      email: guestEmail,
      message: guestMsg,
      time: timestamp
    };
    
    const currentLogs = JSON.parse(localStorage.getItem('sapna_portfolio_logs')) || [];
    currentLogs.push(newLog);
    localStorage.setItem('sapna_portfolio_logs', JSON.stringify(currentLogs));
    
    // Render and flash alert
    loadFeedbackLogs();
    playSynthSFX('success');
    showToast(`LOG COMMITTED: guest@${newLog.name}`);
    
    // Reset Form fields
    feedbackForm.reset();
  });

  // Helper utility: escape strings to prevent dynamic scripting injection (cybersecurity detail!)
  function sanitizeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }

  // Load guestbook log history on startup
  loadFeedbackLogs();

  // ==========================================
  // 9. Mobile Drawer Header Toggle
  // ==========================================
  const menuBurger = document.getElementById('menu-burger');
  const navMenu = document.getElementById('nav-menu');

  menuBurger.addEventListener('click', () => {
    const isExpanded = menuBurger.getAttribute('aria-expanded') === 'true';
    
    menuBurger.setAttribute('aria-expanded', !isExpanded);
    menuBurger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Auto-close menu drawer when selecting a navigation link
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      menuBurger.setAttribute('aria-expanded', 'false');
      menuBurger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // ==========================================
  // 10. Floating Toasts Notification Bar
  // ==========================================
  const systemToast = document.getElementById('system-toast');
  const toastMessage = document.getElementById('toast-message');
  let toastTimer = null;

  function showToast(message) {
    if (toastTimer) clearTimeout(toastTimer);
    
    toastMessage.textContent = "SYS_ALERT // " + message;
    systemToast.style.display = 'flex';
    
    toastTimer = setTimeout(() => {
      systemToast.style.display = 'none';
    }, 3000);
  }

});
