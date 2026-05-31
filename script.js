// App State
let grammarData = [];
let exerciseDB = {};
let currentLanguage = localStorage.getItem('grammar_lang') || 'en';

let currentTopic = null;
let currentView = 'learn'; // 'learn', 'practice', or 'progress'
let darkTheme = localStorage.getItem('theme') === 'dark';

// Practice State
let practiceQuestions = [];
let currentQuestionIndex = 0;
let correctAnswersCount = 0;
let currentExerciseType = 'scramble'; // 'scramble' or 'identify'
let selectedWords = []; // For scramble
let currentAnswer = null; // For identify

// General DOM Elements
const themeToggle = document.getElementById('themeToggle');
const learnTabBtn = document.getElementById('learnTabBtn');
const practiceTabBtn = document.getElementById('practiceTabBtn');
const progressTabBtn = document.getElementById('progressTabBtn');
const learnView = document.getElementById('learnView');
const practiceView = document.getElementById('practiceView');
const progressView = document.getElementById('progressView');

// Learn View DOM Elements
const tensesContainer = document.getElementById('tensesContainer');
const othersContainer = document.getElementById('othersContainer');
const searchInput = document.getElementById('searchInput');
const topicModal = document.getElementById('topicModal');
const closeButton = document.querySelector('.close-button');
const modalTitle = document.getElementById('modalTitle');
const structureFormula = document.getElementById('structureFormula');
const exampleText = document.getElementById('exampleText');
const tabButtons = document.querySelectorAll('.tab-button');
const noResults = document.getElementById('noResults');

// Practice View DOM Elements
const practiceTopicSelect = document.getElementById('practiceTopicSelect');
const startScrambleBtn = document.getElementById('startScrambleBtn');
const startIdentifyBtn = document.getElementById('startIdentifyBtn');
const scrambleExercise = document.getElementById('scrambleExercise');
const identifyExercise = document.getElementById('identifyExercise');
const practiceComplete = document.getElementById('practiceComplete');

// Initialize App
function init() {
    setupTheme();
    loadLanguageData(currentLanguage);
    GrammarProgress.init(); // Initialize progress tracker
    setupEventListeners();
}

// Theme Logic
function setupTheme() {
    if (darkTheme) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
}

function toggleTheme() {
    darkTheme = !darkTheme;
    if (darkTheme) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    }
}

// Language Loader
function loadLanguageData(lang) {
    currentLanguage = lang;
    localStorage.setItem('grammar_lang', lang);

    // Update active button state in language selector UI
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Update header description
    const headerSubtitle = document.getElementById('headerSubtitle');
    if (headerSubtitle) {
        if (lang === 'en') {
            headerSubtitle.textContent = "Ingliz tili grammatikasini oson va tushunarli o'rganing";
        } else if (lang === 'tr') {
            headerSubtitle.textContent = "Turk tili grammatikasini oson va tushunarli o'rganing";
        } else if (lang === 'ru') {
            headerSubtitle.textContent = "Rus tili grammatikasini oson va tushunarli o'rganing";
        }
    }

    // Set references based on language
    if (lang === 'tr') {
        grammarData = turkishGrammarData;
        exerciseDB = JSON.parse(JSON.stringify(turkishExerciseDB)); // Clone to avoid mutation
    } else if (lang === 'ru') {
        grammarData = russianGrammarData;
        exerciseDB = JSON.parse(JSON.stringify(russianExerciseDB));
    } else {
        grammarData = englishGrammarData;
        exerciseDB = JSON.parse(JSON.stringify(englishExerciseDB));
    }

    // Fallback exercises generator (for any other categories/topics without direct database entry)
    grammarData.forEach((t) => {
        if (!exerciseDB[t.id]) {
            exerciseDB[t.id] = { scramble: [], identify: [] };
        }
        
        // If scramble list is empty, dynamically populate it
        if (exerciseDB[t.id].scramble.length === 0) {
            let rawExample = t.rules.affirmative.example;
            let cleanedExample = rawExample.replace(/\(.*?\)/g, '').replace(/[.!?,]/g, '').trim();
            let words = cleanedExample.split(' ').filter(w => w.trim() !== '');
            for (let i = 0; i < 10; i++) {
                let scrambled = [...words].sort(() => Math.random() - 0.5).join(' ');
                exerciseDB[t.id].scramble.push(scrambled);
            }
        }

        // If identify list is empty, dynamically populate it
        if (exerciseDB[t.id].identify.length === 0) {
            let rawExample = t.rules.affirmative.example;
            for (let i = 0; i < 10; i++) {
                exerciseDB[t.id].identify.push(rawExample);
            }
        }
    });

    // Re-render learning grid and practice topics
    renderTopics(grammarData);
    populatePracticeTopics();

    // If search is active, reset it
    if (searchInput) {
        searchInput.value = '';
    }
}

// Cancel active practice session
function cancelActivePractice() {
    scrambleExercise.classList.remove('active');
    identifyExercise.classList.remove('active');
    practiceComplete.classList.remove('active');
    
    const selectorSection = document.getElementById('topicSelectorSection');
    if (selectorSection) {
        selectorSection.style.display = 'grid';
        if (window.innerWidth <= 768) {
            selectorSection.style.display = 'flex';
            selectorSection.style.flexDirection = 'column';
        }
    }
    
    if (practiceTopicSelect) {
        practiceTopicSelect.value = "";
    }
    if (startScrambleBtn) {
        startScrambleBtn.disabled = true;
    }
}

// Populate Practice Select Options
function populatePracticeTopics() {
    if (!practiceTopicSelect) return;
    practiceTopicSelect.innerHTML = '<option value="" disabled selected>Mavzuni tanlang...</option>';
    grammarData.forEach(topic => {
        const option = document.createElement('option');
        option.value = topic.id;
        option.textContent = topic.title + ' - ' + topic.subtitle;
        practiceTopicSelect.appendChild(option);
    });
}

// View Management
function switchView(viewName) {
    if (currentView === viewName) return;

    currentView = viewName;

    if (viewName === 'learn') {
        learnTabBtn.classList.add('active');
        practiceTabBtn.classList.remove('active');
        progressTabBtn.classList.remove('active');
        learnView.classList.add('active-view');
        practiceView.classList.remove('active-view');
        progressView.classList.remove('active-view');
    } else if (viewName === 'practice') {
        learnTabBtn.classList.remove('active');
        practiceTabBtn.classList.add('active');
        progressTabBtn.classList.remove('active');
        learnView.classList.remove('active-view');
        practiceView.classList.add('active-view');
        progressView.classList.remove('active-view');
    } else if (viewName === 'progress') {
        learnTabBtn.classList.remove('active');
        practiceTabBtn.classList.remove('active');
        progressTabBtn.classList.add('active');
        learnView.classList.remove('active-view');
        practiceView.classList.remove('active-view');
        progressView.classList.add('active-view');
        
        // Redraw dynamic dashboard
        GrammarProgress.renderDashboard();
    }
}

// Render Topics to DOM
function renderTopics(topics) {
    if (!tensesContainer || !othersContainer) return;
    tensesContainer.innerHTML = '';
    othersContainer.innerHTML = '';

    let hasTenses = false;
    let hasOthers = false;

    topics.forEach(topic => {
        const card = document.createElement('div');
        card.className = 'topic-card';
        card.onclick = () => openModal(topic);

        card.innerHTML = `
            <h3 class="topic-title">${topic.title}</h3>
            <p class="topic-subtitle">${topic.subtitle}</p>
        `;

        if (topic.category === 'tenses') {
            tensesContainer.appendChild(card);
            hasTenses = true;
        } else {
            othersContainer.appendChild(card);
            hasOthers = true;
        }
    });

    // Toggle sections visibility based on search
    tensesContainer.parentElement.style.display = hasTenses ? 'block' : 'none';
    othersContainer.parentElement.style.display = hasOthers ? 'block' : 'none';

    if (!hasTenses && !hasOthers) {
        noResults.classList.remove('hidden');
    } else {
        noResults.classList.add('hidden');
    }
}

// Set Up Event Listeners
function setupEventListeners() {
    // Theme Toggle
    themeToggle.addEventListener('click', toggleTheme);

    // View Switching
    learnTabBtn.addEventListener('click', () => switchView('learn'));
    practiceTabBtn.addEventListener('click', () => switchView('practice'));
    progressTabBtn.addEventListener('click', () => switchView('progress'));

    // Language Switching Click Handlers
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const selectedLang = btn.getAttribute('data-lang');
            if (selectedLang !== currentLanguage) {
                cancelActivePractice();
                loadLanguageData(selectedLang);
            }
        });
    });

    // Practice Setup
    practiceTopicSelect.addEventListener('change', () => {
        if (practiceTopicSelect.value) {
            startScrambleBtn.disabled = false;
        }
    });

    startScrambleBtn.addEventListener('click', () => startPractice('scramble'));
    startIdentifyBtn.addEventListener('click', () => startPractice('identify'));

    // Exercise Navigation
    document.getElementById('scrambleNextBtn').addEventListener('click', loadNextQuestion);
    document.getElementById('identifyNextBtn').addEventListener('click', loadNextQuestion);
    document.getElementById('restartPracticeBtn').addEventListener('click', () => {
        practiceComplete.classList.remove('active');
        
        const selectorSection = document.getElementById('topicSelectorSection');
        if (selectorSection) {
            selectorSection.style.display = 'grid';
            if (window.innerWidth <= 768) {
                selectorSection.style.display = 'flex';
                selectorSection.style.flexDirection = 'column';
            }
        }
        
        practiceTopicSelect.value = "";
        startScrambleBtn.disabled = true;
    });

    // Search filtering
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase().trim();
        if (searchTerm === '') {
            renderTopics(grammarData);
            return;
        }

        const filteredTopics = grammarData.filter(topic =>
            topic.title.toLowerCase().includes(searchTerm) ||
            topic.subtitle.toLowerCase().includes(searchTerm)
        );
        renderTopics(filteredTopics);
    });

    // Close modal when clicking X
    closeButton.addEventListener('click', closeModal);

    // Close modal when clicking outside
    topicModal.addEventListener('click', (e) => {
        if (e.target === topicModal) {
            closeModal();
        }
    });

    // Handle Escape key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && topicModal.classList.contains('show')) {
            closeModal();
        }
    });

    // Handle Tab Switching inside modal
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const tabType = button.getAttribute('data-type');
            updateModalContent(tabType);
        });
    });
}

// Open Modal with specific topic
function openModal(topic) {
    currentTopic = topic;
    modalTitle.textContent = topic.title;

    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabButtons[0].classList.add('active');

    updateModalContent('affirmative');

    topicModal.style.display = 'flex';
    setTimeout(() => {
        topicModal.classList.add('show');
    }, 10);

    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    topicModal.classList.remove('show');

    setTimeout(() => {
        topicModal.style.display = 'none';
        currentTopic = null;
        document.body.style.overflow = '';
    }, 300);
}

// Update Modal Content based on selected tab
function updateModalContent(type) {
    if (!currentTopic || !currentTopic.rules[type]) return;

    const rule = currentTopic.rules[type];

    const container = document.querySelector('.tab-content-container');
    container.style.animation = 'none';
    container.offsetHeight; // Trigger reflow
    container.style.animation = 'fadeIn 0.4s ease forwards';

    structureFormula.textContent = rule.formula || 'Formula yo\'q';
    exampleText.textContent = rule.example || 'Misol yo\'q';

    const usageElement = document.getElementById('usageText');
    const keywordsElement = document.getElementById('keywordsText');

    if (usageElement && keywordsElement) {
        usageElement.textContent = rule.usage || rule.explanation || 'Izoh berilmagan.';
        keywordsElement.textContent = rule.keywords || '-';
    } else {
        const explanationElement = document.getElementById('explanationText');
        if (explanationElement) {
            explanationElement.textContent = rule.usage || rule.explanation || 'Tushuntirish yo\'q';
        }
    }
}

// ==========================================
// PRACTICE LOGIC
// ==========================================

function startPractice(type) {
    currentExerciseType = type;
    const topicId = practiceTopicSelect.value;

    if (type === 'scramble' && !topicId) return;

    document.getElementById('topicSelectorSection').style.display = 'none';
    practiceComplete.classList.remove('active');

    if (type === 'scramble') {
        generateScrambleQuestions(topicId);
        scrambleExercise.classList.add('active');
        identifyExercise.classList.remove('active');
    } else {
        generateIdentifyQuestions(); // Mixed topics
        identifyExercise.classList.add('active');
        scrambleExercise.classList.remove('active');
    }

    currentQuestionIndex = 0;
    correctAnswersCount = 0;

    loadCurrentQuestion();
}

function generateScrambleQuestions(topicId) {
    practiceQuestions = [];
    const topic = grammarData.find(t => t.id === topicId);
    const topicData = exerciseDB[topicId];

    for (let i = 0; i < 10; i++) {
        let sentenceStr = topicData && topicData.scramble[i] ? topicData.scramble[i] : topic.rules.affirmative.example;
        
        // Clean parentheses or extra annotations for scramble game
        sentenceStr = sentenceStr.replace(/\(.*?\)/g, '').trim();
        
        let words = sentenceStr.split(' ').filter(w => w.trim() !== '');
        let scrambled = [...words].sort(() => Math.random() - 0.5);

        practiceQuestions.push({
            original: words,
            scrambled: scrambled,
            type: 'affirmative'
        });
    }
}

function generateIdentifyQuestions() {
    practiceQuestions = [];
    const allTopics = Object.keys(exerciseDB);

    // Pick 10 random topics to form a mixed quiz
    for (let i = 0; i < 10; i++) {
        const randomTopicId = allTopics[Math.floor(Math.random() * allTopics.length)];
        const topicData = exerciseDB[randomTopicId];
        const grammarInfo = grammarData.find(t => t.id === randomTopicId);

        const randIndex = Math.floor(Math.random() * topicData.identify.length);
        let sentenceStr = topicData.identify[randIndex] || grammarInfo.rules.affirmative.example;

        // Clean parentheses
        sentenceStr = sentenceStr.replace(/\(.*?\)/g, '').trim();

        // Options: The correct title + 3 random WRONG titles
        let wrongTopics = grammarData
            .filter(t => t.id !== randomTopicId)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3)
            .map(t => t.title);

        let options = [...wrongTopics, grammarInfo.title].sort(() => Math.random() - 0.5);

        practiceQuestions.push({
            sentence: sentenceStr,
            options: options,
            answer: grammarInfo.title
        });
    }
}

function loadCurrentQuestion() {
    if (currentQuestionIndex >= practiceQuestions.length) {
        finishPractice();
        return;
    }

    const q = practiceQuestions[currentQuestionIndex];

    if (currentExerciseType === 'scramble') {
        document.getElementById('scrambleProgress').textContent = `${currentQuestionIndex + 1} / 10`;
        const slotsContainer = document.getElementById('scrambleSlots');
        const bankContainer = document.getElementById('scrambleWordBank');
        const feedback = document.getElementById('scrambleFeedback');

        slotsContainer.innerHTML = '';
        bankContainer.innerHTML = '';
        slotsContainer.className = 'scramble-slots';
        feedback.classList.remove('show');
        selectedWords = [];

        q.scrambled.forEach((word, index) => {
            const chip = document.createElement('div');
            chip.className = 'word-chip';
            chip.textContent = word;
            chip.dataset.index = index;
            chip.onclick = () => selectWord(chip, word);
            bankContainer.appendChild(chip);
        });

    } else {
        document.getElementById('identifyProgress').textContent = `${currentQuestionIndex + 1} / 10`;
        document.getElementById('identifySentenceText').textContent = q.sentence;
        const optionsGrid = document.getElementById('identifyOptionsGrid');
        const feedback = document.getElementById('identifyFeedback');

        optionsGrid.innerHTML = '';
        feedback.classList.remove('show');
        currentAnswer = q.answer;

        q.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = opt;
            btn.onclick = () => checkIdentifyAnswer(opt, btn);
            optionsGrid.appendChild(btn);
        });
    }
}

function selectWord(chip, word) {
    if (chip.classList.contains('selected')) return;

    chip.classList.add('selected');

    const slotContainer = document.getElementById('scrambleSlots');
    const slot = document.createElement('div');
    slot.className = 'slot-chip';
    slot.textContent = word;
    slot.dataset.originIndex = chip.dataset.index;

    slot.onclick = () => {
        slot.remove();
        chip.classList.remove('selected');

        const idx = selectedWords.findIndex(w => w.word === word && w.index === chip.dataset.index);
        if (idx !== -1) selectedWords.splice(idx, 1);

        document.getElementById('scrambleSlots').className = 'scramble-slots';
        document.getElementById('scrambleFeedback').classList.remove('show');
    };

    slotContainer.appendChild(slot);
    selectedWords.push({ word: word, index: chip.dataset.index });

    const q = practiceQuestions[currentQuestionIndex];
    if (selectedWords.length === q.original.length) {
        checkScrambleAnswer();
    }
}

function checkScrambleAnswer() {
    const q = practiceQuestions[currentQuestionIndex];
    const userSentence = selectedWords.map(sw => sw.word).join(' ');
    const correctSentence = q.original.join(' ');

    const slots = document.getElementById('scrambleSlots');
    const feedback = document.getElementById('scrambleFeedback');
    const msg = document.getElementById('scrambleFeedbackMsg');

    if (userSentence.toLowerCase().replace(/[.,!?]/g, '').trim() === correctSentence.toLowerCase().replace(/[.,!?]/g, '').trim()) {
        slots.className = 'scramble-slots is-correct';
        msg.textContent = 'Ajoyib! To\'g\'ri topdingiz.';
        msg.className = 'feedback-msg success';
        correctAnswersCount++;

        Array.from(slots.children).forEach(c => c.onclick = null);

        feedback.classList.add('show');
    } else {
        slots.className = 'scramble-slots is-wrong';
        setTimeout(() => {
            if (slots.classList.contains('is-wrong')) {
                slots.classList.remove('is-wrong');
            }
        }, 600);
    }
}

function checkIdentifyAnswer(selectedOpt, btnEle) {
    const optionsGrid = document.getElementById('identifyOptionsGrid');
    const feedback = document.getElementById('identifyFeedback');
    const msg = document.getElementById('identifyFeedbackMsg');

    Array.from(optionsGrid.children).forEach(b => b.disabled = true);

    if (selectedOpt === currentAnswer) {
        btnEle.classList.add('correct');
        msg.textContent = 'To\'g\'ri javob!';
        msg.className = 'feedback-msg success';
        correctAnswersCount++;
    } else {
        btnEle.classList.add('wrong');
        msg.textContent = 'Noto\'g\'ri! To\'g\'ri javob: ' + currentAnswer;
        msg.className = 'feedback-msg error';

        Array.from(optionsGrid.children).forEach(b => {
            if (b.textContent === currentAnswer) b.classList.add('correct');
        });
    }

    feedback.classList.add('show');
}

function loadNextQuestion() {
    currentQuestionIndex++;
    loadCurrentQuestion();
}

function finishPractice() {
    scrambleExercise.classList.remove('active');
    identifyExercise.classList.remove('active');

    const completeScreen = document.getElementById('practiceComplete');
    const scoreText = document.getElementById('finalScoreText');

    scoreText.textContent = `${correctAnswersCount} / 10`;
    completeScreen.classList.add('active');
    
    // Register completion in local storage
    if (typeof GrammarProgress !== 'undefined') {
        GrammarProgress.incrementExerciseCount();
    }
}

// Start application
init();
