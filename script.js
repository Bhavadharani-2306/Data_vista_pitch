/**
 * SHARK TANK – BUSINESS PITCH CHALLENGE
 * Simplified Interactive College Event Application Logic
 */

// ==========================================================================
// 1. BUSINESS PROBLEMS CATALOG (12 Simplified, Student-Friendly Cases)
// ==========================================================================
const BUSINESS_PROBLEMS = [
  {
    id: "PROB-01",
    category: "Retail & E-commerce",
    title: "Declining Customer Retention",
    statement: "An online retail company has experienced a 25% decrease in repeat customers over the last six months. Customer complaints regarding delivery delays and checkout fees have increased, affecting overall customer satisfaction and business growth.",
    task: "Develop a practical and feasible business solution to improve customer retention and increase repeat orders."
  },
  {
    id: "PROB-02",
    category: "Retail & E-commerce",
    title: "Omnichannel Inventory Delays",
    statement: "A retail chain with both physical stores and an online website is struggling with frequent stockouts and delivery delays. Online customers often cancel orders because products are out of stock in nearby stores.",
    task: "Design a simple inventory and fulfillment strategy to connect physical stores with online orders for faster delivery."
  },
  {
    id: "PROB-03",
    category: "Healthcare",
    title: "High Patient Appointment Drop-Offs",
    statement: "A regional healthcare provider is facing a 35% patient no-show rate for medical consultations in rural areas. Long travel distances and lack of appointment reminders prevent patients from getting timely care.",
    task: "Propose an accessible remote care or telehealth solution to reduce patient no-shows and improve appointment attendance."
  },
  {
    id: "PROB-04",
    category: "Healthcare",
    title: "Smart Health Watch User Churn",
    statement: "A health-tech startup selling smart fitness bands notices that over 50% of users stop using the device within three months. Customers express concerns about data privacy and short battery life.",
    task: "Create a user engagement and trust-building plan to keep customers actively using their health devices long-term."
  },
  {
    id: "PROB-05",
    category: "Finance & Banking",
    title: "Gen-Z Inactive Bank Accounts",
    statement: "A digital bank targeting college students acquired 200,000 account signups through social media ads, but 70% of accounts remain dormant with zero transactions after opening.",
    task: "Formulate a reward and feature strategy to encourage students to actively use the digital bank for daily transactions."
  },
  {
    id: "PROB-06",
    category: "Finance & Banking",
    title: "High Default Rate in Micro-Lending",
    statement: "A micro-finance startup providing small loans to small-scale farmers faces a 22% loan default rate. Unexpected weather events and lack of formal credit history make risk evaluation difficult.",
    task: "Propose a fairer, data-driven credit evaluation method to lower defaults while keeping loans accessible."
  },
  {
    id: "PROB-07",
    category: "Transportation & Logistics",
    title: "Electric Delivery Fleet Transition",
    statement: "A national courier company plans to convert its 1,200 petrol delivery vans to electric vehicles, but limited charging points at depots and battery range concerns are slowing down the transition.",
    task: "Create a realistic fleet charging and route planning roadmap to smoothly transition to electric delivery vans."
  },
  {
    id: "PROB-08",
    category: "Transportation & Logistics",
    title: "Temperature Spoilage in Pharma Freight",
    statement: "A global logistics provider is losing valuable pharmaceutical products due to temperature fluctuations during flight transits through warm regions, causing financial losses and delayed medicine deliveries.",
    task: "Design a real-time monitoring and alert solution to maintain strict temperature control during transit."
  },
  {
    id: "PROB-09",
    category: "Marketing & Customer Analytics",
    title: "Social Media Ad Saturation",
    statement: "A digital meal subscription company has seen its ad conversion rate drop drastically over the past year. Audiences are tired of seeing repetitive social media ads, and ad costs continue to rise.",
    task: "Develop a fresh marketing approach utilizing alternative channels and organic engagement to boost customer signups."
  },
  {
    id: "PROB-10",
    category: "Marketing & Customer Analytics",
    title: "E-Commerce Recommendation Trust Deficit",
    statement: "An online shopping platform launched an automated recommendation system, but customers complain that recommended products are irrelevant and feel intrusive, leading to lower sales conversion.",
    task: "Redesign the recommendation experience to build customer trust and provide genuinely helpful product suggestions."
  },
  {
    id: "PROB-11",
    category: "Sustainability & Environment",
    title: "Unsold Fast-Fashion Inventory Waste",
    statement: "A major clothing retailer generates thousands of tons of unsold clothes each year. Incinerating or dumping excess inventory has sparked public backlash and environmental penalties.",
    task: "Propose a sustainable circular business model (such as recycling, trade-ins, or rental) to reduce textile waste."
  },
  {
    id: "PROB-12",
    category: "Sustainability & Environment",
    title: "Corporate Greenwashing Criticism",
    statement: "An airline company advertised 'carbon neutral flights', but faced media backlash when investigative reports revealed its carbon offset projects were unverified and ineffective.",
    task: "Pitch a transparent and verifiable sustainability program to restore customer trust and genuinely offset carbon emissions."
  }
];

// ==========================================================================
// 2. STATE MANAGEMENT & STORAGE
// ==========================================================================
const STORAGE_KEY = "shark_tank_pitch_session_v3";

let state = {
  usedProblemIds: [],
  teamsPitchedCount: 0,
  currentProblem: null
};

// Timer State
let timerInterval = null;
let timerTotalSeconds = 600; // 10 Minutes
let timerRemainingSeconds = 600;
let isTimerRunning = false;

// ==========================================================================
// 3. INITIALIZATION & STORAGE HELPERS
// ==========================================================================
function loadSession() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      state = { ...state, ...parsed };
    } catch (e) {
      console.error("Failed to load saved session", e);
    }
  }
}

function saveSession() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// ==========================================================================
// 4. CARD ARENA RENDERING & SELECTION
// ==========================================================================
function renderCardsGrid() {
  const container = document.getElementById('cardsGrid');
  if (!container) return;
  container.innerHTML = '';

  BUSINESS_PROBLEMS.forEach((problem, index) => {
    const isUsed = state.usedProblemIds.includes(problem.id);
    const cardEl = document.createElement('div');
    cardEl.className = `card-item ${isUsed ? 'disabled' : ''}`;
    cardEl.dataset.id = problem.id;

    cardEl.innerHTML = `
      <div class="card-inner">
        <div class="card-header-tag">CHALLENGE #${String(index + 1).padStart(2, '0')}</div>
        <div class="mystery-symbol">?</div>
        <div class="card-footer-info">
          <span class="card-category-label">${problem.category}</span>
        </div>
        ${isUsed ? '<div class="used-badge">USED</div>' : ''}
      </div>
    `;

    if (!isUsed) {
      cardEl.addEventListener('click', () => handleCardClick(problem));
    }

    container.appendChild(cardEl);
  });
}

function handleCardClick(clickedProblem) {
  triggerShuffleSequence(() => {
    revealProblem(clickedProblem);
  });
}

// ==========================================================================
// 5. SHUFFLE ANIMATION ENGINE
// ==========================================================================
function triggerShuffleSequence(onComplete) {
  const overlay = document.getElementById('shuffleOverlay');
  const container = document.getElementById('shuffleCardsContainer');
  overlay.classList.remove('hidden');
  container.innerHTML = '';

  const cardElements = [];
  for (let i = 0; i < 4; i++) {
    const card = document.createElement('div');
    card.className = 'shuffling-card';
    card.innerHTML = '?';
    container.appendChild(card);
    cardElements.push(card);
  }

  let step = 0;
  const totalSteps = 12;
  const interval = setInterval(() => {
    cardElements.forEach((card) => {
      const randomTx = (Math.random() - 0.5) * 80;
      const randomTy = (Math.random() - 0.5) * 30;
      card.style.transform = `translate(${randomTx}px, ${randomTy}px)`;
    });

    step++;
    if (step >= totalSteps) {
      clearInterval(interval);
      setTimeout(() => {
        overlay.classList.add('hidden');
        if (onComplete) onComplete();
      }, 200);
    }
  }, 100);
}

// ==========================================================================
// 6. REVEALED PROBLEM VIEW
// ==========================================================================
function revealProblem(problem) {
  state.currentProblem = problem;

  document.getElementById('arenaSection').classList.add('hidden');
  document.getElementById('problemSection').classList.remove('hidden');

  document.getElementById('problemTitle').textContent = problem.title;
  document.getElementById('problemStatement').textContent = problem.statement;
  document.getElementById('problemTask').textContent = problem.task;

  resetTimer();
}

// ==========================================================================
// 7. COUNTDOWN TIMER ENGINE (10 Minutes)
// ==========================================================================
function updateTimerDisplay() {
  const minutes = Math.floor(timerRemainingSeconds / 60);
  const seconds = timerRemainingSeconds % 60;
  const digitsStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  
  const displayEl = document.getElementById('timerDisplay');
  if (displayEl) displayEl.textContent = digitsStr;
}

function startTimer() {
  if (isTimerRunning) return;
  isTimerRunning = true;
  document.getElementById('timerBtnText').textContent = "PAUSE TIMER";

  timerInterval = setInterval(() => {
    if (timerRemainingSeconds > 0) {
      timerRemainingSeconds--;
      updateTimerDisplay();

      if (timerRemainingSeconds === 0) {
        pauseTimer();
      }
    }
  }, 1000);
}

function pauseTimer() {
  isTimerRunning = false;
  clearInterval(timerInterval);
  document.getElementById('timerBtnText').textContent = "RESUME TIMER";
}

function toggleTimer() {
  if (isTimerRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
}

function resetTimer() {
  pauseTimer();
  timerRemainingSeconds = timerTotalSeconds;
  document.getElementById('timerBtnText').textContent = "START TIMER";
  updateTimerDisplay();
}

// ==========================================================================
// 8. COORDINATOR CONFIRMATION & NAVIGATION FLOWS
// ==========================================================================
function confirmFinishPitch() {
  showModal(
    "Finish Pitch & Next Team",
    `Are you ready to mark "${state.currentProblem?.title}" as completed and select the next team's card?`,
    () => {
      completeCurrentProblem();
    }
  );
}

function completeCurrentProblem() {
  if (state.currentProblem && !state.usedProblemIds.includes(state.currentProblem.id)) {
    state.usedProblemIds.push(state.currentProblem.id);
    state.teamsPitchedCount++;
    saveSession();
  }

  resetTimer();

  const availableCount = BUSINESS_PROBLEMS.length - state.usedProblemIds.length;
  if (availableCount <= 0) {
    showCompletedScreen();
  } else {
    returnToArena();
  }
}

function returnToArena() {
  document.getElementById('problemSection').classList.add('hidden');
  document.getElementById('completedSection').classList.add('hidden');
  document.getElementById('arenaSection').classList.remove('hidden');

  renderCardsGrid();
  saveSession();
}

function showCompletedScreen() {
  document.getElementById('arenaSection').classList.add('hidden');
  document.getElementById('problemSection').classList.add('hidden');
  document.getElementById('completedSection').classList.remove('hidden');
}

function showModal(title, message, onConfirm) {
  const modal = document.getElementById('confirmModal');
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalMessage').textContent = message;

  modal.classList.remove('hidden');

  const confirmBtn = document.getElementById('modalConfirmBtn');
  const cancelBtn = document.getElementById('modalCancelBtn');

  const cleanup = () => {
    modal.classList.add('hidden');
    confirmBtn.onclick = null;
    cancelBtn.onclick = null;
  };

  confirmBtn.onclick = () => {
    cleanup();
    if (onConfirm) onConfirm();
  };

  cancelBtn.onclick = () => {
    cleanup();
  };
}

function resetEntireSession() {
  showModal(
    "Reset Event Session",
    "This will clear all pitch session progress and reset used cards. Proceed?",
    () => {
      state.usedProblemIds = [];
      state.teamsPitchedCount = 0;
      state.currentProblem = null;
      saveSession();
      resetTimer();
      document.getElementById('completedSection').classList.add('hidden');
      document.getElementById('problemSection').classList.add('hidden');
      document.getElementById('arenaSection').classList.remove('hidden');
      renderCardsGrid();
    }
  );
}

// ==========================================================================
// 9. EVENT LISTENERS & INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  loadSession();
  renderCardsGrid();

  // Timer Controls
  document.getElementById('toggleTimerBtn').addEventListener('click', toggleTimer);
  document.getElementById('resetTimerBtn').addEventListener('click', resetTimer);

  // Coordinator Actions
  document.getElementById('nextTeamBtn').addEventListener('click', confirmFinishPitch);
  document.getElementById('resetSessionBtn').addEventListener('click', resetEntireSession);

  const restartBtn = document.getElementById('restartSessionBtn');
  if (restartBtn) {
    restartBtn.addEventListener('click', resetEntireSession);
  }
});
