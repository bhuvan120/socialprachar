import React from 'react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend);

const AdminAnalytics = ({ orders = [], orderItems = [], orderReturns = [] }) => {
    // 1. Sales Over Time (Monthly)
    const monthlySales = {};
    orders.forEach(order => {
        if (order.order_status !== 'Cancelled') {
            const date = new Date(order.order_year, order.order_month - 1);
            const key = date.toLocaleString('default', { month: 'short', year: 'numeric' });
            monthlySales[key] = (monthlySales[key] || 0) + order.order_total_amount;
        }
    });

    const salesLabels = Object.keys(monthlySales);
    const salesData = Object.values(monthlySales);

    // 2. Orders by Status
    const statusCounts = {};
    orders.forEach(order => {
        statusCounts[order.order_status] = (statusCounts[order.order_status] || 0) + 1;
    });

    // 3. Top Selling Categories (approximation from orderItems if category available, else skip or mock)
    // Since orderItems doesn't have category directly, we'd need products. Assuming passed or just use Order Status for now.

    // 4. Returns Analysis
    const totalReturns = orderReturns.length;
    const returnRate = orders.length ? ((totalReturns / orders.length) * 100).toFixed(2) : 0;

    return (
        <div className="dashboard-section p-4">
            <h2 className="mb-4">Analytics Dashboard</h2>

            {/* KPI Cards for Analytics */}
            <div className="row mb-4">
                <div className="col-md-4">
                    <div className="card shadow-sm border-0 p-3 bg-white text-center">
                        <h5 className="text-muted">Return Rate</h5>
                        <h2 className="text-danger">{returnRate}%</h2>
                        <small>{totalReturns} returns processed</small>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card shadow-sm border-0 p-3 bg-white text-center">
                        <h5 className="text-muted">Avg Order Value</h5>
                        <h2 className="text-primary">₹{orders.length ? (Object.values(monthlySales).reduce((a, b) => a + b, 0) / orders.length).toFixed(0) : 0}</h2>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card shadow-sm border-0 p-3 bg-white text-center">
                        <h5 className="text-muted">Total Sales</h5>
                        <h2 className="text-success">₹{Object.values(monthlySales).reduce((a, b) => a + b, 0).toLocaleString()}</h2>
                    </div>
                </div>
            </div>

            <div className="row">
                {/* Sales Trend Line Chart */}
                <div className="col-lg-8 mb-4">
                    <div className="card shadow-sm border-0 p-3 h-100">
                        <h5 className="card-title mb-3">Monthly Sales Trend</h5>
                        <div style={{ height: '300px' }}>
                            <Line
                                data={{
                                    labels: salesLabels,
                                    datasets: [{
                                        label: 'Revenue (₹)',
                                        data: salesData,
                                        borderColor: '#4f46e5',
                                        backgroundColor: 'rgba(79, 70, 229, 0.1)',
                                        tension: 0.3,
                                        fill: true
                                    }]
                                }}
                                options={{ responsive: true, maintainAspectRatio: false }}
                            />
                        </div>
                    </div>
                </div>

                {/* Order Status Doughnut */}
                <div className="col-lg-4 mb-4">
                    <div className="card shadow-sm border-0 p-3 h-100">
                        <h5 className="card-title mb-3">Order Status Distribution</h5>
                        <div style={{ height: '300px', display: 'flex', justifyContent: 'center' }}>
                            <Doughnut
                                data={{
                                    labels: Object.keys(statusCounts),
                                    datasets: [{
                                        data: Object.values(statusCounts),
                                        backgroundColor: ['#10b981', '#f59e0b', '#ef4444', '#3b82f6', '#6366f1'],
                                        borderWidth: 0
                                    }]
                                }}
                                options={{ responsive: true }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminAnalytics;
