/* Ganesh Trader - Interactive Chart Simulator */

class ChartSimulator {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    
    // Internal resolution settings
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());

    this.candles = [];
    this.supportLines = [];    // Y price levels
    this.resistanceLines = []; // Y price levels
    this.drawMode = 'support'; // 'support', 'resistance', 'none'
    this.isSimulating = true;
    this.animationFrame = null;
    this.lastPrice = 100;
    this.alertMessage = 'Click on the chart to draw Support (Green) or Resistance (Red) lines.';

    this.initData();
    this.setupListeners();
    this.startLoop();
  }

  resizeCanvas() {
    const rect = this.canvas.getBoundingClientRect();
    this.canvas.width = rect.width * window.devicePixelRatio || rect.width;
    this.canvas.height = rect.height * window.devicePixelRatio || rect.height;
    this.width = this.canvas.width;
    this.height = this.canvas.height;
  }

  initData(pattern = 'uptrend') {
    this.candles = [];
    let price = 100;
    const numCandles = 50;

    for (let i = 0; i < numCandles; i++) {
      let change = 0;
      if (pattern === 'uptrend') {
        change = (Math.random() - 0.42) * 2.5;
      } else if (pattern === 'range') {
        change = Math.sin(i / 3) * 1.5 + (Math.random() - 0.5);
      } else if (pattern === 'breakout') {
        change = i < 30 ? (Math.random() - 0.5) * 1.2 : (Math.random() * 2 + 0.5);
      }

      const open = price;
      const close = price + change;
      const high = Math.max(open, close) + Math.random() * 1.2;
      const low = Math.min(open, close) - Math.random() * 1.2;

      this.candles.push({ open, high, low, close });
      price = close;
    }
    this.lastPrice = price;
  }

  setupListeners() {
    this.canvas.addEventListener('click', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const clickY = (e.clientY - rect.top) * (this.canvas.height / rect.height);
      const price = this.yToPrice(clickY);

      if (this.drawMode === 'support') {
        this.supportLines.push(price);
        this.alertMessage = `Added Support level at $${price.toFixed(2)}. Watch how price reacts!`;
      } else if (this.drawMode === 'resistance') {
        this.resistanceLines.push(price);
        this.alertMessage = `Added Resistance level at $${price.toFixed(2)}. Watch for potential rejections!`;
      }
      this.updateInfoBox();
    });
  }

  setDrawMode(mode) {
    this.drawMode = mode;
    if (mode === 'clear') {
      this.supportLines = [];
      this.resistanceLines = [];
      this.alertMessage = 'All Support & Resistance lines cleared.';
      this.updateInfoBox();
    }
  }

  setPattern(patternName) {
    this.initData(patternName);
    this.alertMessage = `Loaded pattern: ${patternName.toUpperCase()}. Observe key price levels!`;
    this.updateInfoBox();
  }

  updateInfoBox() {
    const box = document.getElementById('simInfoText');
    if (box) {
      box.innerText = this.alertMessage;
    }
  }

  priceToY(price) {
    const minP = Math.min(...this.candles.map(c => c.low)) - 3;
    const maxP = Math.max(...this.candles.map(c => c.high)) + 3;
    const padding = 40;
    const usableHeight = this.height - padding * 2;
    return this.height - padding - ((price - minP) / (maxP - minP || 1)) * usableHeight;
  }

  yToPrice(y) {
    const minP = Math.min(...this.candles.map(c => c.low)) - 3;
    const maxP = Math.max(...this.candles.map(c => c.high)) + 3;
    const padding = 40;
    const usableHeight = this.height - padding * 2;
    const fraction = (this.height - padding - y) / usableHeight;
    return minP + fraction * (maxP - minP);
  }

  addLiveCandleStep() {
    const last = this.candles[this.candles.length - 1];
    let change = (Math.random() - 0.49) * 0.8;
    
    // Price reaction near S&R levels!
    const curPrice = last.close + change;
    
    // Check support interaction
    this.supportLines.forEach(sup => {
      if (Math.abs(curPrice - sup) < 1.0 && curPrice <= sup) {
        change = Math.abs(change) + 0.4; // Bounce up from support
        this.alertMessage = `⚡ PRICE BOUNCED OFF SUPPORT ($${sup.toFixed(2)})! Buyers stepped in.`;
      }
    });

    // Check resistance interaction
    this.resistanceLines.forEach(res => {
      if (Math.abs(curPrice - res) < 1.0 && curPrice >= res) {
        change = -Math.abs(change) - 0.4; // Rejection down from resistance
        this.alertMessage = `🚨 PRICE REJECTED AT RESISTANCE ($${res.toFixed(2)})! Sellers stepped in.`;
      }
    });

    const open = last.close;
    const close = open + change;
    const high = Math.max(open, close) + Math.random() * 0.5;
    const low = Math.min(open, close) - Math.random() * 0.5;

    this.candles.shift();
    this.candles.push({ open, high, low, close });
    this.updateInfoBox();
  }

  startLoop() {
    let frameCounter = 0;
    const render = () => {
      frameCounter++;
      if (frameCounter % 15 === 0 && this.isSimulating) {
        this.addLiveCandleStep();
      }
      this.draw();
      this.animationFrame = requestAnimationFrame(render);
    };
    render();
  }

  draw() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    // Draw Grid Lines
    this.ctx.strokeStyle = 'rgba(75, 85, 99, 0.2)';
    this.ctx.lineWidth = 1;
    const gridStep = 50;
    for (let x = 0; x < this.width; x += gridStep) {
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, this.height);
      this.ctx.stroke();
    }
    for (let y = 0; y < this.height; y += gridStep) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(this.width, y);
      this.ctx.stroke();
    }

    const candleWidth = (this.width - 80) / this.candles.length;

    // Draw Candlesticks
    this.candles.forEach((c, idx) => {
      const x = 40 + idx * candleWidth + candleWidth / 2;
      const yOpen = this.priceToY(c.open);
      const yClose = this.priceToY(c.close);
      const yHigh = this.priceToY(c.high);
      const yLow = this.priceToY(c.low);

      const isBullish = c.close >= c.open;
      const color = isBullish ? '#10b981' : '#ef4444';

      // Wick
      this.ctx.strokeStyle = color;
      this.ctx.lineWidth = 1.5;
      this.ctx.beginPath();
      this.ctx.moveTo(x, yHigh);
      this.ctx.lineTo(x, yLow);
      this.ctx.stroke();

      // Body
      this.ctx.fillStyle = color;
      const bodyY = Math.min(yOpen, yClose);
      const bodyH = Math.max(Math.abs(yClose - yOpen), 2);
      this.ctx.fillRect(x - candleWidth * 0.35, bodyY, candleWidth * 0.7, bodyH);
    });

    // Draw Support Lines (Green)
    this.supportLines.forEach(sup => {
      const y = this.priceToY(sup);
      this.ctx.strokeStyle = '#10b981';
      this.ctx.lineWidth = 2;
      this.ctx.setLineDash([6, 4]);
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(this.width, y);
      this.ctx.stroke();
      this.ctx.setLineDash([]);

      // Label
      this.ctx.fillStyle = '#10b981';
      this.ctx.font = '12px Inter';
      this.ctx.fillText(`SUPPORT: $${sup.toFixed(2)}`, 10, y - 6);
    });

    // Draw Resistance Lines (Red)
    this.resistanceLines.forEach(res => {
      const y = this.priceToY(res);
      this.ctx.strokeStyle = '#ef4444';
      this.ctx.lineWidth = 2;
      this.ctx.setLineDash([6, 4]);
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(this.width, y);
      this.ctx.stroke();
      this.ctx.setLineDash([]);

      // Label
      this.ctx.fillStyle = '#ef4444';
      this.ctx.font = '12px Inter';
      this.ctx.fillText(`RESISTANCE: $${res.toFixed(2)}`, 10, y - 6);
    });

    // Live Price Ticker
    const currentPrice = this.candles[this.candles.length - 1].close;
    const priceY = this.priceToY(currentPrice);
    this.ctx.fillStyle = '#f59e0b';
    this.ctx.fillRect(this.width - 70, priceY - 12, 70, 24);
    this.ctx.fillStyle = '#000000';
    this.ctx.font = 'bold 11px Inter';
    this.ctx.fillText(`$${currentPrice.toFixed(2)}`, this.width - 62, priceY + 4);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.simInstance = new ChartSimulator('chartCanvas');
});
