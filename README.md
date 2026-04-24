# CPU Scheduling Simulator

A comprehensive web-based CPU Scheduling Simulator with interactive Gantt chart visualization and performance comparison.

![CPU Scheduling Simulator](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

- **6 Scheduling Algorithms:**
  - FCFS (First Come First Serve)
  - SJF (Shortest Job First - Non-preemptive)
  - SRTF (Shortest Remaining Time First - Preemptive)
  - Priority Scheduling (Non-preemptive)
  - Round Robin (Preemptive with configurable quantum)
  - Multilevel Queue (Interactive + Batch)

- **Dynamic Gantt Chart Visualization** using Chart.js
- **Performance Metrics:**
  - Average Waiting Time
  - Average Turnaround Time
  - Average Response Time
  - CPU Utilization
  - Throughput

- **Algorithm Comparison Table** - Compare all algorithms side by side
- **Export Options** - CSV and PDF export
- **CFS Scheduler Comparison** - Learn how Android/Linux scheduling works

## Project Structure

```
cpu-scheduling-simulator/
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # All styles (dark theme)
├── js/
│   ├── scheduling.js       # 6 scheduling algorithms
│   ├── metrics.js          # Performance calculations
│   ├── gantt-chart.js      # Chart.js visualization
│   ├── comparison.js       # Algorithm comparison
│   ├── export.js           # CSV/PDF export
│   └── app.js              # Main application logic
├── README.md               # This file
└── .gitignore              # Git ignore file
```

## Quick Start

### Option 1: Open Locally (Easiest)

1. Navigate to the project folder
2. Double-click `index.html`
3. Start simulating!

### Option 2: Use a Local Server (Recommended)

```bash
# Using Python (if installed)
cd cpu-scheduling-simulator
python -m http.server 8000

# Then open http://localhost:8000 in your browser
```

### Option 3: Use VS Code Live Server

1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"

## Usage Guide

### Step 1: Enter Processes

Fill in the process table:
- **Process ID**: Unique identifier (e.g., P1, P2)
- **Arrival Time**: When the process arrives (ms)
- **Burst Time**: CPU time needed (ms)
- **Priority**: Lower number = higher priority

### Step 2: Select Algorithm

Choose from the dropdown:
- **FCFS**: Simple, fair, but can have convoy effect
- **SJF**: Optimal waiting time, but may starve long processes
- **SRTF**: Preemptive version of SJF
- **Priority**: Good for critical tasks, may cause starvation
- **Round Robin**: Fair time-sharing, set time quantum
- **Multilevel Queue**: Interactive (short) + Batch (long) processes

### Step 3: Run Simulation

Click **"Run Simulation"** to see:
- Gantt chart visualization
- Performance metrics
- Detailed process results

### Step 4: Compare Algorithms

Click **"Compare All"** to see which algorithm performs best for your workload.

### Step 5: Export Results

- **Export CSV**: Download results as spreadsheet
- **Export PDF**: Download formatted report with chart

## Sample Input/Output

### Sample Input

| Process | Arrival | Burst | Priority |
|---------|---------|-------|----------|
| P1      | 0       | 5     | 1        |
| P2      | 1       | 3     | 3        |
| P3      | 2       | 8     | 2        |
| P4      | 3       | 6     | 4        |

### Expected Results (FCFS)

| Process | Arrival | Burst | Completion | TAT  | Waiting | Response |
|---------|---------|-------|------------|------|---------|----------|
| P1      | 0       | 5     | 5          | 5    | 0       | 0        |
| P2      | 1       | 3     | 8          | 7    | 4       | 4        |
| P3      | 2       | 8     | 16         | 14   | 6       | 6        |
| P4      | 3       | 6     | 22         | 19   | 13      | 13       |

**Average Waiting Time:** 5.75 ms
**Average Turnaround Time:** 11.25 ms
**CPU Utilization:** 100%

## Hosting on GitHub Pages

### Step 1: Create GitHub Repository

```bash
# Navigate to project folder
cd cpu-scheduling-simulator

# Initialize git
git init

# Add all files
git add .

# Create commit
git commit -m "Initial commit: CPU Scheduling Simulator"
```

### Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Create a new repository (e.g., `cpu-scheduling-simulator`)
3. Copy the repository URL

### Step 3: Push to GitHub

```bash
# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/cpu-scheduling-simulator.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 4: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under "Source", select:
   - Branch: `main`
   - Folder: `/ (root)`
4. Click **Save**

### Step 5: Access Your Site

After 1-2 minutes, your site will be live at:
```
https://YOUR_USERNAME.github.io/cpu-scheduling-simulator/
```

## Demonstration Guide for Teacher

### Preparation

1. **Open the simulator** in your browser
2. **Have sample data ready** (use default processes)
3. **Understand the metrics:**
   - Waiting Time: How long process waits before CPU
   - Turnaround Time: Total time from arrival to completion
   - Response Time: Time from arrival to first CPU allocation

### Demo Script

#### 1. Introduction (30 seconds)
"This simulator compares 6 CPU scheduling algorithms with visual Gantt charts and performance metrics."

#### 2. Show Input Section (30 seconds)
- Explain process parameters
- Show how to add/remove processes

#### 3. Run FCFS (1 minute)
- Select FCFS algorithm
- Run simulation
- Explain the Gantt chart
- Point out the convoy effect

#### 4. Compare with SJF (1 minute)
- Run SJF
- Show improved waiting time
- Explain why SJF is optimal

#### 5. Show SRTF Preemption (1 minute)
- Run SRTF
- Explain how preemption works
- Compare with non-preemptive SJF

#### 6. Demonstrate Round Robin (1 minute)
- Set time quantum to 2
- Run simulation
- Explain time-sharing concept
- Show fair CPU distribution

#### 7. Compare All Algorithms (1 minute)
- Click "Compare All"
- Highlight best algorithm for this workload
- Discuss trade-offs

#### 8. Export Feature (30 seconds)
- Export to PDF
- Show the formatted report

#### 9. CFS Comparison (1 minute)
- Scroll to CFS section
- Explain how Android uses CFS
- Compare with traditional algorithms

### Common Questions & Answers

**Q: Why is SJF optimal?**
A: SJF minimizes average waiting time because shorter jobs complete quickly, reducing total wait.

**Q: What is the convoy effect?**
A: In FCFS, short processes wait behind long processes, like a convoy behind a slow truck.

**Q: Why use Round Robin if SJF is optimal?**
A: SJF can starve long processes. RR provides fair response time for interactive systems.

**Q: How does CFS prevent starvation?**
A: CFS always picks the process with lowest vruntime, ensuring every process eventually runs.

## Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling with dark theme
- **JavaScript (ES6+)** - Logic and algorithms
- **Chart.js** - Gantt chart visualization
- **jsPDF** - PDF export
- **html2canvas** - Chart capture for PDF

## Browser Compatibility

- Chrome/Edge (Recommended)
- Firefox
- Safari
- Opera

## Troubleshooting

### Chart not displaying
- Ensure Chart.js CDN is accessible
- Check browser console for errors
- Try refreshing the page

### Export not working
- Pop-up blocker may be preventing download
- Allow pop-ups for the site

### GitHub Pages shows 404
- Wait 1-2 minutes after pushing
- Ensure files are in repository root
- Check GitHub Pages settings

## License

MIT License - Free for educational use.

## Author

Created as an educational project for CPU Scheduling visualization.

## Acknowledgments

- Chart.js team for the visualization library
- jsPDF team for PDF generation
- Operating System Concepts textbook for algorithm reference
