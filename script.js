/* ---------------- NAV ---------------- */
document.querySelectorAll('.nav-item').forEach(el=>{
  el.addEventListener('click', ()=> go(el.dataset.page));
});
function go(name){
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.toggle('active', n.dataset.page===name));
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active', p.id==='page-'+name));
  window.scrollTo({top:0, behavior:'instant'});
}

/* ---------------- DATA ---------------- */
const projects = [
  { name:"Personal Portfolio", cat:"Web", desc:"A responsive personal portfolio site with clean UI and smooth navigation.", tags:["HTML","CSS","JS"], link:"https://vaibhavpersonalportfolio.netlify.app/", glow:"var(--violet)" },
  { name:"Intro Web", cat:"Web", desc:"A modern introductory website focused on clean layout and responsive design.", tags:["HTML","CSS","JS"], link:"https://vaibhavsonara.netlify.app/", glow:"var(--coral)" },
  { name:"TechX2026", cat:"Web", desc:"A front-end showcase project built for a college web development assignment.", tags:["HTML","CSS","JS"], link:"https://vaibhavsonara29.github.io/FSWD_Assignment2/", glow:"var(--mint)" },
  { name:"Weather App", cat:"API", desc:"Real-time weather forecasts for any city, powered by a public weather API.", tags:["JavaScript","REST API"], link:"#", glow:"var(--cyan)" },
  { name:"Tic-Tac-Toe", cat:"Game", desc:"A classic two-player game built with vanilla JavaScript game logic.", tags:["JavaScript","DOM"], link:"#", glow:"var(--orange)" },
  { name:"Stopwatch", cat:"Utility", desc:"A precise start/stop/reset stopwatch utility with lap tracking.", tags:["JavaScript"], link:"#", glow:"var(--violet)" },
  { name:"Interactive Navbar", cat:"Web", desc:"A responsive, animated navigation bar component built from scratch.", tags:["HTML","CSS","JS"], link:"#", glow:"var(--coral)" },
];

const skillGroups = {
  "skills-web": [["HTML","HT","var(--violet)"],["CSS","CS","var(--cyan)"],["JavaScript","JS","var(--orange)"],["Responsive Design","RD","var(--mint)"]],
  "skills-data": [["MongoDB","DB","var(--mint)"],["Basic App Dev","AP","var(--violet)"]],
  "skills-tools": [["Git","GT","var(--orange)"],["GitHub","GH","var(--text)"],["VS Code","VS","var(--cyan)"],["Antigravity","AG","var(--coral)"]],
  "skills-design": [["UI Design","UI","var(--violet)"],["Portfolio Design","PD","var(--coral)"]],
};

const timeline = [
  { date:"2021", cls:"", title:"Completed SSC (10th) — GSHEB", desc:"Scored 67.83%, first real taste of structured problem-solving." },
  { date:"2023", cls:"mint", title:"Completed HSC (12th) — GSHEB", desc:"Wrapped up higher secondary and decided to pursue Computer Science." },
  { date:"2024", cls:"coral", title:"Started B.Tech in Computer Science & Engineering", desc:"Began formal CS education — data structures, programming fundamentals, and web basics." },
  { date:"2025", cls:"orange", title:"Started building real projects", desc:"Shipped a personal portfolio, a weather app, and small JS utilities to learn by doing." },
  { date:"2026", cls:"", title:"TechX2026 & looking ahead", desc:"Built a front-end showcase project and currently expanding into full-stack development — open to internship opportunities." },
];

/* ---------------- RENDER: terminal typing ---------------- */
const termLines = [
`<span class="term-punc">const</span> <span class="term-key">developer</span> <span class="term-punc">=</span> <span class="term-punc">{</span>`,
`  <span class="term-key">name</span><span class="term-punc">:</span> <span class="term-str">"Vaibhav Sonara"</span>,`,
`  <span class="term-key">role</span><span class="term-punc">:</span> <span class="term-str">"Aspiring Software Developer"</span>,`,
`  <span class="term-key">stack</span><span class="term-punc">:</span> <span class="term-punc">[</span><span class="term-str">"HTML"</span>, <span class="term-str">"CSS"</span>, <span class="term-str">"JS"</span>, <span class="term-str">"MongoDB"</span><span class="term-punc">]</span>,`,
`  <span class="term-key">status</span><span class="term-punc">:</span> <span class="term-str">"Open to internships"</span>`,
`<span class="term-punc">};</span>`,
];
function typeTerminal(){
  const el = document.getElementById('term-body');
  el.innerHTML = "";
  let i = 0;
  function nextLine(){
    if(i >= termLines.length){
      el.innerHTML += `<span class="cursor"></span>`;
      return;
    }
    const div = document.createElement('div');
    div.innerHTML = termLines[i];
    el.appendChild(div);
    i++;
    setTimeout(nextLine, 260);
  }
  nextLine();
}

/* ---------------- RENDER: featured projects ---------------- */
function renderFeatured(){
  const featured = projects.slice(0,3);
  document.getElementById('home-featured').innerHTML = featured.map(p=>`
    <div class="proj-card" style="--glow:${p.glow}">
      <div class="proj-top"><div class="proj-name">${p.name}</div></div>
      <div class="proj-desc">${p.desc}</div>
      <div class="proj-tags">${p.tags.map(t=>`<span class="proj-tag">${t}</span>`).join('')}</div>
    </div>
  `).join('');
}

/* ---------------- RENDER: skills ---------------- */
function renderSkills(){
  Object.entries(skillGroups).forEach(([id, list])=>{
    document.getElementById(id).innerHTML = list.map(([label, abbr, color])=>`
      <div class="skill-pill">
        <div class="skill-badge" style="background:${color};">${abbr}</div>
        ${label}
      </div>
    `).join('');
  });
}

/* ---------------- RENDER: projects grid + filter ---------------- */
let activeCat = "All";
function renderProjects(){
  const cats = ["All", ...new Set(projects.map(p=>p.cat))];
  document.getElementById('proj-filter').innerHTML = cats.map(c=>`
    <div class="chip ${c===activeCat?'active':''}" onclick="setCat('${c}')">${c}</div>
  `).join('');

  const list = activeCat==="All" ? projects : projects.filter(p=>p.cat===activeCat);
  document.getElementById('proj-grid').innerHTML = list.map(p=>`
    <div class="proj-card" style="--glow:${p.glow}">
      <div class="proj-top">
        <div class="proj-name">${p.name}</div>
        <span class="proj-tag">${p.cat}</span>
      </div>
      <div class="proj-desc">${p.desc}</div>
      <div class="proj-tags">${p.tags.map(t=>`<span class="proj-tag">${t}</span>`).join('')}</div>
      ${p.link!=='#' ? `<a class="proj-link" href="${p.link}" target="_blank">View live →</a>` : `<div class="proj-link" style="color:var(--text-faint);">Source on request</div>`}
    </div>
  `).join('');
}
function setCat(c){ activeCat = c; renderProjects(); }

/* ---------------- RENDER: timeline ---------------- */
function renderTimeline(){
  document.getElementById('timeline').innerHTML = timeline.map(t=>`
    <div class="tl-item ${t.cls}">
      <div class="tl-dot"></div>
      <div class="tl-date">${t.date}</div>
      <div class="tl-title">${t.title}</div>
      <div class="tl-desc">${t.desc}</div>
    </div>
  `).join('');
}

/* ---------------- CONTACT FORM ---------------- */
function sendMail(e){
  e.preventDefault();
  const name = document.getElementById('cf-name').value;
  const email = document.getElementById('cf-email').value;
  const msg = document.getElementById('cf-msg').value;
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
  window.location.href = `mailto:vchristian2904@gmail.com?subject=${subject}&body=${body}`;
}

/* ---------------- INIT ---------------- */
typeTerminal();
renderFeatured();
renderSkills();
renderProjects();
renderTimeline();