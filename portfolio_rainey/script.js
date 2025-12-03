/* ===== script.js =====
   Features implemented:
   1. Typewriter (two lines, sequential)
   2. Smooth scrolling for nav links
   3. Mobile menu (injects hamburger and toggles nav)
   4. Scroll reveal for sections/cards
   5. Light/Dark theme toggle (saved in localStorage)
   6. Contact form mailto fallback
*/

(function(){
  // --- Helper: create element if not present ---
  function ensureSelector(selector, parent=document){
    return parent.querySelector(selector);
  }

  // --- 1) Typewriter for two lines ---
  const hero = ensureSelector('.hero');
  if(hero){
    // create a container for typewriter if not present
    let typeWrap = ensureSelector('#typewrap');
    if(!typeWrap){
      typeWrap = document.createElement('div');
      typeWrap.id = 'typewrap';
      // insert at top of hero
      hero.insertBefore(typeWrap, hero.firstChild);
    }

    // create elements for lines
    let line1 = ensureSelector('#type-line1');
    let line2 = ensureSelector('#type-line2');
    if(!line1){
      line1 = document.createElement('h1');
      line1.id = 'type-line1';
      line1.style.marginBottom = '8px';
      typeWrap.appendChild(line1);
    }
    if(!line2){
      line2 = document.createElement('h3');
      line2.id = 'type-line2';
      line2.style.fontWeight = '500';
      line2.style.fontSize = '18px';
      line2.style.opacity = '0.9';
      typeWrap.appendChild(line2);
    }

    const texts = ["Hey, I'm Rainey Raj 👋", 'Computer Science Student | KIET College'];
    const typeSpeed = 60;
    const pauseBetween = 800;

    async function typeSequence(){
      for(let i=0;i<texts.length;i++){
        const chars = texts[i].split('');
        const target = i===0 ? line1 : line2;
        target.textContent = '';
        for(const ch of chars){
          target.textContent += ch;
          await new Promise(r=>setTimeout(r,typeSpeed));
        }
        await new Promise(r=>setTimeout(r,pauseBetween));
        // small pause before next line types
      }
    }

    // Start typing once hero is visible
    setTimeout(()=>{ typeSequence(); }, 400);
  }

  // --- 2) Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length>1){
        const target = document.querySelector(href);
        if(target){
          e.preventDefault();
          target.scrollIntoView({behavior:'smooth', block:'start'});
          // close mobile nav if open
          const nav = document.querySelector('.nav-links');
          if(nav && nav.classList.contains('open')) nav.classList.remove('open');
        }
      }
    });
  });

  // --- 3) Mobile menu toggle (inject hamburger if missing) ---
  const navbar = ensureSelector('.navbar');
  const navLinks = ensureSelector('.nav-links');
  if(navbar && navLinks){
    let burger = ensureSelector('.burger', navbar);
    if(!burger){
      burger = document.createElement('button');
      burger.className = 'burger';
      burger.setAttribute('aria-label','Toggle navigation');
      burger.innerHTML = '<span style="display:block;width:22px;height:2px;background:#0077ff;margin:5px 0;border-radius:2px;"></span><span style="display:block;width:16px;height:2px;background:#0077ff;margin:5px 0;border-radius:2px;"></span><span style="display:block;width:12px;height:2px;background:#0077ff;margin:5px 0;border-radius:2px;"></span>';
      burger.style.background = 'transparent';
      burger.style.border = 'none';
      burger.style.cursor = 'pointer';
      burger.style.padding = '8px';
      burger.style.marginLeft = '12px';
      navbar.appendChild(burger);

      // basic mobile behavior via JS (CSS can be extended)
      burger.addEventListener('click', ()=>{
        navLinks.classList.toggle('open');
        if(navLinks.classList.contains('open')){
          navLinks.style.display = 'flex';
          navLinks.style.flexDirection = 'column';
          navLinks.style.position = 'absolute';
          navLinks.style.top = '64px';
          navLinks.style.right = '20px';
          navLinks.style.background = 'rgba(255,255,255,0.95)';
          navLinks.style.padding = '12px';
          navLinks.style.borderRadius = '10px';
          navLinks.style.boxShadow = '0 8px 30px rgba(0,0,0,0.12)';
        } else {
          navLinks.style.display = '';
          navLinks.style.position = '';
          navLinks.style.top = '';
          navLinks.style.right = '';
          navLinks.style.padding = '';
          navLinks.style.background = '';
          navLinks.style.borderRadius = '';
          navLinks.style.boxShadow = '';
        }
      });

      // close nav on resize to desktop
      window.addEventListener('resize', ()=>{ if(window.innerWidth>900){ navLinks.classList.remove('open'); navLinks.style.display='flex'; }});
    }
  }

  // --- 4) Scroll reveal (IntersectionObserver) ---
  const revealItems = document.querySelectorAll('.project-card, .skill-box, section, .about');
  const obsOptions = {threshold: 0.12};
  const revealObserver = new IntersectionObserver((entries, obs)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.style.transition = 'opacity 700ms ease, transform 700ms ease';
        entry.target.style.opacity = 1;
        entry.target.style.transform = 'translateY(0)';
        obs.unobserve(entry.target);
      }
    });
  }, obsOptions);

  revealItems.forEach(el=>{
    el.style.opacity = 0;
    el.style.transform = 'translateY(18px)';
    revealObserver.observe(el);
  });

  // --- 5) Light / Dark mode toggle ---
  // Theme toggle removed as requested. Theme can be managed via CSS variables or re-added later if needed.

  // --- 6) Contact form mailto fallback ---
  const form = document.querySelector('form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const inputs = this.querySelectorAll('input, textarea');
      const data = {};
      inputs.forEach(el=>{ if(el.type!=='submit') data[el.placeholder||el.name||el.id] = el.value; });
      const subject = encodeURIComponent(data['Subject'] || 'Contact from Portfolio');
      const body = encodeURIComponent(Object.entries(data).map(([k,v])=>`${k}: ${v}`).join('\n'));
      const mail = 'mailto:your.email@example.com?subject='+subject+'&body='+body;
      window.location.href = mail;
    });
  }

})();
