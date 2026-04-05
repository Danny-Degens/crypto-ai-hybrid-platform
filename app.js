// Sample cryptocurrency data
const cryptoData = [
  { name: 'Bitcoin', symbol: 'BTC', price: 63421.23, change: 2.5 },
  { name: 'Ethereum', symbol: 'ETH', price: 3421.67, change: -1.2 },
  { name: 'Cardano', symbol: 'ADA', price: 0.52, change: 5.7 },
  { name: 'Solana', symbol: 'SOL', price: 142.34, change: 3.1 }
];

// Sample AI analysis data
const aiAnalysis = [
  { coin: 'BTC', prediction: 'Bullish', confidence: 85 },
  { coin: 'ETH', prediction: 'Neutral', confidence: 60 },
  { coin: 'ADA', prediction: 'Bullish', confidence: 72 },
  { coin: 'SOL', prediction: 'Bearish', confidence: 45 }
];

// Display cryptocurrency data
function displayCryptoData() {
  const cryptoContainer = document.getElementById('crypto-data');
  cryptoData.forEach(crypto => {
    const card = document.createElement('div');
    card.className = 'crypto-card';
    card.innerHTML = `
      <h3>${crypto.name} (${crypto.symbol})</h3>
      <p>Price: $${crypto.price.toLocaleString()}</p>
      <p>Change: ${crypto.change > 0 ? '+' : ''}${crypto.change}%</p>
    `;
    cryptoContainer.appendChild(card);
  });
}

// Display AI analysis
function displayAIAnalysis() {
  const analysisContainer = document.getElementById('analysis-result');
  aiAnalysis.forEach(analysis => {
    const card = document.createElement('div');
    card.className = 'analysis-card';
    card.innerHTML = `
      <h3>${analysis.coin}</h3>
      <p>Prediction: ${analysis.prediction}</p>
      <p>Confidence: ${analysis.confidence}%</p>
    `;
    analysisContainer.appendChild(card);
  });
}

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', () => {
  displayCryptoData();
  displayAIAnalysis();
});