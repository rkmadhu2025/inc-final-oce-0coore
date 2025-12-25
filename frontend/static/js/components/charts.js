/**
 * LinkedEye-FinSpot Charts Component
 * Uses Chart.js for data visualization
 */

// Chart color palette
const chartColors = {
    primary: '#2563eb',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#3b82f6',
    purple: '#8b5cf6',
    gray: '#6b7280'
};

// Default chart options
const defaultOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: 'bottom',
            labels: {
                padding: 20,
                usePointStyle: true,
                font: {
                    family: "'Segoe UI', sans-serif",
                    size: 12
                }
            }
        },
        tooltip: {
            backgroundColor: '#1f2937',
            titleFont: {
                family: "'Segoe UI', sans-serif",
                size: 13
            },
            bodyFont: {
                family: "'Segoe UI', sans-serif",
                size: 12
            },
            padding: 12,
            cornerRadius: 8
        }
    }
};

// Incident Trend Line Chart
function createIncidentTrendChart(canvasId, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    return new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.labels,
            datasets: [{
                label: 'Incidents',
                data: data.values,
                borderColor: chartColors.primary,
                backgroundColor: 'rgba(37, 99, 235, 0.1)',
                fill: true,
                tension: 0.4,
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            ...defaultOptions,
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Priority Distribution Doughnut Chart
function createPriorityChart(canvasId, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    return new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Critical (P1)', 'High (P2)', 'Medium (P3)', 'Low (P4)'],
            datasets: [{
                data: data.values,
                backgroundColor: [
                    chartColors.danger,
                    chartColors.warning,
                    chartColors.info,
                    chartColors.gray
                ],
                borderWidth: 0
            }]
        },
        options: {
            ...defaultOptions,
            cutout: '70%',
            plugins: {
                ...defaultOptions.plugins,
                legend: {
                    position: 'right'
                }
            }
        }
    });
}

// Status Bar Chart
function createStatusChart(canvasId, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    return new Chart(ctx, {
        type: 'bar',
        data: {
            labels: data.labels,
            datasets: [{
                label: 'Count',
                data: data.values,
                backgroundColor: [
                    chartColors.info,
                    chartColors.warning,
                    chartColors.success,
                    chartColors.gray
                ],
                borderRadius: 6,
                barThickness: 40
            }]
        },
        options: {
            ...defaultOptions,
            plugins: {
                ...defaultOptions.plugins,
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// MTTR Trend Chart
function createMTTRChart(canvasId, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    return new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.labels,
            datasets: [{
                label: 'MTTR (minutes)',
                data: data.values,
                borderColor: chartColors.success,
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            ...defaultOptions,
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// SLA Compliance Gauge
function createSLAGauge(canvasId, value) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const gaugeColor = value >= 95 ? chartColors.success :
                       value >= 85 ? chartColors.warning : chartColors.danger;

    return new Chart(ctx, {
        type: 'doughnut',
        data: {
            datasets: [{
                data: [value, 100 - value],
                backgroundColor: [gaugeColor, '#e5e7eb'],
                borderWidth: 0
            }]
        },
        options: {
            ...defaultOptions,
            cutout: '80%',
            rotation: -90,
            circumference: 180,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    enabled: false
                }
            }
        }
    });
}

// Category Distribution Chart
function createCategoryChart(canvasId, data) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    return new Chart(ctx, {
        type: 'polarArea',
        data: {
            labels: data.labels,
            datasets: [{
                data: data.values,
                backgroundColor: [
                    'rgba(37, 99, 235, 0.7)',
                    'rgba(139, 92, 246, 0.7)',
                    'rgba(16, 185, 129, 0.7)',
                    'rgba(245, 158, 11, 0.7)',
                    'rgba(239, 68, 68, 0.7)'
                ]
            }]
        },
        options: {
            ...defaultOptions,
            scales: {
                r: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Export chart functions
window.LinkedEyeCharts = {
    createIncidentTrendChart,
    createPriorityChart,
    createStatusChart,
    createMTTRChart,
    createSLAGauge,
    createCategoryChart
};
