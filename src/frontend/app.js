// DOM Interaction (No React Constraints!)
document.addEventListener('DOMContentLoaded', () => {
    const filtersBtn = document.getElementById('filters-btn');
    const sidebar = document.getElementById('sidebar');

    // Mágico y simple toggle
    filtersBtn.addEventListener('click', () => {
        sidebar.classList.toggle('active');
        if(sidebar.classList.contains('active')){
            // Hide the button smoothly when sidebar opens
            filtersBtn.style.opacity = '0';
            filtersBtn.style.pointerEvents = 'none';
        }
    });

    // Clicar fuera para cerrar el sidebar
    document.addEventListener('click', (event) => {
        if(sidebar.classList.contains('active') && !sidebar.contains(event.target) && event.target !== filtersBtn){
            sidebar.classList.remove('active');
            filtersBtn.style.opacity = '1';
            filtersBtn.style.pointerEvents = 'auto';
        }
    });

    // API Loading Functions
    loadAll();

    // Event Listener for Dynamic Sliders (Anti-Lag DEBOUNCER)
    let debounceTimer;

    function handleFilterChange(e, id) {
        document.getElementById(id).innerText = e.target.value;
        clearTimeout(debounceTimer);
        // Wait 300ms after user stops moving mouse before attacking the API
        debounceTimer = setTimeout(() => {
            loadAll();
        }, 150); 
    }

    document.getElementById('ageFilter').addEventListener('input', (e) => {
        handleFilterChange(e, 'ageVal');
    });
    
    document.getElementById('amtFilter').addEventListener('input', (e) => {
        handleFilterChange(e, 'amtVal');
    });
});

const API_BASE = 'http://localhost:8501';

async function loadAll() {
    const age = document.getElementById('ageFilter').value;
    const amt = document.getElementById('amtFilter').value;
    const query = `?age=${age}&amt=${amt}`;
    
    loadKPIs(query);
    loadCharts(query);
}

async function loadKPIs(queryStr) {
    try {
        const res = await fetch(`${API_BASE}/api/kpis${queryStr}`);
        const data = await res.json();

        
        document.getElementById('kpi-total').innerText = data.total.toLocaleString();
        document.getElementById('kpi-anomalies').innerText = data.anomalies.toLocaleString();
        document.getElementById('kpi-rate').innerText = `${data.rate}%`;
    } catch (e) {
        console.error("API Error: ", e);
    }
}

async function loadCharts(queryStr) {
    try {
        // Scatter
        const resScat = await fetch(`${API_BASE}/api/scatter${queryStr}`);
        const dataScat = await resScat.json();
        
        const traceNormal = {
            x: dataScat.normal.age,
            y: dataScat.normal.amount,
            mode: 'markers',
            type: 'scatter',
            name: 'Normal',
            marker: { color: '#3B82F6', size: 6, opacity: 0.7 }
        };

        const traceFraud = {
            x: dataScat.fraud.age,
            y: dataScat.fraud.amount,
            mode: 'markers',
            type: 'scatter',
            name: 'Fraud Suspect',
            marker: { color: '#A855F7', size: 6, opacity: 0.7 }
        };

        const scatterLayout = {
            title: { text: "Financial Impact vs Demographic Age", font: {color: '#E2E8F0', size: 16, family: 'Outfit'} },
            paper_bgcolor: 'rgba(0,0,0,0)',
            plot_bgcolor: 'rgba(0,0,0,0)',
            font: { color: '#E2E8F0', family: 'Outfit' },
            xaxis: { showgrid: true, gridcolor: 'rgba(255,255,255,0.05)', title: 'Age' },
            yaxis: { showgrid: true, gridcolor: 'rgba(255,255,255,0.05)', title: 'Claim Amount ($)' }
        };

        Plotly.react('scatter-chart', [traceNormal, traceFraud], scatterLayout, {displayModeBar: false});

        // Radar
        const resRadar = await fetch(`${API_BASE}/api/radar${queryStr}`);
        const dataRadar = await resRadar.json();

        const traceNormalRadar = {
            type: 'scatterpolar',
            r: dataRadar.normal,
            theta: dataRadar.theta,
            fill: 'toself',
            name: 'Normal Signature',
            marker: {color: '#3B82F6'}
        };

        const traceFraudRadar = {
            type: 'scatterpolar',
            r: dataRadar.fraud,
            theta: dataRadar.theta,
            fill: 'toself',
            name: 'Anomaly Signature',
            marker: {color: '#A855F7'}
        };

        const radarLayout = {
            title: { text: "Criminal Anatomy (Average Profile)", font: {color: '#E2E8F0', size: 16, family: 'Outfit'} },
            polar: { radialaxis: { visible: false }, bgcolor: 'rgba(0,0,0,0)' },
            paper_bgcolor: 'rgba(0,0,0,0)',
            font: { color: '#E2E8F0', family: 'Outfit' },
            margin: { t: 50, b: 30 }
        };

        Plotly.react('radar-chart', [traceNormalRadar, traceFraudRadar], radarLayout, {displayModeBar: false});

    } catch(e) {
        console.error("API Error Charts: ", e);
    }
}
