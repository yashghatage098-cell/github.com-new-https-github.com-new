import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

const HTML_CONTENT = `
<!DOCTYPE html>
<html lang="mr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>AURA P&L & Win Rate Diary</title>
  <style>
    * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
    body { margin: 0; padding: 14px; background: #0b1120; color: #f8fafc; padding-bottom: 40px; }
    .header { text-align: center; margin-bottom: 14px; }
    .header h1 { margin: 0; font-size: 20px; color: #38bdf8; letter-spacing: 0.5px; }
    .header p { margin: 4px 0 0; font-size: 11px; color: #94a3b8; }
    .tabs { display: flex; gap: 8px; margin-bottom: 14px; background: #1e293b; padding: 5px; border-radius: 12px; }
    .tab-btn { flex: 1; padding: 10px; border: none; border-radius: 9px; background: transparent; color: #94a3b8; font-weight: 700; font-size: 13px; cursor: pointer; }
    .tab-btn.active { background: #0284c7; color: #ffffff; }
    .card { background: #131c31; border: 1px solid #1e293b; border-radius: 14px; padding: 14px; margin-bottom: 12px; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 10px; }
    label { display: block; font-size: 11px; color: #94a3b8; margin-bottom: 5px; font-weight: 600; }
    input, select { width: 100%; padding: 10px; border-radius: 9px; border: 1px solid #334155; background: #0f172a; color: #ffffff; font-size: 15px; font-weight: 700; outline: none; }
    input:focus, select:focus { border-color: #38bdf8; }
    .result-box { background: #0f172a; border: 1px solid #1e293b; border-radius: 12px; padding: 14px; text-align: center; margin-top: 10px; }
    .net-pnl { font-size: 28px; font-weight: 800; margin: 4px 0; }
    .green { color: #10b981; }
    .red { color: #ef4444; }
    .sub-stats { display: flex; justify-content: space-between; font-size: 12px; color: #94a3b8; margin-top: 8px; padding-top: 8px; border-top: 1px dashed #334155; }
    .btn-primary { width: 100%; padding: 13px; border: none; border-radius: 11px; background: linear-gradient(135deg, #0284c7, #10b981); color: #fff; font-size: 15px; font-weight: 800; margin-top: 12px; cursor: pointer; }
    .btn-primary:active { opacity: 0.85; }
    .quick-table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 12px; }
    .quick-table td, .quick-table th { padding: 7px; border-bottom: 1px solid #1e293b; text-align: center; }
    .quick-table th { color: #94a3b8; font-weight: 600; }
    .stat-card { background: #0f172a; padding: 12px; border-radius: 11px; text-align: center; border: 1px solid #1e293b; }
    .stat-val { font-size: 19px; font-weight: 800; margin-top: 4px; }
    .trade-item { display: flex; justify-content: space-between; align-items: center; padding: 11px 0; border-bottom: 1px solid #1e293b; }
    .trade-item:last-child { border-bottom: none; }
    .del-btn { background: rgba(239, 68, 68, 0.15); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.3); padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: 700; margin-left: 8px; }
    .hidden { display: none; }
  </style>
</head>
<body>

  <div class="header">
    <h1>📊 AURA P&L & Win Rate Diary</h1>
    <p>१००% ऑफलाईन ऑप्शन कॅल्क्युलेटर आणि ट्रेड डायरी</p>
  </div>

  <div class="tabs">
    <button id="btnTab1" class="tab-btn active" onclick="switchTab(1)">🧮 P&L कॅल्क्युलेटर</button>
    <button id="btnTab2" class="tab-btn" onclick="switchTab(2)">📒 Win Rate डायरी</button>
  </div>

  <!-- TAB 1: CALCULATOR -->
  <div id="tab1">
    <div class="card">
      <div class="grid-2">
        <div>
          <label>१. इंडेक्स निवडा</label>
          <select id="indexSelect" onchange="onIndexChange()">
            <option value="65" data-name="NIFTY 50">NIFTY 50 (Lot: 65)</option>
            <option value="30" data-name="BANKNIFTY">BANKNIFTY (Lot: 30)</option>
            <option value="65" data-name="FINNIFTY">FINNIFTY (Lot: 65)</option>
            <option value="20" data-name="SENSEX">SENSEX (Lot: 20)</option>
            <option value="1" data-name="CUSTOM">कस्टम (Custom Qty)</option>
          </select>
        </div>
        <div>
          <label>२. स्ट्राईक / नाव (ऐच्छिक)</label>
          <input type="text" id="strikeName" placeholder="उदा. 25650 PE" />
        </div>
      </div>

      <div class="grid-2">
        <div>
          <label>३. लॉट्स (Lots)</label>
          <input type="number" id="lots" value="1" min="1" oninput="calculatePnL()" />
        </div>
        <div>
          <label>४. प्रति लॉट Qty</label>
          <input type="number" id="lotSize" value="65" min="1" oninput="calculatePnL()" />
        </div>
      </div>

      <div class="grid-2">
        <div>
          <label>५. खरेदी भाव (Buy ₹)</label>
          <input type="number" id="buyPrice" placeholder="उदा. 190" step="0.05" oninput="calculatePnL()" />
        </div>
        <div>
          <label>६. विक्री भाव (Sell ₹)</label>
          <input type="number" id="sellPrice" placeholder="उदा. 252" step="0.05" oninput="calculatePnL()" />
        </div>
      </div>

      <div class="result-box">
        <div style="font-size:12px; color:#94a3b8;">निव्वळ नफा / तोटा (Net P&L - चार्जेस वजा करून)</div>
        <div id="netPnlDisplay" class="net-pnl green">₹0</div>
        <div id="pointsDisplay" style="font-size:12px; font-weight:700; color:#38bdf8;">0 पॉईंट्स (0%)</div>
        <div class="sub-stats">
          <span>भांडवल: <b id="capDisplay" style="color:#f8fafc;">₹0</b></span>
          <span>एकूण Qty: <b id="qtyDisplay" style="color:#f8fafc;">65</b></span>
          <span>अंदाजे टॅक्स: <b id="taxDisplay" style="color:#f59e0b;">₹0</b></span>
        </div>
      </div>

      <button class="btn-primary" onclick="saveCurrentTrade()">💾 हा ट्रेड डायरीत सेव्ह करा</button>
    </div>

    <div class="card">
      <div style="font-size:13px; font-weight:700; color:#38bdf8; margin-bottom:4px;">⚡ झटपट टार्गेट अंदाज (सध्याच्या Qty नुसार)</div>
      <table class="quick-table">
        <thead>
          <tr><th>मूव्ह (Points)</th><th>खरेदीनुसार टार्गेट</th><th>अंदाजे नफा (₹)</th></tr>
        </thead>
        <tbody id="quickTargetsBody"></tbody>
      </table>
    </div>
  </div>

  <!-- TAB 2: WIN RATE DIARY -->
  <div id="tab2" class="hidden">
    <div class="card">
      <div class="grid-2">
        <div class="stat-card">
          <div style="font-size:11px; color:#94a3b8;">एकूण निव्वळ नफा/तोटा</div>
          <div id="diaryTotalPnl" class="stat-val green">+₹0</div>
        </div>
        <div class="stat-card">
          <div style="font-size:11px; color:#94a3b8;">अचूकता (Win Rate)</div>
          <div id="diaryWinRate" class="stat-val" style="color:#38bdf8;">0% (0/0)</div>
        </div>
      </div>
      <div class="grid-2" style="margin-bottom:0;">
        <div class="stat-card">
          <div style="font-size:11px; color:#94a3b8;">सर्वोत्तम ट्रेड (Best)</div>
          <div id="diaryBestTrade" class="stat-val green">₹0</div>
        </div>
        <div class="stat-card">
          <div style="font-size:11px; color:#94a3b8;">सर्वात मोठा तोटा (Worst)</div>
          <div id="diaryWorstTrade" class="stat-val red">₹0</div>
        </div>
      </div>
    </div>

    <div class="card">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <span style="font-size:14px; font-weight:700; color:#f8fafc;">📜 सर्व ट्रेड्स (तारीख व वेळेसह)</span>
        <button onclick="clearAllTrades()" style="background:none; border:none; color:#ef4444; font-size:12px; font-weight:700;">सर्व पुसा</button>
      </div>
      <div id="diaryList"></div>
    </div>
  </div>

  <script>
    var memoryTrades = [];
    var STORAGE_KEY = 'aura_offline_pnl_diary_v1';

    function getTrades() {
      try {
        var raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          var arr = JSON.parse(raw);
          if (Array.isArray(arr)) { memoryTrades = arr; return arr; }
        }
      } catch (e) {}
      return memoryTrades;
    }

    function setTrades(arr) {
      memoryTrades = arr;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(arr)); } catch (e) {}
    }

    function switchTab(tab) {
      document.getElementById('tab1').className = tab === 1 ? '' : 'hidden';
      document.getElementById('tab2').className = tab === 2 ? '' : 'hidden';
      document.getElementById('btnTab1').className = tab === 1 ? 'tab-btn active' : 'tab-btn';
      document.getElementById('btnTab2').className = tab === 2 ? 'tab-btn active' : 'tab-btn';
      if (tab === 2) renderDiary();
    }

    function onIndexChange() {
      var sel = document.getElementById('indexSelect');
      document.getElementById('lotSize').value = sel.value;
      calculatePnL();
    }

    function calculatePnL() {
      var lots = parseFloat(document.getElementById('lots').value) || 0;
      var lotSize = parseFloat(document.getElementById('lotSize').value) || 0;
      var buy = parseFloat(document.getElementById('buyPrice').value) || 0;
      var sell = parseFloat(document.getElementById('sellPrice').value) || 0;
      var totalQty = lots * lotSize;
      var capital = buy * totalQty;

      document.getElementById('qtyDisplay').innerText = totalQty;
      document.getElementById('capDisplay').innerText = '₹' + Math.round(capital).toLocaleString('en-IN');

      // Quick Target Table
      var ptsArr = [10, 20, 30, 50];
      document.getElementById('quickTargetsBody').innerHTML = ptsArr.map(function(p) {
        var targetPrice = buy > 0 ? (buy + p).toFixed(1) : '-';
        var estProfit = Math.round((p * totalQty) - 55);
        return '<tr><td>+' + p + ' pts</td><td>₹' + targetPrice + '</td><td class="green">+₹' + estProfit.toLocaleString('en-IN') + '</td></tr>';
      }).join('');

      if (buy <= 0 || sell <= 0 || totalQty <= 0) {
        document.getElementById('netPnlDisplay').innerText = '₹0';
        document.getElementById('netPnlDisplay').className = 'net-pnl green';
        document.getElementById('pointsDisplay').innerText = '0 पॉईंट्स (0%)';
        document.getElementById('taxDisplay').innerText = '₹0';
        return null;
      }

      var grossPnl = (sell - buy) * totalQty;
      var turnover = (buy + sell) * totalQty;
      // Approx Angel One Option Brokerage (₹40) + STT/Exchange/GST
      var charges = Math.round(45 + (turnover * 0.0011));
      var netPnl = Math.round(grossPnl - charges);
      var pts = (sell - buy).toFixed(2);
      var pct = (((sell - buy) / buy) * 100).toFixed(1);

      var pnlEl = document.getElementById('netPnlDisplay');
      pnlEl.innerText = (netPnl >= 0 ? '+₹' : '-₹') + Math.abs(netPnl).toLocaleString('en-IN');
      pnlEl.className = 'net-pnl ' + (netPnl >= 0 ? 'green' : 'red');

      document.getElementById('pointsDisplay').innerText = (pts >= 0 ? '+' : '') + pts + ' पॉईंट्स (' + (pct >= 0 ? '+' : '') + pct + '%)';
      document.getElementById('taxDisplay').innerText = '₹' + charges;

      return { netPnl: netPnl, grossPnl: Math.round(grossPnl), buy: buy, sell: sell, qty: totalQty, pts: pts };
    }

    function saveCurrentTrade() {
      var res = calculatePnL();
      if (!res) {
        alert('कृपया आधी खरेदी (Buy) आणि विक्री (Sell) किंमत टाका!');
        return;
      }
      var sel = document.getElementById('indexSelect');
      var idxName = sel.options[sel.selectedIndex].getAttribute('data-name');
      var strike = (document.getElementById('strikeName').value || '').trim().toUpperCase();
      var title = strike ? (idxName + ' ' + strike) : idxName;

      var now = new Date();
      var dateStr = now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
      var timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });

      var trades = getTrades();
      trades.unshift({
        id: Date.now(),
        title: title,
        buy: res.buy,
        sell: res.sell,
        qty: res.qty,
        pts: res.pts,
        pnl: res.netPnl,
        dateTime: dateStr + ' • ' + timeStr
      });
      setTrades(trades);
      alert('✅ ट्रेड तारीख व वेळेसह डायरीत सेव्ह झाला!');
      switchTab(2);
    }

    function deleteTrade(id) {
      var trades = getTrades().filter(function(t) { return t.id !== id; });
      setTrades(trades);
      renderDiary();
    }

    function clearAllTrades() {
      if (confirm('सर्व जुने ट्रेड्स कायमचे पुसायचे का?')) {
        setTrades([]);
        renderDiary();
      }
    }

    function renderDiary() {
      var trades = getTrades();
      var total = 0, wins = 0, best = 0, worst = 0;

      trades.forEach(function(t, i) {
        total += t.pnl;
        if (t.pnl > 0) wins++;
        if (i === 0 || t.pnl > best) best = t.pnl;
        if (i === 0 || t.pnl < worst) worst = t.pnl;
      });

      var winRate = trades.length ? Math.round((wins / trades.length) * 100) : 0;

      var totEl = document.getElementById('diaryTotalPnl');
      totEl.innerText = (total >= 0 ? '+₹' : '-₹') + Math.abs(total).toLocaleString('en-IN');
      totEl.className = 'stat-val ' + (total >= 0 ? 'green' : 'red');

      document.getElementById('diaryWinRate').innerText = winRate + '% (' + wins + '/' + trades.length + ')';
      document.getElementById('diaryBestTrade').innerText = (best > 0 ? '+₹' : '₹') + best.toLocaleString('en-IN');
      document.getElementById('diaryWorstTrade').innerText = (worst < 0 ? '-₹' : '₹') + Math.abs(worst).toLocaleString('en-IN');

      var listEl = document.getElementById('diaryList');
      if (!trades.length) {
        listEl.innerHTML = '<div style="text-align:center; color:#64748b; padding:18px; font-size:13px;">अजून कोणताही ट्रेड सेव्ह केलेला नाही.</div>';
        return;
      }

      listEl.innerHTML = trades.map(function(t) {
        var cls = t.pnl >= 0 ? 'green' : 'red';
        var sign = t.pnl >= 0 ? '+₹' : '-₹';
        return '<div class="trade-item">' +
          '<div>' +
            '<div style="font-weight:800; font-size:14px; color:#f8fafc;">' + t.title + ' <span style="font-size:11px; color:#38bdf8;">(' + t.qty + ' Qty)</span></div>' +
            '<div style="font-size:11px; color:#94a3b8; margin-top:2px;">Buy: ₹' + t.buy + ' → Sell: ₹' + t.sell + ' (' + (t.pts >= 0 ? '+' : '') + t.pts + ' pts)</div>' +
            '<div style="font-size:10px; color:#64748b; margin-top:2px;">📅 ' + t.dateTime + '</div>' +
          '</div>' +
          '<div style="display:flex; align-items:center;">' +
            '<span class="' + cls + '" style="font-weight:800; font-size:15px;">' + sign + Math.abs(t.pnl).toLocaleString('en-IN') + '</span>' +
            '<button class="del-btn" onclick="deleteTrade(' + t.id + ')">X</button>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    calculatePnL();
  </script>
</body>
</html>
`;

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0b1120" />
      <WebView
        source={{ html: HTML_CONTENT }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        style={styles.webview}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b1120' },
  webview: { flex: 1, backgroundColor: '#0b1120' }
});
