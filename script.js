document.addEventListener('DOMContentLoaded', () => {
  const cmdInput = document.getElementById('cmdInput');
  const output = document.getElementById('output');
  const terminalBody = document.getElementById('terminalBody');
  const bootSequence = document.getElementById('bootSequence');
  const timeDisplay = document.getElementById('timeDisplay');

  // System Data
  const commands = {
    help: 'Show available commands',
    bio: 'About Vansh Cheulkar',
    projects: 'List all major projects',
    skills: 'Technical stack & tools',
    experience: 'Work history',
    contact: 'Get in touch',
    clear: 'Clear terminal screen',
    sudo: 'Execute with root privileges'
  };

  const projectData = [
    { title: 'Shayrana', desc: 'Full-stack poetry reading platform', tags: ['TypeScript', 'MongoDB', 'Vercel'], url: 'https://shayrana-shayri.vercel.app' },
    { title: 'QA Tester', desc: 'Automated browser testing platform', tags: ['Playwright', 'Node.js', 'Supabase'], url: 'https://qa-tester.onrender.com/' },
    { title: 'Office Management', desc: 'Internal team operations dashboard', tags: ['PHP', 'MySQL', 'Workflow'], url: 'https://office-management992.site.je/?i=2' },
    { title: 'TownTrek', desc: 'Structured web travel portal', tags: ['Wix', 'Content Structure'], url: 'https://sakshamgupta2003.wixsite.com/towntrek' }
  ];

  // Boot sequence animation
  const lines = bootSequence.querySelectorAll('.boot-line');
  lines.forEach((line, idx) => {
    setTimeout(() => {
      line.style.animationDelay = `${idx * 150}ms`;
    }, 100);
  });

  setTimeout(() => {
    bootSequence.setAttribute('hidden', 'true');
    output.removeAttribute('hidden');
    printWelcomeMsg();
  }, lines.length * 150 + 500);

  // Time display
  setInterval(() => {
    const now = new Date();
    timeDisplay.textContent = now.toTimeString().split(' ')[0];
  }, 1000);

  // Focus input anywhere clicked
  document.addEventListener('click', () => cmdInput.focus());

  // Input Handling via Form Submit (Fixes Enter Key Issue)
  const promptForm = document.getElementById('promptForm');

  promptForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const inputVal = cmdInput.value.trim().toLowerCase();
    cmdInput.value = '';
    if (!inputVal) return;

    printLine(`vansh@portfolio:~$ ${inputVal}`, 'cmd-history');
    processCommand(inputVal);
    terminalBody.scrollTop = terminalBody.scrollHeight;
  });

  function processCommand(cmd) {
    switch (cmd) {
      case 'help':
        let helpText = '<div class="output-block"><div class="output-header">AVAILABLE COMMANDS</div>';
        for (let [c, desc] of Object.entries(commands)) {
          helpText += `<div><span style="color: var(--accent); font-weight:700; display:inline-block; width:120px;">${c}</span> - ${desc}</div>`;
        }
        helpText += '</div>';
        printLine(helpText);
        break;

      case 'bio':
        printLine(`
          <div class="output-block">
            <div class="output-header">VANSH CHEULKAR</div>
            <p>Full stack developer building thoughtful web products, from the first database table to the final deploy.</p>
            <br>
            <p>BCA Graduate · Surat, India · Open to full-time roles & contracts.</p>
          </div>
        `);
        break;

      case 'projects':
        let projHtml = '<div class="output-block"><div class="output-header">FEATURED PROJECTS</div><div class="output-grid">';
        projectData.forEach(p => {
          projHtml += `
            <div class="project-item">
              <a href="${p.url}" target="_blank" class="project-title">${p.title} ↗</a>
              <div class="project-desc">${p.desc}</div>
              <div class="project-meta">${p.tags.map(t => `<span>#${t}</span>`).join(' ')}</div>
            </div>
          `;
        });
        projHtml += '</div></div>';
        printLine(projHtml);
        break;

      case 'skills':
        printLine(`
          <div class="output-block">
            <div class="output-header">TECHNICAL STACK</div>
            <div><span style="color:var(--accent)">Languages:</span> JavaScript, TypeScript, PHP, SQL</div>
            <div><span style="color:var(--accent)">Backend:</span> Node.js, NestJS, Express, MySQL, MongoDB, Supabase</div>
            <div><span style="color:var(--accent)">Frontend:</span> React, HTML5, CSS3, Tailwind</div>
            <div><span style="color:var(--accent)">Tools & Testing:</span> Playwright, Git, Postman, Vercel, Render</div>
          </div>
        `);
        break;

      case 'experience':
        printLine(`
          <div class="output-block">
            <div class="output-header">WORK HISTORY</div>
            <div style="margin-bottom:1rem;">
              <strong style="color:var(--accent)">E-commerce Executive</strong> · HV Group of Companies (Official Apple Distributor)<br>
              <small style="color:var(--muted)">Jul 2026 – Present</small>
            </div>
            <div style="margin-bottom:1rem;">
              <strong style="color:var(--accent)">Project Management Intern</strong> · Blue Data Consulting<br>
              <small style="color:var(--muted)">Oct 2024 – Jan 2025</small>
            </div>
          </div>
        `);
        break;

      case 'contact':
        printLine(`
          <div class="output-block">
            <div class="output-header">GET IN TOUCH</div>
            <div>Email: <a href="mailto:vanshcheulkar5670@gmail.com" style="color:var(--accent)">vanshcheulkar5670@gmail.com</a></div>
            <div>GitHub: <a href="https://github.com/Vansh-1" target="_blank" style="color:var(--accent)">github.com/Vansh-1</a></div>
            <div>LinkedIn: <a href="https://linkedin.com/in/vansh-cheulkar" target="_blank" style="color:var(--accent)">linkedin.com/in/vansh-cheulkar</a></div>
          </div>
        `);
        break;

      case 'clear':
        output.innerHTML = '';
        break;

      case 'sudo':
        printLine('<span style="color:var(--error)">Permission denied: You are not in the sudoers file. This incident will be reported.</span>');
        break;

      default:
        printLine(`<span style="color:var(--error)">Command not found: ${cmd}. Type <span style="color:var(--warning)">help</span> for available commands.</span>`);
        break;
    }
  }

  function printWelcomeMsg() {
    printLine(`
      <div class="output-block">
        <h1 style="font-size: 1.5rem; color: var(--accent); margin-bottom: 0.5rem;">Vansh Cheulkar</h1>
        <p style="color: var(--muted); margin-bottom: 1rem;">Full Stack Developer — Building systems from database to deploy.</p>
        <p>Type <span class="cmd-hint">help</span> to see commands, or try <span class="cmd-hint">projects</span>, <span class="cmd-hint">skills</span>, <span class="cmd-hint">bio</span>.</p>
      </div>
    `);
  }

  function printLine(htmlStr, className = '') {
    const div = document.createElement('div');
    if (className) div.className = className;
    div.innerHTML = htmlStr;
    output.appendChild(div);
  }
});
