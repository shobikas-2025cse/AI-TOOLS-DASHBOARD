/* ═══════════════════════════════════════════════════════════
   AuraAI Dashboard  —  app.js
═══════════════════════════════════════════════════════════ */

// ── Data ──────────────────────────────────────────────────────────────────────

const weeklyData = [
    { day: 'Mon', calls: 2400, color: '#c8b8ff' },
    { day: 'Tue', calls: 3100, color: '#a0c8ff' },
    { day: 'Wed', calls: 2800, color: '#ffb8d0' },
    { day: 'Thu', calls: 4200, color: '#b8f0d0' },
    { day: 'Fri', calls: 3800, color: '#ffe8a0' },
    { day: 'Sat', calls: 1900, color: '#ffc8a0' },
    { day: 'Sun', calls: 1400, color: '#b8f0f0' },
];

const tokenData = [
    { name: 'GPT-4',    pct: 45, color: '#9b6dff', bg: '#e8d5ff' },
    { name: 'Claude 3', pct: 30, color: '#4da6ff', bg: '#d0e8ff' },
    { name: 'DALL-E 3', pct: 15, color: '#ff6eb4', bg: '#ffd6e8' },
    { name: 'Whisper',  pct: 10, color: '#3ecf7e', bg: '#d4f5e2' },
];

const activityData = [
    { icon: '✍️', bg: '#e8d5ff', title: 'Blog post generated',     sub: 'GPT-4 · 1,240 tokens',   time: '2 min ago'  },
    { icon: '🖼️', bg: '#ffd6e8', title: 'Image created',           sub: 'DALL-E 3 · 1 image',     time: '8 min ago'  },
    { icon: '💬', bg: '#d0e8ff', title: 'Chat session completed',   sub: 'Claude 3 · 860 tokens',  time: '15 min ago' },
    { icon: '🔊', bg: '#d4f5e2', title: 'Audio transcribed',        sub: 'Whisper · 4 min audio',  time: '32 min ago' },
    { icon: '🌐', bg: '#fff3cc', title: 'Text translated',          sub: 'GPT-4 · EN → FR',        time: '1 hr ago'   },
    { icon: '💻', bg: '#ffe3cc', title: 'Code review completed',    sub: 'Claude 3 · 320 tokens',  time: '2 hr ago'   },
    { icon: '📊', bg: '#ccf5f5', title: 'Data analysis run',        sub: 'GPT-4 · 2,100 tokens',   time: '3 hr ago'   },
    { icon: '🔍', bg: '#e8d5ff', title: 'Semantic search indexed',  sub: 'Embeddings · 5,000 docs',time: '5 hr ago'   },
];

const toolsData = [
    {
        icon: '✍️', bg: '#e8d5ff', colorA: '#9b6dff', colorB: '#c8b8ff',
        name: 'Text Generation',    desc: 'Create blogs, emails, and marketing copy instantly with GPT-4.',
        uses: '8,420 uses', badge: 'active', badgeLabel: 'Active'
    },
    {
        icon: '🖼️', bg: '#ffd6e8', colorA: '#ff6eb4', colorB: '#ffb8d0',
        name: 'Image Creation',     desc: 'Generate stunning visuals from text prompts using DALL-E 3.',
        uses: '5,130 uses', badge: 'active', badgeLabel: 'Active'
    },
    {
        icon: '💬', bg: '#d0e8ff', colorA: '#4da6ff', colorB: '#a0c8ff',
        name: 'AI Chat',            desc: 'Conversational interface powered by Claude 3 Opus.',
        uses: '12,800 uses', badge: 'active', badgeLabel: 'Active'
    },
    {
        icon: '🔊', bg: '#d4f5e2', colorA: '#3ecf7e', colorB: '#90dbb0',
        name: 'Speech to Text',     desc: 'Transcribe audio with high accuracy via Whisper.',
        uses: '3,210 uses', badge: 'new', badgeLabel: 'New'
    },
    {
        icon: '💻', bg: '#ffe3cc', colorA: '#ff8c42', colorB: '#ffbe90',
        name: 'Code Assistant',     desc: 'Autocomplete, review, and debug code in 30+ languages.',
        uses: '7,660 uses', badge: 'active', badgeLabel: 'Active'
    },
    {
        icon: '🌐', bg: '#fff3cc', colorA: '#ffcc33', colorB: '#ffe080',
        name: 'Translator',         desc: 'Translate text across 100+ languages with context awareness.',
        uses: '4,590 uses', badge: 'active', badgeLabel: 'Active'
    },
    {
        icon: '🔍', bg: '#ccf5f5', colorA: '#26c6c6', colorB: '#80dede',
        name: 'Semantic Search',    desc: 'Vector-based search for documents, FAQs, and knowledge bases.',
        uses: '2,340 uses', badge: 'beta', badgeLabel: 'Beta'
    },
    {
        icon: '📊', bg: '#e8d5ff', colorA: '#9b6dff', colorB: '#c8b8ff',
        name: 'Data Analyst',       desc: 'Upload datasets and get AI-generated insights instantly.',
        uses: '1,780 uses', badge: 'beta', badgeLabel: 'Beta'
    },
];

const modelsData = [
    { icon: '🤖', bg: '#e8d5ff', name: 'GPT-4 Turbo',   type: 'Language',  status: 'online',  rpm: 2340, load: 72,  latency: '1.2s'  },
    { icon: '🧠', bg: '#d0e8ff', name: 'Claude 3 Opus', type: 'Language',  status: 'online',  rpm: 1820, load: 58,  latency: '1.8s'  },
    { icon: '🎨', bg: '#ffd6e8', name: 'DALL-E 3',      type: 'Image',     status: 'busy',    rpm:  340, load: 91,  latency: '4.2s'  },
    { icon: '🔊', bg: '#d4f5e2', name: 'Whisper v3',    type: 'Audio',     status: 'online',  rpm:  620, load: 44,  latency: '2.1s'  },
    { icon: '💡', bg: '#fff3cc', name: 'GPT-3.5 Turbo', type: 'Language',  status: 'online',  rpm: 5400, load: 33,  latency: '0.6s'  },
    { icon: '🌐', bg: '#ccf5f5', name: 'NLLB-200',      type: 'Translate', status: 'online',  rpm:  880, load: 27,  latency: '0.9s'  },
    { icon: '📐', bg: '#ffe3cc', name: 'Embeddings v3', type: 'Embedding', status: 'online',  rpm: 3100, load: 19,  latency: '0.3s'  },
    { icon: '🔬', bg: '#e8d5ff', name: 'Code Llama 70B',type: 'Code',      status: 'offline', rpm:    0, load:  0,  latency: '—'     },
];

const analyticsBreakdownData = [
    { name: 'AI Chat',       calls: 42000, pct: 30, color: '#4da6ff', bg: '#d0e8ff' },
    { name: 'Text Gen',      calls: 35000, pct: 25, color: '#9b6dff', bg: '#e8d5ff' },
    { name: 'Code Assist',   calls: 25000, pct: 18, color: '#ff8c42', bg: '#ffe3cc' },
    { name: 'Image Create',  calls: 18000, pct: 13, color: '#ff6eb4', bg: '#ffd6e8' },
    { name: 'Translator',    calls: 12000, pct:  9, color: '#ffcc33', bg: '#fff3cc' },
    { name: 'Others',        calls:  7000, pct:  5, color: '#26c6c6', bg: '#ccf5f5' },
];

const historyData = [
    { icon: '✍️', bg: '#e8d5ff', title: 'Email draft — Q3 report',      sub: 'GPT-4 · 980 tokens',    time: 'Today, 10:42 AM'  },
    { icon: '🖼️', bg: '#ffd6e8', title: 'Hero banner for landing page', sub: 'DALL-E 3 · 2 images',   time: 'Today, 09:15 AM'  },
    { icon: '💬', bg: '#d0e8ff', title: 'Customer support chat',         sub: 'Claude 3 · 640 tokens', time: 'Yesterday, 5:30 PM'},
    { icon: '💻', bg: '#ffe3cc', title: 'React component refactor',      sub: 'Claude 3 · 420 tokens', time: 'Yesterday, 2:10 PM'},
    { icon: '🔊', bg: '#d4f5e2', title: 'Podcast transcription',         sub: 'Whisper · 42 min audio',time: 'Mon, 11:00 AM'    },
    { icon: '🌐', bg: '#fff3cc', title: 'Product description — DE',      sub: 'GPT-4 · EN → DE',       time: 'Mon, 9:20 AM'     },
    { icon: '📊', bg: '#ccf5f5', title: 'Sales data analysis',           sub: 'GPT-4 · 3,200 tokens',  time: 'Sun, 4:45 PM'     },
    { icon: '🔍', bg: '#e8d5ff', title: 'FAQ search index rebuilt',      sub: 'Embeddings · 2,100 docs',time:'Sat, 8:00 AM'     },
];

const apiKeysData = [
    { name: 'Production Key', key: 'sk-••••••••••••wX9a', status: 'active',   created: 'Jan 12, 2025' },
    { name: 'Dev Key',        key: 'sk-••••••••••••mK3p', status: 'active',   created: 'Feb 01, 2025' },
    { name: 'Test Key',       key: 'sk-••••••••••••zQ7r', status: 'revoked',  created: 'Dec 20, 2024' },
];

// ── Page Config ───────────────────────────────────────────────────────────────

const pageConfig = {
    dashboard: { heading: 'Dashboard',  sub: 'Welcome back, Jane 👋'           },
    tools:     { heading: 'AI Tools',   sub: 'Browse and launch your tools'    },
    models:    { heading: 'Models',     sub: 'Live registry of deployed models'},
    analytics: { heading: 'Analytics',  sub: 'Usage metrics & cost tracking'   },
    history:   { heading: 'History',    sub: 'Your past requests & outputs'    },
    settings:  { heading: 'Settings',   sub: 'Manage account & preferences'    },
};

// ── Render: Bar Chart ─────────────────────────────────────────────────────────

function renderBarChart() {
    const container = document.getElementById('barChart');
    if (!container) return;
    const max = Math.max(...weeklyData.map(d => d.calls));
    container.innerHTML = weeklyData.map(d => {
        const heightPct = Math.round((d.calls / max) * 100);
        return `
            <div class="bar-col">
                <div class="bar-fill"
                     style="height:0%;background:${d.color};width:100%;"
                     data-target="${heightPct}">
                </div>
                <div class="bar-label">${d.day}</div>
            </div>`;
    }).join('');

    // Animate bars after paint
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            container.querySelectorAll('.bar-fill').forEach(bar => {
                bar.style.height = bar.dataset.target + '%';
            });
        });
    });
}

// ── Render: Token Breakdown ───────────────────────────────────────────────────

function renderTokenBreakdown() {
    const el = document.getElementById('tokenBreakdown');
    if (!el) return;
    el.innerHTML = tokenData.map(t => `
        <div class="token-row">
            <div class="token-dot" style="background:${t.color};"></div>
            <div class="token-name">${t.name}</div>
            <div class="token-bar-bg">
                <div class="token-bar-fill"
                     style="width:0%;background:${t.color};"
                     data-target="${t.pct}">
                </div>
            </div>
            <div class="token-pct">${t.pct}%</div>
        </div>
    `).join('');

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            el.querySelectorAll('.token-bar-fill').forEach(b => {
                b.style.width = b.dataset.target + '%';
            });
        });
    });
}

// ── Render: Activity List ─────────────────────────────────────────────────────

function renderActivityList(data, containerId) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = data.map(a => `
        <div class="activity-item">
            <div class="activity-dot" style="background:${a.bg};">${a.icon}</div>
            <div class="activity-info">
                <div class="activity-title">${a.title}</div>
                <div class="activity-sub">${a.sub}</div>
            </div>
            <div class="activity-time">${a.time}</div>
        </div>
    `).join('');
}

// ── Render: Tools Grid ────────────────────────────────────────────────────────

function renderToolsGrid() {
    const el = document.getElementById('toolsGrid');
    if (!el) return;
    el.innerHTML = toolsData.map(t => `
        <div class="tool-card"
             style="--card-color-a:${t.colorA};--card-color-b:${t.colorB};">
            <div class="tool-card-icon" style="background:${t.bg};">${t.icon}</div>
            <div class="tool-card-name">${t.name}</div>
            <div class="tool-card-desc">${t.desc}</div>
            <div class="tool-card-footer">
                <div class="tool-uses">${t.uses}</div>
                <div class="tool-badge ${t.badge}">${t.badgeLabel}</div>
            </div>
        </div>
    `).join('');
}

// ── Render: Model Table ───────────────────────────────────────────────────────

function renderModelTable() {
    const tbody = document.getElementById('modelTableBody');
    if (!tbody) return;

    const loadColor = load =>
        load >= 80 ? '#ff6eb4' : load >= 50 ? '#ffcc33' : '#3ecf7e';

    tbody.innerHTML = modelsData.map(m => `
        <tr>
            <td>
                <div class="model-name-cell">
                    <div class="model-avatar" style="background:${m.bg};">${m.icon}</div>
                    <div>
                        <div class="model-title">${m.name}</div>
                        <div class="model-type">${m.type}</div>
                    </div>
                </div>
            </td>
            <td><span class="status-pill ${m.status}">${capitalize(m.status)}</span></td>
            <td>${m.rpm > 0 ? m.rpm.toLocaleString() : '—'}</td>
            <td>
                <div class="progress-cell">
                    <div class="mini-bar-bg">
                        <div class="mini-bar-fill"
                             style="width:${m.load}%;background:${loadColor(m.load)};">
                        </div>
                    </div>
                    <div class="mini-bar-txt">${m.load}%</div>
                </div>
            </td>
            <td>${m.latency}</td>
        </tr>
    `).join('');
}

// ── Render: Analytics Breakdown ───────────────────────────────────────────────

function renderAnalyticsBreakdown() {
    const el = document.getElementById('analyticsBreakdown');
    if (!el) return;
    el.innerHTML = analyticsBreakdownData.map(a => `
        <div class="token-row" style="margin-bottom:1rem;">
            <div class="token-dot" style="background:${a.color};width:12px;height:12px;"></div>
            <div class="token-name" style="font-weight:600;">${a.name}</div>
            <div style="font-size:0.78rem;color:var(--text-light);width:60px;text-align:right;">
                ${(a.calls / 1000).toFixed(0)}K calls
            </div>
            <div class="token-bar-bg" style="flex:3;">
                <div class="token-bar-fill"
                     style="width:0%;background:${a.color};"
                     data-target="${a.pct}">
                </div>
            </div>
            <div class="token-pct">${a.pct}%</div>
        </div>
    `).join('');

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            el.querySelectorAll('.token-bar-fill').forEach(b => {
                b.style.width = b.dataset.target + '%';
            });
        });
    });
}

// ── Render: Settings ─────────────────────────────────────────────────────────

function renderSettings() {
    const profileEl = document.getElementById('profileCard');
    if (profileEl) {
        profileEl.innerHTML = `
            <div style="display:flex;flex-direction:column;gap:1.1rem;">
                ${settingRow('Full Name',   'Jane Doe')}
                ${settingRow('Email',       'jane.doe@aura.ai')}
                ${settingRow('Plan',        'Pro Plan ✦')}
                ${settingRow('Timezone',    'UTC-05:00 (EST)')}
                ${settingRow('Member Since','January 2024')}
            </div>
            <button onclick="alert('Profile saved!')"
                    style="margin-top:1.5rem;padding:0.7rem 1.6rem;
                           background:linear-gradient(135deg,#9b6dff,#c8b8ff);
                           color:white;border:none;border-radius:30px;
                           font-weight:600;cursor:pointer;font-size:0.85rem;
                           font-family:'Inter',sans-serif;">
                Save Changes
            </button>`;
    }

    const keysEl = document.getElementById('apiKeysCard');
    if (keysEl) {
        keysEl.innerHTML = apiKeysData.map(k => `
            <div style="display:flex;align-items:center;justify-content:space-between;
                        padding:0.85rem 0;border-bottom:1px solid var(--border);">
                <div>
                    <div style="font-size:0.85rem;font-weight:600;color:var(--text-dark);">
                        ${k.name}
                    </div>
                    <div style="font-size:0.72rem;color:var(--text-light);
                                font-family:'Courier New',monospace;margin-top:0.2rem;">
                        ${k.key}
                    </div>
                    <div style="font-size:0.7rem;color:var(--text-light);margin-top:0.15rem;">
                        Created ${k.created}
                    </div>
                </div>
                <span class="status-pill ${k.status === 'active' ? 'online' : 'offline'}">
                    ${capitalize(k.status)}
                </span>
            </div>
        `).join('');
    }
}

function settingRow(label, value) {
    return `
        <div>
            <div style="font-size:0.7rem;font-weight:700;text-transform:uppercase;
                        letter-spacing:0.8px;color:var(--text-light);margin-bottom:0.3rem;">
                ${label}
            </div>
            <div style="font-size:0.9rem;font-weight:500;color:var(--text-dark);">
                ${value}
            </div>
        </div>`;
}

// ── Animated Counters ─────────────────────────────────────────────────────────

function animateCounters() {
    document.querySelectorAll('.stat-value[data-count]').forEach(el => {
        const target   = parseFloat(el.dataset.count);
        const suffix   = el.dataset.suffix   || '';
        const divisor  = parseFloat(el.dataset.divisor)  || 1;
        const isFloat  = el.dataset.float === 'true';
        const duration = 1400;
        const start    = performance.now();

        function step(now) {
            const progress = Math.min((now - start) / duration, 1);
            const ease     = 1 - Math.pow(1 - progress, 3);
            const current  = (target / divisor) * ease;
            el.textContent = isFloat
                ? current.toFixed(1) + suffix
                : Math.round(current).toLocaleString() + suffix;
            if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
    });
}

// ── Navigation ────────────────────────────────────────────────────────────────

function switchPage(page) {
    // Hide all pages
    document.querySelectorAll('.page-view').forEach(p => p.classList.remove('active'));

    // Show target page
    const target = document.getElementById('page-' + page);
    if (target) target.classList.add('active');

    // Update nav highlight
    document.querySelectorAll('.nav-item').forEach(n => {
        n.classList.toggle('active', n.dataset.page === page);
    });

    // Update heading
    const cfg = pageConfig[page] || { heading: page, sub: '' };
    document.getElementById('pageHeading').textContent    = cfg.heading;
    document.getElementById('pageSubheading').textContent = cfg.sub;

    // Render page-specific content
    switch (page) {
        case 'dashboard':
            renderBarChart();
            renderTokenBreakdown();
            renderActivityList(activityData, 'activityList');
            animateCounters();
            break;
        case 'tools':     renderToolsGrid();            break;
        case 'models':    renderModelTable();           break;
        case 'analytics': renderAnalyticsBreakdown();   break;
        case 'history':   renderActivityList(historyData, 'historyList'); break;
        case 'settings':  renderSettings();             break;
    }

    // Close sidebar on mobile
    closeSidebar();
}

// ── Sidebar Toggle (mobile) ───────────────────────────────────────────────────

function openSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebarOverlay').classList.add('open');
}

function closeSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('open');
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// ── Boot ──────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {

    // Nav item clicks
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => switchPage(item.dataset.page));
    });

    // Hamburger
    document.getElementById('hamburgerBtn')
        .addEventListener('click', openSidebar);

    // Overlay click closes sidebar
    document.getElementById('sidebarOverlay')
        .addEventListener('click', closeSidebar);

    // Initial render
    switchPage('dashboard');
});