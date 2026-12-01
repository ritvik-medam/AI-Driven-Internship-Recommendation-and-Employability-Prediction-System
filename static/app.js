// ==========================================================================
// CUSTOM GLASSMORPHIC TOAST NOTIFICATION SYSTEM & ALERT OVERRIDE
// ==========================================================================
(function () {
    let container = null;

    function ensureContainer() {
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container';
            document.body.appendChild(container);
        }
    }

    window.showToast = function (message, type = 'info') {
        ensureContainer();
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;

        let iconClass = 'fa-info-circle';
        if (type === 'success') iconClass = 'fa-check-circle';
        else if (type === 'error') iconClass = 'fa-exclamation-circle';
        else if (type === 'warning') iconClass = 'fa-triangle-exclamation';

        toast.innerHTML = `
            <i class="fas ${iconClass} toast-icon" style="color: var(--accent-${type === 'info' ? 'blue' : type === 'success' ? 'green' : type === 'error' ? 'red' : 'yellow'});"></i>
            <div class="toast-message">${message}</div>
            <button class="toast-close" onclick="this.parentElement.remove()"><i class="fas fa-xmark"></i></button>
        `;

        container.appendChild(toast);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (toast.parentElement) {
                toast.classList.add('fading');
                setTimeout(() => toast.remove(), 300);
            }
        }, 5000);
    };

    // Override default window.alert with custom glassmorphic toast
    window.alert = function (message) {
        let type = 'info';
        const msgLower = String(message).toLowerCase();
        if (msgLower.includes('success') || msgLower.includes('complete') || msgLower.includes('sync') || msgLower.includes('verified') || msgLower.includes('added') || msgLower.includes('created')) {
            type = 'success';
        } else if (msgLower.includes('fail') || msgLower.includes('error') || msgLower.includes('cannot') || msgLower.includes('could not') || msgLower.includes('invalid') || msgLower.includes('please check')) {
            type = 'error';
        } else if (msgLower.includes('please') || msgLower.includes('select') || msgLower.includes('warn') || msgLower.includes('select a target')) {
            type = 'warning';
        }
        window.showToast(message, type);
    };
})();

document.addEventListener('DOMContentLoaded', () => {
    // ----------------- Authentication Elements -----------------
    const authContainer = document.getElementById('auth-container');
    const appContainer = document.getElementById('app-container');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const tabLoginBtn = document.getElementById('tab-login-btn');
    const tabSignupBtn = document.getElementById('tab-signup-btn');
    const logoutBtn = document.getElementById('logout-btn');

    // Session headers
    const sessionUsername = document.getElementById('session-username');
    const sessionUserrole = document.getElementById('session-userrole');

    // Portals navigation menus
    const studentMenu = document.getElementById('student-menu');
    const recruiterMenu = document.getElementById('recruiter-menu');
    const universityMenu = document.getElementById('university-menu');

    // Core Left Nav tabs
    const menuButtons = document.querySelectorAll('.menu-btn');
    const panels = document.querySelectorAll('.dashboard-panel');

    // ----------------- Student Profile & Upload Elements -----------------
    const uploadZone = document.getElementById('upload-zone');
    const resumeInput = document.getElementById('resume-input');
    const fileLabel = document.getElementById('file-label');
    const uploadLoader = document.getElementById('upload-loader');

    const profilePlaceholder = document.getElementById('profile-placeholder');
    const critiqueReportCard = document.getElementById('critique-report-card');
    const profileDetailedContainer = document.getElementById('profile-detailed-container');
    const profileDetailsRow = document.getElementById('profile-details-row');
    const placementsTableContainer = document.getElementById('placements-table-container');
    const miniReadinessSec = document.getElementById('mini-readiness-sec');

    // Document & Resume Persistence Elements
    const activeResumeBanner = document.getElementById('active-resume-banner');
    const activeResumeName = document.getElementById('active-resume-name');
    const btnDownloadActiveResume = document.getElementById('btn-download-active-resume');
    const resumeHistorySection = document.getElementById('resume-history-section');
    const btnToggleResumeHistory = document.getElementById('btn-toggle-resume-history');
    const resumeHistoryCount = document.getElementById('resume-history-count');
    const resumeHistoryList = document.getElementById('resume-history-list');
    const resumeHistoryChevron = document.getElementById('resume-history-chevron');

    if (btnToggleResumeHistory) {
        btnToggleResumeHistory.addEventListener('click', () => {
            const isHidden = !resumeHistoryList.style.display || resumeHistoryList.style.display === 'none';
            resumeHistoryList.style.display = isHidden ? 'flex' : 'none';
            if (resumeHistoryChevron) {
                resumeHistoryChevron.className = isHidden ? 'fas fa-chevron-up' : 'fas fa-chevron-down';
            }
        });
    }

    // ----------------- Resume Builder Elements -----------------
    const resumeBuilderForm = document.getElementById('resume-builder-form');
    const exportResumePdfBtn = document.getElementById('export-resume-pdf-btn');

    // Live preview binding targets
    const previewName = document.getElementById('preview-name');
    const previewEmail = document.getElementById('preview-email');
    const previewCgpa = document.getElementById('preview-cgpa');
    const previewSkills = document.getElementById('preview-skills');
    const previewExperience = document.getElementById('preview-experience');
    const previewProj1Title = document.getElementById('preview-proj1-title');
    const previewProj1Desc = document.getElementById('preview-proj1-desc');
    const previewProj2Title = document.getElementById('preview-proj2-title');
    const previewProj2Desc = document.getElementById('preview-proj2-desc');
    const previewCertifications = document.getElementById('preview-certifications');

    // ----------------- Mock Interview Elements -----------------
    const startInterviewBtn = document.getElementById('start-interview-btn');
    const roleSelect = document.getElementById('interview-role-select');
    const terminalBody = document.getElementById('terminal-body');
    const terminalInput = document.getElementById('terminal-input-el');
    const terminalSubmitBtn = document.getElementById('terminal-submit-btn');
    const terminalPromptStr = document.getElementById('terminal-prompt-str');

    // Audio toggles
    const micBtn = document.getElementById('mic-btn');
    const speakerBtn = document.getElementById('speaker-btn');
    const replayBtn = document.getElementById('replay-btn');

    // ----------------- Recruiter Modal & Scorecards -----------------
    const transcriptModal = document.getElementById('transcript-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalDownloadReportBtn = document.getElementById('modal-download-report-btn');

    // Active session details
    let currentUserSession = null;
    let activeInterviewTranscriptData = null;

    // Charts
    let readinessChart = null;
    let forecastingChart = null;
    let skillRadarChart = null;
    let interviewTrendChart = null;
    let peerRadarChart = null;
    let marketSectorsChart = null;
    let marketSalaryChart = null;
    let candidateCompareChart = null;
    let candidateCompareBarChart = null;
    let xaiAttributionChart = null;
    let xaiGlobalRadarChart = null;

    function getChartThemeColors() {
        const isLight = document.body.classList.contains('theme-light');
        return {
            isLight: isLight,
            textColor: isLight ? '#0f172a' : '#d0d8e5',
            subtextColor: isLight ? '#475569' : '#94a3b8',
            gridColor: isLight ? 'rgba(0, 0, 0, 0.12)' : 'rgba(255, 255, 255, 0.08)',
            angleLineColor: isLight ? 'rgba(0, 0, 0, 0.15)' : 'rgba(255, 255, 255, 0.08)',
            cyanBorder: isLight ? '#0284c7' : 'rgba(0, 242, 254, 1)',
            cyanBg: isLight ? 'rgba(2, 132, 199, 0.22)' : 'rgba(0, 242, 254, 0.15)',
            purpleBorder: isLight ? '#7c3aed' : 'rgba(155, 81, 224, 1)',
            purpleBg: isLight ? 'rgba(124, 58, 237, 0.18)' : 'rgba(155, 81, 224, 0.12)',
            greenBorder: isLight ? '#059669' : 'rgba(0, 245, 160, 1)',
            greenBg: isLight ? 'rgba(5, 150, 105, 0.22)' : 'rgba(0, 245, 160, 0.15)'
        };
    }

    function updateAllChartsTheme() {
        const colors = getChartThemeColors();
        const allCharts = [
            skillRadarChart,
            peerRadarChart,
            readinessChart,
            forecastingChart,
            interviewTrendChart,
            marketSectorsChart,
            marketSalaryChart,
            candidateCompareChart,
            candidateCompareBarChart,
            xaiAttributionChart,
            xaiGlobalRadarChart
        ];

        allCharts.forEach(chart => {
            if (!chart) return;

            // Update Scales
            if (chart.options && chart.options.scales) {
                if (chart.options.scales.r) {
                    const r = chart.options.scales.r;
                    if (!r.grid) r.grid = {};
                    r.grid.color = colors.gridColor;
                    if (!r.angleLines) r.angleLines = {};
                    r.angleLines.color = colors.angleLineColor;
                    if (!r.pointLabels) r.pointLabels = {};
                    r.pointLabels.color = colors.textColor;
                    if (r.ticks) r.ticks.backdropColor = 'transparent';
                }
                if (chart.options.scales.x) {
                    const x = chart.options.scales.x;
                    if (!x.ticks) x.ticks = {};
                    x.ticks.color = colors.textColor;
                    if (x.grid && x.grid.display !== false) {
                        x.grid.color = colors.gridColor;
                    }
                }
                if (chart.options.scales.y) {
                    const y = chart.options.scales.y;
                    if (!y.ticks) y.ticks = {};
                    y.ticks.color = colors.textColor;
                    if (!y.grid) y.grid = {};
                    y.grid.color = colors.gridColor;
                }
            }

            // Update Legend
            if (chart.options && chart.options.plugins && chart.options.plugins.legend) {
                if (!chart.options.plugins.legend.labels) chart.options.plugins.legend.labels = {};
                chart.options.plugins.legend.labels.color = colors.textColor;
            }

            // Update radar chart dataset colors
            if (chart === skillRadarChart && chart.data && chart.data.datasets.length >= 2) {
                chart.data.datasets[0].borderColor = colors.greenBorder;
                chart.data.datasets[0].backgroundColor = colors.greenBg;
                chart.data.datasets[0].pointBackgroundColor = colors.greenBorder;
                chart.data.datasets[1].borderColor = colors.purpleBorder;
                chart.data.datasets[1].backgroundColor = colors.purpleBg;
                chart.data.datasets[1].pointBackgroundColor = colors.purpleBorder;
            }
            if (chart === peerRadarChart && chart.data && chart.data.datasets.length >= 2) {
                chart.data.datasets[0].borderColor = colors.cyanBorder;
                chart.data.datasets[0].backgroundColor = colors.cyanBg;
                chart.data.datasets[0].pointBackgroundColor = colors.cyanBorder;
                chart.data.datasets[1].borderColor = colors.purpleBorder;
                chart.data.datasets[1].backgroundColor = colors.purpleBg;
                chart.data.datasets[1].pointBackgroundColor = colors.purpleBorder;
            }

            chart.update();
        });
    }

    // Interview States
    let isInterviewRunning = false;
    let interviewRole = "";
    let currentQuestionIndex = 0;
    let currentQuestionText = "";
    let isWaitingForNext = false;
    let nextQuestionText = "";
    let isInterviewFinished = false;

    // Audio configs
    let isVoiceOutputEnabled = true;
    let recognition = null;
    let isRecordingInput = false;

    // =========================================================================
    // 1. TACTILE AUDIO SYNTHESIZER (Web Audio API - Pure Client Side)
    // =========================================================================
    let audioCtx = null;
    let soundFXEnabled = localStorage.getItem('placement_sound_fx') !== 'false';

    function getAudioContext() {
        if (!audioCtx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) {
                audioCtx = new AudioContext();
            }
        }
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
        return audioCtx;
    }

    function playClickSound() {
        if (!soundFXEnabled) return;
        try {
            const ctx = getAudioContext();
            if (!ctx) return;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(750, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(250, ctx.currentTime + 0.04);
            gain.gain.setValueAtTime(0.08, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.04);
        } catch (e) { }
    }

    function playSuccessChime() {
        if (!soundFXEnabled) return;
        try {
            const ctx = getAudioContext();
            if (!ctx) return;
            const chords = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 arpeggio
            chords.forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'triangle';
                const startTime = ctx.currentTime + idx * 0.08;
                osc.frequency.setValueAtTime(freq, startTime);
                gain.gain.setValueAtTime(0.12, startTime);
                gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(startTime);
                osc.stop(startTime + 0.35);
            });
        } catch (e) { }
    }

    function playBoostSound() {
        if (!soundFXEnabled) return;
        try {
            const ctx = getAudioContext();
            if (!ctx) return;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(320, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(980, ctx.currentTime + 0.16);
            gain.gain.setValueAtTime(0.12, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.18);
        } catch (e) { }
    }

    const soundToggleBtn = document.getElementById('sound-fx-toggle-btn');
    if (soundToggleBtn) {
        soundToggleBtn.innerHTML = soundFXEnabled ? '<i class="fas fa-volume-high"></i>' : '<i class="fas fa-volume-xmark" style="color: var(--accent-red);"></i>';
        soundToggleBtn.title = soundFXEnabled ? 'Sound Effects Enabled (Click to Mute)' : 'Sound Effects Muted (Click to Enable)';
        soundToggleBtn.addEventListener('click', () => {
            soundFXEnabled = !soundFXEnabled;
            localStorage.setItem('placement_sound_fx', soundFXEnabled);
            soundToggleBtn.innerHTML = soundFXEnabled ? '<i class="fas fa-volume-high"></i>' : '<i class="fas fa-volume-xmark" style="color: var(--accent-red);"></i>';
            soundToggleBtn.title = soundFXEnabled ? 'Sound Effects Enabled (Click to Mute)' : 'Sound Effects Muted (Click to Enable)';
            if (soundFXEnabled) playSuccessChime();
            showToast(soundFXEnabled ? 'Audio feedback enabled' : 'Audio feedback muted', 'info');
        });
    }

    // =========================================================================
    // 2. CELEBRATORY CONFETTI ENGINE (Vanilla Canvas Particles)
    // =========================================================================
    function triggerConfetti() {
        const canvas = document.getElementById('confetti-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        canvas.style.display = 'block';

        const particles = [];
        const colors = ['#00f2fe', '#4facfe', '#00f5a0', '#9b51e0', '#f59e0b', '#ec4899', '#38bdf8'];
        const count = 75;

        for (let i = 0; i < count; i++) {
            particles.push({
                x: canvas.width / 2 + (Math.random() - 0.5) * 200,
                y: canvas.height * 0.45,
                vx: (Math.random() - 0.5) * 16,
                vy: -Math.random() * 14 - 6,
                size: Math.random() * 8 + 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360,
                rotSpeed: (Math.random() - 0.5) * 12,
                gravity: 0.35,
                alpha: 1,
                decay: Math.random() * 0.015 + 0.01
            });
        }

        let animationId;
        function renderParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            let alive = 0;
            particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
                p.vy += p.gravity;
                p.vx *= 0.98;
                p.rotation += p.rotSpeed;
                p.alpha -= p.decay;

                if (p.alpha > 0) {
                    alive++;
                    ctx.save();
                    ctx.translate(p.x, p.y);
                    ctx.rotate((p.rotation * Math.PI) / 180);
                    ctx.globalAlpha = Math.max(0, p.alpha);
                    ctx.fillStyle = p.color;
                    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
                    ctx.restore();
                }
            });

            if (alive > 0) {
                animationId = requestAnimationFrame(renderParticles);
            } else {
                cancelAnimationFrame(animationId);
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                canvas.style.display = 'none';
            }
        }
        renderParticles();
    }

    // =========================================================================
    // 3. SMOOTH NUMERIC COUNTER ANIMATOR
    // =========================================================================
    function animateCounter(element, target, duration = 800, suffix = '') {
        if (!element) return;
        const start = parseInt(element.textContent) || 0;
        const startTime = performance.now();
        function update(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3); // Ease out cubic
            const current = Math.round(start + (target - start) * ease);
            element.textContent = `${current}${suffix}`;
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = `${target}${suffix}`;
            }
        }
        requestAnimationFrame(update);
    }

    // =========================================================================
    // 4. INTERNSHIPS, WHAT-IF SIMULATOR & FILTERING STATE
    // =========================================================================
    let currentRecommendationsData = [];
    let currentBaseScore = 0;
    let currentStudentSkills = [];
    let simulatedActiveSkills = new Set();
    let savedInternshipIds = new Set(JSON.parse(localStorage.getItem('placement_saved_internships') || '[]'));
    let activeCategoryFilter = 'all';
    let currentSearchTerm = '';
    let currentSortOrder = 'match_desc';
    let latestStudentAnalysis = null;

    const SIMULATION_SKILL_POOL = [
        { name: 'Docker & Containers', skillKey: 'docker', boost: 6, icon: 'fa-cube' },
        { name: 'AWS Cloud Architecture', skillKey: 'aws', boost: 8, icon: 'fa-cloud' },
        { name: 'Kubernetes Orchestration', skillKey: 'kubernetes', boost: 7, icon: 'fa-dharmachakra' },
        { name: 'PyTorch Deep Learning', skillKey: 'pytorch', boost: 8, icon: 'fa-brain' },
        { name: 'System Design & Scalability', skillKey: 'system design', boost: 7, icon: 'fa-diagram-project' },
        { name: 'React / Next.js', skillKey: 'react', boost: 6, icon: 'fa-code' },
        { name: 'CI/CD & GitOps', skillKey: 'ci/cd', boost: 5, icon: 'fa-gears' },
        { name: 'FastAPI Microservices', skillKey: 'fastapi', boost: 6, icon: 'fa-bolt' },
        { name: 'PostgreSQL Performance', skillKey: 'postgresql', boost: 5, icon: 'fa-database' },
        { name: 'TypeScript', skillKey: 'typescript', boost: 5, icon: 'fa-file-code' }
    ];

    function initWhatIfSimulator(studentSkills) {
        const chipsContainer = document.getElementById('sim-chips-container');
        if (!chipsContainer) return;
        chipsContainer.innerHTML = '';
        simulatedActiveSkills.clear();

        const lowerStudentSkills = (studentSkills || []).map(s => s.toLowerCase());

        // Filter out skills the student already possesses
        const availablePool = SIMULATION_SKILL_POOL.filter(item =>
            !lowerStudentSkills.some(sk => sk.includes(item.skillKey) || item.skillKey.includes(sk))
        );

        availablePool.forEach(item => {
            const chip = document.createElement('div');
            chip.className = 'skill-sim-chip';
            chip.dataset.skill = item.skillKey;
            chip.dataset.boost = item.boost;
            chip.innerHTML = `
                <i class="fas ${item.icon}"></i>
                <span>${item.name}</span>
                <span class="boost-tag">+${item.boost}%</span>
            `;

            chip.addEventListener('click', () => {
                const isActive = chip.classList.toggle('active');
                if (isActive) {
                    simulatedActiveSkills.add(item.skillKey);
                    playBoostSound();
                } else {
                    simulatedActiveSkills.delete(item.skillKey);
                    playClickSound();
                }

                updateSimulationState(true);
            });

            chipsContainer.appendChild(chip);
        });

        updateSimulationState(false);
    }

    function updateSimulationState(playSound = true) {
        let totalBoost = 0;
        document.querySelectorAll('.skill-sim-chip.active').forEach(chip => {
            totalBoost += parseInt(chip.dataset.boost) || 0;
        });

        const badge = document.getElementById('simulated-boost-badge');
        const pointsVal = document.getElementById('boost-points-val');
        const unlockedMsg = document.getElementById('sim-unlocked-message');
        const unlockedText = document.getElementById('sim-unlocked-text');

        const boostedScore = Math.min(99, currentBaseScore + totalBoost);
        const progressCircle = document.querySelector('.gauge-progress');
        if (progressCircle) {
            progressCircle.style.strokeDashoffset = 440 - (boostedScore / 100) * 440;
        }

        animateCounter(document.getElementById('gauge-score-value'), boostedScore, 300, '%');

        if (totalBoost > 0) {
            if (badge) badge.style.display = 'inline-flex';
            if (pointsVal) pointsVal.textContent = totalBoost;

            if (boostedScore >= 80 && currentBaseScore < 80 && playSound) {
                triggerConfetti();
                playSuccessChime();
            }

            // Calculate how many opportunities got boosted
            let boostedCount = 0;
            currentRecommendationsData.forEach(rec => {
                const reqSkills = rec.required_skills.split(',').map(s => s.trim().toLowerCase());
                const simMatches = reqSkills.filter(sk => [...simulatedActiveSkills].some(sim => sk.includes(sim) || sim.includes(sk)));
                if (simMatches.length > 0) boostedCount++;
            });

            if (unlockedMsg && unlockedText) {
                unlockedMsg.style.display = 'block';
                unlockedText.innerHTML = `Simulation active: <strong>+${totalBoost}%</strong> readiness surge unlocked higher match tiers across <strong>${boostedCount}</strong> target internships below!`;
            }
        } else {
            if (badge) badge.style.display = 'none';
            if (unlockedMsg) unlockedMsg.style.display = 'none';
        }

        renderFilteredInternships();
    }

    const resetSimBtn = document.getElementById('btn-reset-simulator');
    if (resetSimBtn) {
        resetSimBtn.addEventListener('click', () => {
            playClickSound();
            document.querySelectorAll('.skill-sim-chip.active').forEach(chip => chip.classList.remove('active'));
            simulatedActiveSkills.clear();
            updateSimulationState(false);
            showToast('Simulation reset to baseline score', 'info');
        });
    }

    function renderFilteredInternships() {
        const recomTableBody = document.querySelector('#recommendation-table tbody');
        if (!recomTableBody) return;

        // Clone and compute effective match scores
        let processed = currentRecommendationsData.map(rec => {
            const reqSkills = rec.required_skills.split(',').map(s => s.trim());
            let matchedBaseCount = 0;
            let matchedSimCount = 0;

            const skillsAnalysis = reqSkills.map(sk => {
                const sClean = sk.toLowerCase();
                const matchedBase = currentStudentSkills.some(s => s === sClean || s.includes(sClean) || sClean.includes(s));
                const matchedSim = !matchedBase && [...simulatedActiveSkills].some(s => s === sClean || s.includes(sClean) || sClean.includes(s));

                if (matchedBase) matchedBaseCount++;
                if (matchedSim) matchedSimCount++;

                return {
                    name: sk,
                    status: matchedBase ? 'matched' : (matchedSim ? 'simulated' : 'missing')
                };
            });

            let effectiveScore = rec.match_score;
            let isBoosted = false;
            if (matchedSimCount > 0 && reqSkills.length > 0) {
                const simBoost = Math.round((matchedSimCount / reqSkills.length) * 22);
                effectiveScore = Math.min(99, rec.match_score + simBoost);
                isBoosted = true;
            }

            // Extract numeric stipend for sorting
            const stipendDigits = parseInt(rec.stipend.replace(/[^0-9]/g, '')) || 0;

            return {
                ...rec,
                effectiveScore,
                isBoosted,
                skillsAnalysis,
                stipendValue: stipendDigits
            };
        });

        // 1. Text Search Filter
        if (currentSearchTerm.trim() !== '') {
            const term = currentSearchTerm.toLowerCase();
            processed = processed.filter(item =>
                item.title.toLowerCase().includes(term) ||
                item.company.toLowerCase().includes(term) ||
                item.required_skills.toLowerCase().includes(term) ||
                item.location.toLowerCase().includes(term)
            );
        }

        // 2. Category Filter
        if (activeCategoryFilter === 'remote') {
            processed = processed.filter(item => item.location.toLowerCase().includes('remote'));
        } else if (activeCategoryFilter === 'high-stipend') {
            processed = processed.filter(item => item.stipendValue >= 25000 || /3[0-9]k|4[0-9]k|5[0-9]k|6[0-9]k|7[0-9]k|8[0-9]k|9[0-9]k/i.test(item.stipend));
        } else if (activeCategoryFilter === 'ai-ml') {
            processed = processed.filter(item => /ai|ml|machine learning|data|nlp|vision|python/i.test(item.title + ' ' + item.required_skills));
        } else if (activeCategoryFilter === 'software') {
            processed = processed.filter(item => /software|developer|frontend|backend|full stack|web|react|node|cloud/i.test(item.title + ' ' + item.required_skills));
        } else if (activeCategoryFilter === 'saved') {
            processed = processed.filter(item => savedInternshipIds.has(item.id));
        }

        // 3. Sorting
        if (currentSortOrder === 'match_desc') {
            processed.sort((a, b) => b.effectiveScore - a.effectiveScore);
        } else if (currentSortOrder === 'stipend_desc') {
            processed.sort((a, b) => b.stipendValue - a.stipendValue);
        } else if (currentSortOrder === 'company_asc') {
            processed.sort((a, b) => a.company.localeCompare(b.company));
        }

        // Update counts in UI
        const countBadge = document.getElementById('table-matches-count-badge');
        if (countBadge) countBadge.textContent = `Showing ${processed.length} of ${currentRecommendationsData.length} Opportunities`;
        const pillAll = document.getElementById('pill-count-all');
        if (pillAll) pillAll.textContent = currentRecommendationsData.length;
        const savedCount = document.getElementById('saved-bookmarks-count');
        if (savedCount) savedCount.textContent = savedInternshipIds.size;

        recomTableBody.innerHTML = '';

        if (processed.length === 0) {
            recomTableBody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 2.5rem; color: var(--text-secondary);">
                        <i class="fas fa-filter-circle-xmark" style="font-size: 1.8rem; margin-bottom: 0.5rem; display: block; opacity: 0.5;"></i>
                        No internships matched your current filter criteria.
                        <div style="margin-top: 0.5rem;">
                            <button id="btn-clear-filters" class="btn-secondary" style="font-size: 0.75rem; padding: 0.35rem 0.75rem;">Clear All Filters</button>
                        </div>
                    </td>
                </tr>
            `;
            const clearBtn = document.getElementById('btn-clear-filters');
            if (clearBtn) {
                clearBtn.addEventListener('click', () => {
                    const searchInput = document.getElementById('internship-search-input');
                    if (searchInput) searchInput.value = '';
                    currentSearchTerm = '';
                    activeCategoryFilter = 'all';
                    document.querySelectorAll('#internship-category-pills .filter-pill').forEach(p => {
                        p.classList.toggle('active', p.dataset.category === 'all');
                    });
                    renderFilteredInternships();
                });
            }
            return;
        }

        processed.forEach(rec => {
            const tr = document.createElement('tr');
            let skillsHTML = '';
            rec.skillsAnalysis.forEach(sk => {
                let cls = 'skill-tag missing';
                let icon = 'fa-triangle-exclamation';
                if (sk.status === 'matched') {
                    cls = 'skill-tag matched';
                    icon = 'fa-check';
                } else if (sk.status === 'simulated') {
                    cls = 'skill-tag simulated';
                    icon = 'fa-wand-magic-sparkles';
                }
                skillsHTML += `<span class="${cls}"><i class="fas ${icon}"></i> ${sk.name}</span> `;
            });

            const isSaved = savedInternshipIds.has(rec.id);
            const scoreBadgeHTML = rec.isBoosted
                ? `<span class="score-badge boosted" title="Boosted by What-If Simulator!"><i class="fas fa-bolt"></i> ${rec.effectiveScore}%</span>`
                : `<span class="score-badge">${rec.effectiveScore}%</span>`;

            tr.innerHTML = `
                <td style="font-weight: 600;">
                    <div style="font-size: 0.95rem; color: #fff; display: flex; align-items: center; gap: 0.4rem;">
                        ${rec.title}
                    </div>
                    <div style="font-size: 0.8rem; color: var(--text-secondary); display: flex; align-items: center; gap: 0.35rem; margin-top: 0.15rem;">
                        <i class="fas fa-building" style="font-size: 0.75rem;"></i> ${rec.company}
                    </div>
                </td>
                <td>${scoreBadgeHTML}</td>
                <td><div style="display: flex; flex-wrap: wrap; gap: 0.25rem;">${skillsHTML}</div></td>
                <td>
                    <div style="font-size: 0.8rem; color: #fff;"><i class="fas fa-map-marker-alt" style="color: var(--accent-blue);"></i> ${rec.location}</div>
                    <div style="font-size: 0.75rem; color: var(--accent-green); margin-top: 0.15rem;"><i class="fas fa-wallet"></i> ${rec.stipend}</div>
                </td>
                <td>
                    <div style="display: flex; align-items: center; gap: 0.4rem;">
                        <button class="btn-bookmark ${isSaved ? 'saved' : ''}" data-id="${rec.id}" title="${isSaved ? 'Remove from Saved' : 'Save Internship'}">
                            <i class="${isSaved ? 'fas' : 'far'} fa-star"></i>
                        </button>
                        <button class="btn-primary apply-btn" data-id="${rec.id}" data-score="${rec.effectiveScore}">
                            <i class="fas fa-paper-plane"></i> Apply
                        </button>
                    </div>
                </td>
            `;

            recomTableBody.appendChild(tr);
        });

        // Wire Bookmark buttons
        recomTableBody.querySelectorAll('.btn-bookmark').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                if (savedInternshipIds.has(id)) {
                    savedInternshipIds.delete(id);
                    btn.classList.remove('saved');
                    btn.querySelector('i').className = 'far fa-star';
                    showToast('Removed from saved internships', 'info');
                } else {
                    savedInternshipIds.add(id);
                    btn.classList.add('saved');
                    btn.querySelector('i').className = 'fas fa-star';
                    showToast('Saved to your bookmarks!', 'success');
                }
                playClickSound();
                localStorage.setItem('placement_saved_internships', JSON.stringify([...savedInternshipIds]));
                const savedBadge = document.getElementById('saved-bookmarks-count');
                if (savedBadge) savedBadge.textContent = savedInternshipIds.size;
                if (activeCategoryFilter === 'saved') {
                    renderFilteredInternships();
                }
            });
        });

        // Wire Apply buttons
        recomTableBody.querySelectorAll('.apply-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                applyForInternship(btn, btn.dataset.id, btn.dataset.score);
            });
        });
    }

    // Toolbar Input Listeners
    const searchInput = document.getElementById('internship-search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearchTerm = e.target.value;
            renderFilteredInternships();
        });
    }

    const sortSelect = document.getElementById('internship-sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSortOrder = e.target.value;
            playClickSound();
            renderFilteredInternships();
        });
    }

    const filterPills = document.querySelectorAll('#internship-category-pills .filter-pill');
    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            playClickSound();
            filterPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            activeCategoryFilter = pill.dataset.category;
            renderFilteredInternships();
        });
    });

    // =========================================================================
    // 5. PLACEMENT ROI & MARKET STIPEND CALCULATOR
    // =========================================================================
    function initROICalculator() {
        const sliderCgpa = document.getElementById('roi-slider-cgpa');
        const sliderProj = document.getElementById('roi-slider-projects');
        const sliderCerts = document.getElementById('roi-slider-certs');
        const sliderExp = document.getElementById('roi-slider-exp');

        if (!sliderCgpa) return;

        function updateROICalculation() {
            const cgpa = parseFloat(sliderCgpa.value) || 8.5;
            const proj = parseInt(sliderProj.value) || 3;
            const certs = parseInt(sliderCerts.value) || 2;
            const exp = parseInt(sliderExp.value) || 3;

            const cgpaVal = document.getElementById('slider-cgpa-val');
            if (cgpaVal) cgpaVal.textContent = cgpa.toFixed(1);
            const projVal = document.getElementById('slider-proj-val');
            if (projVal) projVal.textContent = `${proj} Project${proj === 1 ? '' : 's'}`;
            const certVal = document.getElementById('slider-cert-val');
            if (certVal) certVal.textContent = `${certs} Certification${certs === 1 ? '' : 's'}`;
            const expVal = document.getElementById('slider-exp-val');
            if (expVal) expVal.textContent = `${exp} Month${exp === 1 ? '' : 's'}`;

            // Weighted readiness calculation
            const cgpaScore = ((cgpa - 5) / 5) * 35; // 35 max
            const projScore = Math.min(30, (proj / 5) * 30); // 30 max
            const certScore = Math.min(20, (certs / 4) * 20); // 20 max
            const expScore = Math.min(15, (exp / 6) * 15); // 15 max
            const totalIndex = Math.max(10, Math.min(99, Math.round(cgpaScore + projScore + certScore + expScore)));

            // Calculate stipend range
            const baseStipend = 18000;
            const minStipend = Math.round((baseStipend + totalIndex * 520) / 1000) * 1000;
            const maxStipend = Math.round((minStipend * 1.38) / 1000) * 1000;

            const stipendEl = document.getElementById('roi-projected-stipend');
            if (stipendEl) stipendEl.textContent = `₹${minStipend.toLocaleString('en-IN')} - ₹${maxStipend.toLocaleString('en-IN')}`;

            const shortlistEl = document.getElementById('roi-shortlist-pct');
            const progressEl = document.getElementById('roi-progress-bar');
            const probPct = Math.min(96, Math.max(25, Math.round(totalIndex * 0.98)));
            if (shortlistEl) shortlistEl.textContent = `${probPct}%`;
            if (progressEl) progressEl.style.width = `${probPct}%`;

            const tipEl = document.getElementById('roi-tip-text');
            if (tipEl) {
                if (proj < 3) {
                    tipEl.innerHTML = `Building <strong>${3 - proj} more full-stack production project(s)</strong> will elevate your stipend potential by approx <strong>+₹18,000/mo</strong> and bypass initial resume filters.`;
                } else if (certs < 2) {
                    tipEl.innerHTML = `Acquiring <strong>1 cloud or Kubernetes certification</strong> increases Tier-1 interview shortlist probability by <strong>+24%</strong> across leading MNCs.`;
                } else if (cgpa < 8.0) {
                    tipEl.innerHTML = `Strong project portfolio currently offsets CGPA. Sustaining 8.0+ unlocks automated application gates for high-frequency trading & Tier-1 product firms.`;
                } else {
                    tipEl.innerHTML = `Exceptional profile strength! You qualify for the top 5% compensation bracket with estimated offers upwards of <strong>₹65,000/mo</strong>.`;
                }
            }
        }

        [sliderCgpa, sliderProj, sliderCerts, sliderExp].forEach(slider => {
            if (slider) slider.addEventListener('input', updateROICalculation);
        });

        updateROICalculation();
    }

    // =========================================================================
    // 6. EMPLOYABILITY PASSPORT DIGITAL BADGE
    // =========================================================================
    function initEmployabilityPassport() {
        const openBtn = document.getElementById('btn-open-passport');
        const modal = document.getElementById('passport-modal');
        const closeBtn = document.getElementById('passport-modal-close-btn');
        const copyLinkBtn = document.getElementById('btn-copy-passport-link');
        const printBtn = document.getElementById('btn-print-passport');

        if (!modal) return;

        if (openBtn) {
            openBtn.addEventListener('click', () => {
                playClickSound();

                const userName = currentUserSession ? currentUserSession.name : 'Ritvik Medam';
                const userEmail = currentUserSession ? currentUserSession.email : 'student@university.edu';

                // Initials
                const initials = userName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'ST';
                const avatarEl = document.getElementById('passport-avatar-initials');
                if (avatarEl) avatarEl.textContent = initials;

                const nameEl = document.getElementById('passport-name');
                if (nameEl) nameEl.textContent = userName;

                const emailEl = document.getElementById('passport-email');
                if (emailEl) emailEl.textContent = userEmail;

                const score = latestStudentAnalysis ? latestStudentAnalysis.employability_score : 85;
                const scoreEl = document.getElementById('passport-score');
                if (scoreEl) scoreEl.textContent = `${score}%`;

                const cgpa = (latestStudentAnalysis && latestStudentAnalysis.student_profile)
                    ? latestStudentAnalysis.student_profile.cgpa
                    : '8.45';
                const cgpaEl = document.getElementById('passport-cgpa');
                if (cgpaEl) cgpaEl.textContent = cgpa;

                const tierBadge = document.getElementById('passport-tier-badge');
                if (tierBadge) {
                    if (score >= 85) {
                        tierBadge.innerHTML = '<i class="fas fa-crown" style="color: var(--accent-yellow);"></i> Level 4: Industry Ready';
                    } else if (score >= 70) {
                        tierBadge.innerHTML = '<i class="fas fa-award" style="color: var(--accent-green);"></i> Level 3: Placement Qualified';
                    } else {
                        tierBadge.innerHTML = '<i class="fas fa-bolt" style="color: var(--accent-blue);"></i> Level 2: Skill Accelerating';
                    }
                }

                // Skills tags
                const skillsTagsContainer = document.getElementById('passport-skills-tags');
                const skillsCountEl = document.getElementById('passport-skills-count');
                const skills = (latestStudentAnalysis && latestStudentAnalysis.student_profile)
                    ? latestStudentAnalysis.student_profile.skills
                    : ['Python', 'Machine Learning', 'Docker', 'AWS Cloud', 'React', 'SQL', 'Git'];

                if (skillsCountEl) skillsCountEl.textContent = `${skills.length} Skills`;

                if (skillsTagsContainer) {
                    skillsTagsContainer.innerHTML = '';
                    skills.slice(0, 8).forEach(sk => {
                        const span = document.createElement('span');
                        span.className = 'p-skill-pill';
                        span.innerHTML = `<i class="fas fa-check" style="font-size: 0.65rem;"></i> ${sk}`;
                        skillsTagsContainer.appendChild(span);
                    });
                }

                // Credential Hash
                const credEl = document.getElementById('passport-code-val');
                if (credEl) {
                    const hash = Math.abs(userName.split('').reduce((acc, char) => (acc << 5) - acc + char.charCodeAt(0), 0)).toString(16).toUpperCase();
                    credEl.textContent = `PI-VERIFIED-${hash}`;
                }

                modal.style.display = 'flex';
            });
        }

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.style.display = 'none';
            });
        }

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });

        if (copyLinkBtn) {
            copyLinkBtn.addEventListener('click', () => {
                playSuccessChime();
                const credHash = document.getElementById('passport-code-val')?.textContent || 'PI-VERIFIED';
                const shareUrl = `${window.location.origin}/verify/${credHash}`;
                if (navigator.clipboard) {
                    navigator.clipboard.writeText(shareUrl).then(() => {
                        showToast('Verification URL copied to clipboard!', 'success');
                    }).catch(() => {
                        showToast(`Verification Link: ${shareUrl}`, 'info');
                    });
                } else {
                    showToast(`Verification Link: ${shareUrl}`, 'info');
                }
            });
        }

        if (printBtn) {
            printBtn.addEventListener('click', () => {
                runScopedPrint('printing-passport');
            });
        }
    }

    function runScopedPrint(bodyClass, onAfterPrint) {
        document.body.classList.add(bodyClass);
        const cleanup = () => {
            document.body.classList.remove(bodyClass);
            if (typeof onAfterPrint === 'function') onAfterPrint();
            window.removeEventListener('afterprint', cleanup);
        };
        window.addEventListener('afterprint', cleanup);
        window.print();
    }

    // ----------------- Auth State Checks -----------------
    checkUserSession();

    function checkUserSession() {
        fetch('/api/auth/session')
            .then(res => res.json())
            .then(data => {
                if (data.logged_in) {
                    currentUserSession = data.user;
                    initUserWorkspace(currentUserSession);
                } else {
                    showAuthPortal();
                }
            });
    }

    function showAuthPortal() {
        authContainer.style.display = 'flex';
        appContainer.style.display = 'none';
    }

    function initUserWorkspace(user) {
        authContainer.style.display = 'none';
        appContainer.style.display = 'flex';

        sessionUsername.textContent = user.name;
        sessionUserrole.textContent = user.role === 'university' ? 'University Director' : `${user.role} workspace`;

        // Reset menu & tab displays
        studentMenu.style.display = 'none';
        recruiterMenu.style.display = 'none';
        universityMenu.style.display = 'none';

        menuButtons.forEach(btn => btn.classList.remove('active'));
        panels.forEach(panel => panel.classList.remove('active'));

        if (user.role === 'student') {
            studentMenu.style.display = 'flex';
            document.querySelector('.menu-btn[data-tab="student-dashboard"]').classList.add('active');
            document.getElementById('student-dashboard').classList.add('active');
            loadStudentProfileDetails();
            startNotificationPolling();
            fetchStudentSlots();
            fetchActiveStudentResume();
            initROICalculator();
            initEmployabilityPassport();
            setTimeout(startOnboardingTour, 1000);
        } else if (user.role === 'recruiter') {
            recruiterMenu.style.display = 'flex';
            document.querySelector('.menu-btn[data-tab="employer-panel"]').classList.add('active');
            document.getElementById('employer-panel').classList.add('active');
            fetchRecruiterCandidates();
        } else if (user.role === 'university') {
            universityMenu.style.display = 'flex';
            document.querySelector('.menu-btn[data-tab="university-panel"]').classList.add('active');
            document.getElementById('university-panel').classList.add('active');
            fetchUniversityDashboard();
        }
    }

    // Toggle Tab forms
    tabLoginBtn.addEventListener('click', () => {
        tabLoginBtn.classList.add('active');
        tabSignupBtn.classList.remove('active');
        loginForm.classList.add('active');
        signupForm.classList.remove('active');
    });

    tabSignupBtn.addEventListener('click', () => {
        tabSignupBtn.classList.add('active');
        tabLoginBtn.classList.remove('active');
        signupForm.classList.add('active');
        loginForm.classList.remove('active');
    });

    // Handle Login Signin
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        })
            .then(res => {
                if (!res.ok) return res.json().then(err => { throw new Error(err.error) });
                return res.json();
            })
            .then(data => {
                currentUserSession = data.user;
                initUserWorkspace(currentUserSession);
            })
            .catch(err => alert(err.message));
    });

    // Handle Signup Registration
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const role = document.getElementById('signup-role').value;

        fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password, role })
        })
            .then(res => {
                if (!res.ok) return res.json().then(err => { throw new Error(err.error) });
                return res.json();
            })
            .then(data => {
                currentUserSession = data.user;
                initUserWorkspace(currentUserSession);
            })
            .catch(err => alert(err.message));
    });

    // Handle Logout
    logoutBtn.addEventListener('click', () => {
        fetch('/api/auth/logout', { method: 'POST' })
            .then(() => {
                currentUserSession = null;
                resetStudentDashboardState();
                showAuthPortal();
                if (window.speechSynthesis) window.speechSynthesis.cancel();
            });
    });

    // Global helper helper
    window.fillDemoAccount = function (email, password) {
        document.getElementById('login-email').value = email;
        document.getElementById('login-password').value = password;
    };

    // ----------------- Date & Time Helpers -----------------
    function parseUTCDate(dateStr) {
        if (!dateStr) return null;
        let s = String(dateStr).trim();
        if (!s.includes('T')) s = s.replace(' ', 'T');
        if (!s.endsWith('Z') && !s.includes('+')) {
            s += 'Z';
        }
        const d = new Date(s);
        return isNaN(d.getTime()) ? null : d;
    }

    function formatFriendlyDate(dateStr) {
        if (!dateStr) return 'N/A';
        const match = String(dateStr).match(/^(\d{4})-(\d{2})-(\d{2})/);
        if (match) {
            const y = parseInt(match[1]);
            const m = parseInt(match[2]) - 1;
            const d = parseInt(match[3]);
            const dt = new Date(y, m, d);
            return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        }
        const d = parseUTCDate(dateStr);
        if (d) return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        return dateStr;
    }

    function formatTimeAgoOrLocal(timestampStr) {
        if (!timestampStr) return '';
        const d = parseUTCDate(timestampStr);
        if (!d) return timestampStr;

        const now = new Date();
        const diffMs = now.getTime() - d.getTime();
        const diffSec = Math.floor(diffMs / 1000);
        const diffMin = Math.floor(diffSec / 60);
        const diffHr = Math.floor(diffMin / 60);
        const diffDays = Math.floor(diffHr / 24);

        if (diffSec < 60) return 'Just now';
        if (diffMin < 60) return `${diffMin}m ago`;
        if (diffHr < 24) {
            return `Today at ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
        }
        if (diffDays === 1) {
            return `Yesterday at ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
        }
        return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    }

    // ----------------- Account Document & Resume State Helpers -----------------
    function resetStudentDashboardState() {
        if (profilePlaceholder) profilePlaceholder.style.display = 'flex';
        if (critiqueReportCard) critiqueReportCard.style.display = 'none';
        if (profileDetailedContainer) profileDetailedContainer.style.display = 'none';
        if (profileDetailsRow) profileDetailsRow.style.display = 'none';
        if (placementsTableContainer) placementsTableContainer.style.display = 'none';
        if (miniReadinessSec) miniReadinessSec.style.display = 'none';

        const whatifContainer = document.getElementById('whatif-simulator-container');
        if (whatifContainer) whatifContainer.style.display = 'none';
        simulatedActiveSkills.clear();

        const radarContainer = document.getElementById('radar-chart-container');
        if (radarContainer) radarContainer.style.display = 'none';
        const peerContainer = document.getElementById('peer-comparison-container');
        if (peerContainer) peerContainer.style.display = 'none';

        if (fileLabel) fileLabel.innerHTML = 'Upload or drag resume (PDF, TXT)';
        if (resumeInput) resumeInput.value = '';

        if (activeResumeBanner) activeResumeBanner.style.display = 'none';
        if (resumeHistorySection) resumeHistorySection.style.display = 'none';
        if (resumeHistoryList) {
            resumeHistoryList.style.display = 'none';
            resumeHistoryList.innerHTML = '';
        }

        const resName = document.getElementById('res-name');
        if (resName) resName.textContent = '';
        const resEmail = document.getElementById('res-email');
        if (resEmail) resEmail.textContent = '';
        const resCgpa = document.getElementById('res-cgpa');
        if (resCgpa) resCgpa.textContent = '';
        const resSkills = document.getElementById('res-skills');
        if (resSkills) resSkills.innerHTML = '';

        const gaugeScore = document.getElementById('gauge-score-value');
        if (gaugeScore) gaugeScore.textContent = '0%';
        const progressCircle = document.querySelector('.gauge-progress');
        if (progressCircle) progressCircle.style.strokeDashoffset = 440;

        const tableBody = document.querySelector('#recommendation-table tbody');
        if (tableBody) tableBody.innerHTML = '';
        const courseContainer = document.getElementById('skill-gap-courses');
        if (courseContainer) courseContainer.innerHTML = '';
        const checklistContainer = document.getElementById('critique-checklist-container');
        if (checklistContainer) checklistContainer.innerHTML = '';
    }

    function updateActiveResumeUI(analysis, resumesList) {
        if (!analysis) return;
        const fileName = analysis.original_filename || 'Saved Resume';
        if (fileLabel) {
            fileLabel.innerHTML = `<span><i class="fas fa-file-circle-check" style="color:var(--accent-green); margin-right:0.35rem;"></i> Active: <b>${fileName}</b></span><br><span style="font-size:0.75rem; color:var(--text-secondary);">Click or drag to replace / upload new resume</span>`;
        }
        if (activeResumeBanner) {
            activeResumeBanner.style.display = 'flex';
            if (activeResumeName) activeResumeName.textContent = fileName;
            if (btnDownloadActiveResume) {
                btnDownloadActiveResume.href = `/api/student/resume/download/${analysis.resume_id}`;
            }
        }

        if (resumesList && resumesList.length > 0) {
            if (resumeHistorySection) resumeHistorySection.style.display = 'block';
            if (resumeHistoryCount) resumeHistoryCount.textContent = resumesList.length;
            if (resumeHistoryList) {
                resumeHistoryList.innerHTML = '';
                resumesList.forEach(item => {
                    const div = document.createElement('div');
                    div.className = 'resume-history-item';
                    const isActive = item.is_active || item.id === analysis.resume_id;
                    div.style.cssText = `display:flex; align-items:center; justify-content:space-between; padding:0.45rem 0.65rem; background:rgba(255,255,255,0.03); border:1px solid ${isActive ? 'var(--accent-blue)' : 'rgba(255,255,255,0.08)'}; border-radius:6px; font-size:0.75rem;`;

                    const friendlyDate = formatFriendlyDate(item.uploaded_at);
                    const scoreBadge = item.employability_score ? `<span class="score-badge" style="font-size:0.65rem; padding:0.1rem 0.35rem;">${item.employability_score}%</span>` : '';

                    div.innerHTML = `
                        <div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; max-width:60%;">
                            <div style="font-weight:600; color:#fff; overflow:hidden; text-overflow:ellipsis;" title="${item.original_filename}">${item.original_filename}</div>
                            <div style="font-size:0.65rem; color:var(--text-secondary);">${friendlyDate} &bull; ${scoreBadge}</div>
                        </div>
                        <div style="display:flex; align-items:center; gap:0.35rem;">
                            ${isActive ?
                            `<span style="color:var(--accent-green); font-size:0.7rem; font-weight:600;"><i class="fas fa-check-circle"></i> Active</span>` :
                            `<button class="btn-secondary btn-switch-resume" data-id="${item.id}" style="padding:0.2rem 0.45rem; font-size:0.68rem; cursor:pointer;"><i class="fas fa-arrows-rotate"></i> Use</button>`
                        }
                            <a href="/api/student/resume/download/${item.id}" target="_blank" class="btn-secondary" style="padding:0.2rem 0.45rem; font-size:0.68rem; text-decoration:none;" title="Download Original"><i class="fas fa-download"></i></a>
                        </div>
                    `;
                    resumeHistoryList.appendChild(div);
                });

                document.querySelectorAll('.btn-switch-resume').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        const resId = btn.dataset.id;
                        btn.disabled = true;
                        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
                        fetch(`/api/student/resume/switch/${resId}`, { method: 'POST' })
                            .then(res => res.json())
                            .then(data => {
                                if (data.success && data.analysis) {
                                    renderStudentResults(data.analysis);
                                    updateActiveResumeUI(data.analysis, data.resumes_list);
                                    showToast(data.message || 'Active resume updated', 'success');
                                }
                            })
                            .catch(err => alert('Failed to switch resume: ' + err.message));
                    });
                });
            }
        } else {
            if (resumeHistorySection) resumeHistorySection.style.display = 'none';
        }
    }

    function fetchActiveStudentResume() {
        fetch('/api/student/resume/latest')
            .then(res => res.json())
            .then(data => {
                if (data.has_resume && data.analysis) {
                    if (profilePlaceholder) profilePlaceholder.style.display = 'none';
                    if (critiqueReportCard) critiqueReportCard.style.display = 'block';
                    if (profileDetailedContainer) profileDetailedContainer.style.display = 'flex';
                    if (profileDetailsRow) profileDetailsRow.style.display = 'flex';
                    if (placementsTableContainer) placementsTableContainer.style.display = 'block';
                    if (miniReadinessSec) miniReadinessSec.style.display = 'block';

                    renderStudentResults(data.analysis);
                    updateActiveResumeUI(data.analysis, data.resumes_list);
                } else {
                    resetStudentDashboardState();
                }
            })
            .catch(err => {
                console.error("Failed to load active resume:", err);
            });
    }

    // ----------------- Tab Navigation -----------------
    menuButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            playClickSound();
            const targetId = btn.dataset.tab;

            menuButtons.forEach(b => b.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) targetPanel.classList.add('active');

            if (targetId === 'employer-panel') {
                fetchRecruiterCandidates();
            } else if (targetId === 'university-panel') {
                fetchUniversityDashboard();
            } else if (targetId === 'resume-builder-panel') {
                loadResumeBuilderData();
            } else if (targetId === 'my-applications-panel') {
                fetchMyApplications();
            } else if (targetId === 'mock-interview-panel') {
                fetchInterviewHistory();
            } else if (targetId === 'career-advisor-panel') {
                fetchCareerRoadmap();
            } else if (targetId === 'market-insights-panel') {
                fetchMarketInsights();
            } else if (targetId === 'mock-coding-panel') {
                fetchSandboxProblem();
            } else if (targetId === 'what-if-simulator-panel') {
                initWhatIfSimulator();
            } else if (targetId === 'xai-ats-panel') {
                initXaiInspector();
            }

            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
        });
    });

    // ----------------- Student Profile Resume Builder -----------------
    function loadStudentProfileDetails() {
        previewName.textContent = currentUserSession.name;
        previewEmail.textContent = currentUserSession.email;
    }

    function loadResumeBuilderData() {
        fetch('/api/student/profile')
            .then(res => res.json())
            .then(data => {
                if (data.profile) {
                    const p = data.profile;
                    document.getElementById('builder-cgpa').value = p.cgpa;
                    document.getElementById('builder-experience').value = p.experience;
                    document.getElementById('builder-skills').value = p.skills;
                    document.getElementById('builder-certifications').value = p.certifications;

                    // Parse projects split
                    const projs = p.projects.split('||');
                    if (projs.length >= 2) {
                        const pr1 = projs[0].split('::');
                        const pr2 = projs[1].split('::');

                        document.getElementById('builder-project1').value = pr1[0] || '';
                        document.getElementById('builder-project1-desc').value = pr1[1] || '';

                        document.getElementById('builder-project2').value = pr2[0] || '';
                        document.getElementById('builder-project2-desc').value = pr2[1] || '';
                    }
                    updateLiveResumePreview();
                } else {
                    updateLiveResumePreview();
                }
            });
    }

    // Live binding update events
    const fields = [
        'builder-cgpa', 'builder-experience', 'builder-skills',
        'builder-certifications', 'builder-project1', 'builder-project1-desc',
        'builder-project2', 'builder-project2-desc'
    ];
    fields.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', updateLiveResumePreview);
    });

    const themeSelect = document.getElementById('builder-theme');
    if (themeSelect) {
        themeSelect.addEventListener('change', () => {
            const paper = document.getElementById('resume-paper-container');
            if (paper) {
                paper.className = 'resume-paper ' + themeSelect.value;
            }
        });
    }

    function updateLiveResumePreview() {
        previewName.textContent = currentUserSession ? currentUserSession.name : 'Candidate Name';
        previewEmail.textContent = currentUserSession ? currentUserSession.email : 'email@university.edu';

        previewCgpa.textContent = document.getElementById('builder-cgpa').value || '0.0';
        previewSkills.textContent = document.getElementById('builder-skills').value || 'None added yet.';
        previewExperience.textContent = document.getElementById('builder-experience').value || 'No internship logged.';

        previewProj1Title.textContent = document.getElementById('builder-project1').value || 'Project 1';
        previewProj1Desc.textContent = document.getElementById('builder-project1-desc').value || 'Description text...';

        previewProj2Title.textContent = document.getElementById('builder-project2').value || 'Project 2';
        previewProj2Desc.textContent = document.getElementById('builder-project2-desc').value || 'Description text...';

        previewCertifications.textContent = document.getElementById('builder-certifications').value || 'None logged.';
    }

    // Save and Compile Resume profiles
    resumeBuilderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const cgpa = parseFloat(document.getElementById('builder-cgpa').value);
        const experience = document.getElementById('builder-experience').value;
        const skills = document.getElementById('builder-skills').value;
        const certifications = document.getElementById('builder-certifications').value;

        const proj1 = document.getElementById('builder-project1').value + '::' + document.getElementById('builder-project1-desc').value;
        const proj2 = document.getElementById('builder-project2').value + '::' + document.getElementById('builder-project2-desc').value;
        const projects = proj1 + '||' + proj2;

        fetch('/api/student/profile', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cgpa, experience, skills, certifications, projects })
        })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    alert("Resume metrics compiled successfully and synced to placement databases!");
                    // Trigger resume re-parse calculations
                    triggerResumeRecalculations(cgpa, skills, experience, certifications, proj1, proj2);
                }
            });
    });

    function triggerResumeRecalculations(cgpa, skills, experience, certifications, proj1, proj2) {
        // Construct mock parsing content text
        const text = `
            ${currentUserSession.name}
            Email: ${currentUserSession.email}
            Academic CGPA: ${cgpa}
            Experience of years: ${experience}
            Keywords: ${skills}
            Certifications completed: ${certifications}
            Projects developed: ${proj1} and ${proj2}
        `;

        const formData = new FormData();
        const blob = new Blob([text], { type: 'text/plain' });
        formData.append('resume', blob, 'resume_profile.txt');

        fetch('/api/upload_resume', {
            method: 'POST',
            body: formData
        })
            .then(res => res.json())
            .then(data => {
                profilePlaceholder.style.display = 'none';
                critiqueReportCard.style.display = 'block';
                profileDetailedContainer.style.display = 'flex';
                profileDetailsRow.style.display = 'flex';
                placementsTableContainer.style.display = 'block';
                miniReadinessSec.style.display = 'block';
                renderStudentResults(data);
                fetchActiveStudentResume();
            });
    }

    // Export PDF print trigger
    exportResumePdfBtn.addEventListener('click', () => {
        window.print();
    });

    // ----------------- Resume Parsing Upload Handlers -----------------
    uploadZone.addEventListener('click', () => resumeInput.click());

    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.style.borderColor = 'var(--accent-blue)';
        uploadZone.style.background = 'var(--accent-blue-subtle)';
    });

    uploadZone.addEventListener('dragleave', () => {
        uploadZone.style.borderColor = '';
        uploadZone.style.background = '';
    });

    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.style.borderColor = '';
        uploadZone.style.background = '';

        if (e.dataTransfer.files.length > 0) {
            resumeInput.files = e.dataTransfer.files;
            uploadAndParseResume(e.dataTransfer.files[0]);
        }
    });

    resumeInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            uploadAndParseResume(e.target.files[0]);
        }
    });

    function uploadAndParseResume(file) {
        fileLabel.textContent = `Processing: ${file.name}`;
        uploadLoader.style.display = 'block';

        critiqueReportCard.style.display = 'none';
        profileDetailedContainer.style.display = 'none';
        profileDetailsRow.style.display = 'none';
        placementsTableContainer.style.display = 'none';
        miniReadinessSec.style.display = 'none';
        profilePlaceholder.style.display = 'flex';

        const formData = new FormData();
        formData.append('resume', file);

        fetch('/api/upload_resume', {
            method: 'POST',
            body: formData
        })
            .then(res => {
                if (!res.ok) return res.json().then(e => { throw new Error(e.error) });
                return res.json();
            })
            .then(data => {
                uploadLoader.style.display = 'none';
                profilePlaceholder.style.display = 'none';

                critiqueReportCard.style.display = 'block';
                profileDetailedContainer.style.display = 'flex';
                profileDetailsRow.style.display = 'flex';
                placementsTableContainer.style.display = 'block';
                miniReadinessSec.style.display = 'block';

                renderStudentResults(data);
                fetchActiveStudentResume();
                showToast("Resume saved to your account!", "success");
            })
            .catch(err => {
                uploadLoader.style.display = 'none';
                alert(`Parsing Failed: ${err.message}`);
                fileLabel.textContent = 'Upload or drag resume (PDF, TXT)';
            });
    }

    function renderStudentResults(data) {
        latestStudentAnalysis = data;
        const profile = data.student_profile;
        const critique = data.critique;

        currentRecommendationsData = data.recommendations || [];
        currentBaseScore = data.employability_score || 0;
        currentStudentSkills = (profile.skills || []).map(s => s.toLowerCase());
        simulatedActiveSkills.clear();

        document.getElementById('res-name').textContent = profile.name;
        document.getElementById('res-email').textContent = profile.email;
        document.getElementById('res-cgpa').textContent = profile.cgpa;

        const skillsContainer = document.getElementById('res-skills');
        skillsContainer.innerHTML = '';
        profile.skills.forEach(sk => {
            const span = document.createElement('span');
            span.className = 'skill-tag';
            span.innerHTML = `<i class="fas fa-check"></i> ${sk}`;
            skillsContainer.appendChild(span);
        });

        // Gauge values & Animated Counter
        const score = data.employability_score;
        const progressCircle = document.querySelector('.gauge-progress');
        const offset = 440 - (score / 100) * 440;
        if (progressCircle) progressCircle.style.strokeDashoffset = offset;
        animateCounter(document.getElementById('gauge-score-value'), score, 900, '%');

        const readinessBadge = document.getElementById('readiness-badge');
        readinessBadge.textContent = `${data.placement_readiness} Readiness`;
        readinessBadge.className = 'badge-readiness ' + data.placement_readiness.toLowerCase();

        // Celebration chime & confetti if high readiness
        if (score >= 75) {
            setTimeout(() => {
                triggerConfetti();
                playSuccessChime();
            }, 300);
        }

        // Sub scores
        document.getElementById('score-format').textContent = `${critique.scores.formatting}%`;
        document.getElementById('fill-format').style.width = `${critique.scores.formatting}%`;

        document.getElementById('score-certs').textContent = `${critique.scores.certifications}%`;
        document.getElementById('fill-certs').style.width = `${critique.scores.certifications}%`;

        document.getElementById('score-projects').textContent = `${critique.scores.projects}%`;
        document.getElementById('fill-projects').style.width = `${critique.scores.projects}%`;

        // Recommendation checks
        const checklistContainer = document.getElementById('critique-checklist-container');
        checklistContainer.innerHTML = '';
        critique.checklist.forEach(item => {
            const div = document.createElement('div');
            const cls = item.completed ? 'critique-item completed' : 'critique-item pending';
            const icon = item.completed ? 'fa-circle-check' : 'fa-circle-xmark';
            div.className = cls;
            div.innerHTML = `<i class="fas ${icon}"></i> <span>${item.task}</span>`;
            checklistContainer.appendChild(div);
        });

        // Initialize Interactive What-If Simulator
        const whatifContainer = document.getElementById('whatif-simulator-container');
        if (whatifContainer) whatifContainer.style.display = 'block';
        initWhatIfSimulator(profile.skills || []);

        // Render Filtered & Interactive Recommendations Table
        renderFilteredInternships();

        // Curated Learn links
        const courseContainer = document.getElementById('skill-gap-courses');
        courseContainer.innerHTML = '';
        let courseSet = new Set();
        let courseList = [];
        data.recommendations.slice(0, 3).forEach(rec => {
            rec.courses.forEach(c => {
                if (!courseSet.has(c.course)) {
                    courseSet.add(c.course);
                    courseList.push(c);
                }
            });
        });

        if (courseList.length === 0) {
            courseContainer.innerHTML = '<div style="font-size: 0.8rem; color: var(--accent-green);"><i class="fas fa-circle-check"></i> Skills perfectly optimized!</div>';
        } else {
            courseList.slice(0, 4).forEach(item => {
                const card = document.createElement('div');
                card.className = 'course-card';
                card.innerHTML = `
                    <div class="course-info">
                        <span class="course-skill">${item.skill} gap</span>
                        <span class="course-title">${item.course}</span>
                    </div>
                    <a href="https://www.coursera.org" target="_blank" class="btn-secondary" style="font-size: 0.7rem; text-decoration: none; padding: 0.25rem 0.6rem;">
                        <i class="fas fa-up-right-from-square"></i> Learn
                    </a>
                `;
                courseContainer.appendChild(card);
            });
        }

        // Render skill radar chart
        renderSkillRadarChart(data.recommendations);

        // Fetch peer comparison analytics
        fetchPeerComparison();

        // Populate cover letter opportunity options
        populateCoverLetterRoles(data.recommendations);
    }

    function applyForInternship(button, internshipId, matchScore) {
        if (!currentUserSession) return;
        button.disabled = true;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting';

        fetch('/api/apply', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                student_name: currentUserSession.name,
                student_email: currentUserSession.email,
                internship_id: parseInt(internshipId),
                match_score: parseFloat(matchScore)
            })
        })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    button.innerHTML = '<i class="fas fa-circle-check"></i> Applied';
                    button.style.background = 'rgba(0, 245, 160, 0.15)';
                    button.style.color = 'var(--accent-green)';
                    button.style.border = '1px solid rgba(0, 245, 160, 0.3)';
                    triggerConfetti();
                    playSuccessChime();
                    showToast('Application successfully submitted! Recruiter notified.', 'success');
                } else {
                    button.disabled = false;
                    button.innerHTML = '<i class="fas fa-paper-plane"></i> Apply';
                    showToast(data.error || 'Failed to submit application', 'error');
                }
            })
            .catch(err => {
                button.disabled = false;
                button.innerHTML = '<i class="fas fa-paper-plane"></i> Apply';
                showToast('Application submission error: ' + err.message, 'error');
            });
    }

    // ----------------- Mock Interview Terminal -----------------
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            isRecordingInput = true;
            micBtn.classList.add('recording');
            terminalInput.placeholder = "Listening... Speak your answer clearly.";
        };

        recognition.onresult = (e) => {
            terminalInput.value = e.results[0][0].transcript;
        };

        recognition.onend = () => {
            isRecordingInput = false;
            micBtn.classList.remove('recording');
            terminalInput.placeholder = "Type your answer here...";
        };

        recognition.onerror = (e) => {
            console.error("STT Error:", e.error);
            isRecordingInput = false;
            micBtn.classList.remove('recording');
            terminalInput.placeholder = "Type your answer here...";
        };
    } else {
        micBtn.style.display = 'none';
    }

    // Toggle Audio speaker
    speakerBtn.addEventListener('click', () => {
        speakerBtn.classList.toggle('active');
        isVoiceOutputEnabled = speakerBtn.classList.contains('active');
        if (!isVoiceOutputEnabled && window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }
    });

    // Toggle Microphone recording
    micBtn.addEventListener('click', () => {
        if (!recognition || !isInterviewRunning) return;
        if (isRecordingInput) {
            recognition.stop();
        } else {
            recognition.start();
        }
    });

    // Toggle repeat question audio
    replayBtn.addEventListener('click', () => {
        if (isInterviewRunning && currentQuestionText) {
            speakQuestion(currentQuestionText);
        }
    });

    // Pre-trigger loading of voices
    if (window.speechSynthesis) {
        window.speechSynthesis.getVoices();
        window.speechSynthesis.onvoiceschanged = () => {
            window.speechSynthesis.getVoices();
        };
    }

    function speakQuestion(text) {
        if (!isVoiceOutputEnabled || !window.speechSynthesis) return;
        window.speechSynthesis.cancel();

        const cleanText = text.replace(/\[SYSTEM\]|\[AI Coach\]|\[AI Interviewer\]/gi, "").trim();
        const utterance = new SpeechSynthesisUtterance(cleanText);

        const voices = window.speechSynthesis.getVoices();
        const preferredVoices = ['google us english', 'samantha', 'daniel', 'microsoft zira desktop', 'apple'];

        let selectedVoice = null;
        for (const preferred of preferredVoices) {
            selectedVoice = voices.find(v => v.name.toLowerCase().includes(preferred) && v.lang.includes('en'));
            if (selectedVoice) break;
        }

        if (!selectedVoice) selectedVoice = voices.find(v => v.lang.includes('en'));
        if (selectedVoice) utterance.voice = selectedVoice;

        utterance.rate = 0.90;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;

        window.speechSynthesis.speak(utterance);
    }

    // Start practice round
    startInterviewBtn.addEventListener('click', () => {
        if (isInterviewRunning) return;

        interviewRole = roleSelect.value;
        startInterviewBtn.disabled = true;
        startInterviewBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Starting Round...';

        terminalBody.innerHTML = `
            <div class="terminal-line">
                <span class="terminal-system-msg">[SYSTEM] Starting technical assessment framework for ${interviewRole}...</span>
            </div>
            <div class="terminal-line">
                <span class="terminal-system-msg">[SYSTEM] Fetching candidate details: ${currentUserSession.name}...</span>
            </div>
        `;

        fetch('/api/interview/start', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ role: interviewRole })
        })
            .then(res => res.json())
            .then(data => {
                isInterviewRunning = true;
                isWaitingForNext = false;
                isInterviewFinished = false;
                terminalSubmitBtn.innerHTML = '<i class="fas fa-share"></i> Send';

                currentQuestionIndex = data.question_index;
                startInterviewBtn.innerHTML = '<i class="fas fa-headset"></i> Interviewing...';

                terminalInput.disabled = false;
                terminalSubmitBtn.disabled = false;
                if (recognition) micBtn.disabled = false;
                terminalPromptStr.textContent = `${currentUserSession.name.toLowerCase().replace(' ', '')}@rvuniversity:~$`;
                terminalInput.focus();

                appendTerminalLine('AI Coach', data.question);
                speakQuestion(data.question);
                currentQuestionText = data.question;
                replayBtn.disabled = false;
            });
    });

    terminalSubmitBtn.addEventListener('click', submitTerminalAnswer);
    terminalInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') submitTerminalAnswer();
    });

    function submitTerminalAnswer() {
        if (!isInterviewRunning) return;

        if (isWaitingForNext) {
            if (isInterviewFinished) {
                // End interview
                isInterviewRunning = false;
                startInterviewBtn.disabled = false;
                startInterviewBtn.innerHTML = '<i class="fas fa-play"></i> Start Practice Session';
                terminalInput.disabled = true;
                terminalSubmitBtn.disabled = true;
                if (recognition) micBtn.disabled = true;
                terminalPromptStr.textContent = 'guest@rvuniversity:~$';

                const finishMsg = document.createElement('div');
                finishMsg.className = 'terminal-line';
                finishMsg.innerHTML = `<span class="terminal-system-msg">[SYSTEM] Assessment round completed successfully! grades synced to databases.</span>`;
                terminalBody.appendChild(finishMsg);
                speakQuestion("Interview completed. Your grades have been recorded.");
                replayBtn.disabled = true;
                currentQuestionText = "";

                isWaitingForNext = false;
                isInterviewFinished = false;
                terminalSubmitBtn.innerHTML = '<i class="fas fa-share"></i> Send';
            } else {
                // Progress
                isWaitingForNext = false;
                terminalInput.disabled = false;
                terminalSubmitBtn.disabled = false;
                if (recognition) micBtn.disabled = false;
                terminalInput.value = '';
                terminalInput.focus();

                appendTerminalLine('AI Coach', nextQuestionText);
                speakQuestion(nextQuestionText);
                currentQuestionText = nextQuestionText;
                replayBtn.disabled = false;

                terminalSubmitBtn.innerHTML = '<i class="fas fa-share"></i> Send';
            }
            terminalBody.scrollTop = terminalBody.scrollHeight;
            return;
        }

        const text = terminalInput.value.trim();
        if (!text) return;

        if (window.speechSynthesis) window.speechSynthesis.cancel();

        appendTerminalLine('You', text);
        terminalInput.value = '';

        terminalInput.disabled = true;
        terminalSubmitBtn.disabled = true;
        if (recognition) micBtn.disabled = true;

        const typingEl = document.createElement('div');
        typingEl.className = 'terminal-line';
        typingEl.id = 'terminal-typing';
        typingEl.innerHTML = `<span class="terminal-system-msg">[AI Coach is evaluating technical accuracy & filler word density...]</span>`;
        terminalBody.appendChild(typingEl);
        terminalBody.scrollTop = terminalBody.scrollHeight;

        fetch('/api/interview/submit_answer', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                role: interviewRole,
                question_index: currentQuestionIndex,
                answer: text,
                student_name: currentUserSession.name,
                student_email: currentUserSession.email
            })
        })
            .then(res => res.json())
            .then(data => {
                document.getElementById('terminal-typing').remove();

                // Print Score Card
                const scoreCard = document.createElement('div');
                scoreCard.className = 'terminal-score-card';
                scoreCard.innerHTML = `
                <div style="font-weight:600; color: var(--accent-blue); margin-bottom: 0.25rem; display:flex; justify-content:space-between;">
                    <span><i class="fas fa-circle-check"></i> TECHNICAL ACCURACY: ${data.technical_score}/100</span>
                    <span style="color:var(--accent-purple);"><i class="fas fa-volume-high"></i> DELIVERY CLARITY: ${data.communication_score}/100</span>
                </div>
                <div style="font-size:0.8rem; color: var(--text-secondary); line-height: 1.4;"><span style="color:#fff; font-weight:500;">Critique & Grammar:</span> ${data.feedback}</div>
                <div style="font-size:0.8rem; color: var(--text-secondary); line-height: 1.4; margin-top:0.25rem;"><span style="color:#00f5a0; font-weight:500;">Model Answer:</span> ${data.model_answer}</div>
            `;
                terminalBody.appendChild(scoreCard);

                if (data.is_finished) {
                    isInterviewFinished = true;
                    nextQuestionText = "";
                } else {
                    isInterviewFinished = false;
                    currentQuestionIndex = data.next_question_index;
                    let nextQ = data.next_question;
                    if (data.follow_up) {
                        nextQ = `${data.follow_up} For the next topic: ${nextQ}`;
                    }
                    nextQuestionText = nextQ;
                }

                isWaitingForNext = true;
                terminalSubmitBtn.innerHTML = '<i class="fas fa-arrow-right"></i> Next Question';
                terminalSubmitBtn.disabled = false;

                terminalBody.scrollTop = terminalBody.scrollHeight;
            });
    }

    function appendTerminalLine(sender, text) {
        const line = document.createElement('div');
        line.className = 'terminal-line';
        if (sender === 'You') {
            line.innerHTML = `<span class="terminal-prompt">${currentUserSession.name.toLowerCase().replace(' ', '')}@rvuniversity:~$</span> <span style="color:#fff;">${text}</span>`;
        } else {
            line.innerHTML = `<span style="color:var(--accent-purple); font-weight:600;">[AI Interviewer]</span> <span class="terminal-ai-text">${text}</span>`;
        }
        terminalBody.appendChild(line);
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }

    // ----------------- Employer Recruiter Board -----------------
    let currentCandidatesList = [];

    function fetchRecruiterCandidates() {
        const tableBody = document.querySelector('#employer-table tbody');
        tableBody.innerHTML = '<tr><td colspan="8" style="text-align: center;"><i class="fas fa-spinner fa-spin"></i> Syncing applicant list...</td></tr>';

        fetch('/api/employer_candidates')
            .then(res => res.json())
            .then(data => {
                currentCandidatesList = data;
                tableBody.innerHTML = '';

                // Reset Select-All checkbox
                const selectAllCheckbox = document.getElementById('select-all-candidates-checkbox');
                if (selectAllCheckbox) selectAllCheckbox.checked = false;
                updateBulkActionsDisplay();

                // Populate comparison selectors
                populateComparisonSelects(data);

                if (data.length === 0) {
                    tableBody.innerHTML = '<tr><td colspan="8" style="text-align: center; color: var(--text-secondary);">No active applications in the queue.</td></tr>';
                    return;
                }

                data.forEach(c => {
                    const tr = document.createElement('tr');
                    const date = formatFriendlyDate(c.applied_at);

                    const mockGrade = c.interview_score !== null ?
                        `<span class="clickable-score score-badge" data-email="${c.student_email}" data-role="${c.internship_title}" style="color:var(--accent-green); border-color:rgba(0,245,160,0.3); cursor:pointer;">${c.interview_score}/100</span>` :
                        '<span style="color:var(--text-secondary); font-size:0.75rem;">Not Taken</span>';

                    const resumeCol = c.active_resume_id ?
                        `<a href="/api/student/resume/download/${c.active_resume_id}" target="_blank" class="btn-secondary" style="padding:0.25rem 0.5rem; font-size:0.72rem; text-decoration:none; display:inline-flex; align-items:center; gap:0.3rem;" title="Download Candidate Resume"><i class="fas fa-file-pdf" style="color:var(--accent-red);"></i> CV</a>` :
                        `<span style="color:var(--text-secondary); font-size:0.75rem;">None</span>`;

                    const statusOptions = ['Screening', 'Interviewing', 'Shortlisted', 'Offered', 'Rejected'];
                    let optionsHTML = '';
                    statusOptions.forEach(opt => {
                        const sel = opt === c.status ? 'selected' : '';
                        optionsHTML += `<option value="${opt}" ${sel}>${opt}</option>`;
                    });

                    tr.innerHTML = `
                    <td><input type="checkbox" class="candidate-checkbox" data-email="${c.student_email}" data-id="${c.internship_id}"></td>
                    <td style="font-weight:600;">
                        <div style="color: var(--text-primary);">${c.student_name}</div>
                        <div style="font-size:0.75rem; color: var(--text-secondary);">${c.student_email}</div>
                    </td>
                    <td style="font-weight:500;">${c.internship_title}</td>
                    <td><span class="score-badge">${c.match_score}%</span></td>
                    <td>${mockGrade}</td>
                    <td>
                        <div class="select-wrapper">
                            <select class="status-select recruiter-status-select" data-email="${c.student_email}" data-id="${c.internship_id}">
                                ${optionsHTML}
                            </select>
                        </div>
                    </td>
                    <td>
                        <button class="btn-secondary btn-cand-dossier" style="padding: 0.25rem 0.55rem; font-size: 0.72rem; border-radius: 6px; cursor: pointer; display: inline-flex; align-items: center; gap: 0.35rem;" data-email="${c.student_email}" data-intid="${c.internship_id}">
                            <i class="fas fa-brain" style="color:var(--accent-purple);"></i> AI Dossier
                        </button>
                    </td>
                    <td style="color: var(--text-secondary); font-size: 0.8rem;">${date}</td>
                    <td>${resumeCol}</td>
                `;
                    tableBody.appendChild(tr);
                });

                // Wire AI Dossier buttons
                document.querySelectorAll('.btn-cand-dossier').forEach(btn => {
                    btn.addEventListener('click', () => {
                        openCandidateDossier(btn.dataset.email, btn.dataset.intid);
                    });
                });

                // Fetch hiring funnel
                fetchRecruiterFunnel();

                // Wire individual checkbox listeners
                document.querySelectorAll('.candidate-checkbox').forEach(cb => {
                    cb.addEventListener('change', updateBulkActionsDisplay);
                });

                document.querySelectorAll('.recruiter-status-select').forEach(sel => {
                    sel.addEventListener('change', () => {
                        updateCandidateStatus(sel.dataset.email, sel.dataset.id, sel.value);
                    });
                });

                document.querySelectorAll('.clickable-score').forEach(btn => {
                    btn.addEventListener('click', () => {
                        openCandidateTranscript(btn.dataset.email, btn.dataset.role);
                    });
                });

                // Sync the Kanban View
                renderRecruiterKanban(data);

                // Fetch created interview slots
                fetchRecruiterSlots();
            });
    }

    function openCandidateTranscript(email, role) {
        fetch(`/api/interview/transcript?email=${encodeURIComponent(email)}&role=${encodeURIComponent(role)}`)
            .then(res => {
                if (!res.ok) return res.json().then(e => { throw new Error(e.error) });
                return res.json();
            })
            .then(data => {
                activeInterviewTranscriptData = data;

                document.getElementById('modal-avg-score').textContent = `${data.average_score}%`;
                document.getElementById('modal-tech-score').textContent = `${data.technical_score}%`;
                document.getElementById('modal-comm-score').textContent = `${data.communication_score}%`;
                document.getElementById('modal-student-email').textContent = data.student_email;
                document.getElementById('modal-filler-words').textContent = data.filler_words;

                document.getElementById('modal-transcript-text').textContent = data.transcript;

                transcriptModal.style.display = "block";
            })
            .catch(err => {
                alert(`Could not load audit log: ${err.message}`);
            });
    }

    // Modal PDF Exporter
    modalDownloadReportBtn.addEventListener('click', () => {
        if (!activeInterviewTranscriptData) return;
        const d = activeInterviewTranscriptData;

        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <html>
            <head>
                <title>AI Assessment Scorecard - ${d.student_name}</title>
                <style>
                    body { font-family: sans-serif; padding: 40px; color: #1e293b; line-height: 1.5; }
                    .header { text-align: center; border-bottom: 2px solid #0f172a; padding-bottom: 15px; margin-bottom: 25px; }
                    .header h2 { margin: 0; font-size: 24px; color: #0f172a; }
                    .header p { margin: 5px 0 0 0; font-size: 14px; color: #64748b; }
                    .score-grid { display: flex; justify-content: space-around; margin: 25px 0; }
                    .score-card { text-align: center; border: 1px solid #e2e8f0; padding: 20px; border-radius: 12px; width: 30%; background: #f8fafc; }
                    .score-val { font-size: 28px; font-weight: 800; color: #2563eb; margin-bottom: 5px; }
                    .transcript-box { background: #0f172a; color: #38bdf8; font-family: monospace; padding: 20px; border-radius: 12px; white-space: pre-wrap; font-size: 13px; max-height: 400px; overflow-y: auto; border: 1px solid #1e293b; }
                    .meta-info { font-size: 14px; margin-bottom: 20px; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h2>AI Mock Assessment Report Card</h2>
                    <p>RV Placement & Employability Verification System</p>
                </div>
                <div class="meta-info">
                    <div><strong>Candidate Name:</strong> ${d.student_name}</div>
                    <div><strong>Email:</strong> ${d.student_email}</div>
                    <div><strong>Target Assessment Role:</strong> ${d.role}</div>
                    <div><strong>Verbal Filler Phrases Found:</strong> ${d.filler_words}</div>
                    <div><strong>Completed At:</strong> ${d.completed_at ? (parseUTCDate(d.completed_at) ? parseUTCDate(d.completed_at).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : d.completed_at) : "N/A"}</div>
                </div>
                <div class="score-grid">
                    <div class="score-card">
                        <div class="score-val">${d.average_score}%</div>
                        <div style="font-size:12px; color:#94a3b8; text-transform:uppercase;">Overall Grade</div>
                    </div>
                    <div class="score-card">
                        <div class="score-val" style="color:#16a34a;">${d.technical_score}%</div>
                        <div style="font-size:12px; color:#94a3b8; text-transform:uppercase;">Technical accuracy</div>
                    </div>
                    <div class="score-card">
                        <div class="score-val" style="color:#7c3aed;">${d.communication_score}%</div>
                        <div style="font-size:12px; color:#94a3b8; text-transform:uppercase;">Clarity index</div>
                    </div>
                </div>
                <h3>Dialogue Transcript Auditing Logs:</h3>
                <div class="transcript-box">${d.transcript}</div>
                <script>
                    window.onload = function() {
                        window.print();
                    }
                </script>
            </body>
            </html>
        `);
        printWindow.document.close();
    });

    modalCloseBtn.addEventListener('click', () => {
        transcriptModal.style.display = "none";
    });

    window.addEventListener('click', (event) => {
        if (event.target === transcriptModal) {
            transcriptModal.style.display = "none";
        }
        const dossierModal = document.getElementById('candidate-fit-dossier-modal');
        if (event.target === dossierModal) {
            dossierModal.style.display = 'none';
        }
        const batchInviteModal = document.getElementById('batch-invite-email-modal');
        if (event.target === batchInviteModal) {
            batchInviteModal.style.display = 'none';
        }
        const naacModalEl = document.getElementById('naac-dossier-modal');
        if (event.target === naacModalEl) {
            naacModalEl.style.display = 'none';
        }
        const compareModalEl = document.getElementById('candidate-comparison-modal');
        if (event.target === compareModalEl) {
            compareModalEl.style.display = 'none';
        }
    });

    function updateCandidateStatus(email, intId, statusVal) {
        fetch('/api/apply/update_status', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                student_email: email,
                internship_id: parseInt(intId),
                status: statusVal
            })
        });
    }

    // ----------------- University Director Panel -----------------
    function fetchUniversityDashboard() {
        fetch('/api/university_stats')
            .then(res => res.json())
            .then(data => {
                document.getElementById('uni-students').textContent = data.total_students_monitored;
                document.getElementById('uni-cgpa').textContent = data.average_cgpa;
                document.getElementById('uni-apps').textContent = data.total_applications_submitted;
                document.getElementById('uni-match').textContent = `${data.average_match_score}%`;

                const labelsReadiness = Object.keys(data.employability_readiness_distribution);
                const valuesReadiness = Object.values(data.employability_readiness_distribution);

                const ctxReadiness = document.getElementById('readinessDistributionChart').getContext('2d');
                if (readinessChart) readinessChart.destroy();

                readinessChart = new Chart(ctxReadiness, {
                    type: 'doughnut',
                    data: {
                        labels: labelsReadiness,
                        datasets: [{
                            data: valuesReadiness,
                            backgroundColor: [
                                'rgba(0, 245, 160, 0.65)',
                                'rgba(244, 180, 26, 0.65)',
                                'rgba(255, 51, 102, 0.65)'
                            ],
                            borderColor: [
                                'rgba(0, 245, 160, 1)',
                                'rgba(244, 180, 26, 1)',
                                'rgba(255, 51, 102, 1)'
                            ],
                            borderWidth: 1.5
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                position: 'bottom',
                                labels: { color: '#d0d8e5', font: { family: 'Inter', size: 10 } }
                            }
                        }
                    }
                });

                const fore = data.forecasting;
                const ctxFore = document.getElementById('forecastingChart').getContext('2d');
                if (forecastingChart) forecastingChart.destroy();

                forecastingChart = new Chart(ctxFore, {
                    type: 'line',
                    data: {
                        labels: fore.cgpa_x.map(x => `${x} CGPA`),
                        datasets: [
                            {
                                label: 'Current Placement Ratio (%)',
                                data: fore.current_placement_y,
                                borderColor: 'rgba(0, 242, 254, 1)',
                                backgroundColor: 'rgba(0, 242, 254, 0.1)',
                                borderWidth: 2,
                                fill: true,
                                tension: 0.3
                            },
                            {
                                label: 'Forecasted Ratio (Revised Syllabus) (%)',
                                data: fore.forecasted_placement_y,
                                borderColor: 'rgba(155, 81, 224, 1)',
                                backgroundColor: 'transparent',
                                borderWidth: 2,
                                borderDash: [5, 5],
                                fill: false,
                                tension: 0.3
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                            x: {
                                grid: { display: false },
                                ticks: { color: '#d0d8e5', font: { family: 'Inter' } }
                            },
                            y: {
                                grid: { color: 'rgba(255, 255, 255, 0.05)' },
                                ticks: { color: '#d0d8e5', font: { family: 'Inter' }, stepSize: 20 }
                            }
                        },
                        plugins: {
                            legend: {
                                position: 'top',
                                labels: { color: '#d0d8e5', font: { family: 'Inter', size: 10 } }
                            }
                        }
                    }
                });

                fetchCurriculumGapAnalysis();
                fetchAtRiskCohort();
            });
    }

    // ====================== PREMIUM FEATURES ======================

    // ----------------- Feature 1: Skill Radar Chart -----------------
    function renderSkillRadarChart(recommendations) {
        const container = document.getElementById('radar-chart-container');
        if (!recommendations || recommendations.length === 0) {
            container.style.display = 'none';
            return;
        }
        container.style.display = 'block';

        // Extract all unique required skills from top 5 internships
        const allSkills = new Set();
        const topRecs = recommendations.slice(0, 5);
        topRecs.forEach(r => {
            (r.required_skills || '').split(',').forEach(s => {
                const trimmed = s.trim().toLowerCase();
                if (trimmed) allSkills.add(trimmed);
            });
        });

        const skillLabels = Array.from(allSkills).slice(0, 10);

        // Student skill levels (1 if they have it, 0 if not)
        const studentSkillTags = document.querySelectorAll('#res-skills .skill-tag');
        const studentSkillsSet = new Set();
        studentSkillTags.forEach(tag => {
            studentSkillsSet.add(tag.textContent.trim().toLowerCase());
        });

        const studentData = skillLabels.map(s => studentSkillsSet.has(s) ? 1 : 0);

        // Average requirement scores for top internships
        const requirementData = skillLabels.map(skill => {
            let count = 0;
            topRecs.forEach(r => {
                const rSkills = (r.required_skills || '').toLowerCase().split(',').map(s => s.trim());
                if (rSkills.includes(skill)) count++;
            });
            return count / topRecs.length;
        });

        const ctx = document.getElementById('skillRadarChart').getContext('2d');
        if (skillRadarChart) skillRadarChart.destroy();
        skillRadarChart = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: skillLabels.map(s => s.charAt(0).toUpperCase() + s.slice(1)),
                datasets: [
                    {
                        label: 'Your Skills',
                        data: studentData,
                        backgroundColor: 'rgba(0, 245, 160, 0.15)',
                        borderColor: 'rgba(0, 245, 160, 0.8)',
                        borderWidth: 2,
                        pointBackgroundColor: '#00f5a0',
                        pointRadius: 4
                    },
                    {
                        label: 'Required (Top Internships)',
                        data: requirementData,
                        backgroundColor: 'rgba(155, 81, 224, 0.12)',
                        borderColor: 'rgba(155, 81, 224, 0.7)',
                        borderWidth: 2,
                        pointBackgroundColor: '#9b51e0',
                        pointRadius: 4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 1,
                        ticks: { display: false, stepSize: 0.25 },
                        grid: { color: 'rgba(255, 255, 255, 0.06)' },
                        angleLines: { color: 'rgba(255, 255, 255, 0.06)' },
                        pointLabels: { color: '#d0d8e5', font: { family: 'Inter', size: 11 } }
                    }
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: '#d0d8e5', font: { family: 'Inter', size: 11 }, padding: 20 }
                    }
                }
            }
        });
    }

    // ----------------- Feature 2: Application Timeline -----------------
    function fetchMyApplications() {
        const container = document.getElementById('applications-timeline-container');
        container.innerHTML = '<div style="text-align:center; padding: 2rem;"><i class="fas fa-spinner fa-spin" style="font-size:1.5rem; color: var(--accent-blue);"></i></div>';

        fetch('/api/student/applications')
            .then(res => res.json())
            .then(data => {
                if (!data || data.length === 0) {
                    container.innerHTML = `
                    <div class="timeline-empty">
                        <i class="fas fa-inbox" style="font-size: 3rem; color: rgba(255,255,255,0.06);"></i>
                        <p style="color: var(--text-secondary); margin-top: 1rem;">No applications submitted yet. Apply for internships from the Placement Matching dashboard.</p>
                    </div>`;
                    return;
                }

                const pipelineStages = ['Screening', 'Invite for Test', 'Technical Interview', 'Offered'];
                container.innerHTML = '';

                data.forEach(app => {
                    const card = document.createElement('div');
                    card.className = 'timeline-card';

                    const dateStr = formatFriendlyDate(app.applied_at);

                    const isRejected = app.status === 'Rejected';
                    let currentStageIndex = pipelineStages.indexOf(app.status);
                    if (currentStageIndex === -1 && !isRejected) currentStageIndex = 0;

                    let pipelineHTML = '';
                    pipelineStages.forEach((stage, i) => {
                        let stateClass = '';
                        let icon = '';
                        if (isRejected) {
                            stateClass = 'rejected';
                            icon = '<i class="fas fa-xmark"></i>';
                        } else if (i < currentStageIndex) {
                            stateClass = 'completed';
                            icon = '<i class="fas fa-check"></i>';
                        } else if (i === currentStageIndex) {
                            stateClass = 'active';
                            icon = '<i class="fas fa-circle" style="font-size: 0.4rem;"></i>';
                        }
                        pipelineHTML += `
                        <div class="pipeline-step ${stateClass}">
                            <div class="step-dot">${icon}</div>
                            ${stage}
                        </div>`;
                        if (i < pipelineStages.length - 1) {
                            pipelineHTML += `<div class="pipeline-connector ${i < currentStageIndex ? 'completed' : ''}"></div>`;
                        }
                    });

                    const interviewBadge = app.interview_score !== null ?
                        `<span style="color: var(--accent-green); font-weight: 600;">${app.interview_score}/100</span>` :
                        '<span style="color: var(--text-secondary); font-size: 0.75rem;">Not Taken</span>';

                    card.innerHTML = `
                    <div class="timeline-card-header">
                        <div class="timeline-role-info">
                            <h3>${app.title}</h3>
                            <span>${app.company} — ${app.location}</span>
                        </div>
                        <div class="timeline-match-badge">${app.match_score}% Match</div>
                    </div>
                    <div class="timeline-pipeline">${pipelineHTML}</div>
                    <div class="timeline-footer">
                        <span><i class="fas fa-calendar"></i> Applied: ${dateStr}</span>
                        <span><i class="fas fa-headset"></i> Mock Grade: ${interviewBadge}</span>
                    </div>`;

                    container.appendChild(card);
                });
            });
    }

    // ----------------- Feature 3: Interview Performance Trends -----------------
    function fetchInterviewHistory() {
        fetch('/api/interview/history')
            .then(res => res.json())
            .then(data => {
                const emptyDiv = document.getElementById('interview-history-empty');
                const chartWrap = document.getElementById('interview-history-chart-wrap');

                if (!data || data.length === 0) {
                    emptyDiv.style.display = 'block';
                    chartWrap.style.display = 'none';
                    return;
                }

                emptyDiv.style.display = 'none';
                chartWrap.style.display = 'block';

                const labels = data.map((d, i) => `Session ${i + 1}`);
                const avgScores = data.map(d => d.average_score);
                const techScores = data.map(d => d.technical_score);
                const commScores = data.map(d => d.communication_score);

                const ctx = document.getElementById('interviewTrendChart').getContext('2d');
                if (interviewTrendChart) interviewTrendChart.destroy();
                interviewTrendChart = new Chart(ctx, {
                    type: 'line',
                    data: {
                        labels,
                        datasets: [
                            {
                                label: 'Overall Score',
                                data: avgScores,
                                borderColor: '#00f2fe',
                                backgroundColor: 'rgba(0, 242, 254, 0.1)',
                                borderWidth: 2.5,
                                fill: true,
                                tension: 0.4,
                                pointRadius: 5,
                                pointBackgroundColor: '#00f2fe'
                            },
                            {
                                label: 'Technical',
                                data: techScores,
                                borderColor: '#00f5a0',
                                borderWidth: 2,
                                tension: 0.4,
                                pointRadius: 4,
                                pointBackgroundColor: '#00f5a0',
                                fill: false
                            },
                            {
                                label: 'Communication',
                                data: commScores,
                                borderColor: '#9b51e0',
                                borderWidth: 2,
                                tension: 0.4,
                                pointRadius: 4,
                                pointBackgroundColor: '#9b51e0',
                                fill: false
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                            x: {
                                grid: { display: false },
                                ticks: { color: '#d0d8e5', font: { family: 'Inter' } }
                            },
                            y: {
                                min: 0,
                                max: 100,
                                grid: { color: 'rgba(255,255,255,0.05)' },
                                ticks: { color: '#d0d8e5', font: { family: 'Inter' }, stepSize: 20 }
                            }
                        },
                        plugins: {
                            legend: {
                                position: 'top',
                                labels: { color: '#d0d8e5', font: { family: 'Inter', size: 11 }, padding: 15 }
                            }
                        }
                    }
                });

                // Render interview sessions table & certificates
                renderInterviewHistoryTable(data);
            });
    }

    // ----------------- Feature 5: Notifications -----------------
    let notifPollingInterval = null;

    function startNotificationPolling() {
        fetchNotifications();
        if (notifPollingInterval) clearInterval(notifPollingInterval);
        notifPollingInterval = setInterval(fetchNotifications, 15000);
    }

    function fetchNotifications() {
        fetch('/api/notifications')
            .then(res => res.json())
            .then(data => {
                if (!data || !data.notifications) return;
                const badge = document.getElementById('notif-badge');
                const list = document.getElementById('notif-list');

                if (data.unread_count > 0) {
                    badge.style.display = 'flex';
                    badge.textContent = data.unread_count > 9 ? '9+' : data.unread_count;
                } else {
                    badge.style.display = 'none';
                }

                if (data.notifications.length === 0) {
                    list.innerHTML = '<div class="notif-empty">No notifications yet.</div>';
                    return;
                }

                list.innerHTML = '';
                data.notifications.forEach(n => {
                    const item = document.createElement('div');
                    item.className = `notif-item ${n.is_read ? '' : 'unread'}`;
                    const timeStr = formatTimeAgoOrLocal(n.created_at);
                    item.innerHTML = `
                    <div class="notif-icon"><i class="fas ${n.icon || 'fa-bell'}"></i></div>
                    <div>
                        <div class="notif-text">${n.message}</div>
                        <div class="notif-time">${timeStr}</div>
                    </div>`;
                    list.appendChild(item);
                });
            });
    }

    // Notification bell toggle
    document.getElementById('notif-bell-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        const dropdown = document.getElementById('notif-dropdown');
        dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
    });

    // Mark all read
    document.getElementById('notif-mark-read-btn').addEventListener('click', () => {
        fetch('/api/notifications/read', { method: 'POST' })
            .then(() => {
                document.getElementById('notif-badge').style.display = 'none';
                document.querySelectorAll('.notif-item.unread').forEach(el => el.classList.remove('unread'));
            });
    });

    // Close dropdown on outside click
    document.addEventListener('click', (e) => {
        const dropdown = document.getElementById('notif-dropdown');
        const bell = document.getElementById('notif-bell-btn');
        if (!dropdown.contains(e.target) && !bell.contains(e.target)) {
            dropdown.style.display = 'none';
        }
    });

    // ----------------- Feature 6: Company Profiles -----------------
    const companyColors = {
        'Google': 'linear-gradient(135deg, #4285f4, #34a853)',
        'Microsoft': 'linear-gradient(135deg, #00a4ef, #7fba00)',
        'Meta': 'linear-gradient(135deg, #0081FB, #00C2FF)',
        'AWS': 'linear-gradient(135deg, #FF9900, #FF6B00)',
        'Netflix': 'linear-gradient(135deg, #E50914, #B20710)',
        'OpenAI': 'linear-gradient(135deg, #10A37F, #00D4AA)',
        'Cisco': 'linear-gradient(135deg, #049FD9, #04629E)',
        'Apple': 'linear-gradient(135deg, #555555, #000000)'
    };

    function fetchCompanies() {
        const grid = document.getElementById('companies-grid');
        grid.innerHTML = '<div style="text-align:center; padding: 3rem; color: var(--text-secondary); grid-column: 1/-1;"><i class="fas fa-spinner fa-spin" style="font-size:2rem;"></i></div>';

        fetch('/api/companies')
            .then(res => res.json())
            .then(data => {
                grid.innerHTML = '';
                if (!data || data.length === 0) {
                    grid.innerHTML = '<div style="text-align:center; padding:3rem; color: var(--text-secondary); grid-column: 1/-1;">No companies found.</div>';
                    return;
                }

                data.forEach(company => {
                    const card = document.createElement('div');
                    card.className = 'company-card';
                    const logo = company.name.charAt(0);
                    const bgColor = companyColors[company.name] || 'linear-gradient(135deg, #6366f1, #8b5cf6)';

                    let cultureHTML = '';
                    (company.culture || []).forEach(c => {
                        cultureHTML += `<span class="culture-tag">${c}</span>`;
                    });

                    let internshipsHTML = '';
                    (company.internships || []).forEach(intern => {
                        internshipsHTML += `
                        <div class="company-intern-item">
                            <div>
                                <span class="intern-title">${intern.title}</span>
                                <div style="font-size: 0.7rem; color: var(--text-secondary);"><i class="fas fa-location-dot" style="margin-right: 0.25rem;"></i>${intern.location} • ${intern.duration}</div>
                            </div>
                            <span class="intern-stipend">${intern.stipend}</span>
                        </div>`;
                    });

                    card.innerHTML = `
                    <div class="company-card-header">
                        <div class="company-logo" style="background: ${bgColor};">${logo}</div>
                        <div>
                            <h3>${company.name}</h3>
                            <span class="company-industry">${company.industry}</span>
                        </div>
                    </div>
                    <div class="company-meta">
                        <span><i class="fas fa-users"></i>${company.size}</span>
                        <span><i class="fas fa-location-dot"></i>${company.hq}</span>
                    </div>
                    <div class="culture-tags">${cultureHTML}</div>
                    <div class="company-internships">
                        <h4><i class="fas fa-briefcase" style="margin-right: 0.35rem;"></i>Open Positions (${company.internships.length})</h4>
                        ${internshipsHTML}
                    </div>`;
                    grid.appendChild(card);
                });
            });
    }

    // ==========================================================================
    // v3.0 PREMIUM SERVICES - JS ENGINES
    // ==========================================================================

    // ----------------- AI Career Path Advisor -----------------
    document.getElementById('roadmap-role-select').addEventListener('change', fetchCareerRoadmap);

    function fetchCareerRoadmap() {
        const role = document.getElementById('roadmap-role-select').value;
        const container = document.getElementById('roadmap-flow-container');
        container.innerHTML = '<i class="fas fa-spinner fa-spin" style="font-size:2rem; color:var(--accent-blue);"></i>';

        fetch(`/api/career-path?role=${encodeURIComponent(role)}`)
            .then(res => res.json())
            .then(data => {
                container.innerHTML = '';

                // Build the visual nodes connected horizontally
                data.nodes.forEach((node, idx) => {
                    const nodeEl = document.createElement('div');
                    nodeEl.className = `roadmap-node status-${node.status}`;
                    nodeEl.innerHTML = `
                    <div class="roadmap-node-label">${node.label}</div>
                    <div class="roadmap-node-type">${node.type}</div>
                `;
                    container.appendChild(nodeEl);

                    // Add connect arrow if not the last node
                    if (idx < data.nodes.length - 1) {
                        const arrowEl = document.createElement('div');
                        arrowEl.className = 'roadmap-connector-arrow';
                        arrowEl.innerHTML = '<i class="fas fa-chevron-right"></i>';
                        container.appendChild(arrowEl);
                    }
                });

                // Populate recommendations table
                const tbody = document.querySelector('#roadmap-courses-table tbody');
                tbody.innerHTML = '';

                const gaps = data.nodes.filter(n => n.type === 'gap');
                if (gaps.length === 0) {
                    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; color:var(--accent-green); font-weight:600; padding:1.5rem;"><i class="fas fa-check-circle"></i> No skill gaps detected for this path! You are fully job-ready.</td></tr>';
                    return;
                }

                gaps.forEach(node => {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                    <td style="font-weight: 700; color: #fff;">${node.label}</td>
                    <td>
                        <div style="font-size:0.9rem; color:#fff; font-weight:600;">${node.course}</div>
                        <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:0.25rem;">Self-paced syllabus study with project implementation parameters.</div>
                    </td>
                    <td><span class="score-badge" style="background:rgba(245,166,35,0.1); color:#f5a623; border: 1px solid rgba(245,166,35,0.25);">${node.time}</span></td>
                    <td><span class="score-badge" style="background:rgba(255,71,87,0.1); color:#ff4757; border: 1px solid rgba(255,71,87,0.25);">Gap Area</span></td>
                `;
                    tbody.appendChild(tr);
                });
            });
    }

    // ----------------- Smart Job Market Insights -----------------
    function fetchMarketInsights() {
        fetch('/api/market-insights')
            .then(res => res.json())
            .then(data => {
                // Update KPIs
                document.getElementById('market-postings').textContent = data.hiring_pulse.active_postings;
                document.getElementById('market-interviews').textContent = data.hiring_pulse.interviews_today;
                document.getElementById('market-offers').textContent = data.hiring_pulse.offers_released;
                document.getElementById('market-success').textContent = data.hiring_pulse.success_rate;

                // Render Heatmap Tiles
                const heatmap = document.getElementById('market-heatmap-grid');
                heatmap.innerHTML = '';
                data.trending_skills.forEach(item => {
                    const tile = document.createElement('div');
                    let heatClass = 'heat-low';
                    if (item.demand >= 90) heatClass = 'heat-high';
                    else if (item.demand >= 75) heatClass = 'heat-medium';

                    tile.className = `heat-tile ${heatClass}`;
                    tile.innerHTML = `
                    <div class="heat-tile-name">${item.skill}</div>
                    <div class="heat-tile-val">Demand: ${item.demand}% (${item.growth})</div>
                `;
                    heatmap.appendChild(tile);
                });

                // Sector Growth Chart
                const ctxSec = document.getElementById('marketSectorsChart').getContext('2d');
                if (marketSectorsChart) marketSectorsChart.destroy();
                marketSectorsChart = new Chart(ctxSec, {
                    type: 'bar',
                    data: {
                        labels: data.industry_growth.map(d => d.sector),
                        datasets: [{
                            label: 'Hiring Growth Index (%)',
                            data: data.industry_growth.map(d => d.growth),
                            backgroundColor: [
                                'rgba(0, 242, 254, 0.7)',
                                'rgba(155, 81, 224, 0.7)',
                                'rgba(0, 245, 160, 0.7)',
                                'rgba(255, 71, 87, 0.7)',
                                'rgba(245, 166, 35, 0.7)'
                            ],
                            borderWidth: 0,
                            borderRadius: 6
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { display: false }
                        },
                        scales: {
                            x: { grid: { display: false }, ticks: { color: '#d0d8e5' } },
                            y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#d0d8e5' } }
                        }
                    }
                });

                // Salary distribution chart
                const ctxSal = document.getElementById('marketSalaryChart').getContext('2d');
                if (marketSalaryChart) marketSalaryChart.destroy();
                marketSalaryChart = new Chart(ctxSal, {
                    type: 'line',
                    data: {
                        labels: data.salary_distribution.map(d => d.role),
                        datasets: [
                            {
                                label: 'Minimum Stipend (₹/mo)',
                                data: data.salary_distribution.map(d => d.min),
                                borderColor: 'rgba(255, 71, 87, 0.8)',
                                backgroundColor: 'transparent',
                                borderWidth: 2,
                                tension: 0.2
                            },
                            {
                                label: 'Average Stipend (₹/mo)',
                                data: data.salary_distribution.map(d => d.avg),
                                borderColor: 'rgba(0, 242, 254, 0.8)',
                                backgroundColor: 'rgba(0, 242, 254, 0.05)',
                                borderWidth: 3,
                                fill: true,
                                tension: 0.2
                            },
                            {
                                label: 'Maximum Stipend (₹/mo)',
                                data: data.salary_distribution.map(d => d.max),
                                borderColor: 'rgba(0, 245, 160, 0.8)',
                                backgroundColor: 'transparent',
                                borderWidth: 2,
                                tension: 0.2
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { labels: { color: '#d0d8e5' } }
                        },
                        scales: {
                            x: { grid: { display: false }, ticks: { color: '#d0d8e5' } },
                            y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#d0d8e5' } }
                        }
                    }
                });
                initROICalculator();
            });
    }

    // ----------------- Peer Comparison Analytics -----------------
    function fetchPeerComparison() {
        const container = document.getElementById('peer-comparison-container');
        container.style.display = 'grid';

        fetch('/api/peer-comparison')
            .then(res => res.json())
            .then(data => {
                document.getElementById('percentile-text').textContent = `Top ${data.percentile}%`;

                let msg = '';
                if (data.percentile <= 20) msg = 'Outstanding performance! You are leading the cohort index.';
                else if (data.percentile <= 50) msg = 'Above average bracket. Complete more certifications to hit top 10%.';
                else msg = 'Below median rank. Upskill using missing skill guidelines to boost positioning.';
                document.getElementById('percentile-feedback').textContent = msg;

                // Render Peer Radar Chart
                const ctxPeer = document.getElementById('peerRadarChart').getContext('2d');
                if (peerRadarChart) peerRadarChart.destroy();

                const u = data.user_metrics;
                const c = data.cohort_averages;

                peerRadarChart = new Chart(ctxPeer, {
                    type: 'radar',
                    data: {
                        labels: ['CGPA Index', 'Skills Parsed', 'Projects', 'Certifications', 'Experience (Months)'],
                        datasets: [
                            {
                                label: 'Your Metric',
                                data: [u.cgpa, u.skills, u.projects, u.certs, u.experience],
                                borderColor: 'rgba(0, 242, 254, 1)',
                                backgroundColor: 'rgba(0, 242, 254, 0.2)',
                                borderWidth: 2
                            },
                            {
                                label: 'Cohort Average',
                                data: [c.cgpa, c.skills, c.projects, c.certs, c.experience],
                                borderColor: 'rgba(155, 81, 224, 1)',
                                backgroundColor: 'rgba(155, 81, 224, 0.1)',
                                borderWidth: 2
                            }
                        ]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { position: 'bottom', labels: { color: '#d0d8e5' } }
                        },
                        scales: {
                            r: {
                                angleLines: { color: 'rgba(255,255,255,0.05)' },
                                grid: { color: 'rgba(255,255,255,0.05)' },
                                pointLabels: { color: '#d0d8e5', font: { size: 10 } },
                                ticks: { display: false }
                            }
                        }
                    }
                });
            });
    }

    // ----------------- Cover Letter Engine -----------------
    function populateCoverLetterRoles(recommendations) {
        const select = document.getElementById('cover-letter-role-select');
        select.innerHTML = '<option value="">-- Select Target Internship --</option>';
        if (!recommendations || recommendations.length === 0) return;

        recommendations.forEach(rec => {
            const opt = document.createElement('option');
            opt.value = JSON.stringify({ role: rec.title, company: rec.company });
            opt.textContent = `${rec.title} at ${rec.company}`;
            select.appendChild(opt);
        });
    }

    document.getElementById('generate-cover-btn').addEventListener('click', () => {
        const val = document.getElementById('cover-letter-role-select').value;
        if (!val) {
            alert('Please select a target internship first.');
            return;
        }

        const data = JSON.parse(val);
        const btn = document.getElementById('generate-cover-btn');
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating';

        fetch('/api/generate-cover-letter', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                role_title: data.role,
                company_name: data.company
            })
        })
            .then(res => res.json())
            .then(resData => {
                btn.disabled = false;
                btn.innerHTML = '<i class="fas fa-wand-magic-sparkles"></i> Generate';

                document.getElementById('cover-letter-result-group').style.display = 'block';
                document.getElementById('builder-cover-letter').value = resData.cover_letter;
            });
    });

    document.getElementById('export-cover-pdf-btn').addEventListener('click', () => {
        const text = document.getElementById('builder-cover-letter').value;
        if (!text.trim()) return;

        // Populate printable print-text block
        document.getElementById('cover-letter-print-text').textContent = text;

        // Hide resume paper during this specific print job
        const originalResumeStyle = document.getElementById('resume-paper-container').style.display;
        document.getElementById('resume-paper-container').style.display = 'none';

        // Show cover letter paper
        document.getElementById('cover-letter-paper-container').style.display = 'block';
        runScopedPrint('printing-cover-letter', () => {
            document.getElementById('resume-paper-container').style.display = originalResumeStyle;
            document.getElementById('cover-letter-paper-container').style.display = 'none';
        });
    });

    // ----------------- Light (Default Institutional) / Dark Theme Switcher -----------------
    const themeBtn = document.getElementById('theme-toggle-btn');
    const savedTheme = localStorage.getItem('theme');

    // Default to clean Light institutional theme unless explicitly saved as 'dark'
    if (savedTheme === 'dark') {
        document.body.classList.add('theme-dark');
        document.body.classList.remove('theme-light');
        if (themeBtn) themeBtn.innerHTML = '<i class="fas fa-sun" title="Switch to Light Theme"></i>';
    } else {
        document.body.classList.remove('theme-dark');
        document.body.classList.add('theme-light');
        if (themeBtn) themeBtn.innerHTML = '<i class="fas fa-moon" title="Switch to Dark Theme"></i>';
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            if (document.body.classList.contains('theme-dark')) {
                document.body.classList.remove('theme-dark');
                document.body.classList.add('theme-light');
                localStorage.setItem('theme', 'light');
                themeBtn.innerHTML = '<i class="fas fa-moon" title="Switch to Dark Theme"></i>';
            } else {
                document.body.classList.add('theme-dark');
                document.body.classList.remove('theme-light');
                localStorage.setItem('theme', 'dark');
                themeBtn.innerHTML = '<i class="fas fa-sun" title="Switch to Light Theme"></i>';
            }
        });
    }

    // ----------------- Onboarding Tour -----------------
    const tourSteps = [
        {
            title: "Resume Parser & Employability Score",
            location: "Left Sidebar ➔ Placement Matching ➔ Resume Parser",
            tabId: "student-dashboard",
            targetSelector: "#upload-zone",
            beaconLabel: "Resume Parser",
            text: "Upload your resume (PDF/TXT) here. Our NLP parser and ML Random Forest classifier extract your skills, predict your Employability Score, and generate resume recommendations."
        },
        {
            title: "Interactive Resume Builder",
            location: "Left Sidebar ➔ Resume Builder",
            tabId: "resume-builder-panel",
            targetSelector: "#resume-builder-form",
            beaconLabel: "Resume Builder Form",
            text: "Build and customize your resume with real-time live A4 preview, switch corporate color templates, and generate tailored cover letters for your applications."
        },
        {
            title: "AI Technical Mock Interview Coach",
            location: "Left Sidebar ➔ AI Interview Coach",
            tabId: "mock-interview-panel",
            targetSelector: ".terminal-card",
            beaconLabel: "AI Interview Terminal",
            text: "Practice technical verbal interviews in this terminal. The AI evaluates concept accuracy, detects verbal filler words, and awards verification certificates for scores ≥ 70%."
        },
        {
            title: "Job Market Trends & Intelligence",
            location: "Left Sidebar ➔ Market Insights",
            tabId: "market-insights-panel",
            targetSelector: "#market-insights-panel .grid-container",
            beaconLabel: "Market Intelligence",
            text: "Inspect active technology placement numbers, industry sector distributions, trending skill requirements, and entry-level stipend curves across top tech domains."
        }
    ];

    let currentTourStep = 0;
    let tourActiveTarget = null;

    function startOnboardingTour(force = false) {
        if (!force && localStorage.getItem('tour_completed_v2')) return;

        currentTourStep = 0;
        const overlay = document.getElementById('onboarding-tour-overlay');
        if (overlay) {
            overlay.style.display = 'block';
            showTourStep(0);
        }
    }

    function positionTourCard(target) {
        const card = document.getElementById('tour-card-el');
        if (!card || !target) return;

        const rect = target.getBoundingClientRect();
        const cardWidth = Math.min(380, window.innerWidth - 30);
        card.style.width = `${cardWidth}px`;
        card.style.position = 'fixed';
        card.style.zIndex = '10005';

        const vW = window.innerWidth;
        const vH = window.innerHeight;
        const cardH = card.offsetHeight || 260;

        let left, top;
        let arrowClass = 'arrow-left';

        // 1. Try placing to the right of target if there is room
        if (rect.right + cardWidth + 25 < vW && rect.right > 280) {
            left = rect.right + 20;
            top = Math.max(25, Math.min(vH - cardH - 25, rect.top + (rect.height / 2) - (cardH / 2)));
            arrowClass = 'arrow-left';
        }
        // 2. Try placing below target
        else if (rect.bottom + cardH + 30 < vH && rect.bottom > 0) {
            left = Math.max(300, Math.min(vW - cardWidth - 25, rect.left + (rect.width / 2) - (cardWidth / 2)));
            top = rect.bottom + 16;
            arrowClass = 'arrow-top';
        }
        // 3. Try placing above target
        else if (rect.top - cardH - 30 > 0) {
            left = Math.max(300, Math.min(vW - cardWidth - 25, rect.left + (rect.width / 2) - (cardWidth / 2)));
            top = Math.max(20, rect.top - cardH - 16);
            arrowClass = 'arrow-bottom';
        }
        // 4. Try placing to the left of target (outside sidebar width 280px)
        else if (rect.left - cardWidth - 25 > 280) {
            left = rect.left - cardWidth - 20;
            top = Math.max(25, Math.min(vH - cardH - 25, rect.top + (rect.height / 2) - (cardH / 2)));
            arrowClass = 'arrow-right';
        }
        // Fallback: Safe centered position in workspace
        else {
            left = Math.max(300, Math.min(vW - cardWidth - 25, (vW + 280) / 2 - cardWidth / 2));
            top = Math.max(30, Math.min(vH - cardH - 30, vH / 2 - cardH / 2));
            arrowClass = 'no-arrow';
        }

        card.style.left = `${Math.round(left)}px`;
        card.style.top = `${Math.round(top)}px`;
        card.className = `tour-card ${arrowClass}`;
    }

    // Reposition card on resize or scroll while tour is open
    window.addEventListener('resize', () => {
        const overlay = document.getElementById('onboarding-tour-overlay');
        if (overlay && overlay.style.display !== 'none' && tourActiveTarget) {
            positionTourCard(tourActiveTarget);
        }
    });

    window.addEventListener('scroll', () => {
        const overlay = document.getElementById('onboarding-tour-overlay');
        if (overlay && overlay.style.display !== 'none' && tourActiveTarget) {
            positionTourCard(tourActiveTarget);
        }
    }, true);

    function showTourStep(idx) {
        const step = tourSteps[idx];
        document.getElementById('tour-step-idx').textContent = `Step ${idx + 1} of ${tourSteps.length}`;
        document.getElementById('tour-title-el').textContent = step.title;
        document.getElementById('tour-text-el').textContent = step.text;

        const locText = document.getElementById('tour-location-text');
        if (locText) locText.textContent = step.location;

        // Remove previous spotlights, beacons, and sidebar highlights
        document.querySelectorAll('.tour-spotlight').forEach(el => el.classList.remove('tour-spotlight'));
        document.querySelectorAll('.tour-sidebar-highlight').forEach(el => el.classList.remove('tour-sidebar-highlight'));
        document.querySelectorAll('.tour-locator-beacon').forEach(el => el.remove());

        // Switch to the relevant tab in the UI
        const tabBtn = document.querySelector(`.menu-btn[data-tab="${step.tabId}"]`);
        if (tabBtn) {
            tabBtn.click();
            tabBtn.classList.add('tour-sidebar-highlight');
        }

        // Wait for tab transition and layout
        setTimeout(() => {
            const target = document.querySelector(step.targetSelector) || tabBtn;
            tourActiveTarget = target;
            if (target) {
                target.classList.add('tour-spotlight');

                // Attach pulsating beacon pin
                const beacon = document.createElement('div');
                beacon.className = 'tour-locator-beacon';
                beacon.innerHTML = `<i class="fas fa-crosshairs"></i> ${step.beaconLabel}`;

                const computedPos = window.getComputedStyle(target).position;
                if (computedPos === 'static') {
                    target.style.position = 'relative';
                }
                target.appendChild(beacon);

                // Smoothly scroll target into view
                target.scrollIntoView({ behavior: 'smooth', block: 'center' });

                // Position card adjacent to target
                positionTourCard(target);
            }
        }, 150);

        document.getElementById('tour-prev-btn').style.display = idx > 0 ? 'inline-block' : 'none';
        document.getElementById('tour-next-btn').textContent = idx === tourSteps.length - 1 ? 'Finish' : 'Next';
    }

    document.getElementById('tour-next-btn').addEventListener('click', () => {
        if (currentTourStep < tourSteps.length - 1) {
            currentTourStep++;
            showTourStep(currentTourStep);
        } else {
            closeTour();
        }
    });

    document.getElementById('tour-prev-btn').addEventListener('click', () => {
        if (currentTourStep > 0) {
            currentTourStep--;
            showTourStep(currentTourStep);
        }
    });

    document.getElementById('tour-skip-btn').addEventListener('click', closeTour);

    const tourBackdrop = document.getElementById('onboarding-tour-backdrop');
    if (tourBackdrop) {
        tourBackdrop.addEventListener('click', closeTour);
    }

    const restartTourBtn = document.getElementById('restart-tour-btn');
    if (restartTourBtn) {
        restartTourBtn.addEventListener('click', () => {
            startOnboardingTour(true);
        });
    }

    function closeTour() {
        document.getElementById('onboarding-tour-overlay').style.display = 'none';
        document.querySelectorAll('.tour-spotlight').forEach(el => el.classList.remove('tour-spotlight'));
        document.querySelectorAll('.tour-sidebar-highlight').forEach(el => el.classList.remove('tour-sidebar-highlight'));
        document.querySelectorAll('.tour-locator-beacon').forEach(el => el.remove());
        tourActiveTarget = null;
        localStorage.setItem('tour_completed_v2', 'true');

        // Return to student dashboard
        const defaultTab = document.querySelector('.menu-btn[data-tab="student-dashboard"]');
        if (defaultTab) defaultTab.click();
    }

    // ----------------- Recruiter Kanban Pipeline -----------------
    const viewTableBtn = document.getElementById('view-mode-table-btn');
    const viewKanbanBtn = document.getElementById('view-mode-kanban-btn');
    const recruiterTableCard = document.getElementById('recruiter-table-card');
    const recruiterKanbanContainer = document.getElementById('recruiter-kanban-container');

    viewTableBtn.addEventListener('click', () => {
        viewTableBtn.classList.add('active');
        viewTableBtn.classList.replace('btn-secondary', 'btn-primary');
        viewKanbanBtn.classList.remove('active');
        viewKanbanBtn.classList.replace('btn-primary', 'btn-secondary');

        recruiterTableCard.style.display = 'block';
        recruiterKanbanContainer.style.display = 'none';
        document.getElementById('kanban-bulk-actions').style.display = 'none';
    });

    viewKanbanBtn.addEventListener('click', () => {
        viewKanbanBtn.classList.add('active');
        viewKanbanBtn.classList.replace('btn-secondary', 'btn-primary');
        viewTableBtn.classList.remove('active');
        viewTableBtn.classList.replace('btn-primary', 'btn-secondary');

        recruiterTableCard.style.display = 'none';
        recruiterKanbanContainer.style.display = 'flex';
        updateBulkActionsDisplay();
    });

    function renderRecruiterKanban(candidates) {
        const stages = ['Screening', 'Interviewing', 'Shortlisted', 'Offered', 'Rejected'];

        stages.forEach(stage => {
            const colWrapper = document.getElementById(`kanban-${stage.toLowerCase()}-cards`);
            colWrapper.innerHTML = '';

            const list = candidates.filter(c => c.status === stage);

            // Update count badges
            colWrapper.parentElement.querySelector('.count-badge').textContent = list.length;

            if (list.length === 0) {
                colWrapper.innerHTML = `<div style="text-align:center; padding:1.5rem; font-size:0.75rem; color:var(--text-secondary); border: 1px dashed rgba(255,255,255,0.02); border-radius:8px;">Empty</div>`;
                return;
            }

            list.forEach(c => {
                const card = document.createElement('div');
                card.className = 'kanban-card';
                card.draggable = true;

                card.addEventListener('dragstart', (e) => {
                    e.dataTransfer.setData('text/plain', c.student_email);
                    e.dataTransfer.setData('internship-id', c.internship_id);
                    card.classList.add('dragging');
                });

                card.addEventListener('dragend', () => {
                    card.classList.remove('dragging');
                });

                const gradeHTML = c.interview_score !== null ?
                    `<span style="color:var(--accent-green); font-weight:700;">Grade: ${c.interview_score}</span>` :
                    `<span style="color:var(--text-secondary);">No Mock</span>`;

                card.innerHTML = `
                    <div class="kanban-card-title">${c.student_name}</div>
                    <div class="kanban-card-role">${c.internship_title}</div>
                    <div class="kanban-card-meta">
                        <span class="score-badge">${c.match_score}% Match</span>
                        ${gradeHTML}
                    </div>
                `;

                colWrapper.appendChild(card);
            });
        });

        initKanbanDragAndDrop();
    }

    function initKanbanDragAndDrop() {
        const columns = document.querySelectorAll('.kanban-column');
        columns.forEach(col => {
            col.addEventListener('dragover', (e) => {
                e.preventDefault();
            });
            col.addEventListener('drop', (e) => {
                e.preventDefault();
                const email = e.dataTransfer.getData('text/plain');
                const intIdStr = e.dataTransfer.getData('internship-id');
                const newStatus = col.dataset.status;

                if (email && intIdStr) {
                    const intId = parseInt(intIdStr);
                    updateCandidateStatus(email, intId, newStatus);
                }
            });
        });
    }

    // ----------------- Candidate Comparison Modal -----------------
    const comparisonModal = document.getElementById('candidate-comparison-modal');
    const compareCloseBtn = document.getElementById('compare-modal-close-btn');
    const compareSwapBtn = document.getElementById('compare-swap-btn');

    document.getElementById('comparison-toggle-btn').addEventListener('click', () => {
        const selectA = document.getElementById('compare-candidate-a');
        const selectB = document.getElementById('compare-candidate-b');

        // If recruiter checked 2 candidates in the table, auto-load them!
        const checked = Array.from(document.querySelectorAll('.candidate-checkbox:checked'));
        if (checked.length >= 2 && currentCandidatesList.length >= 2) {
            const cA = currentCandidatesList.find(c => c.student_email === checked[0].dataset.email && String(c.internship_id) === String(checked[0].dataset.id));
            const cB = currentCandidatesList.find(c => c.student_email === checked[1].dataset.email && String(c.internship_id) === String(checked[1].dataset.id));
            if (cA) selectA.value = String(cA.application_id);
            if (cB) selectB.value = String(cB.application_id);
        } else if ((!selectA.value || !selectB.value) && currentCandidatesList.length >= 1) {
            selectA.value = String(currentCandidatesList[0].application_id);
            // Pick a different applicant/student first if available
            const distinctCandidate = currentCandidatesList.find((c, idx) => idx > 0 && c.student_email !== currentCandidatesList[0].student_email) || currentCandidatesList[1] || currentCandidatesList[0];
            selectB.value = String(distinctCandidate.application_id);
        }

        comparisonModal.style.display = 'block';
        updateComparisonChart();
    });

    compareCloseBtn.addEventListener('click', () => {
        comparisonModal.style.display = 'none';
    });

    if (compareSwapBtn) {
        compareSwapBtn.addEventListener('click', () => {
            const selectA = document.getElementById('compare-candidate-a');
            const selectB = document.getElementById('compare-candidate-b');
            const tmp = selectA.value;
            selectA.value = selectB.value;
            selectB.value = tmp;
            updateComparisonChart();
        });
    }

    document.getElementById('compare-candidate-a').addEventListener('change', updateComparisonChart);
    document.getElementById('compare-candidate-b').addEventListener('change', updateComparisonChart);

    function populateComparisonSelects(candidates) {
        const selectA = document.getElementById('compare-candidate-a');
        const selectB = document.getElementById('compare-candidate-b');

        const prevA = selectA.value;
        const prevB = selectB.value;

        selectA.innerHTML = '<option value="">-- Select Candidate A --</option>';
        selectB.innerHTML = '<option value="">-- Select Candidate B --</option>';

        candidates.forEach(c => {
            const label = `${c.student_name} — ${c.internship_title} (${c.match_score}% | CGPA ${c.cgpa})`;
            const optA = document.createElement('option');
            optA.value = String(c.application_id);
            optA.textContent = label;
            selectA.appendChild(optA);

            const optB = document.createElement('option');
            optB.value = String(c.application_id);
            optB.textContent = label;
            selectB.appendChild(optB);
        });

        if (prevA && candidates.some(c => String(c.application_id) === prevA)) selectA.value = prevA;
        if (prevB && candidates.some(c => String(c.application_id) === prevB)) selectB.value = prevB;
    }

    function getCandidateCompositeScore(c) {
        if (!c) return 0;
        const cgpaPct = (Number(c.cgpa || 0) / 10.0) * 100;
        const projPct = Math.min(100, (Number(c.projects_count || 0) / 5.0) * 100);
        const expPct = Math.min(100, (Number(c.experience_months || 0) / 12.0) * 100);
        const empPct = Number(c.employability_score || 50);
        const matchPct = Number(c.match_score || 0);
        return Math.round((0.30 * matchPct + 0.25 * empPct + 0.20 * cgpaPct + 0.15 * projPct + 0.10 * expPct) * 10) / 10;
    }

    function buildRadarMetrics(c) {
        const cgpaPct = Math.min(100, Math.round((Number(c.cgpa || 0) / 10.0) * 100));
        const projPct = Math.min(100, Number(c.projects_count || 0) * 20);
        const certPct = Math.min(100, Number(c.certifications_count || 0) * 20);
        const skillCov = Math.min(100, Math.round(Number(c.skill_coverage_pct || 0)));
        const matchPct = Math.min(100, Math.round(Number(c.match_score || 0)));
        const empPct = Math.min(100, Math.round(Number(c.employability_score || 50)));
        return [matchPct, empPct, cgpaPct, projPct, certPct, skillCov];
    }

    function buildBarMetrics(c) {
        const cgpaPct = Math.min(100, Math.round((Number(c.cgpa || 0) / 10.0) * 100));
        const projPct = Math.min(100, Number(c.projects_count || 0) * 20);
        const certPct = Math.min(100, Number(c.certifications_count || 0) * 20);
        const expPct = Math.min(100, Math.round((Number(c.experience_months || 0) / 12.0) * 100));
        const matchPct = Math.min(100, Math.round(Number(c.match_score || 0)));
        const empPct = Math.min(100, Math.round(Number(c.employability_score || 50)));
        return [cgpaPct, projPct, certPct, expPct, matchPct, empPct];
    }

    function updateComparisonChart() {
        const appIdA = document.getElementById('compare-candidate-a').value;
        const appIdB = document.getElementById('compare-candidate-b').value;

        const candidateA = currentCandidatesList.find(c => String(c.application_id) === appIdA);
        const candidateB = currentCandidatesList.find(c => String(c.application_id) === appIdB);

        const colors = getChartThemeColors();
        const summary = document.getElementById('compare-summary-metrics');
        const winnerBanner = document.getElementById('compare-winner-banner');
        const skillsBox = document.getElementById('compare-skills-breakdown');

        // 1. Verdict Banner
        if (winnerBanner) {
            if (candidateA && candidateB) {
                const compA = getCandidateCompositeScore(candidateA);
                const compB = getCandidateCompositeScore(candidateB);
                const diff = Math.abs(compA - compB).toFixed(1);
                if (compA === compB) {
                    winnerBanner.innerHTML = `
                        <div style="display:flex; align-items:center; gap:0.65rem;">
                            <i class="fas fa-scale-balanced" style="color:var(--accent-blue); font-size:1.1rem;"></i>
                            <span style="font-size:0.85rem; color:var(--text-primary); font-weight:600;">Exact Tie (${compA} Composite Score) — Evaluate live technical interview responses to break tie.</span>
                        </div>`;
                } else {
                    const winner = compA > compB ? candidateA : candidateB;
                    const runner = compA > compB ? candidateB : candidateA;
                    const reasons = [];
                    if (winner.match_score > runner.match_score) reasons.push(`+${(winner.match_score - runner.match_score).toFixed(1)}% role match`);
                    if (winner.cgpa > runner.cgpa) reasons.push(`higher CGPA (${winner.cgpa})`);
                    if (winner.projects_count > runner.projects_count) reasons.push(`${winner.projects_count} vs ${runner.projects_count} projects`);
                    if (winner.experience_months > runner.experience_months) reasons.push(`${winner.experience_months}m experience`);
                    if (reasons.length === 0) reasons.push('stronger composite profile balance');

                    winnerBanner.innerHTML = `
                        <div style="display:flex; align-items:center; gap:0.65rem;">
                            <i class="fas fa-trophy" style="color:#10b981; font-size:1.15rem;"></i>
                            <div style="font-size:0.84rem; color:var(--text-primary);">
                                <strong>AI Recommended Lead: ${winner.student_name}</strong>
                                <span style="color:var(--text-secondary);"> (${winner.internship_title}) leads by <strong>+${diff}</strong> composite points due to ${reasons.join(', ')}.</span>
                            </div>
                        </div>
                        <span style="font-size:0.75rem; font-weight:700; color:#10b981; background:rgba(16,185,129,0.14); padding:0.25rem 0.65rem; border-radius:99px;">
                            Composite: ${Math.max(compA, compB)} vs ${Math.min(compA, compB)}
                        </span>`;
                }
            } else {
                winnerBanner.innerHTML = `<span style="font-size:0.82rem; color:var(--text-secondary);"><i class="fas fa-circle-info"></i> Select two applicants above to compute head-to-head AI comparison.</span>`;
            }
        }

        // 2. Charts (Radar + Bar)
        const radarDatasets = [];
        const barDatasets = [];

        if (candidateA) {
            radarDatasets.push({
                label: `${candidateA.student_name} (${candidateA.internship_title})`,
                data: buildRadarMetrics(candidateA),
                borderColor: colors.cyanBorder,
                backgroundColor: colors.cyanBg,
                pointBackgroundColor: colors.cyanBorder,
                borderWidth: 2.5
            });
            barDatasets.push({
                label: `${candidateA.student_name}`,
                data: buildBarMetrics(candidateA),
                backgroundColor: colors.cyanBg,
                borderColor: colors.cyanBorder,
                borderWidth: 1.5,
                borderRadius: 5,
                rawCand: candidateA
            });
        }

        if (candidateB) {
            radarDatasets.push({
                label: `${candidateB.student_name} (${candidateB.internship_title})`,
                data: buildRadarMetrics(candidateB),
                borderColor: colors.purpleBorder,
                backgroundColor: colors.purpleBg,
                pointBackgroundColor: colors.purpleBorder,
                borderWidth: 2.5
            });
            barDatasets.push({
                label: `${candidateB.student_name}`,
                data: buildBarMetrics(candidateB),
                backgroundColor: colors.purpleBg,
                borderColor: colors.purpleBorder,
                borderWidth: 1.5,
                borderRadius: 5,
                rawCand: candidateB
            });
        }

        const radarCtx = document.getElementById('candidateCompareChart').getContext('2d');
        if (candidateCompareChart) candidateCompareChart.destroy();
        candidateCompareChart = new Chart(radarCtx, {
            type: 'radar',
            data: {
                labels: ['Role Match %', 'Employability %', 'Academic CGPA', 'Projects Depth', 'Certifications', 'Required Skill Fit %'],
                datasets: radarDatasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { color: colors.textColor, boxWidth: 12, font: { size: 11 } } }
                },
                scales: {
                    r: {
                        min: 0,
                        max: 100,
                        angleLines: { color: colors.angleLineColor },
                        grid: { color: colors.gridColor },
                        pointLabels: { color: colors.textColor, font: { size: 11, weight: '600' } },
                        ticks: {
                            stepSize: 25,
                            color: colors.subtextColor,
                            backdropColor: 'transparent',
                            font: { size: 9 }
                        }
                    }
                }
            }
        });

        const barCanvas = document.getElementById('candidateCompareBarChart');
        if (barCanvas) {
            const barCtx = barCanvas.getContext('2d');
            if (candidateCompareBarChart) candidateCompareBarChart.destroy();
            candidateCompareBarChart = new Chart(barCtx, {
                type: 'bar',
                data: {
                    labels: ['CGPA (/10)', 'Projects (/5)', 'Certs (/5)', 'Exp (12m)', 'Role Match', 'Employability'],
                    datasets: barDatasets
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'bottom', labels: { color: colors.textColor, boxWidth: 12, font: { size: 11 } } },
                        tooltip: {
                            callbacks: {
                                label: function (context) {
                                    const cand = context.dataset.rawCand;
                                    const idx = context.dataIndex;
                                    if (!cand) return `${context.dataset.label}: ${context.parsed.y}%`;
                                    if (idx === 0) return `${cand.student_name}: ${cand.cgpa} / 10.0 CGPA (${context.parsed.y}%)`;
                                    if (idx === 1) return `${cand.student_name}: ${cand.projects_count} Projects (${context.parsed.y}%)`;
                                    if (idx === 2) return `${cand.student_name}: ${cand.certifications_count} Certifications (${context.parsed.y}%)`;
                                    if (idx === 3) return `${cand.student_name}: ${cand.experience_months} Months Exp (${context.parsed.y}%)`;
                                    if (idx === 4) return `${cand.student_name}: ${cand.match_score}% Role Match`;
                                    return `${cand.student_name}: ${cand.employability_score}% Employability`;
                                }
                            }
                        }
                    },
                    scales: {
                        x: {
                            ticks: { color: colors.textColor, font: { size: 10 } },
                            grid: { display: false }
                        },
                        y: {
                            min: 0,
                            max: 100,
                            ticks: { color: colors.subtextColor, callback: v => `${v}%` },
                            grid: { color: colors.gridColor }
                        }
                    }
                }
            });
        }

        // 3. Detailed Metric Comparison Table
        if (summary) {
            if (!candidateA && !candidateB) {
                summary.innerHTML = '<div style="color:var(--text-secondary); font-size:0.82rem;">Select at least one applicant to inspect metrics.</div>';
            } else {
                const metricRow = (label, valA, valB, rawA, rawB, higherWins = true) => {
                    let winA = '', winB = '';
                    if (candidateA && candidateB && rawA !== null && rawB !== null && rawA !== rawB) {
                        const aWins = higherWins ? rawA > rawB : rawA < rawB;
                        if (aWins) winA = ' <span style="color:#10b981; font-size:0.72rem; font-weight:700;">★ Lead</span>';
                        else winB = ' <span style="color:#10b981; font-size:0.72rem; font-weight:700;">★ Lead</span>';
                    }
                    return `
                        <tr>
                            <td style="font-weight:600; color:var(--text-secondary);">${label}</td>
                            <td style="font-weight:600; color:var(--text-primary);">${candidateA ? valA + winA : '—'}</td>
                            <td style="font-weight:600; color:var(--text-primary);">${candidateB ? valB + winB : '—'}</td>
                        </tr>`;
                };

                const nameA = candidateA ? `${candidateA.student_name}` : 'Candidate A';
                const nameB = candidateB ? `${candidateB.student_name}` : 'Candidate B';

                summary.innerHTML = `
                    <table class="custom-table compare-matrix-table" style="width:100%; font-size:0.8rem;">
                        <thead>
                            <tr>
                                <th style="width:28%;">Evaluation Criterion</th>
                                <th style="width:36%; color:#00d2ff;">${nameA}</th>
                                <th style="width:36%; color:#9b51e0;">${nameB}</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${metricRow('Target Role & Company',
                                candidateA ? `${candidateA.internship_title} (${candidateA.company || 'Tech'})` : '—',
                                candidateB ? `${candidateB.internship_title} (${candidateB.company || 'Tech'})` : '—',
                                null, null)}
                            ${metricRow('Academic CGPA',
                                candidateA ? `${candidateA.cgpa} / 10.0` : '—',
                                candidateB ? `${candidateB.cgpa} / 10.0` : '—',
                                candidateA ? Number(candidateA.cgpa) : null,
                                candidateB ? Number(candidateB.cgpa) : null)}
                            ${metricRow('Projects Completed',
                                candidateA ? `${candidateA.projects_count} Projects` : '—',
                                candidateB ? `${candidateB.projects_count} Projects` : '—',
                                candidateA ? Number(candidateA.projects_count) : null,
                                candidateB ? Number(candidateB.projects_count) : null)}
                            ${metricRow('Work / Intern Experience',
                                candidateA ? `${candidateA.experience_months} Months` : '—',
                                candidateB ? `${candidateB.experience_months} Months` : '—',
                                candidateA ? Number(candidateA.experience_months) : null,
                                candidateB ? Number(candidateB.experience_months) : null)}
                            ${metricRow('Certifications Earned',
                                candidateA ? `${candidateA.certifications_count} Certifications` : '—',
                                candidateB ? `${candidateB.certifications_count} Certifications` : '—',
                                candidateA ? Number(candidateA.certifications_count) : null,
                                candidateB ? Number(candidateB.certifications_count) : null)}
                            ${metricRow('AI Role Match Score',
                                candidateA ? `${candidateA.match_score}%` : '—',
                                candidateB ? `${candidateB.match_score}%` : '—',
                                candidateA ? Number(candidateA.match_score) : null,
                                candidateB ? Number(candidateB.match_score) : null)}
                            ${metricRow('Employability Index',
                                candidateA ? `${candidateA.employability_score}% (${candidateA.placement_readiness})` : '—',
                                candidateB ? `${candidateB.employability_score}% (${candidateB.placement_readiness})` : '—',
                                candidateA ? Number(candidateA.employability_score) : null,
                                candidateB ? Number(candidateB.employability_score) : null)}
                            ${metricRow('Required Skill Coverage',
                                candidateA ? `${candidateA.skill_coverage_pct}% (${(candidateA.matched_skills || []).length}/${(candidateA.required_skills || []).length})` : '—',
                                candidateB ? `${candidateB.skill_coverage_pct}% (${(candidateB.matched_skills || []).length}/${(candidateB.required_skills || []).length})` : '—',
                                candidateA ? Number(candidateA.skill_coverage_pct) : null,
                                candidateB ? Number(candidateB.skill_coverage_pct) : null)}
                            ${metricRow('Total Tech Skills Parsed',
                                candidateA ? `${(candidateA.skills || []).length} Skills` : '—',
                                candidateB ? `${(candidateB.skills || []).length} Skills` : '—',
                                candidateA ? (candidateA.skills || []).length : null,
                                candidateB ? (candidateB.skills || []).length : null)}
                            ${metricRow('Mock Interview Grade',
                                candidateA ? (candidateA.interview_score != null ? `${candidateA.interview_score}/100` : 'Not Attempted') : '—',
                                candidateB ? (candidateB.interview_score != null ? `${candidateB.interview_score}/100` : 'Not Attempted') : '—',
                                candidateA && candidateA.interview_score != null ? Number(candidateA.interview_score) : -1,
                                candidateB && candidateB.interview_score != null ? Number(candidateB.interview_score) : -1)}
                            ${metricRow('Current Pipeline Stage',
                                candidateA ? `${candidateA.status}` : '—',
                                candidateB ? `${candidateB.status}` : '—',
                                null, null)}
                        </tbody>
                    </table>`;
            }
        }

        // 4. Skills Alignment Cards
        if (skillsBox) {
            const renderSkillCol = (cand, accentHex, tagLabel) => {
                if (!cand) return `<div style="border:1px solid var(--border-color); border-radius:10px; padding:1rem; color:var(--text-secondary); font-size:0.8rem;">Select ${tagLabel}</div>`;
                const matched = (cand.matched_skills || []).map(s => `<span class="skill-tag matched">✓ ${s}</span>`).join('') || '<span style="font-size:0.75rem; color:var(--text-muted);">None</span>';
                const missing = (cand.missing_skills || []).map(s => `<span class="skill-tag missing">✗ ${s}</span>`).join('') || '<span style="font-size:0.75rem; color:#10b981;">Zero critical gaps!</span>';
                const extra = (cand.skills || []).filter(s => !(cand.matched_skills || []).includes(s.toLowerCase())).slice(0, 6).map(s => `<span class="skill-tag">${s}</span>`).join('');
                return `
                    <div class="compare-skill-card" style="border:1px solid var(--border-color); background:rgba(0,0,0,0.16); border-radius:10px; padding:1rem;">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.6rem;">
                            <strong style="font-size:0.88rem; color:${accentHex};">${cand.student_name} • ${cand.internship_title}</strong>
                            <span style="font-size:0.72rem; color:var(--text-secondary);">${cand.active_resume_filename || 'Profile Data'}</span>
                        </div>
                        <div style="font-size:0.72rem; font-weight:700; color:#10b981; margin-bottom:0.3rem;">Matched Required Skills</div>
                        <div style="display:flex; gap:0.35rem; flex-wrap:wrap; margin-bottom:0.65rem;">${matched}</div>
                        <div style="font-size:0.72rem; font-weight:700; color:#ef4444; margin-bottom:0.3rem;">Missing Role Skills</div>
                        <div style="display:flex; gap:0.35rem; flex-wrap:wrap; margin-bottom:0.65rem;">${missing}</div>
                        ${extra ? `<div style="font-size:0.72rem; font-weight:700; color:var(--text-secondary); margin-bottom:0.3rem;">Additional Resume Stack</div><div style="display:flex; gap:0.35rem; flex-wrap:wrap;">${extra}</div>` : ''}
                    </div>`;
            };

            skillsBox.innerHTML = renderSkillCol(candidateA, '#00d2ff', 'Candidate A') + renderSkillCol(candidateB, '#9b51e0', 'Candidate B');
        }
    }

    // ----------------- Bulk Select Action -----------------
    const selectAllCheckbox = document.getElementById('select-all-candidates-checkbox');
    if (selectAllCheckbox) {
        selectAllCheckbox.addEventListener('change', () => {
            const checked = selectAllCheckbox.checked;
            document.querySelectorAll('.candidate-checkbox').forEach(cb => {
                cb.checked = checked;
            });
            updateBulkActionsDisplay();
        });
    }

    function updateBulkActionsDisplay() {
        const checkedBoxes = document.querySelectorAll('.candidate-checkbox:checked');
        const count = checkedBoxes.length;
        document.getElementById('bulk-select-count').textContent = count;

        const bulkDiv = document.getElementById('kanban-bulk-actions');
        if (count > 0) {
            bulkDiv.style.display = 'flex';
        } else {
            bulkDiv.style.display = 'none';
        }

        const batchInviteBtn = document.getElementById('btn-batch-invite-modal');
        const batchInviteCount = document.getElementById('bulk-invite-count');
        if (batchInviteBtn) {
            batchInviteBtn.style.display = count > 0 ? 'inline-flex' : 'none';
        }
        if (batchInviteCount) {
            batchInviteCount.textContent = count;
        }
    }

    document.getElementById('bulk-apply-btn').addEventListener('click', () => {
        const newStatus = document.getElementById('bulk-status-select').value;
        if (!newStatus) {
            alert('Please select a target stage.');
            return;
        }

        const checkedBoxes = document.querySelectorAll('.candidate-checkbox:checked');
        const emails = [];
        const internshipIds = [];

        checkedBoxes.forEach(cb => {
            emails.push(cb.dataset.email);
            internshipIds.push(parseInt(cb.dataset.id));
        });

        fetch('/api/apply/bulk_update', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                emails: emails,
                internship_ids: internshipIds,
                status: newStatus
            })
        })
            .then(res => res.json())
            .then(data => {
                fetchRecruiterCandidates();
            });
    });

    // ----------------- Certificates History Table & Verification Modal -----------------
    const certModal = document.getElementById('certificate-modal');
    const certModalClose = document.getElementById('cert-modal-close-btn');

    certModalClose.addEventListener('click', () => {
        certModal.style.display = 'none';
    });

    document.getElementById('print-cert-btn').addEventListener('click', () => {
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <html>
            <head>
                <title>Verification Certificate</title>
                <style>
                    body { margin: 0; padding: 40px; background: #fff; }
                </style>
            </head>
            <body onload="window.print(); window.close();">
                ${document.getElementById('certificate-print-area').outerHTML}
            </body>
            </html>
        `);
        printWindow.document.close();
    });

    function renderInterviewHistoryTable(sessions) {
        const tableWrap = document.getElementById('interview-history-table-wrap');
        const tbody = document.querySelector('#interview-sessions-table tbody');
        tbody.innerHTML = '';

        if (!sessions || sessions.length === 0) {
            tableWrap.style.display = 'none';
            return;
        }

        tableWrap.style.display = 'block';

        sessions.forEach(session => {
            const tr = document.createElement('tr');

            const dObj = parseUTCDate(session.completed_at);
            const date = dObj ? dObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : (session.completed_at || "N/A");

            const certBtn = session.average_score >= 70 ?
                `<button class="btn-primary cert-view-btn" data-name="${currentUserSession.name}" data-score="${session.average_score}" data-role="${session.role}" data-date="${date}" style="padding:0.25rem 0.5rem; font-size:0.75rem; border-radius:6px; border:none; cursor:pointer;"><i class="fas fa-certificate"></i> View Certificate</button>` :
                `<span style="color:var(--text-secondary); font-size:0.75rem;"><i class="fas fa-lock" style="margin-right:0.25rem;"></i>Requires >=70%</span>`;

            tr.innerHTML = `
                <td style="font-weight: 600; color: #fff;">${session.role}</td>
                <td style="color:var(--text-secondary); font-size:0.8rem;">${date}</td>
                <td><span class="score-badge" style="color:var(--accent-green); border-color:rgba(0,245,160,0.2);">${session.technical_score}%</span></td>
                <td><span class="score-badge" style="color:var(--accent-purple); border-color:rgba(155,81,224,0.2);">${session.communication_score}%</span></td>
                <td><span class="score-badge" style="font-weight:700;">${session.average_score}%</span></td>
                <td>${certBtn}</td>
            `;
            tbody.appendChild(tr);
        });

        document.querySelectorAll('.cert-view-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.getElementById('cert-student-name').textContent = btn.dataset.name;
                document.getElementById('cert-score-val').textContent = `${btn.dataset.score}%`;
                document.getElementById('cert-role-val').textContent = btn.dataset.role;
                document.getElementById('cert-date-val').textContent = `Verified on ${btn.dataset.date.split(',')[0]}`;
                document.getElementById('certificate-modal').style.display = 'block';
            });
        });
    }

    // ==========================================================================
    // v3.1 SUBSYSTEMS - SANDBOX, SCHEDULER, EXPORTER, CHATBOT ENGINE
    // ==========================================================================

    // ----------------- Mock Coding Sandbox -----------------
    const codingProblems = {
        two_sum: {
            description: `Given an array of integers <code>nums</code> and an integer <code>target</code>, return <em>indices of the two numbers such that they add up to <code>target</code></em>.<br><br>
You may assume that each input would have <strong>exactly one solution</strong>, and you may not use the same element twice.<br><br>
<strong>Example 1:</strong><br>
Input: nums = [2,7,11,15], target = 9<br>
Output: [0,1]`,
            signature: "def two_sum(nums, target):\n    # Write python logic here\n    pass",
            template: "def two_sum(nums, target):\n    # TODO: Implement\n    seen = {}\n    for i, num in enumerate(nums):\n        diff = target - num\n        if diff in seen:\n            return [seen[diff], i]\n        seen[num] = i\n    return []"
        },
        fizzbuzz: {
            description: `Given an integer <code>n</code>, return <em>a string array answer (1-indexed) where</em>:<br><br>
- <code>answer[i] == "Fizz"</code> if <code>i</code> is divisible by 3.<br>
- <code>answer[i] == "Buzz"</code> if <code>i</code> is divisible by 5.<br>
- <code>answer[i] == "FizzBuzz"</code> if <code>i</code> is divisible by 3 and 5.<br>
- <code>answer[i] == str(i)</code> if none of the above conditions are true.`,
            signature: "def fizzbuzz(n):\n    # Write python logic here\n    pass",
            template: "def fizzbuzz(n):\n    # TODO: Implement\n    res = []\n    for i in range(1, n + 1):\n        if i % 3 == 0 and i % 5 == 0:\n            res.append('FizzBuzz')\n        elif i % 3 == 0:\n            res.append('Fizz')\n        elif i % 5 == 0:\n            res.append('Buzz')\n        else:\n            res.append(str(i))\n    return res"
        },
        palindrome: {
            description: `A phrase is a <strong>palindrome</strong> if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.<br><br>
Given a string <code>s</code>, return <code>true</code> if it is a palindrome, or <code>false</code> otherwise.`,
            signature: "def is_palindrome(s):\n    # Write python logic here\n    pass",
            template: "def is_palindrome(s):\n    # TODO: Implement\n    clean = [c.lower() for c in s if c.isalnum()]\n    return clean == clean[::-1]"
        }
    };

    function fetchSandboxProblem() {
        const problemId = document.getElementById('sandbox-problem-select').value;
        const problem = codingProblems[problemId];

        document.getElementById('sandbox-problem-description').innerHTML = problem.description;
        document.getElementById('sandbox-expected-signature').textContent = problem.signature;
        document.getElementById('sandbox-code-editor').value = problem.template;

        document.getElementById('sandbox-console-log').textContent = '';
        document.getElementById('sandbox-run-status').textContent = '';
    }

    const selectProb = document.getElementById('sandbox-problem-select');
    if (selectProb) {
        selectProb.addEventListener('change', fetchSandboxProblem);
    }

    const runCodeBtn = document.getElementById('sandbox-run-btn');
    if (runCodeBtn) {
        runCodeBtn.addEventListener('click', () => {
            const problemId = document.getElementById('sandbox-problem-select').value;
            const code = document.getElementById('sandbox-code-editor').value;
            const statusEl = document.getElementById('sandbox-run-status');
            const logEl = document.getElementById('sandbox-console-log');

            runCodeBtn.disabled = true;
            runCodeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Testing';
            statusEl.textContent = '';
            logEl.textContent = 'Running tests in sandbox...';

            fetch('/api/sandbox/run', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ problem_id: problemId, code: code })
            })
                .then(res => res.json())
                .then(data => {
                    runCodeBtn.disabled = false;
                    runCodeBtn.innerHTML = '<i class="fas fa-play"></i> Run Code';

                    logEl.textContent = data.output;
                    if (data.passed) {
                        statusEl.textContent = 'PASS';
                        statusEl.style.color = 'var(--accent-green)';
                    } else {
                        statusEl.textContent = 'FAIL';
                        statusEl.style.color = 'var(--accent-red)';
                    }
                })
                .catch(err => {
                    runCodeBtn.disabled = false;
                    runCodeBtn.innerHTML = '<i class="fas fa-play"></i> Run Code';
                    logEl.textContent = `Error: ${err.message}`;
                    statusEl.textContent = 'ERROR';
                    statusEl.style.color = 'var(--accent-red)';
                });
        });
    }

    // ----------------- Recruiter Interview Scheduler -----------------
    const slotForm = document.getElementById('recruiter-post-slot-form');
    if (slotForm) {
        slotForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const date = document.getElementById('slot-date-input').value;
            const time = document.getElementById('slot-time-input').value;
            const name = document.getElementById('slot-interviewer-input').value;

            fetch('/api/scheduler/slots', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    slot_date: date,
                    slot_time: time,
                    interviewer_name: name
                })
            })
                .then(res => res.json())
                .then(data => {
                    slotForm.reset();
                    fetchRecruiterSlots();
                });
        });
    }

    function fetchRecruiterSlots() {
        const tbody = document.querySelector('#recruiter-slots-table tbody');
        if (!tbody) return;
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;"><i class="fas fa-spinner fa-spin"></i> Loading slots...</td></tr>';

        fetch('/api/scheduler/slots')
            .then(res => res.json())
            .then(data => {
                tbody.innerHTML = '';
                if (data.length === 0) {
                    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; color:var(--text-secondary);">No slots created yet. Use the form above to add slots.</td></tr>';
                    return;
                }

                data.forEach(slot => {
                    const tr = document.createElement('tr');
                    const bookedCol = slot.booked_by_student_email ? `<span style="color:#fff;">${slot.booked_by_student_email}</span>` : '<span style="color:var(--text-secondary);">Unbooked</span>';
                    const statusCol = slot.status === 'Booked' ?
                        `<span class="score-badge" style="color:var(--accent-green); border-color:rgba(0,245,160,0.25);">Booked</span>` :
                        `<span class="score-badge" style="color:var(--accent-blue); border-color:rgba(0,242,254,0.25);">Available</span>`;

                    tr.innerHTML = `
                    <td style="color:#fff; font-weight:600;">${formatFriendlyDate(slot.slot_date)}</td>
                    <td>${slot.slot_time}</td>
                    <td>${slot.interviewer_name}</td>
                    <td>${bookedCol}</td>
                    <td>${statusCol}</td>
                `;
                    tbody.appendChild(tr);
                });
            });
    }

    // ----------------- Student Interview Booking Scheduler -----------------
    function fetchStudentSlots() {
        const grid = document.getElementById('student-slots-grid');
        if (!grid) return;
        grid.innerHTML = '<i class="fas fa-spinner fa-spin" style="font-size:1.5rem; color:var(--accent-blue);"></i>';

        fetch('/api/scheduler/slots')
            .then(res => res.json())
            .then(data => {
                grid.innerHTML = '';
                document.getElementById('student-scheduler-card').style.display = 'block';

                if (data.length === 0) {
                    grid.innerHTML = '<div style="color:var(--text-secondary); font-size:0.85rem;">No technical assessment slots available currently. Check back later!</div>';
                    return;
                }

                data.forEach(slot => {
                    const card = document.createElement('div');
                    card.className = 'scheduler-slot-card';

                    const isBookedByMe = slot.booked_by_student_email === currentUserSession.email;
                    let actionBtnHTML = '';

                    if (slot.status === 'Booked') {
                        if (isBookedByMe) {
                            actionBtnHTML = `<button class="btn-primary" style="width:100%; font-size:0.75rem; background:var(--accent-green); border:none;" disabled><i class="fas fa-check-circle"></i> Booked by You</button>`;
                        } else {
                            actionBtnHTML = `<button class="btn-secondary" style="width:100%; font-size:0.75rem;" disabled>Booked</button>`;
                        }
                    } else {
                        actionBtnHTML = `<button class="btn-primary book-slot-btn" data-id="${slot.id}" style="width:100%; font-size:0.75rem;"><i class="fas fa-calendar-plus"></i> Reserve Slot</button>`;
                    }

                    card.innerHTML = `
                    <div class="scheduler-slot-date"><i class="fas fa-calendar-day" style="margin-right:0.35rem; color:var(--accent-blue);"></i>${formatFriendlyDate(slot.slot_date)}</div>
                    <div class="scheduler-slot-time">${slot.slot_time}</div>
                    <div class="scheduler-slot-interviewer"><i class="fas fa-user-tie" style="margin-right:0.35rem;"></i>${slot.interviewer_name}</div>
                    <div style="margin-top:0.5rem;">${actionBtnHTML}</div>
                `;
                    grid.appendChild(card);
                });

                document.querySelectorAll('.book-slot-btn').forEach(btn => {
                    btn.addEventListener('click', () => {
                        const slotId = parseInt(btn.dataset.id);
                        btn.disabled = true;
                        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Booking';

                        fetch('/api/scheduler/book', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ slot_id: slotId })
                        })
                            .then(res => res.json())
                            .then(data => {
                                fetchStudentSlots();
                            });
                    });
                });
            });
    }

    // ----------------- Floating AI Assistant Chatbot -----------------
    const chatTrigger = document.getElementById('chatbot-float-trigger');
    const chatWindow = document.getElementById('chatbot-window');
    const chatClose = document.getElementById('chatbot-close-btn');
    const chatSend = document.getElementById('chatbot-send-btn');
    const chatInput = document.getElementById('chatbot-input-el');
    const chatBody = document.getElementById('chatbot-chat-body');

    if (chatTrigger) {
        chatTrigger.addEventListener('click', () => {
            if (chatWindow.style.display === 'none') {
                chatWindow.style.display = 'flex';
                chatTrigger.style.transform = 'scale(0.9) rotate(45deg)';
            } else {
                chatWindow.style.display = 'none';
                chatTrigger.style.transform = 'none';
            }
        });

        chatClose.addEventListener('click', () => {
            chatWindow.style.display = 'none';
            chatTrigger.style.transform = 'none';
        });

        chatSend.addEventListener('click', sendChatMessage);
        chatInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') sendChatMessage();
        });
    }

    function sendChatMessage() {
        const text = chatInput.value.trim();
        if (!text) return;

        chatInput.value = '';

        // Append user bubble
        const userDiv = document.createElement('div');
        userDiv.className = 'chat-msg user-msg';
        userDiv.textContent = text;
        chatBody.appendChild(userDiv);
        chatBody.scrollTop = chatBody.scrollHeight;

        // Typing placeholder
        const typeDiv = document.createElement('div');
        typeDiv.className = 'chat-msg ai-msg';
        typeDiv.style.alignSelf = 'flex-start';
        typeDiv.style.background = 'rgba(255,255,255,0.03)';
        typeDiv.style.border = '1px solid var(--border-color)';
        typeDiv.style.padding = '0.6rem 0.8rem';
        typeDiv.style.borderRadius = '10px';
        typeDiv.style.fontSize = '0.8rem';
        typeDiv.style.maxWidth = '85%';
        typeDiv.style.color = '#e2e8f0';
        typeDiv.style.lineHeight = '1.4';
        typeDiv.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Coach typing...';
        chatBody.appendChild(typeDiv);
        chatBody.scrollTop = chatBody.scrollHeight;

        fetch('/api/chatbot/query', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query: text })
        })
            .then(res => res.json())
            .then(data => {
                typeDiv.remove();

                const replyDiv = document.createElement('div');
                replyDiv.className = 'chat-msg ai-msg';
                replyDiv.style.alignSelf = 'flex-start';
                replyDiv.style.background = 'rgba(255,255,255,0.03)';
                replyDiv.style.border = '1px solid var(--border-color)';
                replyDiv.style.padding = '0.6rem 0.8rem';
                replyDiv.style.borderRadius = '10px';
                replyDiv.style.fontSize = '0.8rem';
                replyDiv.style.maxWidth = '85%';
                replyDiv.style.color = '#e2e8f0';
                replyDiv.style.lineHeight = '1.4';
                replyDiv.style.whiteSpace = 'pre-wrap';
                replyDiv.textContent = data.reply;

                chatBody.appendChild(replyDiv);
                chatBody.scrollTop = chatBody.scrollHeight;
            });
    }

    // ----------------- University Director Exporter -----------------
    const exportBtn = document.getElementById('export-cohort-csv-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            window.location.href = '/api/university/export';
        });
    }

    // =========================================================================
    // FEATURE 1: INTERACTIVE "WHAT-IF?" EMPLOYABILITY SIMULATOR
    // =========================================================================
    let simDebounceTimer = null;
    let isSimulatorInitialized = false;

    function initWhatIfSimulator() {
        if (!isSimulatorInitialized) {
            setupSimulatorEvents();
            isSimulatorInitialized = true;
        }
        runSimulatorPrediction();
    }

    function setupSimulatorEvents() {
        const sliders = [
            { id: 'sim-input-cgpa', valId: 'sim-val-cgpa', format: v => parseFloat(v).toFixed(2) + ' CGPA' },
            { id: 'sim-input-projects', valId: 'sim-val-projects', format: v => `${v} Projects` },
            { id: 'sim-input-certs', valId: 'sim-val-certs', format: v => `${v} Certifications` },
            { id: 'sim-input-skills', valId: 'sim-val-skills', format: v => `${v} Skills` },
            { id: 'sim-input-exp', valId: 'sim-val-exp', format: v => `${v} Months` },
            { id: 'sim-input-comm', valId: 'sim-val-comm', format: v => `${parseFloat(v).toFixed(1)} / 5.0` }
        ];

        sliders.forEach(s => {
            const el = document.getElementById(s.id);
            const valEl = document.getElementById(s.valId);
            if (!el) return;

            el.addEventListener('input', () => {
                if (valEl) valEl.textContent = s.format(el.value);
                clearTimeout(simDebounceTimer);
                simDebounceTimer = setTimeout(runSimulatorPrediction, 120);
            });
        });

        // Preset Scenario Buttons
        const presetButtons = document.querySelectorAll('.sim-preset-btn');
        const presets = {
            freshman: { cgpa: 7.0, projects: 1, certs: 0, skills: 4, exp: 0, comm: 3.0 },
            prefinal: { cgpa: 8.0, projects: 2, certs: 1, skills: 6, exp: 2, comm: 3.5 },
            competitive: { cgpa: 8.75, projects: 3, certs: 2, skills: 7, exp: 3, comm: 4.0 },
            faang: { cgpa: 9.3, projects: 5, certs: 3, skills: 9, exp: 6, comm: 4.5 }
        };

        presetButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                presetButtons.forEach(b => {
                    b.classList.remove('active');
                    b.style.background = 'rgba(255,255,255,0.04)';
                    b.style.borderColor = 'var(--border-color)';
                    b.style.color = 'var(--text-primary)';
                });
                btn.classList.add('active');
                btn.style.background = 'rgba(59, 130, 246, 0.15)';
                btn.style.borderColor = 'rgba(59, 130, 246, 0.4)';
                btn.style.color = 'var(--accent-blue)';

                const p = presets[btn.dataset.preset];
                if (!p) return;

                setSliderValue('sim-input-cgpa', 'sim-val-cgpa', p.cgpa, v => parseFloat(v).toFixed(2) + ' CGPA');
                setSliderValue('sim-input-projects', 'sim-val-projects', p.projects, v => `${v} Projects`);
                setSliderValue('sim-input-certs', 'sim-val-certs', p.certs, v => `${v} Certifications`);
                setSliderValue('sim-input-skills', 'sim-val-skills', p.skills, v => `${v} Skills`);
                setSliderValue('sim-input-exp', 'sim-val-exp', p.exp, v => `${v} Months`);
                setSliderValue('sim-input-comm', 'sim-val-comm', p.comm, v => `${parseFloat(v).toFixed(1)} / 5.0`);

                runSimulatorPrediction();
            });
        });

        // Reset to My Resume Button
        const btnReset = document.getElementById('btn-sim-reset');
        if (btnReset) {
            btnReset.addEventListener('click', () => {
                playClickSound();
                fetch('/api/xai/attribution')
                    .then(res => res.json())
                    .then(data => {
                        const contributions = data.contributions || [];
                        const getVal = (featName, fallback) => {
                            const c = contributions.find(x => x.feature.toLowerCase().includes(featName.toLowerCase()));
                            return c ? c.value : fallback;
                        };

                        const cgpa = getVal('Academic CGPA', 8.75);
                        const projects = getVal('Technical Projects', 3);
                        const certs = getVal('Verified Certifications', 2);
                        const skills = getVal('Core Technical Stack', 7);
                        const exp = getVal('Industry Experience', 3);
                        const comm = getVal('Interview Communication', 4.0);

                        setSliderValue('sim-input-cgpa', 'sim-val-cgpa', cgpa, v => parseFloat(v).toFixed(2) + ' CGPA');
                        setSliderValue('sim-input-projects', 'sim-val-projects', projects, v => `${v} Projects`);
                        setSliderValue('sim-input-certs', 'sim-val-certs', certs, v => `${v} Certifications`);
                        setSliderValue('sim-input-skills', 'sim-val-skills', skills, v => `${v} Skills`);
                        setSliderValue('sim-input-exp', 'sim-val-exp', exp, v => `${v} Months`);
                        setSliderValue('sim-input-comm', 'sim-val-comm', comm, v => `${parseFloat(v).toFixed(1)} / 5.0`);

                        runSimulatorPrediction();
                        showToast('Sliders synced with active parsed resume!', 'info');
                    })
                    .catch(() => {
                        showToast('Using standard profile baseline.', 'info');
                    });
            });
        }
    }

    function setSliderValue(inputId, valId, value, formatFn) {
        const inp = document.getElementById(inputId);
        const val = document.getElementById(valId);
        if (inp) inp.value = value;
        if (val) val.textContent = formatFn(value);
    }

    function runSimulatorPrediction() {
        const cgpa = parseFloat(document.getElementById('sim-input-cgpa')?.value || 8.75);
        const projects_count = parseInt(document.getElementById('sim-input-projects')?.value || 3);
        const certifications_count = parseInt(document.getElementById('sim-input-certs')?.value || 2);
        const core_skills_score = parseInt(document.getElementById('sim-input-skills')?.value || 7);
        const experience_months = parseInt(document.getElementById('sim-input-exp')?.value || 3);
        const communication_score = parseFloat(document.getElementById('sim-input-comm')?.value || 4.0);

        fetch('/api/simulator/predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                cgpa,
                projects_count,
                certifications_count,
                core_skills_score,
                communication_score,
                experience_months,
                extracurricular_score: 3.5
            })
        })
            .then(res => res.json())
            .then(data => {
                if (!data.success) return;

                const score = data.simulated_score;
                const scoreText = document.getElementById('sim-score-text');
                if (scoreText) scoreText.textContent = `${score}%`;

                // Update Radial Gauge Circle
                const circle = document.getElementById('sim-gauge-circle');
                if (circle) {
                    const circumference = 264;
                    const offset = circumference - (circumference * score / 100);
                    circle.style.strokeDashoffset = offset;
                    if (score >= 75) {
                        circle.style.stroke = '#10b981';
                    } else if (score >= 50) {
                        circle.style.stroke = '#f59e0b';
                    } else {
                        circle.style.stroke = '#ef4444';
                    }
                }

                // Readiness Badge
                const badge = document.getElementById('sim-readiness-badge');
                if (badge) {
                    badge.className = `badge-readiness ${data.readiness.toLowerCase()}`;
                    badge.innerHTML = `<i class="fas fa-${data.readiness === 'High' ? 'circle-check' : (data.readiness === 'Medium' ? 'triangle-exclamation' : 'circle-xmark')}"></i> ${data.readiness} Readiness`;
                }

                // Tier Name & Compensation
                const tierEl = document.getElementById('sim-tier-name');
                if (tierEl && data.salary_tier) tierEl.textContent = data.salary_tier.tier_name;

                const stipendEl = document.getElementById('sim-stipend-text');
                if (stipendEl && data.salary_tier) stipendEl.textContent = data.salary_tier.stipend;

                const ctcEl = document.getElementById('sim-ctc-text');
                if (ctcEl && data.salary_tier) ctcEl.textContent = data.salary_tier.annual_ctc;

                // Company Shortlist Odds
                const odds = data.shortlist_odds || {};
                const setOdds = (txtId, barId, val) => {
                    const txt = document.getElementById(txtId);
                    const bar = document.getElementById(barId);
                    if (txt) txt.textContent = `${val}%`;
                    if (bar) bar.style.width = `${val}%`;
                };
                setOdds('sim-odds-google', 'sim-bar-google', odds.google_meta || 82);
                setOdds('sim-odds-msft', 'sim-bar-msft', odds.microsoft_amazon || 88);
                setOdds('sim-odds-startups', 'sim-bar-startups', odds.unicorn_startups || 94);

                // Highest ROI Recommendation
                const roi = data.highest_roi_move;
                if (roi) {
                    const actEl = document.getElementById('sim-roi-action');
                    const sumEl = document.getElementById('sim-roi-summary');
                    if (actEl) actEl.textContent = `${roi.action} (${roi.gain} boost)`;
                    if (sumEl) sumEl.textContent = roi.summary;
                }
            })
            .catch(err => {
                console.error("Simulator prediction error:", err);
            });
    }

    // =========================================================================
    // FEATURE 2: EXPLAINABLE AI (XAI) ATTRIBUTION & ATS RESUME HEATMAP
    // =========================================================================
    let isXaiInitialized = false;

    function initXaiInspector() {
        if (!isXaiInitialized) {
            setupXaiSubtabs();
            isXaiInitialized = true;
        }
        fetchXaiAttributionData();
    }

    function setupXaiSubtabs() {
        const subtabBtns = document.querySelectorAll('.xai-subtab-btn');
        const contents = {
            attr: document.getElementById('xai-subtab-attr'),
            heatmap: document.getElementById('xai-subtab-heatmap'),
            global: document.getElementById('xai-subtab-global')
        };

        subtabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                playClickSound();
                subtabBtns.forEach(b => {
                    b.classList.remove('active');
                    b.style.background = 'rgba(255,255,255,0.04)';
                    b.style.borderColor = 'var(--border-color)';
                    b.style.color = 'var(--text-primary)';
                });
                btn.classList.add('active');
                btn.style.background = 'rgba(99, 102, 241, 0.15)';
                btn.style.borderColor = 'rgba(99, 102, 241, 0.4)';
                btn.style.color = 'var(--accent-purple)';

                const tabKey = btn.dataset.subtab;
                Object.keys(contents).forEach(k => {
                    if (contents[k]) contents[k].style.display = (k === tabKey) ? 'block' : 'none';
                });

                // Resize charts upon tab switch
                if (tabKey === 'attr' && xaiAttributionChart) xaiAttributionChart.resize();
                if (tabKey === 'global' && xaiGlobalRadarChart) xaiGlobalRadarChart.resize();
            });
        });

        const refreshBtn = document.getElementById('btn-xai-refresh');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                playClickSound();
                fetchXaiAttributionData();
                showToast('Model attributions re-computed.', 'info');
            });
        }
    }

    function fetchXaiAttributionData() {
        fetch('/api/xai/attribution')
            .then(res => res.json())
            .then(data => {
                if (!data.success) return;

                // 1. Math Formula Header
                const finalEl = document.getElementById('xai-final-score-val');
                const baseEl = document.getElementById('xai-base-prior-val');
                const shiftEl = document.getElementById('xai-net-shift-val');

                const finalScore = data.final_employability_score;
                const basePrior = data.baseline_expectation;
                const netShift = (finalScore - basePrior).toFixed(1);

                if (finalEl) finalEl.textContent = `${finalScore}%`;
                if (baseEl) baseEl.textContent = `${basePrior}%`;
                if (shiftEl) {
                    shiftEl.textContent = `${netShift >= 0 ? '+' : ''}${netShift}%`;
                    shiftEl.style.color = netShift >= 0 ? 'var(--accent-green)' : '#ef4444';
                }

                // 2. Local Attribution Horizontal Waterfall Chart
                renderXaiAttributionChart(data.contributions || []);

                // 3. Positive Score Drivers List
                const posContainer = document.getElementById('xai-positive-list');
                if (posContainer) {
                    posContainer.innerHTML = '';
                    const posItems = (data.positive_factors || []).slice(0, 4);
                    if (posItems.length === 0) {
                        posContainer.innerHTML = '<div style="color:var(--text-muted);">No significant positive drivers detected.</div>';
                    } else {
                        posItems.forEach(item => {
                            const d = document.createElement('div');
                            d.style.cssText = 'background: rgba(16, 185, 129, 0.08); border-left: 3px solid #10b981; padding: 0.5rem 0.75rem; border-radius: 4px;';
                            d.innerHTML = `
                                <div style="display:flex; justify-content:space-between; font-weight:600; color:var(--text-primary);">
                                    <span>${item.feature}</span>
                                    <span style="color:#10b981; font-weight:700;">+${item.delta}%</span>
                                </div>
                                <div style="color:var(--text-secondary); font-size:0.72rem; margin-top:0.2rem; line-height:1.4;">${item.explanation}</div>
                            `;
                            posContainer.appendChild(d);
                        });
                    }
                }

                // 4. Negative Gaps / Drags List
                const negContainer = document.getElementById('xai-negative-list');
                if (negContainer) {
                    negContainer.innerHTML = '';
                    const negItems = (data.negative_drags || []).slice(0, 4);
                    if (negItems.length === 0) {
                        negContainer.innerHTML = '<div style="color:var(--text-muted); font-size:0.75rem;">All monitored levers exceed baseline thresholds!</div>';
                    } else {
                        negItems.forEach(item => {
                            const d = document.createElement('div');
                            d.style.cssText = 'background: rgba(239, 68, 68, 0.08); border-left: 3px solid #ef4444; padding: 0.5rem 0.75rem; border-radius: 4px;';
                            d.innerHTML = `
                                <div style="display:flex; justify-content:space-between; font-weight:600; color:var(--text-primary);">
                                    <span>${item.feature}</span>
                                    <span style="color:#ef4444; font-weight:700;">${item.delta}%</span>
                                </div>
                                <div style="color:var(--text-secondary); font-size:0.72rem; margin-top:0.2rem; line-height:1.4;">${item.explanation}</div>
                            `;
                            negContainer.appendChild(d);
                        });
                    }
                }

                // 5. ATS Heatmap Zones Grid
                const atsInfo = data.ats_readiness || {};
                const atsScoreEl = document.getElementById('xai-ats-score-text');
                if (atsScoreEl) atsScoreEl.textContent = `${atsInfo.overall_score || 88} / 100`;

                const zonesGrid = document.getElementById('xai-heatmap-zones-grid');
                if (zonesGrid && atsInfo.heatmap_zones) {
                    zonesGrid.innerHTML = '';
                    atsInfo.heatmap_zones.forEach(zone => {
                        const card = document.createElement('div');
                        card.className = 'card col-4';
                        card.style.cssText = 'padding: 1rem; border: 1px solid var(--border-color); display: flex; flex-direction: column; justify-content: space-between; gap: 0.75rem;';

                        const badgeColor = zone.status === 'PASS' ? '#10b981' : (zone.status === 'OPTIMAL' ? '#3b82f6' : '#f59e0b');
                        const badgeBg = zone.status === 'PASS' ? 'rgba(16, 185, 129, 0.15)' : (zone.status === 'OPTIMAL' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(245, 158, 11, 0.15)');

                        card.innerHTML = `
                            <div>
                                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                                    <span style="font-size: 0.72rem; font-weight: 700; text-transform: uppercase; color: var(--text-muted);">${zone.section}</span>
                                    <span style="background: ${badgeBg}; color: ${badgeColor}; font-size: 0.68rem; font-weight: 700; padding: 0.15rem 0.5rem; border-radius: 4px;">${zone.status} (${zone.score}%)</span>
                                </div>
                                <div style="font-size: 0.78rem; font-weight: 600; color: var(--text-primary); margin-bottom: 0.25rem;">${zone.finding}</div>
                                <div style="font-size: 0.72rem; color: var(--text-secondary); line-height: 1.4;">${zone.recommendation}</div>
                            </div>
                        `;
                        zonesGrid.appendChild(card);
                    });
                }

                // 6. Global Feature Importances Radar & Table
                renderXaiGlobalImportances(data.global_importances || []);
            })
            .catch(err => {
                console.error("XAI attribution fetch error:", err);
            });
    }

    function renderXaiAttributionChart(contributions) {
        const colors = getChartThemeColors();
        const ctx = document.getElementById('xaiAttributionChart');
        if (!ctx) return;

        if (xaiAttributionChart) xaiAttributionChart.destroy();

        const sorted = [...contributions].sort((a, b) => b.delta - a.delta);
        const labels = sorted.map(c => c.label);
        const deltas = sorted.map(c => c.delta);
        const bgColors = deltas.map(d => d >= 0 ? 'rgba(16, 185, 129, 0.75)' : 'rgba(239, 68, 68, 0.75)');
        const borderColors = deltas.map(d => d >= 0 ? '#10b981' : '#ef4444');

        xaiAttributionChart = new Chart(ctx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Attribution Delta (vs Median Baseline %)',
                    data: deltas,
                    backgroundColor: bgColors,
                    borderColor: borderColors,
                    borderWidth: 1.5,
                    borderRadius: 4
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        grid: { color: colors.gridColor },
                        ticks: {
                            color: colors.textColor,
                            callback: v => `${v >= 0 ? '+' : ''}${v}%`
                        }
                    },
                    y: {
                        grid: { display: false },
                        ticks: { color: colors.textColor, font: { family: 'Inter', size: 11, weight: '500' } }
                    }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: function (ctx) {
                                const val = ctx.raw;
                                return ` Attribution Shift: ${val >= 0 ? '+' : ''}${val}%`;
                            }
                        }
                    }
                }
            }
        });
    }

    function renderXaiGlobalImportances(importances) {
        const colors = getChartThemeColors();
        const radarCanvas = document.getElementById('xaiGlobalRadarChart');
        if (radarCanvas) {
            if (xaiGlobalRadarChart) xaiGlobalRadarChart.destroy();

            xaiGlobalRadarChart = new Chart(radarCanvas.getContext('2d'), {
                type: 'radar',
                data: {
                    labels: importances.map(i => i.feature),
                    datasets: [{
                        label: 'Random Forest Feature Importance (%)',
                        data: importances.map(i => i.importance_pct),
                        borderColor: 'rgba(99, 102, 241, 1)',
                        backgroundColor: 'rgba(99, 102, 241, 0.2)',
                        pointBackgroundColor: 'rgba(99, 102, 241, 1)',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        r: {
                            grid: { color: colors.gridColor },
                            angleLines: { color: colors.angleLineColor },
                            pointLabels: { color: colors.textColor, font: { family: 'Inter', size: 10, weight: '600' } },
                            ticks: { display: false }
                        }
                    },
                    plugins: {
                        legend: { position: 'bottom', labels: { color: colors.textColor } }
                    }
                }
            });
        }

        const tableBody = document.getElementById('xai-global-table-body');
        if (tableBody) {
            tableBody.innerHTML = '';
            importances.forEach((item, idx) => {
                const tr = document.createElement('tr');
                tr.style.cssText = 'border-bottom: 1px solid var(--border-color);';

                let catBadge = '<span style="color:var(--accent-green); font-weight:600;">High Weight</span>';
                if (item.importance_pct < 10) catBadge = '<span style="color:var(--text-muted);">Auxiliary</span>';
                else if (item.importance_pct < 18) catBadge = '<span style="color:var(--accent-blue); font-weight:600;">Moderate Weight</span>';

                tr.innerHTML = `
                    <td style="padding: 0.55rem 0.4rem; font-weight: 700; color: var(--text-muted);">#${idx + 1}</td>
                    <td style="padding: 0.55rem 0.4rem; font-weight: 600; color: var(--text-primary);">${item.feature}</td>
                    <td style="padding: 0.55rem 0.4rem; font-weight: 700; color: var(--accent-purple);">${item.importance_pct}%</td>
                    <td style="padding: 0.55rem 0.4rem;">${catBadge}</td>
                `;
                tableBody.appendChild(tr);
            });
        }
    }

    // Helper: Quick launcher buttons connection
    function connectQuickLauncherButtons() {
        const switchTab = (tabName) => {
            const btn = document.querySelector(`.menu-btn[data-tab="${tabName}"]`);
            if (btn) btn.click();
        };

        const btnTopWhatIf = document.getElementById('btn-top-what-if');
        if (btnTopWhatIf) btnTopWhatIf.addEventListener('click', () => switchTab('what-if-simulator-panel'));

        const btnLaunchSimQuick = document.getElementById('btn-launch-simulator-quick');
        if (btnLaunchSimQuick) btnLaunchSimQuick.addEventListener('click', () => switchTab('what-if-simulator-panel'));

        const btnTopXai = document.getElementById('btn-top-xai');
        if (btnTopXai) btnTopXai.addEventListener('click', () => switchTab('xai-ats-panel'));

        const btnInspectXaiQuick = document.getElementById('btn-inspect-xai-quick');
        if (btnInspectXaiQuick) btnInspectXaiQuick.addEventListener('click', () => switchTab('xai-ats-panel'));
    }

    connectQuickLauncherButtons();

    // =========================================================================
    // RECRUITER DESK ENHANCEMENTS: FUNNEL, DOSSIER & BATCH INVITE
    // =========================================================================
    function fetchRecruiterFunnel() {
        fetch('/api/recruiter/funnel_stats')
            .then(res => res.json())
            .then(data => {
                const container = document.getElementById('recruiter-funnel-steps');
                if (!container || !data.funnel) return;
                container.innerHTML = '';

                data.funnel.forEach((step, idx) => {
                    const card = document.createElement('div');
                    card.style.cssText = 'background: rgba(255,255,255,0.03); border: 1px solid var(--border-color); border-radius: 8px; padding: 0.65rem 0.85rem; text-align: center; position: relative;';
                    card.innerHTML = `
                        <div style="font-size: 0.68rem; text-transform: uppercase; font-weight: 700; color: var(--text-muted);">${step.stage}</div>
                        <div style="font-size: 1.35rem; font-weight: 800; color: ${step.color}; margin: 0.2rem 0;">${step.count}</div>
                        <div style="font-size: 0.68rem; font-weight: 600; color: var(--text-secondary); background: rgba(255,255,255,0.05); padding: 0.1rem 0.4rem; border-radius: 4px; display: inline-block;">
                            ${idx === 0 ? 'Baseline' : `${step.rate} Conv.`}
                        </div>
                    `;
                    container.appendChild(card);
                });
            })
            .catch(err => console.error("Funnel fetch error:", err));
    }

    let activeDossierEmail = null;
    let activeDossierIntId = null;

    function openCandidateDossier(email, intId) {
        activeDossierEmail = email;
        activeDossierIntId = intId;

        fetch('/api/recruiter/candidate_dossier', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ student_email: email, internship_id: parseInt(intId) })
        })
            .then(res => res.json())
            .then(data => {
                if (!data.success) return;

                const c = data.candidate;
                document.getElementById('dossier-cand-name').textContent = c.name;
                document.getElementById('dossier-cand-meta').textContent = `Target: ${c.target_role} • ${c.company}`;
                document.getElementById('dossier-match-badge').textContent = `Match: ${c.match_score}%`;
                document.getElementById('dossier-cgpa-badge').textContent = `CGPA: ${c.cgpa}`;
                document.getElementById('dossier-verdict-badge').textContent = data.readiness_verdict;

                const stageSel = document.getElementById('dossier-stage-select');
                if (stageSel) stageSel.value = c.status;

                // Matched skills
                const matchedDiv = document.getElementById('dossier-matched-skills');
                if (matchedDiv) {
                    matchedDiv.innerHTML = (data.skills_matched || []).map(s =>
                        `<span style="background: rgba(16, 185, 129, 0.15); color: #10b981; font-size: 0.72rem; font-weight: 600; padding: 0.15rem 0.5rem; border-radius: 4px;">✓ ${s}</span>`
                    ).join('');
                }

                // Missing skills
                const missingDiv = document.getElementById('dossier-missing-skills');
                if (missingDiv) {
                    missingDiv.innerHTML = (data.missing_skills || []).map(s =>
                        `<span style="background: rgba(239, 68, 68, 0.15); color: #ef4444; font-size: 0.72rem; font-weight: 600; padding: 0.15rem 0.5rem; border-radius: 4px;">⚠ ${s}</span>`
                    ).join('');
                }

                // 5 Questions
                const qDiv = document.getElementById('dossier-questions-container');
                if (qDiv && data.tailored_questions) {
                    qDiv.innerHTML = '';
                    data.tailored_questions.forEach((q, idx) => {
                        const card = document.createElement('div');
                        card.style.cssText = 'background: rgba(255,255,255,0.03); border: 1px solid var(--border-color); border-radius: 8px; padding: 0.85rem 1rem;';
                        card.innerHTML = `
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 0.35rem;">
                                <span style="font-size: 0.7rem; font-weight: 700; text-transform: uppercase; color: var(--accent-purple);">Question ${idx + 1} • ${q.category}</span>
                            </div>
                            <div style="font-size: 0.82rem; font-weight: 600; color: var(--text-primary); line-height: 1.45; margin-bottom: 0.45rem;">
                                "${q.question}"
                            </div>
                            <div style="font-size: 0.72rem; color: var(--text-secondary); background: rgba(59, 130, 246, 0.06); border-left: 2px solid var(--accent-blue); padding: 0.35rem 0.6rem; border-radius: 4px;">
                                <strong style="color: var(--accent-blue);">Evaluation Rubric:</strong> ${q.rubric}
                            </div>
                        `;
                        qDiv.appendChild(card);
                    });
                }

                const modal = document.getElementById('candidate-fit-dossier-modal');
                if (modal) modal.style.display = 'block';
            })
            .catch(err => console.error("Dossier load error:", err));
    }

    const dossierStageSelect = document.getElementById('dossier-stage-select');
    if (dossierStageSelect) {
        dossierStageSelect.addEventListener('change', () => {
            if (!activeDossierEmail || !activeDossierIntId) return;
            const newStatus = dossierStageSelect.value;
            updateCandidateStatus(activeDossierEmail, activeDossierIntId, newStatus);
            showToast(`Status updated to ${newStatus}`, 'success');
            fetchRecruiterCandidates();
        });
    }

    const dossierCloseBtn = document.getElementById('candidate-dossier-close-btn');
    if (dossierCloseBtn) {
        dossierCloseBtn.addEventListener('click', () => {
            const m = document.getElementById('candidate-fit-dossier-modal');
            if (m) m.style.display = 'none';
        });
    }

    // Batch Interview Invite Modal Wiring
    const btnOpenBatchModal = document.getElementById('btn-batch-invite-modal');
    const batchModal = document.getElementById('batch-invite-email-modal');
    const batchCloseBtn = document.getElementById('batch-invite-close-btn');
    const btnBatchCancel = document.getElementById('btn-batch-cancel');
    const btnBatchConfirm = document.getElementById('btn-batch-confirm-send');

    if (btnOpenBatchModal && batchModal) {
        btnOpenBatchModal.addEventListener('click', () => {
            const checked = document.querySelectorAll('.candidate-checkbox:checked');
            if (checked.length === 0) return;

            document.getElementById('batch-modal-count-text').textContent = `${checked.length} candidates`;
            const names = [];
            checked.forEach(cb => {
                const tr = cb.closest('tr');
                if (tr) {
                    const nameEl = tr.querySelector('td:nth-child(2) div:first-child');
                    if (nameEl) names.push(nameEl.textContent);
                }
            });
            document.getElementById('batch-recipients-names').textContent = names.join(', ');
            batchModal.style.display = 'block';
        });
    }

    if (batchCloseBtn) batchCloseBtn.addEventListener('click', () => batchModal.style.display = 'none');
    if (btnBatchCancel) btnBatchCancel.addEventListener('click', () => batchModal.style.display = 'none');

    if (btnBatchConfirm) {
        btnBatchConfirm.addEventListener('click', () => {
            const checked = document.querySelectorAll('.candidate-checkbox:checked');
            const emails = [];
            const ids = [];
            checked.forEach(cb => {
                emails.push(cb.dataset.email);
                ids.push(parseInt(cb.dataset.id));
            });

            if (emails.length === 0) return;

            btnBatchConfirm.disabled = true;
            btnBatchConfirm.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Dispatching...';

            fetch('/api/apply/bulk_update', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    emails: emails,
                    internship_ids: ids,
                    status: 'Interviewing'
                })
            })
                .then(res => res.json())
                .then(data => {
                    btnBatchConfirm.disabled = false;
                    btnBatchConfirm.innerHTML = '<i class="fas fa-paper-plane"></i> Confirm & Dispatch Real-Time Invites';
                    batchModal.style.display = 'none';

                    triggerCelebrationConfetti();
                    showToast(`Successfully dispatched interview invitations to ${emails.length} candidates!`, 'success');
                    fetchRecruiterCandidates();
                })
                .catch(err => {
                    btnBatchConfirm.disabled = false;
                    btnBatchConfirm.innerHTML = '<i class="fas fa-paper-plane"></i> Confirm & Dispatch Real-Time Invites';
                    alert('Error dispatching batch invitations: ' + err.message);
                });
        });
    }

    // =========================================================================
    // UNIVERSITY DIRECTOR ENHANCEMENTS: CURRICULUM GAP, AT-RISK & NAAC
    // =========================================================================
    function fetchCurriculumGapAnalysis() {
        fetch('/api/university/curriculum_gap')
            .then(res => res.json())
            .then(data => {
                const tbody = document.querySelector('#curriculum-gap-table tbody');
                if (!tbody || !data.curriculum_gaps) return;
                tbody.innerHTML = '';

                data.curriculum_gaps.forEach(item => {
                    const tr = document.createElement('tr');

                    let pBadge = '<span style="background: rgba(16, 185, 129, 0.15); color: #10b981; padding: 0.15rem 0.5rem; border-radius: 4px; font-weight: 700; font-size: 0.7rem;">ALIGNED</span>';
                    if (item.gap_priority === 'CRITICAL') {
                        pBadge = '<span style="background: rgba(239, 68, 68, 0.15); color: #ef4444; padding: 0.15rem 0.5rem; border-radius: 4px; font-weight: 700; font-size: 0.7rem;">CRITICAL GAP</span>';
                    } else if (item.gap_priority === 'HIGH') {
                        pBadge = '<span style="background: rgba(245, 158, 11, 0.15); color: #f59e0b; padding: 0.15rem 0.5rem; border-radius: 4px; font-weight: 700; font-size: 0.7rem;">HIGH GAP</span>';
                    } else if (item.gap_priority === 'EMERGING') {
                        pBadge = '<span style="background: rgba(99, 102, 241, 0.15); color: var(--accent-purple); padding: 0.15rem 0.5rem; border-radius: 4px; font-weight: 700; font-size: 0.7rem;">EMERGING GAP</span>';
                    }

                    tr.innerHTML = `
                        <td style="font-weight: 600; color: var(--text-primary);">${item.domain}</td>
                        <td>
                            <div style="display:flex; justify-content:space-between; font-size:0.72rem; color:var(--text-secondary); margin-bottom:0.2rem;">
                                <span>Corporate Demand</span>
                                <strong style="color:var(--accent-blue);">${item.industry_demand}%</strong>
                            </div>
                            <div style="height:6px; background:rgba(255,255,255,0.06); border-radius:3px; overflow:hidden;">
                                <div style="height:100%; width:${item.industry_demand}%; background:var(--accent-blue);"></div>
                            </div>
                        </td>
                        <td>
                            <div style="display:flex; justify-content:space-between; font-size:0.72rem; color:var(--text-secondary); margin-bottom:0.2rem;">
                                <span>Curriculum Coverage</span>
                                <strong style="color:${item.syllabus_coverage === 0 ? '#ef4444' : '#10b981'};">${item.syllabus_coverage}%</strong>
                            </div>
                            <div style="height:6px; background:rgba(255,255,255,0.06); border-radius:3px; overflow:hidden;">
                                <div style="height:100%; width:${item.syllabus_coverage}%; background:${item.syllabus_coverage === 0 ? '#ef4444' : '#10b981'};"></div>
                            </div>
                        </td>
                        <td>${pBadge}</td>
                        <td style="font-size: 0.74rem; color: var(--text-secondary); line-height: 1.4;">${item.bos_action}</td>
                    `;
                    tbody.appendChild(tr);
                });
            })
            .catch(err => console.error("Curriculum gap error:", err));
    }

    function fetchAtRiskCohort() {
        fetch('/api/university/at_risk_cohort')
            .then(res => res.json())
            .then(data => {
                const tbody = document.querySelector('#at-risk-cohort-table tbody');
                if (!tbody || !data.students) return;
                tbody.innerHTML = '';

                data.students.forEach(st => {
                    const tr = document.createElement('tr');
                    const isAssigned = st.remedial_status.includes('Active');

                    tr.innerHTML = `
                        <td style="font-weight: 600;">
                            <div style="color: var(--text-primary);">${st.name}</div>
                            <div style="font-size: 0.72rem; color: var(--text-secondary);">${st.email}</div>
                        </td>
                        <td><span style="color: #ef4444; font-weight: 700;">${st.cgpa}</span></td>
                        <td><span class="score-badge" style="border-color: rgba(239,68,68,0.3); color: #ef4444;">${st.match_score}%</span></td>
                        <td>
                            <div style="display:flex; gap:0.3rem; flex-wrap:wrap;">
                                ${(st.missing_skills || []).map(sk => `<span style="background:rgba(239,68,68,0.1); color:#ef4444; font-size:0.68rem; padding:0.1rem 0.4rem; border-radius:3px;">${sk}</span>`).join('')}
                            </div>
                        </td>
                        <td>
                            <span class="at-risk-status-pill" style="font-size:0.7rem; font-weight:600; color:${isAssigned ? '#10b981' : '#f59e0b'};">
                                ${st.remedial_status}
                            </span>
                        </td>
                        <td style="font-size:0.75rem; color:var(--text-secondary);" class="assigned-mentor-cell">${st.assigned_mentor}</td>
                        <td>
                            <button class="btn-primary btn-assign-remedial" style="padding: 0.3rem 0.65rem; font-size: 0.72rem; border-radius: 6px; cursor: pointer; ${isAssigned ? 'background: rgba(16,185,129,0.2); color:#10b981; border:1px solid #10b981;' : ''}" data-email="${st.email}" ${isAssigned ? 'disabled' : ''}>
                                ${isAssigned ? '<i class="fas fa-check"></i> Remediation Active' : '<i class="fas fa-shield-halved"></i> Assign Mentor & Sprint'}
                            </button>
                        </td>
                    `;
                    tbody.appendChild(tr);
                });

                document.querySelectorAll('.btn-assign-remedial:not([disabled])').forEach(btn => {
                    btn.addEventListener('click', () => {
                        assignRemedialSprint(btn.dataset.email, btn);
                    });
                });
            })
            .catch(err => console.error("At-risk cohort error:", err));
    }

    function assignRemedialSprint(email, btnEl) {
        btnEl.disabled = true;
        btnEl.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Assigning...';

        fetch('/api/university/assign_remedial', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                student_email: email,
                mentor_name: 'Dr. K. Sharma (Senior Placement Mentor)'
            })
        })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    btnEl.innerHTML = '<i class="fas fa-check"></i> Remediation Active';
                    btnEl.style.background = 'rgba(16,185,129,0.2)';
                    btnEl.style.color = '#10b981';
                    btnEl.style.border = '1px solid #10b981';

                    const row = btnEl.closest('tr');
                    if (row) {
                        const statusPill = row.querySelector('.at-risk-status-pill');
                        if (statusPill) {
                            statusPill.textContent = 'Remediation Active';
                            statusPill.style.color = '#10b981';
                        }
                        const mentorCell = row.querySelector('.assigned-mentor-cell');
                        if (mentorCell) mentorCell.textContent = 'Dr. K. Sharma';
                    }

                    showToast(`Faculty mentor & 3-week sprint assigned to ${email}`, 'success');
                }
            })
            .catch(err => {
                btnEl.disabled = false;
                btnEl.innerHTML = '<i class="fas fa-shield-halved"></i> Assign Mentor & Sprint';
                alert('Error assigning remedial track: ' + err.message);
            });
    }

    // NAAC / NBA Dossier Modal Wiring
    const btnOpenNaac = document.getElementById('btn-open-naac-dossier');
    const naacModal = document.getElementById('naac-dossier-modal');
    const naacCloseBtn = document.getElementById('naac-dossier-close-btn');
    const btnPrintNaac = document.getElementById('btn-print-naac-dossier');

    if (btnOpenNaac && naacModal) {
        btnOpenNaac.addEventListener('click', () => {
            fetch('/api/university/naac_dossier')
                .then(res => res.json())
                .then(data => {
                    const m = data.criteria_metrics || {};
                    document.getElementById('naac-audit-id-text').textContent = data.accreditation_id;
                    document.getElementById('naac-kpi-placement-rate').textContent = `${m.naac_5_2_1_placement_rate}%`;
                    document.getElementById('naac-kpi-median-ctc').textContent = m.median_ctc;
                    document.getElementById('naac-kpi-highest-ctc').textContent = m.highest_ctc;
                    document.getElementById('naac-kpi-placed-count').textContent = `${m.students_placed} / ${m.total_graduating_cohort}`;

                    naacModal.style.display = 'block';
                })
                .catch(() => {
                    naacModal.style.display = 'block';
                });
        });
    }

    if (naacCloseBtn && naacModal) {
        naacCloseBtn.addEventListener('click', () => naacModal.style.display = 'none');
    }

    if (btnPrintNaac) {
        btnPrintNaac.addEventListener('click', () => {
            runScopedPrint('printing-naac');
        });
    }
});
