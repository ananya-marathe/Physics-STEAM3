let heatLoss = 60;
let displayLight = 0;
let displayHeat = 0;
let flowOffset = 0;

document.getElementById("heatSlider").oninput = function() {
  heatLoss = this.value;
  document.getElementById("heatValue").innerText = heatLoss;
  calculate();
};

function setMaterial(type) {
  if (type === 'old') heatLoss = 80;
  if (type === 'improved') heatLoss = 40;
  if (type === 'led') heatLoss = 10;

  document.getElementById("heatSlider").value = heatLoss;
  document.getElementById("heatValue").innerText = heatLoss;
  calculate();
}

function calculate() {
  let input = document.getElementById("inputEnergy").value;

  let targetHeat = input * (heatLoss / 100);
  let targetLight = input - targetHeat;

  animateValues(targetLight, targetHeat);

  let efficiency = (targetLight / input) * 100;

  document.getElementById("results").innerHTML =
    `⚡ Efficiency: ${efficiency.toFixed(1)}%<br>
     ✨ Light: ${targetLight.toFixed(1)} J<br>
     🔥 Heat: ${targetHeat.toFixed(1)} J`;

  updateBulb(efficiency);
}

function animateValues(targetLight, targetHeat) {
  let step = 0.05;

  function animate() {
    displayLight += (targetLight - displayLight) * step;
    displayHeat += (targetHeat - displayHeat) * step;

    drawSankey(displayLight, displayHeat);

    if (Math.abs(displayLight - targetLight) > 0.1) {
      requestAnimationFrame(animate);
    }
  }

  animate();
}

function drawSankey(light, heat) {
  let canvas = document.getElementById("sankey");
  let ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Input block
  ctx.fillStyle = "#22d3ee";
  ctx.shadowBlur = 10;
  ctx.shadowColor = "#22d3ee";
  ctx.fillRect(20, 90, 80, 40);

  // Light flow
  ctx.fillStyle = "#facc15";
  ctx.shadowColor = "#facc15";
  ctx.fillRect(140, 60, light * 2, 30);

  // Heat flow
  ctx.fillStyle = "#ef4444";
  ctx.shadowColor = "#ef4444";
  ctx.fillRect(140, 120, heat * 2, 30);

  // Flow animation
  for (let i = 0; i < 5; i++) {
    let x = 140 + ((flowOffset + i * 30) % (light * 2 || 1));
    ctx.fillRect(x, 65, 5, 20);
  }

  for (let i = 0; i < 5; i++) {
    let x = 140 + ((flowOffset + i * 30) % (heat * 2 || 1));
    ctx.fillRect(x, 125, 5, 20);
  }

  flowOffset += 2;

  // Labels
  ctx.shadowBlur = 0;
  ctx.fillStyle = "white";
  ctx.fillText("Input", 30, 85);
  ctx.fillText("Light", 140, 55);
  ctx.fillText("Heat", 140, 115);
}

function updateBulb(efficiency) {
  let bulb = document.getElementById("bulb");

  let glow = efficiency;
  bulb.style.boxShadow = `0 0 ${glow}px #facc15, 0 0 ${glow/2}px #fff`;
  bulb.style.transform = `scale(${1 + efficiency/200})`;
}

calculate();