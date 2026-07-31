/* Ganesh Trader - Application Logic */

// Modal Content Database
const topicDetails = {
  'support-resistance': {
    title: 'Support & Resistance Masterclass',
    content: `
      <h4 class="text-gold" style="margin-bottom:0.75rem;">1. What is Support & Resistance?</h4>
      <p style="margin-bottom:1rem;">Support and Resistance are key price levels on a chart where buying or selling pressure historically becomes strong enough to pause or reverse the price direction.</p>
      
      <div style="background:rgba(16,185,129,0.1); border-left:4px solid #10b981; padding:1rem; border-radius:4px; margin-bottom:1rem;">
        <strong>🛡️ Support (The Floor):</strong> A price level where demand (buyers) is strong enough to prevent price from falling further. Prices tend to bounce up from support.
      </div>
      
      <div style="background:rgba(239,68,68,0.1); border-left:4px solid #ef4444; padding:1rem; border-radius:4px; margin-bottom:1rem;">
        <strong>⚡ Resistance (The Ceiling):</strong> A price level where supply (sellers) is strong enough to prevent price from rising further. Prices tend to reject and drop from resistance.
      </div>

      <h4 class="text-gold" style="margin-top:1.5rem; margin-bottom:0.75rem;">2. Role Reversal Principle (CRITICAL)</h4>
      <p style="margin-bottom:1rem;">When a strong Support level is broken downward, it turns into a <strong>Resistance</strong> level on future retests. Conversely, when a Resistance level is broken upward, it becomes a new <strong>Support</strong> level.</p>

      <h4 class="text-gold" style="margin-top:1.5rem; margin-bottom:0.75rem;">3. How to Identify Valid S&R Levels</h4>
      <ul style="padding-left:1.2rem; line-height:1.8; color:var(--text-secondary);">
        <li>Look for <strong>Swing Highs and Swing Lows</strong> where price turned sharply in the past.</li>
        <li>Look for <strong>Multiple Touches</strong>: The more times price bounces off a level, the more significant it is.</li>
        <li>Look for <strong>Round Numbers (Psychological Levels)</strong> like Nifty 20,000 or BankNifty 45,000.</li>
        <li>Use <strong>Dynamic S&R</strong>: 20 EMA, 50 EMA, and 200 EMA moving averages act as moving support/resistance.</li>
      </ul>
    `
  },
  'candlestick-anatomy': {
    title: 'Candlestick Charting & Anatomy',
    content: `
      <h4 class="text-gold" style="margin-bottom:0.75rem;">1. Understanding OHLC</h4>
      <p style="margin-bottom:1rem;">Japanese Candlesticks display 4 key price points for any timeframe (1 min, 5 min, 1 Hour, Daily):</p>
      <ul style="padding-left:1.2rem; line-height:1.8; color:var(--text-secondary); margin-bottom:1rem;">
        <li><strong>Open (O):</strong> Price at the start of the timeframe.</li>
        <li><strong>High (H):</strong> Highest price reached during the timeframe.</li>
        <li><strong>Low (L):</strong> Lowest price reached during the timeframe.</li>
        <li><strong>Close (C):</strong> Final price when the timeframe ended.</li>
      </ul>

      <h4 class="text-gold" style="margin-top:1.5rem; margin-bottom:0.75rem;">2. Bullish vs Bearish Candle</h4>
      <p style="margin-bottom:1rem;">• <strong>Green (Bullish):</strong> Close > Open (Buyers won the session).<br>• <strong>Red (Bearish):</strong> Close < Open (Sellers won the session).</p>

      <h4 class="text-gold" style="margin-top:1.5rem; margin-bottom:0.75rem;">3. Key Reversal Patterns Every Beginner Must Know</h4>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem; margin-top:1rem;">
        <div style="background:var(--bg-card); padding:1rem; border-radius:8px; border:1px solid var(--border-color);">
          <strong class="text-emerald">🔨 Hammer (Bullish)</strong>
          <p style="font-size:0.85rem; color:var(--text-muted); margin-top:0.4rem;">Small body at top with long lower wick (2x body). Indicates strong buying rejection at lower prices.</p>
        </div>
        <div style="background:var(--bg-card); padding:1rem; border-radius:8px; border:1px solid var(--border-color);">
          <strong class="text-rose">🌠 Shooting Star (Bearish)</strong>
          <p style="font-size:0.85rem; color:var(--text-muted); margin-top:0.4rem;">Small body at bottom with long upper wick. Indicates strong selling rejection at higher prices.</p>
        </div>
        <div style="background:var(--bg-card); padding:1rem; border-radius:8px; border:1px solid var(--border-color);">
          <strong class="text-emerald">📈 Bullish Engulfing</strong>
          <p style="font-size:0.85rem; color:var(--text-muted); margin-top:0.4rem;">Large green body completely covers the body of the previous red candle. Strong trend reversal signal.</p>
        </div>
        <div style="background:var(--bg-card); padding:1rem; border-radius:8px; border:1px solid var(--border-color);">
          <strong class="text-gold">⚖️ Doji (Indecision)</strong>
          <p style="font-size:0.85rem; color:var(--text-muted); margin-top:0.4rem;">Open and Close are virtually equal. Represents equilibrium between buyers and sellers.</p>
        </div>
      </div>
    `
  },
  'trends-structure': {
    title: 'Market Structure & Trend Analysis',
    content: `
      <h4 class="text-gold" style="margin-bottom:0.75rem;">1. The Three Market Phases</h4>
      <p style="margin-bottom:1rem;">"The trend is your friend until the end." Markets move in 3 distinct structures:</p>
      
      <ul style="padding-left:1.2rem; line-height:1.8; color:var(--text-secondary); margin-bottom:1.5rem;">
        <li><strong class="text-emerald">Uptrend:</strong> Characterized by consecutive <strong>Higher Highs (HH)</strong> and <strong>Higher Lows (HL)</strong>. Look for Buy opportunities.</li>
        <li><strong class="text-rose">Downtrend:</strong> Characterized by consecutive <strong>Lower Highs (LH)</strong> and <strong>Lower Lows (LL)</strong>. Look for Sell/Short opportunities.</li>
        <li><strong class="text-gold">Sideways / Consolidation:</strong> Price moves horizontally between fixed support & resistance bounds. Wait for a clear breakout.</li>
      </ul>

      <h4 class="text-gold" style="margin-bottom:0.75rem;">2. Breakouts vs. Fakeouts</h4>
      <p style="margin-bottom:1rem;">A <strong>Breakout</strong> occurs when price aggressively closes beyond a key trendline or S&R zone with high volume.</p>
      <p style="margin-bottom:1rem;">A <strong>Fakeout (Bull/Bear Trap)</strong> occurs when price briefly pierces a level but quickly reverses back inside the range, trapping impatient traders.</p>
      <div style="background:rgba(245,158,11,0.1); border-left:4px solid #f59e0b; padding:1rem; border-radius:4px;">
        <strong>💡 Ganesh Trader Tip:</strong> Always wait for a candle close above/below the key level OR a healthy retest before taking an entry!
      </div>
    `
  },
  'chart-patterns': {
    title: 'Chart Pattern Recognition Guide',
    content: `
      <h4 class="text-gold" style="margin-bottom:0.75rem;">Reversal vs. Continuation Patterns</h4>
      <p style="margin-bottom:1rem;">Chart patterns are geometric formations created by price action that signal high-probability future moves.</p>

      <h5 class="text-emerald" style="margin-top:1rem; margin-bottom:0.5rem;">Major Reversal Patterns</h5>
      <ul style="padding-left:1.2rem; line-height:1.8; color:var(--text-secondary); margin-bottom:1rem;">
        <li><strong>Head & Shoulders (Bearish):</strong> Left shoulder, higher Head, Right shoulder, and a Neckline. Break below neckline triggers a short trade.</li>
        <li><strong>Inverse Head & Shoulders (Bullish):</strong> Reversal pattern forming a bottom, triggering long trades upon neckline breakout.</li>
        <li><strong>Double Top (M Pattern):</strong> Two peaks at similar resistance levels. Signals bearish trend reversal.</li>
        <li><strong>Double Bottom (W Pattern):</strong> Two troughs at similar support levels. Signals bullish trend reversal.</li>
      </ul>

      <h5 class="text-gold" style="margin-top:1rem; margin-bottom:0.5rem;">Major Continuation Patterns</h5>
      <ul style="padding-left:1.2rem; line-height:1.8; color:var(--text-secondary);">
        <li><strong>Bull Flag & Pennant:</strong> Sharp upward move (pole) followed by tight downward consolidation (flag). Breakout continues original uptrend.</li>
        <li><strong>Ascending Triangle:</strong> Flat top resistance with higher lows sloping upward. High probability bullish breakout pattern.</li>
      </ul>
    `
  },
  'risk-management': {
    title: 'Risk Management & Capital Preservation',
    content: `
      <h4 class="text-gold" style="margin-bottom:0.75rem;">Rule #1: Capital Preservation Comes First</h4>
      <p style="margin-bottom:1rem;">Trading is not about how much money you can make; it's about how much money you can protect when you are wrong.</p>

      <div style="background:rgba(16,185,129,0.1); border-left:4px solid #10b981; padding:1rem; border-radius:4px; margin-bottom:1rem;">
        <strong>📌 The 1% - 2% Risk Rule:</strong> Never risk more than 1% to 2% of your total trading capital on a single trade. If your account is ₹1,00,000, your maximum loss per trade should never exceed ₹1,000 to ₹2,000.
      </div>

      <h4 class="text-gold" style="margin-top:1.5rem; margin-bottom:0.75rem;">Risk-to-Reward Ratio (RRR)</h4>
      <p style="margin-bottom:1rem;">Always aim for a minimum <strong>1:2 Risk-to-Reward Ratio</strong>. This means for every ₹1.00 you risk, your profit target must be at least ₹2.00.</p>
      
      <p style="margin-bottom:1rem;"><strong>Why RRR Saves Traders:</strong> With a 1:2 RRR, even if you only win 40% of your trades (4 wins, 6 losses out of 10), you will still be net profitable!</p>
      
      <div style="background:var(--bg-card); padding:1rem; border-radius:8px; border:1px solid var(--border-color); font-family:monospace; font-size:0.9rem;">
        10 Trades Total:<br>
        • 6 Losses x ₹1,000 = -₹6,000<br>
        • 4 Wins x ₹2,000 = +₹8,000<br>
        -----------------------------<br>
        Net Profit = +₹2,000 (Win Rate: Only 40%!)
      </div>
    `
  },
  'psychology': {
    title: 'Trading Psychology & Mindset',
    content: `
      <h4 class="text-gold" style="margin-bottom:0.75rem;">The Psychological Traps Destroying Beginners</h4>
      
      <div style="margin-bottom:1rem;">
        <strong class="text-rose">1. FOMO (Fear Of Missing Out):</strong>
        <p style="color:var(--text-secondary); font-size:0.9rem;">Chasing a green candle that has already pumped 5%. Result: Buying at the exact peak before a dump.</p>
      </div>

      <div style="margin-bottom:1rem;">
        <strong class="text-rose">2. Revenge Trading:</strong>
        <p style="color:var(--text-secondary); font-size:0.9rem;">Taking immediate, oversized trades after a loss to get your money back. Result: Blowing up your entire account.</p>
      </div>

      <div style="margin-bottom:1rem;">
        <strong class="text-rose">3. Moving Stop Loss Mid-Trade:</strong>
        <p style="color:var(--text-secondary); font-size:0.9rem;">Widening your stop loss because you refuse to accept a small loss. Result: Turning a small ₹500 loss into a catastrophic ₹5,000 loss.</p>
      </div>

      <h4 class="text-gold" style="margin-top:1.5rem; margin-bottom:0.75rem;">The Golden Rules of Ganesh Trader</h4>
      <ol style="padding-left:1.2rem; line-height:1.8; color:var(--text-secondary);">
        <li>Trade your plan, not your emotions.</li>
        <li>Losses are part of the business expense. Accept them gracefully.</li>
        <li>Keep a detailed Trading Journal for every single entry & exit.</li>
        <li>If you lose 2 trades in a day, turn off your screens and walk away!</li>
      </ol>
    `
  }
};

// Quiz Data
const quizQuestions = [
  {
    q: "What does 'Support' represent on a price chart?",
    options: [
      "A ceiling where sellers dominate and force price down",
      "A floor where buyers step in and prevent price from falling further",
      "The average price of a stock over 200 days",
      "The total trading volume in a session"
    ],
    correct: 1,
    explanation: "Support acts as a price floor where buying demand is strong enough to stop further price declines."
  },
  {
    q: "If a strong Support level is broken to the downside, what does it typically turn into?",
    options: [
      "Dynamic Trendline",
      "Golden Cross",
      "Resistance Level (Role Reversal)",
      "Moving Average"
    ],
    correct: 2,
    explanation: "Under the Role Reversal principle, a broken support level turns into a future resistance level."
  },
  {
    q: "What does a Hammer candlestick pattern indicate at the bottom of a downtrend?",
    options: [
      "Strong bearish continuation",
      "Potential bullish trend reversal",
      "Market closure",
      "High inflation rate"
    ],
    correct: 1,
    explanation: "A Hammer features a long lower wick showing buyers aggressively rejected lower prices, signaling a potential bullish turn."
  },
  {
    q: "According to strict Risk Management rules, what is the maximum recommended risk per trade?",
    options: [
      "10% to 20% of your account",
      "50% of your account",
      "1% to 2% of your account",
      "100% (Go all in)"
    ],
    correct: 2,
    explanation: "Protecting capital is key! Risking 1-2% per trade ensures you can survive long losing streaks without blowing up your account."
  },
  {
    q: "What is a 'Risk-to-Reward Ratio (RRR)' of 1:2?",
    options: [
      "Risking ₹2.00 to make ₹1.00",
      "Risking ₹1.00 to make ₹2.00",
      "Trading 2 times a week",
      "Dividing your leverage by 2"
    ],
    correct: 1,
    explanation: "1:2 RRR means for every ₹1 you risk, your profit target is ₹2, allowing long-term profitability even with a <50% win rate."
  },
  {
    q: "What does RSI (Relative Strength Index) above 70 usually indicate?",
    options: [
      "Market is in Oversold condition",
      "Market is in Overbought condition",
      "Low trading volume",
      "Stop-loss triggered"
    ],
    correct: 1,
    explanation: "An RSI reading above 70 indicates overbought conditions where price may be due for a pullback or consolidation."
  },
  {
    q: "What pattern consists of Higher Highs (HH) and Higher Lows (HL)?",
    options: [
      "Downtrend",
      "Uptrend",
      "Sideways Consolidation",
      "Double Top"
    ],
    correct: 1,
    explanation: "An Uptrend is defined by price making higher peaks (HH) and higher troughs (HL)."
  },
  {
    q: "What is 'Revenge Trading'?",
    options: [
      "Trading with a mechanical strategy",
      "Taking emotional, oversized trades right after a loss to get money back",
      "Shorting the market when it goes up",
      "Copying trades from social media"
    ],
    correct: 1,
    explanation: "Revenge trading is a dangerous psychological pitfall where emotions override logic, usually causing severe losses."
  }
];

let currentQuizIdx = 0;
let quizScore = 0;

// Glossary Data
const glossaryTerms = [
  { term: "Support", def: "A price level where a downtrend can be expected to pause due to a concentration of demand (buyers)." },
  { term: "Resistance", def: "A price level where an uptrend is expected to pause temporarily, due to a concentration of supply (sellers)." },
  { term: "Bull Market", def: "A financial market condition in which prices are rising or expected to rise." },
  { term: "Bear Market", def: "A financial market condition in which prices are falling persistently." },
  { term: "OHLC", def: "Stand for Open, High, Low, Close — the 4 essential data points of a price candlestick." },
  { term: "Stop Loss (SL)", def: "An order placed with a broker to buy or sell once the stock reaches a certain price to limit losses." },
  { term: "Take Profit (TP)", def: "A predefined target price level where a trader closes a profitable trade." },
  { term: "Risk-Reward Ratio", def: "The ratio comparing potential loss against potential gain on a trade." },
  { term: "RSI (Relative Strength Index)", def: "A momentum oscillator that measures the speed and change of price movements (0 to 100)." },
  { term: "MACD", def: "Moving Average Convergence Divergence indicator used to determine trend momentum and direction." },
  { term: "Leverage", def: "Using borrowed capital from a broker to increase prospective returns on a trade." },
  { term: "Slippage", def: "The difference between the expected price of a trade and the price at which the trade is actually executed." },
  { term: "Spread", def: "The difference between the Bid (buying) price and Ask (selling) price of an asset." },
  { term: "Breakout", def: "When an asset price moves above a resistance area or moves below a support area with volume." }
];

// Initialize UI
document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  setupModal();
  setupCalculator();
  setupQuiz();
  renderGlossary(glossaryTerms);
  setupGlossarySearch();
});

// Navigation Setup
function setupNavigation() {
  const tabs = document.querySelectorAll('.topic-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
}

// Modal Popup Setup
function setupModal() {
  const modal = document.getElementById('detailModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  window.openTopicModal = function(topicKey) {
    const data = topicDetails[topicKey];
    if (!data || !modal) return;

    modalTitle.innerHTML = data.title;
    modalBody.innerHTML = data.content;
    modal.classList.add('active');
  };

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  }
}

// Risk Calculator Logic
function setupCalculator() {
  const accountInput = document.getElementById('calcAccount');
  const riskPctInput = document.getElementById('calcRiskPct');
  const entryInput = document.getElementById('calcEntry');
  const slInput = document.getElementById('calcSL');

  if (!accountInput) return;

  function calculate() {
    const capital = parseFloat(accountInput.value) || 0;
    const riskPct = parseFloat(riskPctInput.value) || 0;
    const entry = parseFloat(entryInput.value) || 0;
    const sl = parseFloat(slInput.value) || 0;

    const maxRiskAmount = (capital * riskPct) / 100;
    const priceRiskPerShare = Math.abs(entry - sl);

    let positionSize = 0;
    let target12 = 0;
    let target13 = 0;

    if (priceRiskPerShare > 0) {
      positionSize = Math.floor(maxRiskAmount / priceRiskPerShare);
      if (entry > sl) { // Long trade
        target12 = entry + (priceRiskPerShare * 2);
        target13 = entry + (priceRiskPerShare * 3);
      } else { // Short trade
        target12 = entry - (priceRiskPerShare * 2);
        target13 = entry - (priceRiskPerShare * 3);
      }
    }

    document.getElementById('resMaxRisk').innerText = `₹${maxRiskAmount.toLocaleString('en-IN', {minimumFractionDigits: 2})}`;
    document.getElementById('resPositionSize').innerText = `${positionSize} Shares / Units`;
    document.getElementById('resTarget12').innerText = `₹${target12.toFixed(2)}`;
    document.getElementById('resTarget13').innerText = `₹${target13.toFixed(2)}`;
  }

  [accountInput, riskPctInput, entryInput, slInput].forEach(inp => {
    inp.addEventListener('input', calculate);
  });
  calculate();
}

// Quiz Setup
function setupQuiz() {
  renderQuestion();
}

function renderQuestion() {
  const container = document.getElementById('quizContainer');
  if (!container) return;

  if (currentQuizIdx >= quizQuestions.length) {
    // Quiz Completed!
    let rank = 'Beginner Trader';
    let badgeColor = '#f59e0b';
    if (quizScore >= 7) { rank = 'Ganesh Pro Trader'; badgeColor = '#10b981'; }
    else if (quizScore >= 4) { rank = 'Intermediate Analyst'; badgeColor = '#06b6d4'; }

    container.innerHTML = `
      <div style="text-align:center; padding:2rem;">
        <div style="font-size:3.5rem; margin-bottom:1rem;">🏆</div>
        <h3 style="font-size:1.8rem; margin-bottom:0.5rem;">Quiz Completed!</h3>
        <p style="color:var(--text-secondary); margin-bottom:1.5rem;">You scored <strong>${quizScore} / ${quizQuestions.length}</strong></p>
        
        <div style="display:inline-block; padding:0.6rem 1.5rem; background:rgba(245,158,11,0.15); border:1px solid ${badgeColor}; border-radius:30px; color:${badgeColor}; font-weight:700; font-size:1.1rem; margin-bottom:2rem;">
          Rank Awarded: ${rank}
        </div>
        
        <br>
        <button class="btn btn-primary" onclick="resetQuiz()">Retake Quiz</button>
      </div>
    `;
    return;
  }

  const qData = quizQuestions[currentQuizIdx];
  container.innerHTML = `
    <div class="quiz-header">
      <span style="color:var(--primary-gold); font-weight:700;">Question ${currentQuizIdx + 1} of ${quizQuestions.length}</span>
      <span style="color:var(--text-muted); font-size:0.9rem;">Score: ${quizScore}</span>
    </div>
    
    <h4 style="font-size:1.2rem; margin-bottom:1.25rem;">${qData.q}</h4>

    <div class="quiz-options">
      ${qData.options.map((opt, i) => `
        <button class="quiz-opt-btn" onclick="selectAnswer(${i})">${opt}</button>
      `).join('')}
    </div>

    <div id="quizFeedback" style="display:none; margin-top:1rem; padding:1rem; border-radius:8px; font-size:0.95rem;"></div>
    
    <div style="margin-top:1.5rem; text-align:right;">
      <button id="nextBtn" class="btn btn-primary" style="display:none;" onclick="nextQuestion()">Next Question →</button>
    </div>
  `;
}

window.selectAnswer = function(optIdx) {
  const qData = quizQuestions[currentQuizIdx];
  const btns = document.querySelectorAll('.quiz-opt-btn');
  const feedback = document.getElementById('quizFeedback');
  const nextBtn = document.getElementById('nextBtn');

  btns.forEach(b => b.disabled = true);

  if (optIdx === qData.correct) {
    quizScore++;
    btns[optIdx].classList.add('correct');
    feedback.style.background = 'rgba(16,185,129,0.15)';
    feedback.style.border = '1px solid #10b981';
    feedback.style.color = '#10b981';
    feedback.innerHTML = `<strong>Correct! 🎉</strong> ${qData.explanation}`;
  } else {
    btns[optIdx].classList.add('wrong');
    btns[qData.correct].classList.add('correct');
    feedback.style.background = 'rgba(239,68,68,0.15)';
    feedback.style.border = '1px solid #ef4444';
    feedback.style.color = '#ef4444';
    feedback.innerHTML = `<strong>Incorrect.</strong> ${qData.explanation}`;
  }

  feedback.style.display = 'block';
  nextBtn.style.display = 'inline-flex';
};

window.nextQuestion = function() {
  currentQuizIdx++;
  renderQuestion();
};

window.resetQuiz = function() {
  currentQuizIdx = 0;
  quizScore = 0;
  renderQuestion();
};

// Glossary Rendering & Filter
function renderGlossary(items) {
  const container = document.getElementById('glossaryGrid');
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = `<p style="color:var(--text-muted); grid-column:1/-1;">No terms found matching your search.</p>`;
    return;
  }

  container.innerHTML = items.map(item => `
    <div class="glossary-item">
      <div class="glossary-term">
        ${item.term}
      </div>
      <p style="font-size:0.9rem; color:var(--text-secondary);">${item.def}</p>
    </div>
  `).join('');
}

function setupGlossarySearch() {
  const input = document.getElementById('glossarySearch');
  if (!input) return;

  input.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase().trim();
    const filtered = glossaryTerms.filter(t => 
      t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q)
    );
    renderGlossary(filtered);
  });
}
