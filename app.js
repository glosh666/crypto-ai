let selectedCoin = null;

function analyze() {
  const coins = [
    "BTC", "ETH", "SOL", "BNB", "XRP",
    "ADA", "DOGE", "AVAX", "DOT", "LINK",
    "MATIC", "ATOM", "LTC", "UNI", "OP",
    "ARB", "SUI", "APT", "FIL", "NEAR"
  ];

  let html = "<h2>📊 AI 分析结果（示例）</h2>";
  html += "<ol>";

  coins.forEach((coin) => {
    html += `
      <li>
        <strong>${coin}</strong>
        <button onclick="pickCoin('${coin}')">✅ 选它</button>
        <br/>
        方向：做多<br/>
        止损：-2%<br/>
        止盈：+5%<br/>
        原因：趋势向上，资金流入
      </li>
      <br/>
    `;
  });

  html += "</ol>";

  document.getElementById("result").innerHTML = html;
}

function pickCoin(coin) {
  selectedCoin = coin;
  document.getElementById("picked").innerHTML = `你选中了：${coin}`;
}

function openTrade() {
  if (!selectedCoin) {
    document.getElementById("picked").innerHTML = "你还没有选币，请先点“✅ 选它”";
    return;
  }

  document.getElementById("picked").innerHTML = `✅ 已确认：你准备按 AI 建议开仓 ${selectedCoin}（示例）`;
}