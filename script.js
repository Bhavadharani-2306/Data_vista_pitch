/**
 * SHARK TANK – BUSINESS PITCH CHALLENGE
 * Interactive College Event Application Logic
 */

// ==========================================================================
// 1. BUSINESS PROBLEMS CATALOG (30 Problems Across 6 Sectors)
// ==========================================================================
const BUSINESS_PROBLEMS = [

  // --- Retail & E-commerce (5 Problems) ---
  {
    id: "PROB-01",
    category: "Retail & E-commerce",
    title: "Cart Abandonment",
    statement: "QuickCart, a mid-sized online retailer, reports that nearly 70% of shoppers add items to their cart but leave without completing the purchase. Exit surveys show that customers are surprised by hidden shipping fees at checkout, and many simply browse without intent to buy immediately. The company is losing significant potential revenue each month despite heavy investment in ads.",
    task: "Analyze why customers are abandoning their carts and propose a practical solution to reduce cart abandonment and increase the checkout completion rate."
  },
  {
    id: "PROB-02",
    category: "Retail & E-commerce",
    title: "Dynamic Pricing",
    statement: "FreshMart, an online grocery platform, sells products at fixed prices throughout the day. Competitors adjust their prices in real time based on demand, time of day, and stock levels, attracting more buyers. FreshMart's perishable goods often go unsold, while premium items run out early. Management wants to introduce smarter pricing but worries about customer backlash.",
    task: "Propose a dynamic pricing strategy that helps FreshMart maximize revenue and reduce wastage while keeping customers satisfied and loyal."
  },
  {
    id: "PROB-03",
    category: "Retail & E-commerce",
    title: "Return Abuse",
    statement: "StyleHub, a fashion e-commerce platform, offers free returns to stay competitive. Over the past year, returns have risen to 40% of all orders. Internal data reveals that a segment of customers regularly buys multiple sizes, wears items once, and returns them — a practice called 'wardrobing.' This is draining the company's logistics budget and hurting profitability.",
    task: "Identify the root causes of return abuse and design a fair, customer-friendly policy or system to reduce fraudulent returns without discouraging genuine shoppers."
  },
  {
    id: "PROB-04",
    category: "Retail & E-commerce",
    title: "Product Placement",
    statement: "MegaShop, a large online marketplace with over 50,000 product listings, notices that customers frequently leave without finding what they are looking for. Search results display sponsored items at the top, but those are often irrelevant to what the customer needs. Genuine best-sellers are buried deep in listings, leading to low discovery and lost sales.",
    task: "Design a product placement and search ranking approach that balances business revenue from paid listings with a genuinely helpful shopping experience for customers."
  },
  {
    id: "PROB-05",
    category: "Retail & E-commerce",
    title: "Stockout Management",
    statement: "UrbanStore, a popular electronics retailer, regularly runs out of its top-selling products — especially during sales events and festive seasons. By the time the procurement team restocks, demand has already moved on. Customers who find items out of stock visit a competitor and rarely return. Meanwhile, slow-moving products pile up in the warehouse, tying up capital.",
    task: "Propose a demand forecasting and inventory management solution that helps UrbanStore prevent stockouts on high-demand products and reduce overstocking of slow-moving items."
  },

  // --- Healthcare (5 Problems) ---
  {
    id: "PROB-06",
    category: "Healthcare",
    title: "Appointment No-Shows",
    statement: "CityHealth Clinic, a busy urban healthcare centre, reports that nearly 30% of booked doctor appointments are missed each week. Patients forget, face last-minute transport issues, or avoid clinics due to long wait times. This results in wasted doctor time, lost revenue, and delays for patients who genuinely need urgent care. The clinic currently sends a single SMS reminder one day before the appointment.",
    task: "Propose a practical system or strategy to reduce the appointment no-show rate and make better use of the clinic's available consultation slots."
  },
  {
    id: "PROB-07",
    category: "Healthcare",
    title: "Emergency Department Prioritization",
    statement: "MedCity Hospital's emergency department sees over 200 patients daily, but the triage process is manual and inconsistent. Nurses assess patients by observation, but during peak hours — evenings and weekends — non-critical patients wait alongside critically ill ones. Three recent cases resulted in delays for serious patients because intake staff were overwhelmed. Hospital administrators are under pressure to improve response times.",
    task: "Design a simple, practical triage and patient prioritization system that helps emergency staff quickly identify and fast-track critical cases without requiring expensive technology."
  },
  {
    id: "PROB-08",
    category: "Healthcare",
    title: "Medicine Expiry and Wastage",
    statement: "SunCare Pharmacy, a chain with 40 outlets, reports that approximately 12% of its medicine stock expires before being sold each quarter. Purchases are made in bulk to get supplier discounts, but demand forecasting is done manually by each store manager. Expensive specialty medicines and seasonal drugs are especially prone to expiry. Disposing of expired medicines is also costly and environmentally regulated.",
    task: "Propose a medicine stock management solution that helps SunCare reduce expiry-related wastage while maintaining adequate supply at each outlet."
  },
  {
    id: "PROB-09",
    category: "Healthcare",
    title: "Hospital Bed Allocation",
    statement: "RiverView Hospital has 300 inpatient beds but regularly faces a situation where some wards are overcrowded while others have empty beds. The allocation is managed manually by a coordinator who calls ward nurses each morning. During peak admission periods, patients wait hours in corridors. Meanwhile, recovery ward beds sit unused because discharge processes are slow and communication between departments is poor.",
    task: "Suggest a practical approach to improve bed allocation and patient flow so that RiverView Hospital can reduce waiting times and make better use of available capacity."
  },
  {
    id: "PROB-10",
    category: "Healthcare",
    title: "Staff Scheduling",
    statement: "LifeLine Diagnostics, a chain of diagnostic labs, struggles with staff scheduling. During mornings and weekends, labs are overwhelmed with patients, while afternoon shifts are often overstaffed. Unplanned leave by technicians causes last-minute scrambles, forcing managers to call in off-duty staff at overtime rates. Employee dissatisfaction with unpredictable schedules has increased attrition over the past year.",
    task: "Design a staff scheduling system or approach that matches staffing levels to patient demand, reduces overtime costs, and improves employee satisfaction."
  },

  // --- Finance & Banking (5 Problems) ---
  {
    id: "PROB-11",
    category: "Finance & Banking",
    title: "Transaction Fraud",
    statement: "PaySafe, a digital payments company processing 5 million transactions daily, has seen a 40% increase in fraudulent transactions over the past six months. Fraudsters are exploiting stolen card details and SIM-swap attacks to make unauthorized purchases. The current rule-based fraud detection system blocks too many legitimate transactions, frustrating genuine users, while some genuine fraud slips through. Customer complaints and chargebacks are rising.",
    task: "Propose a smarter fraud detection approach that reduces fraudulent transactions without blocking legitimate ones, and outline how PaySafe can restore customer confidence."
  },
  {
    id: "PROB-12",
    category: "Finance & Banking",
    title: "Loan Repayment Risk",
    statement: "GrowFin, a lending startup offering personal loans to salaried employees, has a loan default rate of 18% — nearly double the industry average. Analysis shows that many defaulters looked financially healthy at approval but faced job loss or medical expenses shortly after. Traditional credit scores did not capture these risks. The company is losing money on defaults and is under pressure from investors to improve its loan book quality.",
    task: "Design a more effective loan applicant assessment approach that helps GrowFin better predict repayment risk and reduce the default rate without making loans too difficult to access."
  },
  {
    id: "PROB-13",
    category: "Finance & Banking",
    title: "ATM Cash Distribution",
    statement: "NationBank operates 2,000 ATMs across the country. Each week, several ATMs run out of cash by Thursday — before the weekend refill cycle — while others in quieter areas are refilled with barely any withdrawal activity. Replenishment is done on a fixed weekly schedule regardless of actual usage. Cash idle in low-traffic ATMs is lost revenue, while ATM outages in busy areas lead to customer complaints and loss of trust.",
    task: "Propose a smarter ATM cash replenishment strategy that ensures high-traffic ATMs never run out while reducing unnecessary cash sitting idle in low-traffic machines."
  },
  {
    id: "PROB-14",
    category: "Finance & Banking",
    title: "Debt Recovery Prioritization",
    statement: "CreditCo, a consumer finance company, has a portfolio of 50,000 overdue loan accounts worth ₹200 crore. The recovery team of 100 agents contacts all overdue accounts equally, regardless of loan size, the likelihood of recovery, or the customer's situation. This approach wastes agent effort on unrecoverable accounts and misses opportunities on accounts where timely outreach could lead to repayment.",
    task: "Design a debt recovery prioritization strategy that helps CreditCo's agents focus their efforts on the accounts most likely to be recovered, maximizing collection efficiency."
  },
  {
    id: "PROB-15",
    category: "Finance & Banking",
    title: "Financial Access",
    statement: "RuralBank, a cooperative bank serving farming communities, wants to expand banking services to villages where residents have never had a bank account. These communities rely on cash and informal moneylenders who charge very high interest. Residents are wary of formal banking due to complicated documentation requirements, low digital literacy, and the nearest branch being more than 30 kilometres away.",
    task: "Propose a practical and inclusive banking outreach model that brings basic financial services — savings, credit, and payments — to underserved rural communities."
  },

  // --- Transportation & Logistics (5 Problems) ---
  {
    id: "PROB-16",
    category: "Transportation & Logistics",
    title: "Last-Mile Delivery Delays",
    statement: "SwiftDeliver, an e-commerce logistics partner, successfully delivers packages from warehouses to local distribution hubs within 24 hours. However, the final delivery to the customer's doorstep — the last mile — frequently fails. Delivery agents are unable to find addresses in new residential areas, customers are unavailable to receive parcels, and failed deliveries require expensive re-attempts. Nearly 20% of deliveries require at least two attempts.",
    task: "Identify the key causes of last-mile delivery failure and propose a practical solution to improve first-attempt delivery success rates and reduce operational costs."
  },
  {
    id: "PROB-17",
    category: "Transportation & Logistics",
    title: "Route Congestion",
    statement: "MetroFreight, a city logistics company making 800 deliveries daily across a metropolitan area, plans all delivery routes the previous evening. By morning, unexpected road closures, traffic accidents, and peak-hour congestion cause drivers to fall significantly behind schedule. The company has no system to reroute drivers in real time, forcing dispatchers to make calls to individual drivers to suggest alternate paths — a slow and inconsistent process.",
    task: "Propose a practical route management approach that allows MetroFreight to adapt delivery routes in real time to avoid congestion and maintain on-time delivery rates."
  },
  {
    id: "PROB-18",
    category: "Transportation & Logistics",
    title: "Vehicle Utilization",
    statement: "CargoLink operates a fleet of 150 delivery trucks. Data shows that on average, trucks are only loaded to 55% of their capacity per trip. Drivers often make separate trips for orders that could be combined. The company pays for fuel, driver salaries, and vehicle maintenance for each trip regardless of how full the truck is, causing profit margins to be far below the industry average.",
    task: "Design a vehicle utilization improvement strategy that helps CargoLink consolidate shipments, increase average load capacity per trip, and reduce per-delivery costs."
  },
  {
    id: "PROB-19",
    category: "Transportation & Logistics",
    title: "Cold-Chain Monitoring",
    statement: "PharmaLogix transports temperature-sensitive medicines and vaccines across the country. Regulations require products to be kept between 2°C and 8°C at all times. However, the company has reported five incidents this year where temperature deviations during transit spoiled an entire batch of vaccines worth lakhs of rupees. Monitoring is done by drivers checking manual thermometers, and there is no automated alert system.",
    task: "Propose a cold-chain monitoring system or protocol that ensures temperature compliance throughout transit and provides early warnings before products are spoiled."
  },
  {
    id: "PROB-20",
    category: "Transportation & Logistics",
    title: "Driver Safety",
    statement: "RoadExpress, a long-haul trucking company, has recorded 12 road accidents involving its drivers in the past year, three of which resulted in serious injury. Internal investigations found that fatigue from driving extended hours without adequate rest was a contributing factor in most cases. Drivers under pressure to meet delivery deadlines skip mandatory rest breaks. The company faces regulatory fines, insurance cost increases, and reputational damage.",
    task: "Design a driver safety and fatigue management program that reduces accident risk while maintaining delivery commitments and keeping drivers fairly compensated."
  },

  // --- Marketing & Customer Analytics (5 Problems) ---
  {
    id: "PROB-21",
    category: "Marketing & Customer Analytics",
    title: "Ad Attribution",
    statement: "BloomBrand, a direct-to-consumer skincare company, spends ₹50 lakh per month across Instagram ads, Google search, influencer collaborations, and email campaigns. The marketing team cannot clearly determine which channel is actually driving purchases. The attribution model currently gives all credit to the last ad a customer clicked before buying. This means email campaigns look highly effective, while top-of-funnel Instagram ads appear to have zero return — causing the team to underfund channels that actually drive awareness.",
    task: "Propose an attribution approach that gives BloomBrand a more accurate picture of how each marketing channel contributes to sales, and recommend how the team should reallocate the budget."
  },
  {
    id: "PROB-22",
    category: "Marketing & Customer Analytics",
    title: "Influencer Effectiveness",
    statement: "GlowUp Cosmetics partnered with 20 social media influencers over the past quarter, paying a combined fee of ₹30 lakh. Post-campaign analysis shows that sales did not increase significantly, and website traffic from influencer links was much lower than the follower counts suggested. Some influencers had high follower counts but very low engagement, while a few with smaller audiences drove meaningful traffic. The company has no framework to evaluate influencer quality before signing contracts.",
    task: "Design a practical influencer selection and performance evaluation framework that helps GlowUp Cosmetics choose the right influencers and measure genuine campaign impact."
  },
  {
    id: "PROB-23",
    category: "Marketing & Customer Analytics",
    title: "Customer Sentiment",
    statement: "HomeFoods, a packaged snacks brand, launched a new 'low-sugar' product line six months ago. Sales are below expectations. Customer reviews on e-commerce platforms and social media are mixed — some praise the taste, while many complain that the products taste artificial. The marketing team has been monitoring only star ratings without reading the actual comments. As a result, they have no clear understanding of what specific issues customers are raising.",
    task: "Propose a customer sentiment monitoring approach that helps HomeFoods gather actionable feedback, understand the key complaints, and decide how to improve the product or its communication."
  },
  {
    id: "PROB-24",
    category: "Marketing & Customer Analytics",
    title: "Brand Switching",
    statement: "CoolPour, a carbonated soft drink brand that has dominated its regional market for 12 years, has seen its market share drop from 48% to 36% over the past two years. A newer competitor entered the market with bolder flavours, modern packaging, and aggressive social media marketing targeting teens and young adults — CoolPour's traditional core audience. Customer exit surveys reveal that younger consumers find CoolPour's brand image 'old-fashioned.'",
    task: "Analyze why CoolPour's customers are switching to the competitor and propose a brand revitalization strategy that helps the company reclaim its younger audience without alienating its existing loyal base."
  },
  {
    id: "PROB-25",
    category: "Marketing & Customer Analytics",
    title: "Promotion Cannibalization",
    statement: "QuickBite, a quick-service restaurant chain, runs frequent discount promotions — buy-one-get-one, weekend combos, and app-exclusive deals. Revenue has remained flat despite high promotion participation. Finance data reveals that most promotion users are existing loyal customers who would have purchased at full price anyway. The discounts are reducing per-order revenue without bringing in new customers. The marketing team is unsure which promotions are genuinely growing the business versus just discounting sales that would have happened regardless.",
    task: "Propose an approach to help QuickBite evaluate and redesign its promotions so that they attract new customers and grow total revenue rather than simply discounting existing demand."
  },

  // --- Sustainability & Environment (5 Problems) ---
  {
    id: "PROB-26",
    category: "Sustainability & Environment",
    title: "Food Waste Reduction",
    statement: "FreshTable, a cloud kitchen business preparing 2,000 meals daily, discards an average of 18% of prepared food each day because demand varies significantly by the day of the week and time of day. The kitchen prepares fixed quantities in the morning based on rough estimates. Surplus food at the end of shifts is thrown away due to food safety regulations. This waste costs the company lakhs per month and conflicts with its stated commitment to sustainability.",
    task: "Propose a demand forecasting and food waste reduction strategy that helps FreshTable minimize leftover meals without causing shortages during peak hours."
  },
  {
    id: "PROB-27",
    category: "Sustainability & Environment",
    title: "Plastic Consumption",
    statement: "PackRight, a consumer goods packaging company, currently uses single-use plastic for 80% of its product packaging. New government regulations require a 50% reduction in single-use plastic within two years. PackRight's management is concerned about the cost of switching to eco-friendly alternatives, potential changes to product shelf life, and whether customers will accept new packaging materials and formats.",
    task: "Design a transition plan that helps PackRight reduce its single-use plastic usage to meet regulatory requirements while managing costs and maintaining product quality and customer acceptance."
  },
  {
    id: "PROB-28",
    category: "Sustainability & Environment",
    title: "Water Leakage and Wastage",
    statement: "AquaCity, a municipal water distribution utility serving a city of 800,000 residents, estimates that nearly 35% of treated water is lost through pipe leaks and illegal connections before it reaches households. The pipe network is ageing, and the utility has limited funds to replace all pipes immediately. Water shortages in some areas coexist with wasteful usage in others. Residents complain of low pressure and irregular supply.",
    task: "Propose a practical water loss reduction strategy that helps AquaCity identify the most critical leakage points, prioritize repairs, and reduce overall wastage within a limited budget."
  },
  {
    id: "PROB-29",
    category: "Sustainability & Environment",
    title: "Renewable Energy Utilization",
    statement: "SolarGrid, a company operating solar energy installations for commercial buildings, finds that many of its clients use only 60–70% of the solar energy their panels generate. Excess energy is either wasted or sold back to the grid at low rates. Clients are unaware of when peak generation happens versus when their consumption peaks, leading to a mismatch between supply and demand. The company wants to help clients get more value from their solar investment.",
    task: "Propose a strategy or system that helps SolarGrid's clients better match their energy consumption to solar generation patterns and maximize the value of their solar installations."
  },
  {
    id: "PROB-30",
    category: "Sustainability & Environment",
    title: "E-Waste Management",
    statement: "TechRetail, an electronics retailer selling 500,000 devices per year, has no formal process for collecting old or broken devices from customers. Studies show that fewer than 8% of consumers properly recycle their electronic waste; the rest end up in landfills, releasing hazardous materials. Regulatory pressure on manufacturers and retailers to take responsibility for end-of-life products is increasing. TechRetail wants to launch an e-waste collection programme but is unsure how to make it financially viable.",
    task: "Design a practical e-waste collection and recycling programme for TechRetail that encourages customers to return old devices and makes the programme financially sustainable for the business."
  }
];


// ==========================================================================
// 2. STATE MANAGEMENT & STORAGE
// ==========================================================================
const STORAGE_KEY = "shark_tank_pitch_session_v5";

let state = {
  usedProblemIds: [],
  teamsPitchedCount: 0,
  currentProblem: null,
  selectedCategory: "Retail & E-commerce"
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

  const activeCategory = state.selectedCategory || "Retail & E-commerce";

  // Filter problems belonging strictly to the currently selected sector
  const filteredProblems = BUSINESS_PROBLEMS.filter(p => p.category === activeCategory);

  filteredProblems.forEach((problem, index) => {
    const isUsed = state.usedProblemIds.includes(problem.id);
    const cardEl = document.createElement('div');
    cardEl.className = `card-item ${isUsed ? 'disabled' : ''}`;
    cardEl.dataset.id = problem.id;

    cardEl.innerHTML = `
      <div class="card-inner">
        <div class="card-header-tag">CARD #${String(index + 1).padStart(2, '0')}</div>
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
      state.selectedCategory = "Retail & E-commerce";
      saveSession();
      resetTimer();
      document.getElementById('completedSection').classList.add('hidden');
      document.getElementById('problemSection').classList.add('hidden');
      document.getElementById('arenaSection').classList.remove('hidden');
      
      // Reset filter button UI active state
      const filterBtns = document.querySelectorAll('.filter-btn');
      filterBtns.forEach(b => {
        b.classList.toggle('active', b.dataset.category === "Retail & E-commerce");
      });

      renderCardsGrid();
    }
  );
}

// ==========================================================================
// 9. EVENT LISTENERS & INITIALIZATION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  loadSession();

  // Category Filter Buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    if (btn.dataset.category === state.selectedCategory) {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }

    btn.addEventListener('click', (e) => {
      filterBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      state.selectedCategory = e.target.dataset.category;
      saveSession();
      renderCardsGrid();
    });
  });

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
