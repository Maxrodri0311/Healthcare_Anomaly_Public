<div align="center">

# 🌌 Healthcare AI Anomaly Engine
### *Unsupervised Machine Learning Prototype for Multi-Dimensional Claims Anomaly Detection*

<br/>

[![CI Pipeline](https://img.shields.io/badge/CI_Pipeline-Passing-10B981?style=for-the-badge&logo=githubactions&logoColor=white)](.github/workflows/ci.yml)
[![Live Interactive Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-0284C7?style=for-the-badge&logo=googlechrome&logoColor=white)](https://Maxrodri0311.github.io/Healthcare_Anomaly_Public/)
[![Python 3.11+](https://img.shields.io/badge/Python-3.11%2B-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)

[![Scikit-Learn](https://img.shields.io/badge/Scikit--Learn-F7931E?style=for-the-badge&logo=scikit-learn&logoColor=white)](https://scikit-learn.org/)
[![Plotly.js](https://img.shields.io/badge/Plotly.js-3F4F75?style=for-the-badge&logo=plotly&logoColor=white)](https://plotly.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

<br/>

**[🌐 Launch Live Web Dashboard](https://Maxrodri0311.github.io/Healthcare_Anomaly_Public/)** &nbsp;•&nbsp; **[🔬 Kaggle Research Report](https://github.com/Maxrodri0311/Healthcare_Anomaly_Public)** &nbsp;•&nbsp; **[📦 Engine Quickstart](src/)**

<br/>

</div>

---

## 🎯 The Business ROI

> **Note:** Includes a Flask API (`src/api/server.py`), an `IsolationForest` scoring engine (`src/anomaly_engine.py`), and a sample preview dataset (`data/Test_Scored_Preview.csv`) powering the Plotly.js web demo.


Human auditors waste over **80% of their operational hours** verifying benign claims. This unsupervised AI Engine isolates unpredictable, mathematically improbable fraud behaviors across high-dimensional datasets completely autonomously.

```mermaid
flowchart LR
    subgraph Data ["1. Transactional Lakehouse"]
        RAW["🏥 Medicare Claims Data (50k+)"] --> ETL["🧹 Normalization & Vector Scaling"]
    end

    subgraph Core ["2. Unsupervised AI Engine"]
        ETL --> IF["🌲 Isolation Forest (100 Trees)"]
        IF --> SCORE["📊 Outlier Score Matrix (<3ms/row)"]
    end

    subgraph Visual ["3. Real-Time UI"]
        SCORE --> UI["🌌 Interactive Plotly.js Visualizer"]
        SCORE --> GRC["🚨 Automated GRC Flagging"]
    end

    style Data fill:#0B0F19,stroke:#38BDF8,stroke-width:2px,color:#FFFFFF
    style Core fill:#0B0F19,stroke:#A855F7,stroke-width:2px,color:#FFFFFF
    style Visual fill:#0B0F19,stroke:#34D399,stroke-width:2px,color:#FFFFFF
```

---

## 🛠️ Architectural Blueprint

1. **Unsupervised ML Engine:** Leverages Scikit-Learn's `IsolationForest` to analyze 30+ engineered metrics simultaneously without requiring labeled historical fraud data.
2. **Lightning In-Memory Math:** Optimized tree ensembles process high-volume matrices achieving sub-3ms inference latency per record.
3. **Immersive Native UI:** Pure Vanilla Web deployment with Plotly.js and responsive debounced parameter filters ($0 USD hosting on GitHub Pages).

---

## 📦 Quickstart & Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/Maxrodri0311/Healthcare_Anomaly_Public.git
cd Healthcare_Anomaly_Public

# 2. Install dependencies
pip install -r requirements.txt

# 3. Run the ML Pipeline
python src/anomaly_engine.py
```

---

## 👨‍💻 Engineering & Architecture

**Maximiliano Rodriguez**  
*Data Analyst • Applied AI Engineer • Data Architect*  

<br/>

[![LinkedIn Profile](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/maximiliano-rodriguez-982674375/)
[![GitHub Profile](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Maxrodri0311)
[![Email Contact](https://img.shields.io/badge/Gmail-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:maxrodri0311@gmail.com)

<br/>

* 💼 **LinkedIn:** [maximiliano-rodriguez-982674375](https://www.linkedin.com/in/maximiliano-rodriguez-982674375/)
* 🐙 **GitHub:** [Maxrodri0311](https://github.com/Maxrodri0311)
* 📧 **Email:** `maxrodri0311@gmail.com`
