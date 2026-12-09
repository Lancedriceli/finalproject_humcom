const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const quakeOverlay = document.getElementById("quakeOverlay");
const tremorToggle = document.getElementById("tremorToggle");
const topButton = document.getElementById("topButton");

let tremorEnabled = localStorage.getItem("tremorFX") !== "off";

function syncTremorUI() {
    if (!tremorToggle) return;
    tremorToggle.textContent = tremorEnabled ? "ON" : "OFF";
    tremorToggle.classList.toggle("on", tremorEnabled);
    tremorToggle.setAttribute("aria-pressed", String(tremorEnabled));
}

syncTremorUI();

if (tremorToggle) {
    tremorToggle.addEventListener("click", () => {
        tremorEnabled = !tremorEnabled;
        localStorage.setItem("tremorFX", tremorEnabled ? "on" : "off");
        syncTremorUI();
    });
}

function triggerQuakeEffect() {
    if (!tremorEnabled || !quakeOverlay || !sidebar) return;
    quakeOverlay.classList.remove("active");
    sidebar.classList.remove("quaking");
    void quakeOverlay.offsetWidth;
    quakeOverlay.classList.add("active");
    sidebar.classList.add("quaking");
}

function setSidebarCollapsed(collapsed) {
    document.body.classList.toggle("sidebar-collapsed", collapsed);
    if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", String(!collapsed));
    }
}

if (window.innerWidth <= 850) {
    setSidebarCollapsed(true);
}

if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        const willCollapse = !document.body.classList.contains("sidebar-collapsed");
        setSidebarCollapsed(willCollapse);
        if (!willCollapse) triggerQuakeEffect();
    });
}

if (sidebarBackdrop) {
    sidebarBackdrop.addEventListener("click", () => setSidebarCollapsed(true));
}

window.addEventListener("scroll", () => {
    if (!topButton) return;
    topButton.style.display = window.scrollY > 300 ? "block" : "none";
});

if (topButton) {
    topButton.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

const waveCanvas = document.getElementById("waveCanvas");
if (waveCanvas) {
    const waveCtx = waveCanvas.getContext("2d");
    const waveReadout = document.getElementById("waveReadout");
    let currentWaveType = "P";
    let wavePhase = 0;

    const waveMeta = {
        P: {
            mode: "LONGITUDINAL COMPRESSION (P-WAVE)",
            velocity: "6.0 - 8.0 km/s",
            medium: "SOLIDS, LIQUIDS & GASES"
        },
        S: {
            mode: "TRANSVERSE SHEAR (S-WAVE)",
            velocity: "3.5 - 4.5 km/s",
            medium: "SOLIDS ONLY"
        },
        L: {
            mode: "RAYLEIGH / LOVE ROLLING (SURFACE)",
            velocity: "2.0 - 4.0 km/s",
            medium: "CRUSTAL SURFACE"
        }
    };

    document.querySelectorAll("[data-wave]").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll("[data-wave]").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentWaveType = btn.dataset.wave;
            const info = waveMeta[currentWaveType];
            waveReadout.innerHTML = `
                <span>PROPAGATION MODE: <strong>${info.mode}</strong></span>
                <span>VELOCITY: <strong>${info.velocity}</strong></span>
                <span>MEDIUM: <strong>${info.medium}</strong></span>
            `;
        });
    });

    function drawWaveSim() {
        const w = waveCanvas.width;
        const h = waveCanvas.height;
        waveCtx.fillStyle = "#0F1E33";
        waveCtx.fillRect(0, 0, w, h);

        waveCtx.strokeStyle = "rgba(255,255,255,0.07)";
        waveCtx.lineWidth = 1;
        for (let x = 0; x < w; x += 30) {
            waveCtx.beginPath();
            waveCtx.moveTo(x, 0);
            waveCtx.lineTo(x, h);
            waveCtx.stroke();
        }
        for (let y = 0; y < h; y += 30) {
            waveCtx.beginPath();
            waveCtx.moveTo(0, y);
            waveCtx.lineTo(w, y);
            waveCtx.stroke();
        }

        const cols = 36;
        const rows = 7;
        const marginX = 40;
        const marginY = 32;
        const spacingX = (w - marginX * 2) / (cols - 1);
        const spacingY = (h - marginY * 2) / (rows - 1);

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                let baseX = marginX + c * spacingX;
                let baseY = marginY + r * spacingY;
                let dx = 0;
                let dy = 0;
                const k = c * 0.45 - wavePhase;

                if (currentWaveType === "P") {
                    dx = Math.sin(k) * 10;
                } else if (currentWaveType === "S") {
                    dy = Math.sin(k) * 16;
                } else {
                    const depthFactor = 1 - r / rows;
                    dx = Math.cos(k) * 11 * depthFactor;
                    dy = Math.sin(k) * 18 * depthFactor;
                }

                waveCtx.fillStyle = c % 6 === 0 ? "#E9B968" : "#67B7B9";
                waveCtx.fillRect(baseX + dx - 3, baseY + dy - 3, 6, 6);
            }
        }

        wavePhase += 0.08;
        requestAnimationFrame(drawWaveSim);
    }

    drawWaveSim();
}

const seismoCanvas = document.getElementById("seismoCanvas");
if (seismoCanvas) {
    const seismoCtx = seismoCanvas.getContext("2d");
    const seismoReadout = document.getElementById("seismoReadout");
    let quakeEnergy = 0;
    let currentMag = "1.2";
    let currentMmi = "I (NOT FELT)";
    const traceHistory = new Array(225).fill(0);

    document.querySelectorAll("[data-mag]").forEach(btn => {
        btn.addEventListener("click", () => {
            const mag = parseFloat(btn.dataset.mag);
            currentMag = mag.toFixed(1);
            if (mag < 4) {
                quakeEnergy = 24;
                currentMmi = "III (WEAK)";
            } else if (mag < 6.5) {
                quakeEnergy = 55;
                currentMmi = "VI (STRONG)";
            } else {
                quakeEnergy = 92;
                currentMmi = "IX (VIOLENT)";
                triggerQuakeEffect();
            }
        });
    });

    function drawSeismograph() {
        const w = seismoCanvas.width;
        const h = seismoCanvas.height;
        const midY = h / 2;

        seismoCtx.fillStyle = "#0F1E33";
        seismoCtx.fillRect(0, 0, w, h);

        seismoCtx.strokeStyle = "rgba(255,255,255,0.08)";
        seismoCtx.lineWidth = 1;
        for (let x = 0; x < w; x += 25) {
            seismoCtx.beginPath();
            seismoCtx.moveTo(x, 0);
            seismoCtx.lineTo(x, h);
            seismoCtx.stroke();
        }
        for (let y = 0; y < h; y += 25) {
            seismoCtx.beginPath();
            seismoCtx.moveTo(0, y);
            seismoCtx.lineTo(w, y);
            seismoCtx.stroke();
        }

        const noise = (Math.random() - 0.5) * 3;
        const signal = quakeEnergy > 0.5 ? (Math.random() - 0.5) * 2 * quakeEnergy : 0;
        const sample = noise + signal;

        traceHistory.push(sample);
        traceHistory.shift();

        if (quakeEnergy > 0.2) {
            quakeEnergy *= 0.965;
        } else {
            quakeEnergy = 0;
            currentMag = "1.2";
            currentMmi = "I (NOT FELT)";
        }

        seismoCtx.strokeStyle = quakeEnergy > 15 ? "#E9B968" : "#67B7B9";
        seismoCtx.lineWidth = 2;
        seismoCtx.beginPath();
        for (let i = 0; i < traceHistory.length; i++) {
            const x = i * 4;
            const y = midY + traceHistory[i];
            if (i === 0) seismoCtx.moveTo(x, y);
            else seismoCtx.lineTo(x, y);
        }
        seismoCtx.stroke();

        const peakMm = (Math.abs(sample) * 0.42).toFixed(2);
        seismoReadout.innerHTML = `
            <span>PEAK AMPLITUDE: <strong>${peakMm} mm</strong></span>
            <span>EST. MAGNITUDE: <strong>M ${currentMag}</strong></span>
            <span>MERCALLI INTENSITY: <strong>${currentMmi}</strong></span>
        `;

        requestAnimationFrame(drawSeismograph);
    }

    drawSeismograph();
}

const checkItems = document.querySelectorAll(".checklist-item input[type='checkbox']");
const checkCount = document.getElementById("checkCount");
if (checkItems.length && checkCount) {
    checkItems.forEach(box => {
        box.addEventListener("change", () => {
            box.parentElement.classList.toggle("checked", box.checked);
            const checkedTotal = document.querySelectorAll(".checklist-item input:checked").length;
            checkCount.textContent = `${checkedTotal} / ${checkItems.length} COMPLETED`;
        });
    });
}

const readinessForm = document.getElementById("readinessForm");
const formFeedback = document.getElementById("formFeedback");
if (readinessForm && formFeedback) {
    readinessForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!readinessForm.checkValidity()) {
            readinessForm.reportValidity();
            return;
        }
        const name = document.getElementById("fullName").value.trim();
        const members = document.getElementById("householdSize").value;
        const liters = parseInt(members, 10) * 12;
        formFeedback.textContent = `Readiness Plan recorded for ${name}. Recommended 72-hour emergency water reserve for ${members} household member(s): ${liters} liters.`;
        formFeedback.classList.add("visible");
    });
}
