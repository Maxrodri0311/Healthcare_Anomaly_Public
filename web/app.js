/**
 * Healthcare AI Anomaly Engine — Standalone Client Suite
 */

// Generate deterministic synthetic scatter data for instant 0-cost Pages deployment
const generateDataset = () => {
    const normalAge = [];
    const normalAmt = [];
    const fraudAge = [];
    const fraudAmt = [];

    // 100 Normal points
    for (let i = 0; i < 120; i++) {
        normalAge.push(Math.floor(25 + Math.random() * 55));
        normalAmt.push(Math.floor(1500 + Math.random() * 32000));
    }

    // 25 Anomaly Fraud points (outliers with high amounts or extreme age combinations)
    for (let i = 0; i < 25; i++) {
        fraudAge.push(Math.floor(20 + Math.random() * 75));
        fraudAmt.push(Math.floor(55000 + Math.random() * 92000));
    }

    return { normalAge, normalAmt, fraudAge, fraudAmt };
};

const rawData = generateDataset();

document.addEventListener('DOMContentLoaded', () => {
    const ageFilter = document.getElementById('ageFilter');
    const amtFilter = document.getElementById('amtFilter');

    ageFilter.addEventListener('input', (e) => {
        document.getElementById('ageVal').innerText = e.target.value;
        renderCharts();
    });

    amtFilter.addEventListener('input', (e) => {
        document.getElementById('amtVal').innerText = `$${Number(e.target.value).toLocaleString()}`;
        renderCharts();
    });

    renderCharts();
});

function renderCharts() {
    const maxAge = parseInt(document.getElementById('ageFilter').value);
    const maxAmt = parseInt(document.getElementById('amtFilter').value);

    // Filter Normal
    const filteredNormalAge = [];
    const filteredNormalAmt = [];
    for (let i = 0; i < rawData.normalAge.length; i++) {
        if (rawData.normalAge[i] <= maxAge && rawData.normalAmt[i] <= maxAmt) {
            filteredNormalAge.push(rawData.normalAge[i]);
            filteredNormalAmt.push(rawData.normalAmt[i]);
        }
    }

    // Filter Fraud
    const filteredFraudAge = [];
    const filteredFraudAmt = [];
    for (let i = 0; i < rawData.fraudAge.length; i++) {
        if (rawData.fraudAge[i] <= maxAge && rawData.fraudAmt[i] <= maxAmt) {
            filteredFraudAge.push(rawData.fraudAge[i]);
            filteredFraudAmt.push(rawData.fraudAmt[i]);
        }
    }

    // Update KPIs
    const totalCount = (filteredNormalAge.length + filteredFraudAge.length) * 350;
    const fraudCount = filteredFraudAge.length * 100;
    const rate = totalCount > 0 ? ((fraudCount / totalCount) * 100).toFixed(2) : "0.00";

    document.getElementById('kpi-total').innerText = totalCount.toLocaleString();
    document.getElementById('kpi-anomalies').innerText = fraudCount.toLocaleString();
    document.getElementById('kpi-rate').innerText = `${rate}%`;

    // 1. Scatter Chart
    const traceNormal = {
        x: filteredNormalAge,
        y: filteredNormalAmt,
        mode: 'markers',
        type: 'scatter',
        name: 'Normal Claims',
        marker: { color: '#38bdf8', size: 7, opacity: 0.75 }
    };

    const traceFraud = {
        x: filteredFraudAge,
        y: filteredFraudAmt,
        mode: 'markers',
        type: 'scatter',
        name: 'Anomaly / Fraud Suspect',
        marker: { color: '#c084fc', size: 9, opacity: 0.9, symbol: 'diamond' }
    };

    const scatterLayout = {
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)',
        font: { color: '#94a3b8', family: 'Outfit' },
        margin: { t: 20, r: 20, b: 40, l: 50 },
        xaxis: { showgrid: true, gridcolor: 'rgba(51, 65, 85, 0.3)', title: 'Patient Demographic Age' },
        yaxis: { showgrid: true, gridcolor: 'rgba(51, 65, 85, 0.3)', title: 'Claim Amount (USD)' },
        legend: { orientation: 'h', y: -0.2 }
    };

    Plotly.react('scatter-chart', [traceNormal, traceFraud], scatterLayout, { responsive: true, displayModeBar: false });

    // 2. Radar Profile Chart
    const traceNormalRadar = {
        type: 'scatterpolar',
        r: [25, 30, 45, 20, 15, 25],
        theta: ['Claim Amount', 'Provider Velocity', 'Patient Distance', 'Repeat Rate', 'Op Severity', 'Claim Amount'],
        fill: 'toself',
        name: 'Benign Baseline Profile',
        marker: { color: '#38bdf8' }
    };

    const traceFraudRadar = {
        type: 'scatterpolar',
        r: [88, 92, 75, 84, 68, 88],
        theta: ['Claim Amount', 'Provider Velocity', 'Patient Distance', 'Repeat Rate', 'Op Severity', 'Claim Amount'],
        fill: 'toself',
        name: 'Isolated Anomaly Signature',
        marker: { color: '#c084fc' }
    };

    const radarLayout = {
        polar: {
            radialaxis: { visible: false },
            bgcolor: 'rgba(0,0,0,0)',
            angularaxis: { gridcolor: 'rgba(51, 65, 85, 0.3)', linecolor: 'rgba(51, 65, 85, 0.3)' }
        },
        paper_bgcolor: 'rgba(0,0,0,0)',
        font: { color: '#94a3b8', family: 'Outfit' },
        margin: { t: 30, r: 30, b: 30, l: 30 },
        legend: { orientation: 'h', y: -0.2 }
    };

    Plotly.react('radar-chart', [traceNormalRadar, traceFraudRadar], radarLayout, { responsive: true, displayModeBar: false });
}
