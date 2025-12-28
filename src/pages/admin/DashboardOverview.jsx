import React, { useState } from 'react';
import {
    TrendingUp,
    Users,
    ShoppingBag,
    Package,
    DollarSign,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { customers, orders, orderItems, products } from '../../data/dataUtils';

// Register ChartJS components
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const DashboardOverview = () => {
    // --- DATA CALCULATION ---
    const totalRevenue = orders
        .filter(o => o.order_status !== "Cancelled")
        .reduce((sum, o) => sum + o.order_total_amount, 0);

    // Monthly Revenue Data (Simulated for this year)
    const monthlyRevenue = {};
    orders.forEach(order => {
        const key = `${order.order_year}-${String(order.order_month).padStart(2, '0')}`;
        if (order.order_status !== "Cancelled") {
            monthlyRevenue[key] = (monthlyRevenue[key] || 0) + order.order_total_amount;
        }
    });

    const chartLabels = Object.keys(monthlyRevenue).sort().slice(-6); // Last 6 months
    const chartData = chartLabels.map(label => monthlyRevenue[label]);

    // Top Products Calculation
    const productSales = {};
    orderItems.forEach(item => productSales[item.product_id] = (productSales[item.product_id] || 0) + item.ordered_quantity);
    const topProducts = Object.entries(productSales)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5)
        .map(([id, qty]) => {
            const p = products.find(prod => prod.product_id === parseInt(id));
            return p ? { name: p.product_name, qty, price: p.selling_unit_price } : null;
        }).filter(Boolean);

    // Status Distribution
    const statusCount = { 'Placed': 0, 'Shipped': 0, 'Delivered': 0, 'Returned': 0 };
    orders.forEach(o => {
        if (statusCount[o.order_status] !== undefined) statusCount[o.order_status]++;
    });


    // --- CHART OPTIONS ---
    const lineOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                mode: 'index',
                intersect: false,
                backgroundColor: '#1e293b',
                titleColor: '#f8fafc',
                bodyColor: '#f8fafc',
                borderColor: '#334155',
                borderWidth: 1,
                padding: 10,
            }
        },
        scales: {
            x: { grid: { display: false }, ticks: { color: '#64748b' } },
            y: { grid: { color: '#f1f5f9' }, ticks: { color: '#64748b', callback: (value) => `₹${value / 1000}k` } }
        },
        interaction: { mode: 'nearest', axis: 'x', intersect: false }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>
                    <p className="text-gray-500 font-medium mt-1">Welcome back, here's what's happening today.</p>
                </div>
                <div className="flex bg-white rounded-lg shadow-sm border p-1">
                    <button className="px-4 py-1.5 text-sm font-medium rounded-md bg-gray-100 text-gray-700">Daily</button>
                    <button className="px-4 py-1.5 text-sm font-medium rounded-md text-gray-500 hover:text-gray-900">Weekly</button>
                    <button className="px-4 py-1.5 text-sm font-medium rounded-md text-gray-500 hover:text-gray-900">Monthly</button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPICard
                    title="Total Revenue"
                    value={`₹${totalRevenue.toLocaleString()}`}
                    change="+12.5%"
                    trend="up"
                    icon={DollarSign}
                    color="indigo"
                />
                <KPICard
                    title="Total Orders"
                    value={orders.length.toLocaleString()}
                    change="+8.2%"
                    trend="up"
                    icon={ShoppingBag}
                    color="blue"
                />
                <KPICard
                    title="Total Customers"
                    value={customers.length.toLocaleString()}
                    change="+2.4%"
                    trend="up"
                    icon={Users}
                    color="emerald"
                />
                <KPICard
                    title="Active Products"
                    value={products.length.toLocaleString()}
                    change="-1.5%"
                    trend="down"
                    icon={Package}
                    color="amber"
                />
            </div>

            {/* Main Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Chart */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-gray-800">Revenue Analytics</h3>
                        <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-400">
                            <ArrowUpRight size={20} />
                        </button>
                    </div>
                    <div className="h-80">
                        <Line
                            data={{
                                labels: chartLabels,
                                datasets: [{
                                    fill: true,
                                    label: 'Revenue',
                                    data: chartData,
                                    borderColor: '#4f46e5',
                                    backgroundColor: 'rgba(79, 70, 229, 0.05)',
                                    tension: 0.4,
                                    borderWidth: 2,
                                    pointRadius: 0,
                                    pointHoverRadius: 6,
                                }]
                            }}
                            options={lineOptions}
                        />
                    </div>
                </div>

                {/* Order Stats */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-6">Order Status</h3>
                    <div className="h-64 flex justify-center">
                        <Doughnut
                            data={{
                                labels: Object.keys(statusCount),
                                datasets: [{
                                    data: Object.values(statusCount),
                                    backgroundColor: ['#6366f1', '#3b82f6', '#10b981', '#f59e0b'],
                                    borderWidth: 0,
                                    hoverOffset: 4
                                }]
                            }}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: {
                                    legend: { position: 'bottom', labels: { usePointStyle: true, padding: 20 } }
                                },
                                cutout: '75%'
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* Second Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Top Products */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Top Selling Products</h3>
                    <div className="space-y-4">
                        {topProducts.map((product, index) => (
                            <div key={index} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                                <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                                    <img
                                        src={`https://source.unsplash.com/random/100x100?product&sig=${index}`}
                                        alt="Product"
                                        className="w-full h-full object-cover rounded-lg"
                                        onError={(e) => { e.target.style.display = 'none' }}
                                    />
                                    {/* Fallback if image fails */}
                                    <Package className="text-gray-400 absolute opacity-0" size={20} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="text-sm font-semibold text-gray-800 truncate">{product.name}</h4>
                                    <p className="text-xs text-gray-500">₹{product.price} • {product.qty} sold</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-sm font-bold text-gray-800">₹{(product.price * product.qty).toLocaleString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Activity / Placeholder */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Notifications</h3>
                    <div className="space-y-0 relative border-l-2 border-dashed border-gray-200 ml-3">
                        {[1, 2, 3, 4].map((_, i) => (
                            <div key={i} className="mb-6 ml-6 relative">
                                <span className="flex items-center justify-center w-6 h-6 bg-blue-100 text-blue-600 rounded-full border-2 border-white absolute -left-[37px] top-0 ring-4 ring-gray-50">
                                    <BellIcon i={i} />
                                </span>
                                <div>
                                    <h4 className="text-sm font-semibold text-gray-800">New Order Placed</h4>
                                    <p className="text-xs text-gray-500 mt-1">Order #245{i} received from John Doe.</p>
                                    <span className="text-xs text-gray-400 mt-2 block">{i * 15 + 5} mins ago</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

// Helper Components
const KPICard = ({ title, value, change, trend, icon: Icon, color }) => {
    const colors = {
        indigo: 'bg-indigo-50 text-indigo-600',
        blue: 'bg-blue-50 text-blue-600',
        emerald: 'bg-emerald-50 text-emerald-600',
        amber: 'bg-amber-50 text-amber-600',
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-sm font-medium text-gray-500">{title}</p>
                    <h3 className="text-2xl font-bold text-gray-900 mt-2">{value}</h3>
                </div>
                <div className={`p-3 rounded-lg ${colors[color]}`}>
                    <Icon size={24} />
                </div>
            </div>
            <div className="mt-4 flex items-center">
                <span className={`flex items-center text-xs font-semibold px-2 py-0.5 rounded-full ${trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {trend === 'up' ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
                    {change}
                </span>
                <span className="text-xs text-gray-400 ml-2">vs last month</span>
            </div>
        </div>
    );
};

const BellIcon = ({ i }) => {
    if (i % 2 === 0) return <ShoppingBag size={12} />;
    return <Users size={12} />;
};

export default DashboardOverview;
