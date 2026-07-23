/**
 * CHANDRU K - QA ENGINEER PORTFOLIO CORE APP SCRIPT
 * Handles DOM rendering, Image Lightbox Modal, SQL Query tab switcher, API Testing card switcher, STLC workflow, and smooth animations.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  renderHero();
  renderSkills();
  renderExperience();
  renderLiveProjects();
  renderSTLCWorkflow();
  renderBugReports();
  renderTestCasesTable();
  renderSQLValidation();
  renderAPITesting();
  renderAchievements();
  initLightbox();
  initContactForm();
});

/* 1. Theme Toggle */
function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('ck_portfolio_theme') || 'dark';

  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('ck_portfolio_theme', next);
      updateThemeIcon(next);
    });
  }
}

function updateThemeIcon(theme) {
  const icon = document.querySelector('#theme-toggle i');
  if (icon) {
    icon.className = theme === 'light' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  }
}

/* 2. Navbar & Mobile Drawer */
function initNavbar() {
  const header = document.getElementById('header');
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  });

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }
}

/* 3. Hero Render */
function renderHero() {
  const container = document.getElementById('hero-tags-container');
  if (!container) return;

  const tags = ["Manual Testing", "Functional QA", "JIRA Defect Tracking", "Regression Testing", "ERP Systems", "Finance Domain", "API Validation", "SQL Data Checks"];
  container.innerHTML = tags.map(t => `<span class="badge"><i class="fa-solid fa-check"></i> ${t}</span>`).join('');
}

/* 4. Skills Matrix Render */
function renderSkills() {
  const container = document.getElementById('skills-container');
  if (!container || !portfolioData.skills) return;

  container.innerHTML = portfolioData.skills.testingSkills.map(skill => `
    <div class="skill-card">
      <div class="skill-card-top">
        <div style="display: flex; align-items: center; gap: 0.75rem;">
          <div class="skill-icon"><i class="fa-solid ${skill.icon}"></i></div>
          <span class="skill-name">${skill.name}</span>
        </div>
        <span style="font-family: var(--font-mono); font-weight: 700; color: var(--accent-cyan); font-size: 0.85rem;">${skill.level}%</span>
      </div>
      <div class="skill-bar-bg">
        <div class="skill-bar-fill" style="width: ${skill.level}%;"></div>
      </div>
    </div>
  `).join('');
}

/* 5. Experience Timeline Render */
function renderExperience() {
  const container = document.getElementById('experience-timeline-container');
  if (!container || !portfolioData.experience) return;

  container.innerHTML = portfolioData.experience.map(exp => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <h3 class="timeline-role">${exp.role}</h3>
        <div class="timeline-company">${exp.company} • ${exp.location}</div>
        <div class="timeline-meta">
          <span><i class="fa-solid fa-calendar"></i> ${exp.period}</span>
          <span><i class="fa-solid fa-briefcase"></i> ${exp.type}</span>
        </div>
        <ul class="timeline-bullets">
          ${exp.responsibilities.map(r => `<li><i class="fa-solid fa-circle-check"></i> <span>${r}</span></li>`).join('')}
        </ul>
      </div>
    </div>
  `).join('');
}

/* 6. Live Projects Showcase Render (With Mockup Devices & Lightbox triggers) */
function renderLiveProjects() {
  const container = document.getElementById('live-projects-container');
  if (!container || !portfolioData.liveProjects) return;

  container.innerHTML = portfolioData.liveProjects.map(proj => {
    const mainImg = proj.images[0].url;
    return `
      <div class="project-card">
        <div>
          <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
            <span class="badge"><i class="fa-solid fa-circle-check"></i> ${proj.productionStatus}</span>
            <span style="font-size: 0.8rem; font-weight: 700; color: var(--text-muted);"><i class="fa-brands fa-android"></i> ${proj.platform}</span>
          </div>

          <h3 style="font-size: 1.8rem; font-weight: 800; margin-bottom: 0.25rem;">${proj.name}</h3>
          <div style="color: var(--accent-cyan); font-weight: 700; font-size: 0.95rem; margin-bottom: 1rem;">${proj.tagline}</div>
          <p style="color: var(--text-secondary); font-size: 0.95rem; margin-bottom: 1.25rem;">${proj.description}</p>

          <div style="background: var(--bg-secondary); padding: 1rem; border-radius: var(--radius-md); margin-bottom: 1.25rem; border: 1px solid var(--border-color);">
            <div style="font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.5rem;"><i class="fa-solid fa-layer-group"></i> Modules Tested</div>
            <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
              ${proj.modulesTested.map(m => `<span class="tech-pill">${m}</span>`).join('')}
            </div>
          </div>

          <div style="background: var(--bg-secondary); padding: 1rem; border-radius: var(--radius-md); margin-bottom: 1.5rem; border: 1px solid var(--border-color);">
            <div style="font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.5rem;"><i class="fa-solid fa-vial"></i> Testing Scope & Highlights</div>
            <ul style="display: flex; flex-direction: column; gap: 0.4rem;">
              ${proj.testingScope.map(s => `
                <li style="font-size: 0.85rem; color: var(--text-secondary); display: flex; align-items: flex-start; gap: 0.4rem;">
                  <i class="fa-solid fa-angle-right" style="color: var(--accent-cyan); margin-top: 0.25rem;"></i>
                  <span>${s}</span>
                </li>
              `).join('')}
            </ul>
          </div>

          <div style="display: flex; gap: 1.5rem;">
            <div><span style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; display: block;">Test Scenarios</span><strong style="font-size: 1.2rem; font-family: var(--font-mono); color: var(--accent-cyan);">${proj.testScenariosCount}+</strong></div>
            <div><span style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; display: block;">Bugs Logged</span><strong style="font-size: 1.2rem; font-family: var(--font-mono); color: var(--status-fail-text);">${proj.bugsFoundCount}</strong></div>
          </div>
        </div>

        <div class="mockup-device-wrapper">
          <div class="mockup-laptop">
            <div class="mockup-screen" onclick="openLightbox('${mainImg}')">
              <img id="main-img-${proj.id}" src="${mainImg}" alt="${proj.name} Screenshot">
            </div>
          </div>
          <div class="mockup-laptop-base"></div>

          <div class="gallery-thumbs">
            ${proj.images.map((img, idx) => `
              <div class="gallery-thumb ${idx === 0 ? 'active' : ''}" onclick="switchProjectImage('${proj.id}', '${img.url}', this)">
                <img src="${img.url}" alt="${img.label}">
              </div>
            `).join('')}
          </div>
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 0.5rem;"><i class="fa-solid fa-magnifying-glass-plus"></i> Click screenshot to view fullscreen Lightbox</div>
        </div>
      </div>
    `;
  }).join('');
}

window.switchProjectImage = function(projId, url, thumbElem) {
  const mainImg = document.getElementById(`main-img-${projId}`);
  if (mainImg) mainImg.src = url;
  const parent = thumbElem.parentElement;
  if (parent) {
    parent.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
    thumbElem.classList.add('active');
  }
};

/* 7. STLC Workflow Render */
function renderSTLCWorkflow() {
  const container = document.getElementById('stlc-workflow-container');
  if (!container || !portfolioData.workflowSteps) return;

  container.innerHTML = portfolioData.workflowSteps.map(step => `
    <div class="workflow-card">
      <span class="workflow-step-num">STEP 0${step.id}</span>
      <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.5rem;">
        <i class="fa-solid ${step.icon}" style="color: var(--accent-cyan); font-size: 1.2rem;"></i>
        <h4 style="font-size: 1.1rem; font-weight: 700;">${step.name}</h4>
      </div>
      <p style="font-size: 0.85rem; color: var(--text-secondary);">${step.desc}</p>
    </div>
  `).join('');
}

/* 8. Bug Reports Showcase Render */
function renderBugReports() {
  const container = document.getElementById('bug-reports-container');
  if (!container || !portfolioData.bugReports) return;

  container.innerHTML = portfolioData.bugReports.map(bug => `
    <div class="bug-card">
      <div class="bug-header">
        <span class="bug-id"><i class="fa-solid fa-bug"></i> ${bug.id}</span>
        <span class="badge" style="background: var(--status-fail-bg); color: var(--status-fail-text);">${bug.severity}</span>
      </div>

      <h4 style="font-size: 1.1rem; font-weight: 700; margin-bottom: 0.5rem;">${bug.title}</h4>
      <div style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 1rem;"><i class="fa-solid fa-layer-group"></i> ${bug.module} | ${bug.environment}</div>

      <div style="background: var(--bg-secondary); padding: 0.85rem; border-radius: var(--radius-md); margin-bottom: 0.75rem; border: 1px solid var(--border-color);">
        <div style="font-size: 0.75rem; font-weight: 700; color: var(--status-pass-text); margin-bottom: 0.2rem;">EXPECTED RESULT</div>
        <div style="font-size: 0.85rem; color: var(--text-secondary);">${bug.expectedResult}</div>
      </div>

      <div style="background: var(--status-fail-bg); padding: 0.85rem; border-radius: var(--radius-md); margin-bottom: 1rem; border: 1px solid rgba(244,63,94,0.3);">
        <div style="font-size: 0.75rem; font-weight: 700; color: var(--status-fail-text); margin-bottom: 0.2rem;">ACTUAL RESULT (DEFECT)</div>
        <div style="font-size: 0.85rem; color: var(--text-primary);">${bug.actualResult}</div>
      </div>

      <div style="display: flex; align-items: center; justify-content: space-between; padding-top: 0.75rem; border-top: 1px solid var(--border-color);">
        <span class="status-badge status-passed"><i class="fa-solid fa-check-double"></i> VERIFIED FIX</span>
        <span style="font-size: 0.8rem; font-family: var(--font-mono); color: var(--accent-cyan);">${bug.jiraLink}</span>
      </div>
    </div>
  `).join('');
}

/* 9. Test Case Showcase Table Render */
function renderTestCasesTable() {
  const container = document.getElementById('test-cases-tbody');
  if (!container || !portfolioData.testCases) return;

  container.innerHTML = portfolioData.testCases.map(tc => `
    <tr>
      <td>${tc.id}</td>
      <td style="font-weight: 700;">${tc.module}</td>
      <td>${tc.scenario}</td>
      <td style="font-family: var(--font-mono); font-size: 0.8rem; color: var(--text-secondary);">${tc.steps}</td>
      <td style="font-size: 0.85rem;">${tc.expectedResult}</td>
      <td><span class="status-badge status-passed"><i class="fa-solid fa-check"></i> ${tc.status}</span></td>
    </tr>
  `).join('');
}

/* 10. SQL Validation Showcase Render */
function renderSQLValidation() {
  const tabsContainer = document.getElementById('sql-tabs-container');
  const codeBox = document.getElementById('sql-code-box');
  const descBox = document.getElementById('sql-desc-box');

  if (!tabsContainer || !codeBox || !portfolioData.sqlValidationQueries) return;

  tabsContainer.innerHTML = portfolioData.sqlValidationQueries.map((item, idx) => `
    <button class="sql-tab-btn ${idx === 0 ? 'active' : ''}" onclick="switchSQLQuery(${idx})">${item.title}</button>
  `).join('');

  switchSQLQuery(0);
}

window.switchSQLQuery = function(index) {
  const q = portfolioData.sqlValidationQueries[index];
  const codeBox = document.getElementById('sql-code-box');
  const descBox = document.getElementById('sql-desc-box');
  const btns = document.querySelectorAll('.sql-tab-btn');

  btns.forEach((b, i) => b.classList.toggle('active', i === index));
  if (codeBox && q) codeBox.textContent = q.query;
  if (descBox && q) descBox.textContent = q.description;
};

/* 11. API Testing Showcase Render (Postman Style) */
function renderAPITesting() {
  const container = document.getElementById('api-testing-container');
  if (!container || !portfolioData.apiTestingCases) return;

  container.innerHTML = portfolioData.apiTestingCases.map(api => `
    <div class="api-card">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem;">
        <div style="display: flex; align-items: center; gap: 0.75rem;">
          <span class="api-method ${api.endpoint.startsWith('POST') ? 'method-post' : 'method-put'}">${api.endpoint.split(' ')[0]}</span>
          <span style="font-family: var(--font-mono); font-size: 0.85rem; color: var(--text-primary);">${api.endpoint.split(' ')[1]}</span>
        </div>
        <span class="badge" style="background: var(--status-pass-bg); color: var(--status-pass-text);">${api.statusLabel}</span>
      </div>

      <div style="margin-bottom: 1rem;">
        <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.35rem;">Request Payload (JSON)</div>
        <div class="sql-code-container">${JSON.stringify(api.requestPayload, null, 2)}</div>
      </div>

      <div style="margin-bottom: 1rem;">
        <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.35rem;">Response Payload & Assertion Output</div>
        <div class="sql-code-container">${JSON.stringify(api.responsePayload, null, 2)}</div>
      </div>

      <div style="background: var(--bg-secondary); padding: 0.85rem; border-radius: var(--radius-md); border: 1px solid var(--border-glow);">
        <div style="font-size: 0.75rem; font-weight: 700; color: var(--accent-cyan); margin-bottom: 0.35rem;"><i class="fa-solid fa-list-check"></i> QA Assertions</div>
        ${api.validations.map(v => `<div style="font-size: 0.8rem; color: var(--text-secondary);"><i class="fa-solid fa-check" style="color: var(--accent-cyan);"></i> ${v}</div>`).join('')}
      </div>
    </div>
  `).join('');
}

/* 12. Achievements Render */
function renderAchievements() {
  const container = document.getElementById('achievements-container');
  if (!container || !portfolioData.achievements) return;

  container.innerHTML = portfolioData.achievements.map(a => `
    <div class="achievement-card">
      <div class="achievement-number">${a.count}${a.suffix}</div>
      <div style="font-size: 0.95rem; font-weight: 600; color: var(--text-secondary);">${a.label}</div>
    </div>
  `).join('');
}

/* 13. Lightbox Modal */
function initLightbox() {
  const modal = document.createElement('div');
  modal.className = 'lightbox-modal';
  modal.id = 'lightbox-modal';
  modal.innerHTML = `
    <span class="lightbox-close" onclick="closeLightbox()">&times;</span>
    <img class="lightbox-img" id="lightbox-img" src="" alt="Fullscreen Lightbox">
  `;
  document.body.appendChild(modal);
}

window.openLightbox = function(src) {
  const modal = document.getElementById('lightbox-modal');
  const img = document.getElementById('lightbox-img');
  if (modal && img) {
    img.src = src;
    modal.classList.add('active');
  }
};

window.closeLightbox = function() {
  const modal = document.getElementById('lightbox-modal');
  if (modal) modal.classList.remove('active');
};

/* 14. Contact Form */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const alertBox = document.getElementById('form-alert');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (alertBox) {
        alertBox.style.display = 'block';
        alertBox.style.background = 'var(--status-pass-bg)';
        alertBox.style.color = 'var(--status-pass-text)';
        alertBox.innerHTML = '<i class="fa-solid fa-circle-check"></i> Thank you! Message sent successfully to Chandru K.';
        form.reset();
        setTimeout(() => alertBox.style.display = 'none', 5000);
      }
    });
  }
}
