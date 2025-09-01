const canvas = document.getElementById("road");
const ctx = canvas.getContext("2d");

const lanes = 3;
const roadLength = canvas.width;
let vehicles = [];
let animationId;
let speedFactor = 2;

class Vehicle {
  constructor(lane, x, speed) {
    this.lane = lane;
    this.x = x;
    this.speed = speed;
    this.color = `hsl(${Math.random()*360}, 70%, 60%)`;
  }

  move(traffic) {
    // find car ahead
    const ahead = traffic.filter(v => v.lane === this.lane && v.x > this.x);
    if (ahead.length > 0) {
      const nearest = ahead.reduce((a,b) => a.x < b.x ? a : b);
      if (nearest.x - this.x < 40) {
        this.speed = Math.max(1, this.speed - 0.1); // slow down
      } else {
        this.speed = Math.min(5, this.speed + 0.05); // speed up
      }
    }
    this.x += this.speed * speedFactor;
    if (this.x > roadLength) {
      this.x = 0;
      this.lane = Math.floor(Math.random() * lanes);
    }
  }

  draw() {
    const laneHeight = canvas.height / lanes;
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.lane * laneHeight + 10, 30, laneHeight - 20);
  }
}

function initSimulation() {
  cancelAnimationFrame(animationId);
  vehicles = [];
  const numVehicles = parseInt(document.getElementById("numVehicles").value);
  speedFactor = parseInt(document.getElementById("speedFactor").value);
  for (let i = 0; i < numVehicles; i++) {
    const lane = Math.floor(Math.random() * lanes);
    const pos = Math.random() * roadLength;
    const speed = 1 + Math.random() * 3;
    vehicles.push(new Vehicle(lane, pos, speed));
  }
  animate();
}

function drawRoad() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const laneHeight = canvas.height / lanes;
  ctx.strokeStyle = "#888";
  ctx.lineWidth = 2;
  for (let i = 1; i < lanes; i++) {
    ctx.beginPath();
    ctx.moveTo(0, i * laneHeight);
    ctx.lineTo(canvas.width, i * laneHeight);
    ctx.stroke();
  }
}

function animate() {
  drawRoad();
  vehicles.forEach(v => {
    v.move(vehicles);
    v.draw();
  });
  animationId = requestAnimationFrame(animate);
}

// Initialize once
initSimulation();
