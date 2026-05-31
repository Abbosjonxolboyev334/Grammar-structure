const GrammarProgress = {
    // Config
    DAILY_GOAL_SECONDS: 600, // 10 minutes default goal
    
    // State
    activeSecondsToday: 0,
    timerInterval: null,
    isTabActive: true,
    lastTickTime: null,
    
    // Data Storage Keys
    KEYS: {
        STUDY_LOGS: 'grammar_study_logs', // Object mapping YYYY-MM-DD -> seconds
        CURRENT_STREAK: 'grammar_current_streak',
        LAST_STUDY_DATE: 'grammar_last_study_date',
        TOTAL_EXERCISES: 'grammar_total_exercises_completed'
    },

    init() {
        this.loadOrCreateData();
        this.setupTimer();
        this.setupWindowEvents();
        
        // Initial render if container is present (nav will trigger this as well)
        this.renderDashboard();
    },

    // Load logs and calculate streak
    loadOrCreateData() {
        const todayStr = this.getTodayDateString();
        const logs = this.getStudyLogs();
        
        // Set today's initial active time
        this.activeSecondsToday = logs[todayStr] || 0;
        
        // Calculate and update streak
        this.updateStreak();
    },

    getTodayDateString() {
        const d = new Date();
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    },

    getStudyLogs() {
        const data = localStorage.getItem(this.KEYS.STUDY_LOGS);
        return data ? JSON.parse(data) : {};
    },

    saveStudyLogs(logs) {
        localStorage.setItem(this.KEYS.STUDY_LOGS, JSON.stringify(logs));
    },

    getTotalExercisesCompleted() {
        return parseInt(localStorage.getItem(this.KEYS.TOTAL_EXERCISES)) || 0;
    },

    incrementExerciseCount() {
        const count = this.getTotalExercisesCompleted() + 1;
        localStorage.setItem(this.KEYS.TOTAL_EXERCISES, count);
        this.renderDashboard();
    },

    getStreak() {
        return parseInt(localStorage.getItem(this.KEYS.CURRENT_STREAK)) || 0;
    },

    updateStreak() {
        const todayStr = this.getTodayDateString();
        const lastStudyDate = localStorage.getItem(this.KEYS.LAST_STUDY_DATE);
        let streak = this.getStreak();
        
        if (!lastStudyDate) {
            // First time using app
            if (this.activeSecondsToday > 0) {
                streak = 1;
                localStorage.setItem(this.KEYS.LAST_STUDY_DATE, todayStr);
                localStorage.setItem(this.KEYS.CURRENT_STREAK, streak);
            }
            return;
        }

        if (lastStudyDate === todayStr) {
            // Already active today, streak is up to date
            return;
        }

        // Check if last study was yesterday
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

        if (lastStudyDate === yesterdayStr) {
            // Studied yesterday, and now starting today
            if (this.activeSecondsToday > 0) {
                streak += 1;
                localStorage.setItem(this.KEYS.LAST_STUDY_DATE, todayStr);
                localStorage.setItem(this.KEYS.CURRENT_STREAK, streak);
            }
        } else {
            // Studied even further back, streak is broken
            if (this.activeSecondsToday > 0) {
                streak = 1;
                localStorage.setItem(this.KEYS.LAST_STUDY_DATE, todayStr);
                localStorage.setItem(this.KEYS.CURRENT_STREAK, streak);
            } else {
                // If they haven't studied today yet, check if yesterday was missed to reset streak
                const lastDateObj = new Date(lastStudyDate);
                const todayObj = new Date(todayStr);
                const diffTime = Math.abs(todayObj - lastDateObj);
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                if (diffDays > 1) {
                    streak = 0;
                    localStorage.setItem(this.KEYS.CURRENT_STREAK, streak);
                }
            }
        }
    },

    // Timer logic: count only active focus time
    setupTimer() {
        this.lastTickTime = Date.now();
        this.timerInterval = setInterval(() => {
            if (this.isTabActive) {
                const now = Date.now();
                const delta = Math.floor((now - this.lastTickTime) / 1000);
                
                if (delta > 0) {
                    // Prevent giant jumps in time (e.g. computer sleeping)
                    const increment = delta > 5 ? 1 : delta;
                    this.tick(increment);
                }
            }
            this.lastTickTime = Date.now();
        }, 1000);
    },

    tick(seconds) {
        this.activeSecondsToday += seconds;
        
        // Save to logs
        const todayStr = this.getTodayDateString();
        const logs = this.getStudyLogs();
        logs[todayStr] = this.activeSecondsToday;
        this.saveStudyLogs(logs);

        // Update streak if this first activity of the day pushes streak active
        if (this.activeSecondsToday === seconds) {
            this.updateStreak();
        }

        // Live update UI if visible
        const timerText = document.getElementById('todayTimerText');
        if (timerText) {
            timerText.textContent = this.formatTime(this.activeSecondsToday);
        }
        
        const progressRing = document.getElementById('progressCircleRing');
        if (progressRing) {
            const percent = Math.min((this.activeSecondsToday / this.DAILY_GOAL_SECONDS) * 100, 100);
            const strokeDashOffset = 251.2 - (251.2 * percent) / 100;
            progressRing.style.strokeDashoffset = strokeDashOffset;
        }

        const percentageText = document.getElementById('todayPercentageText');
        if (percentageText) {
            const percent = Math.round(Math.min((this.activeSecondsToday / this.DAILY_GOAL_SECONDS) * 100, 100));
            percentageText.textContent = `${percent}%`;
        }
    },

    setupWindowEvents() {
        // Blur and Focus listeners
        window.addEventListener('focus', () => {
            this.isTabActive = true;
            this.lastTickTime = Date.now();
        });

        window.addEventListener('blur', () => {
            this.isTabActive = false;
        });

        // Tab visibility state
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.isTabActive = false;
            } else {
                this.isTabActive = true;
                this.lastTickTime = Date.now();
            }
        });
    },

    formatTime(totalSeconds) {
        const mins = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        return `${mins} daqiqa ${secs} soniya`;
    },

    // Dynamic dashboard renderer
    renderDashboard() {
        const container = document.getElementById('progressView');
        if (!container) return;

        const streak = this.getStreak();
        const totalExercises = this.getTotalExercisesCompleted();
        const todayMinutes = Math.floor(this.activeSecondsToday / 60);
        const todayPercent = Math.min(Math.round((this.activeSecondsToday / this.DAILY_GOAL_SECONDS) * 100), 100);
        const strokeDashOffset = 251.2 - (251.2 * todayPercent) / 100;

        // Generate weekly stats (past 7 days including today)
        const weeklyData = this.getWeeklyActivityData();
        const maxSeconds = Math.max(...weeklyData.map(d => d.seconds), 300); // at least scale to 5 mins

        let barChartHTML = '';
        weeklyData.forEach((dayData) => {
            const heightPercent = (dayData.seconds / maxSeconds) * 100;
            const barHeight = Math.max((heightPercent / 100) * 140, 4); // Min 4px bar height
            const minutes = (dayData.seconds / 60).toFixed(1);
            
            barChartHTML += `
                <div class="chart-bar-container">
                    <div class="chart-bar-tooltip">${minutes} daqiqa</div>
                    <div class="chart-bar" style="height: ${barHeight}px;"></div>
                    <span class="chart-day-label">${dayData.dayName}</span>
                </div>
            `;
        });

        container.innerHTML = `
            <div class="progress-header">
                <h2>O'rganish Faoliyatingiz (Progress)</h2>
                <p>Kundalik natijangiz va sarflagan vaqtingizni tahlil qiling</p>
            </div>

            <div class="progress-grid">
                <!-- Circular Progress Card -->
                <div class="progress-card today-card">
                    <h3>Bugungi Natija</h3>
                    <div class="circle-progress-wrapper">
                        <svg class="progress-ring-svg" width="100" height="100">
                            <circle class="progress-ring-bg" cx="50" cy="50" r="40" />
                            <circle id="progressCircleRing" class="progress-ring-circle" cx="50" cy="50" r="40" 
                                style="stroke-dashoffset: ${strokeDashOffset};" />
                        </svg>
                        <div class="percentage" id="todayPercentageText">${todayPercent}%</div>
                    </div>
                    <div class="timer-desc">
                        <span id="todayTimerText" class="timer-highlight">${this.formatTime(this.activeSecondsToday)}</span>
                        <p class="goal-text">Kunlik maqsad: 10 daqiqa</p>
                    </div>
                </div>

                <!-- Streak Card -->
                <div class="progress-card streak-card">
                    <div class="streak-icon-wrap">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                        </svg>
                    </div>
                    <h3>O'rganish Zanjiri (Streak)</h3>
                    <div class="streak-number">${streak}</div>
                    <p class="streak-text">Ketma-ket faol bo'lgan kunlaringiz soni. Zanjirni uzib qo'ymang!</p>
                </div>

                <!-- Exercises Completed Card -->
                <div class="progress-card exercise-stat-card">
                    <div class="streak-icon-wrap exercise-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                            <polyline points="22 4 12 14.01 9 11.01" />
                        </svg>
                    </div>
                    <h3>Bajarilgan Mashqlar</h3>
                    <div class="streak-number">${totalExercises}</div>
                    <p class="streak-text">Jami muvaffaqiyatli yakunlangan amaliy mashg'ulotlaringiz soni.</p>
                </div>
            </div>

            <!-- Weekly Activity Section -->
            <div class="progress-card chart-card">
                <h3>Oxirgi 7 kunlik faoliyat</h3>
                <div class="bar-chart-wrapper">
                    ${barChartHTML}
                </div>
                <div class="chart-footer">
                    <span>* Har bir ustunning ustiga bosib, aniq vaqtni ko'rishingiz mumkin.</span>
                </div>
            </div>

            <!-- Motivational Banner -->
            <div class="motivational-banner">
                <div class="banner-content">
                    <h4>Muvaffaqiyat kaliti — Muntazamlikda!</h4>
                    <p>Kuniga atigi 10 daqiqa grammatika o'rganish orqali bir oyda 300 daqiqalik dars o'rganishingiz va so'zlashuv darajangizni 2 barobarga oshirishingiz mumkin.</p>
                </div>
            </div>
        `;
    },

    // Fetch past 7 days logs
    getWeeklyActivityData() {
        const logs = this.getStudyLogs();
        const days = [];
        const uzDays = ['Yak', 'Dus', 'Ses', 'Cho', 'Pay', 'Jum', 'Sha'];
        
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            
            const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
            const dayOfWeek = d.getDay();
            
            days.push({
                date: dateStr,
                dayName: uzDays[dayOfWeek],
                seconds: logs[dateStr] || 0
            });
        }
        return days;
    }
};
