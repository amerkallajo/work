
// Add a small reading aid outside the generated Next.js components.
(() => {
  function prepareReader(){
    const bar = document.querySelector('.topbar');
    if (!bar || bar.querySelector('.brief-open')) return;

    const table = document.querySelector('.model-table');
    if (table) {
      const labels = [...table.querySelectorAll('[role=columnheader]')].map(e=>e.textContent);
      table.querySelectorAll('[role=row]').forEach(row=>{
        row.querySelectorAll('[role=cell]').forEach((cell,i)=>{
          if(i) cell.dataset.model = labels[i];
        });
      });
      if(labels.length === 4) table.classList.add('stacked');
    }

    // Keep progress correct after disclosure widgets change the report length.
    let queued = false;
    function update(){
      if(queued) return;
      queued = true;
      requestAnimationFrame(()=>{
        queued = false;
        const max = Math.max(1,document.documentElement.scrollHeight-innerHeight);
        bar.style.setProperty('--read',Math.max(0, Math.min(1,scrollY/max)));
      });
    }
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);
    if (window.ResizeObserver) new ResizeObserver(update).observe(document.body);
    update();

    const menu = bar.querySelector('.menu-toggle');
    const closeMenu = ()=>{
      if(menu?.getAttribute('aria-expanded') === 'true') menu.click();
    };
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape' && menu?.getAttribute('aria-expanded')==='true'){
        closeMenu();
        menu.focus();
      }
    });
    document.addEventListener('click',e=>{ if (!bar.contains(e.target)) closeMenu(); });

    const dialog = document.createElement('dialog');
    dialog.lang = 'en';
    dialog.dir = 'ltr';
    dialog.id = 'english-brief';
    dialog.className = 'brief-sheet';
    dialog.setAttribute('aria-labelledby','brief-title');
    dialog.innerHTML=`
      <header><span>Blue Sky Syria · Proposal</span>
      <button type="button" aria-label="Close brief" data-close>×</button></header>
      <div class="brief-copy">
        <h2 id="brief-title">Could a travel story lead to a booking?</h2>
        <p>Amer Kallajo reviewed public metrics for 13 Blue Sky reels and watched four in full. Several videos led with a list of services. Amer proposes opening with a question. Would you give up a day of your trip to save $40 on a ticket?</p>
        <p><b>The proposed 90-day test</b> would give each video its own link or enquiry keyword so the team can follow the conversation from first contact to booking.</p>
        <ol>
          <li><b>Month 1</b><span>Film eight short videos locally. Test different opening lines and hosts, then pick two formats to repeat.</span></li>
          <li><b>Month 2</b><span>Build two recurring series, try a low-cost experience and measure response times and quotes.</span></li>
          <li><b>Month 3</b><span>Check demand and the margin on one sellable trip before funding travel. Decide whether to expand, adjust or pause.</span></li>
        </ol>
        <small>These are proposed actions. The audit used public information from August 2026. The full report is in Arabic.</small>
        <div class="jump">
          <button data-jump="research">Audit scope ↗</button>
          <button data-jump="diagnosis">Video examples ↗</button>
          <button data-jump="pilot">90-day plan ↗</button>
        </div>
      </div>`;
    const open = document.createElement('button');
    open.className='brief-open';
    open.type='button';
    open.lang='en';
    open.dir='ltr';
    open.setAttribute('aria-haspopup','dialog');
    open.setAttribute('aria-controls',dialog.id);
    open.textContent='English brief';
    open.addEventListener('click',()=>{
      closeMenu();
      dialog.showModal();
      dialog.scrollTop=0;
    });
    dialog.addEventListener('click',e=>{
      const target = e.target.closest('button');
      if(!target) return;
      const section = document.getElementById(target.dataset.jump);
      dialog.close();
      if(section){
        section.tabIndex = -1;
        section.focus({preventScroll:true});
        section.scrollIntoView({block:'start',behavior:'instant'});
      }
    });
    dialog.addEventListener('click',e=>{
      if (e.target!==dialog) return;
      const r=dialog.getBoundingClientRect();
      if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close();
    });
    document.body.append(dialog);
    bar.append(open);
  }
  // Next mounts its route announcer when hydration is complete. Wait for it
  // before extending the header so the server HTML matches the client tree.
  if (document.querySelector('next-route-announcer')) prepareReader();
  else {
    const observer = new MutationObserver(()=>{
      if (!document.querySelector('next-route-announcer')) return;
      observer.disconnect();
      prepareReader();
    });
    observer.observe(document.body,{childList:true});
  }
})();
