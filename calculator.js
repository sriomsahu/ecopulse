let history = JSON.parse(localStorage.getItem("ecoHistory")) || [];
let chart;

function calculate() {
  const s = Number(storage.value)||0;
  const e = Number(emails.value)||0;
  const v = Number(stream.value)||0;

  const carbon = s*0.0002 + e*0.000004 + v*0.02*365;

  history.push({ date: new Date().toISOString(), value: carbon });
  localStorage.setItem("ecoHistory", JSON.stringify(history));

  result.innerText = carbon.toFixed(4) + " kg CO₂/year";
  badge.innerText = carbon<0.1?"🌱 Eco Friendly":carbon<0.25?"♻ Moderate":"⚠ High Waste";
  tips.innerText = carbon<0.25?"Good habits":"Reduce storage & streaming";
  equivalent.innerHTML = `🌳 Trees: ${(carbon*1.2).toFixed(1)}<br>🔌 Fan hrs: ${(carbon*25).toFixed(1)}`;
  meterFill.style.width = Math.min((carbon/0.5)*100,100)+"%";

  if (carbon > 0.3) alert("⚠ High Digital Carbon Detected!");

  updateChart();
  updateWeek();
}

function updateChart(){
  const ctx = document.getElementById("progressChart");
  if(!ctx) return;

  if(chart) chart.destroy();

  chart = new Chart(ctx,{
    type:"line",
    data:{
      labels: history.map(h=>new Date(h.date).toLocaleDateString()),
      datasets:[{
        data: history.map(h=>h.value),
        borderColor:"#2f9e44",
        backgroundColor:"rgba(47,158,68,0.15)",
        fill:true,
        tension:0.4
      }]
    },
    options:{plugins:{legend:{display:false}}}
  });
}

function updateWeek(){
  const now = new Date();
  const week = 7*24*60*60*1000;
  const avg = arr => arr.length?arr.reduce((a,b)=>a+b.value,0)/arr.length:0;

  const w1 = history.filter(h=>new Date(h.date)>=new Date(now-week));
  const w2 = history.filter(h=>new Date(h.date)>=new Date(now-2*week)&&new Date(h.date)<new Date(now-week));

  const a1 = avg(w1), a2 = avg(w2);
  thisWeek.innerText = a1?a1.toFixed(4)+" kg":"No data";
  lastWeek.innerText = a2?a2.toFixed(4)+" kg":"No data";
  weekChange.innerText = a2?(a1<a2?`⬇ Improved ${(a2-a1).toFixed(4)}`:`⬆ Increased ${(a1-a2).toFixed(4)}`):"—";
}
