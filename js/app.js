/**
 * Main Application Logic
 * Handles UI interactions, event listeners, and coordinates all modules
 */

// Global state
let currentResults = null;
let comparisonResults = null;

/**
 * Initialize the application
 */
function init() {
    setupAlgorithmSelectListener();
    addDefaultProcesses();
    console.log('CPU Scheduling Simulator initialized');
}

/**
 * Setup algorithm selection change listener
 */
function setupAlgorithmSelectListener() {
    const algoSelect = document.getElementById('algorithmSelect');
    const quantumInput = document.getElementById('quantumInput');
    const mlqInput = document.getElementById('mlqInput');

    algoSelect.addEventListener('change', (e) => {
        const algorithm = e.target.value;

        // Show/hide quantum input for Round Robin
        if (algorithm === 'rr') {
            quantumInput.style.display = 'flex';
            mlqInput.style.display = 'none';
        } else if (algorithm === 'mlq') {
            quantumInput.style.display = 'none';
            mlqInput.style.display = 'flex';
        } else {
            quantumInput.style.display = 'none';
            mlqInput.style.display = 'none';
        }
    });
}

/**
 * Get processes from input table
 * @returns {Array} Array of process objects
 */
function getProcessesFromTable() {
    const rows = document.querySelectorAll('#processTable tbody tr');
    const processes = [];

    rows.forEach(row => {
        const pid = row.querySelector('.pid').value.trim();
        const arrival = parseInt(row.querySelector('.arrival').value) || 0;
        const burst = parseInt(row.querySelector('.burst').value) || 1;
        const priority = parseInt(row.querySelector('.priority').value) || 1;

        if (pid) {
            processes.push({
                pid,
                arrival,
                burst,
                priority,
                originalIndex: processes.length
            });
        }
    });

    return processes;
}

/**
 * Validate processes input
 * @param {Array} processes - Processes to validate
 * @returns {Object} Validation result
 */
function validateProcesses(processes) {
    if (processes.length === 0) {
        return { valid: false, message: 'Please add at least one process' };
    }

    const pids = processes.map(p => p.pid);
    const uniquePids = new Set(pids);

    if (uniquePids.size !== pids.length) {
        return { valid: false, message: 'Process IDs must be unique' };
    }

    const invalidBurst = processes.find(p => p.burst <= 0);
    if (invalidBurst) {
        return { valid: false, message: 'Burst time must be positive' };
    }

    const invalidArrival = processes.find(p => p.arrival < 0);
    if (invalidArrival) {
        return { valid: false, message: 'Arrival time cannot be negative' };
    }

    return { valid: true };
}

/**
 * Run the simulation
 */
function runSimulation() {
    const processes = getProcessesFromTable();
    const validation = validateProcesses(processes);

    if (!validation.valid) {
        alert(validation.message);
        return;
    }

    const algorithm = document.getElementById('algorithmSelect').value;
    const quantum = parseInt(document.getElementById('timeQuantum').value) || 2;
    const mlqThreshold = parseInt(document.getElementById('mlqThreshold').value) || 4;

    let result;

    switch (algorithm) {
        case 'fcfs':
            result = SchedulingAlgorithms.fcfs(processes);
            break;
        case 'sjf':
            result = SchedulingAlgorithms.sjf(processes);
            break;
        case 'srtf':
            result = SchedulingAlgorithms.srtf(processes);
            break;
        case 'priority':
            result = SchedulingAlgorithms.priority(processes);
            break;
        case 'rr':
            result = SchedulingAlgorithms.roundRobin(processes, quantum);
            break;
        case 'mlq':
            result = SchedulingAlgorithms.multilevelQueue(processes, mlqThreshold);
            break;
        default:
            result = SchedulingAlgorithms.fcfs(processes);
    }

    // Calculate metrics
    const totalTime = Math.max(...result.ganttData.map(g => g.end));
    const metrics = MetricsCalculator.calculateMetrics(result.processes, totalTime);

    // Store results
    currentResults = {
        algorithm,
        ganttData: result.ganttData,
        processes: result.processes,
        metrics,
        quantum,
        mlqThreshold
    };

    // Store for export
    ExportTool.storeResultsForExport(currentResults);

    // Update UI
    displayResults(currentResults);

    // Hide comparison section when running single algorithm
    document.getElementById('comparisonSection').classList.remove('active');

    // Scroll to results
    document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth' });
}

/**
 * Display simulation results
 * @param {Object} results - Simulation results
 */
function displayResults(results) {
    // Render Gantt chart
    GanttChart.renderGanttChart(results.ganttData);

    // Update metrics display
    document.getElementById('avgWaitingTime').textContent =
        `${results.metrics.avgWaitingTime.toFixed(2)} ms`;
    document.getElementById('avgTurnaroundTime').textContent =
        `${results.metrics.avgTurnaroundTime.toFixed(2)} ms`;
    document.getElementById('avgResponseTime').textContent =
        `${results.metrics.avgResponseTime.toFixed(2)} ms`;
    document.getElementById('cpuUtilization').textContent =
        `${results.metrics.cpuUtilization}%`;
    document.getElementById('throughput').textContent =
        `${results.metrics.throughput} proc/ms`;

    // Update results table
    const tbody = document.getElementById('resultsTableBody');
    tbody.innerHTML = '';

    // Sort processes by original order or PID
    const sortedProcesses = [...results.processes].sort((a, b) => {
        const aNum = parseInt(a.pid.replace(/\D/g, '')) || 0;
        const bNum = parseInt(b.pid.replace(/\D/g, '')) || 0;
        return aNum - bNum;
    });

    sortedProcesses.forEach(p => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${p.pid}</strong></td>
            <td>${p.arrival}</td>
            <td>${p.burst}</td>
            <td>${p.completionTime || 'N/A'}</td>
            <td>${(p.turnaround || 0).toFixed(2)}</td>
            <td>${(p.waiting || 0).toFixed(2)}</td>
            <td>${(p.response || 0).toFixed(2)}</td>
        `;
        tbody.appendChild(row);
    });
}

/**
 * Compare all algorithms
 */
function compareAllAlgorithms() {
    const processes = getProcessesFromTable();
    const validation = validateProcesses(processes);

    if (!validation.valid) {
        alert(validation.message);
        return;
    }

    // Run all algorithms
    comparisonResults = ComparisonTool.runAllAlgorithms(processes);

    // Generate comparison table
    const tableHtml = ComparisonTool.generateComparisonTable(comparisonResults);
    document.getElementById('comparisonTableBody').innerHTML = tableHtml;

    // Render comparison chart
    const chartData = {};
    Object.entries(comparisonResults).forEach(([key, result]) => {
        chartData[key] = result.metrics;
    });
    GanttChart.renderComparisonChart(chartData);

    // Show comparison section
    document.getElementById('comparisonSection').classList.add('active');

    // Scroll to comparison
    document.getElementById('comparisonSection').scrollIntoView({ behavior: 'smooth' });
}

/**
 * Add a new process row to the table
 */
function addProcess() {
    const tbody = document.querySelector('#processTable tbody');
    const rowCount = tbody.querySelectorAll('tr').length + 1;

    const row = document.createElement('tr');
    row.innerHTML = `
        <td><input type="text" class="pid" value="P${rowCount}"></td>
        <td><input type="number" class="arrival" value="0" min="0"></td>
        <td><input type="number" class="burst" value="5" min="1"></td>
        <td><input type="number" class="priority" value="1" min="1"></td>
        <td><button class="btn-remove" onclick="removeRow(this)">Remove</button></td>
    `;

    tbody.appendChild(row);
}

/**
 * Remove a process row
 * @param {HTMLElement} button - Remove button clicked
 */
function removeRow(button) {
    const tbody = document.querySelector('#processTable tbody');
    const rowCount = tbody.querySelectorAll('tr').length;

    if (rowCount <= 1) {
        alert('At least one process is required');
        return;
    }

    button.closest('tr').remove();
}

/**
 * Reset table to default processes
 */
function resetTable() {
    const tbody = document.querySelector('#processTable tbody');
    tbody.innerHTML = `
        <tr>
            <td><input type="text" class="pid" value="P1"></td>
            <td><input type="number" class="arrival" value="0" min="0"></td>
            <td><input type="number" class="burst" value="5" min="1"></td>
            <td><input type="number" class="priority" value="1" min="1"></td>
            <td><button class="btn-remove" onclick="removeRow(this)">Remove</button></td>
        </tr>
        <tr>
            <td><input type="text" class="pid" value="P2"></td>
            <td><input type="number" class="arrival" value="1" min="0"></td>
            <td><input type="number" class="burst" value="3" min="1"></td>
            <td><input type="number" class="priority" value="3" min="1"></td>
            <td><button class="btn-remove" onclick="removeRow(this)">Remove</button></td>
        </tr>
        <tr>
            <td><input type="text" class="pid" value="P3"></td>
            <td><input type="number" class="arrival" value="2" min="0"></td>
            <td><input type="number" class="burst" value="8" min="1"></td>
            <td><input type="number" class="priority" value="2" min="1"></td>
            <td><button class="btn-remove" onclick="removeRow(this)">Remove</button></td>
        </tr>
        <tr>
            <td><input type="text" class="pid" value="P4"></td>
            <td><input type="number" class="arrival" value="3" min="0"></td>
            <td><input type="number" class="burst" value="6" min="1"></td>
            <td><input type="number" class="priority" value="4" min="1"></td>
            <td><button class="btn-remove" onclick="removeRow(this)">Remove</button></td>
        </tr>
    `;
}

/**
 * Add default processes on load
 */
function addDefaultProcesses() {
    // Table already has default processes in HTML
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', init);
