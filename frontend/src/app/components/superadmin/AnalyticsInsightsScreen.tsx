import { useState, useEffect } from 'react';
import { ArrowLeft, TrendingUp, TrendingDown, Activity, Clock, AlertTriangle, CheckCircle, BarChart3, PieChart as PieChartIcon } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, LineChart, Line, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import {
  getAllComplaints,
  getComplaintsByDepartment,
  getComplaintsByStatus,
  getComplaintsByCategory,
  getAverageResolutionTime,
  getReopenRate,
  getSLACompliance,
  getOverdueComplaints,
  getAverageFeedbackRating
} from '@/utils/mockDataManager';

interface AnalyticsInsightsScreenProps {
  onBack: () => void;
}

export function AnalyticsInsightsScreen({ onBack }: AnalyticsInsightsScreenProps) {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | 'all'>('30d');
  const [activeTab, setActiveTab] = useState<'overview' | 'departments' | 'trends' | 'performance'>('overview');

  const complaints = getAllComplaints();

  // Calculate key metrics
  const totalComplaints = complaints.length;
  const resolvedComplaints = complaints.filter(c => c.status === 'resolved').length;
  const pendingComplaints = complaints.filter(c => c.status !== 'resolved' && c.status !== 'rejected').length;
  const overdueComplaints = getOverdueComplaints().length;
  const resolutionRate = totalComplaints > 0 ? (resolvedComplaints / totalComplaints * 100).toFixed(1) : '0';
  const avgResolutionTime = getAverageResolutionTime().toFixed(1);
  const slaCompliance = getSLACompliance().toFixed(1);
  const reopenRate = getReopenRate().toFixed(1);
  const avgRating = getAverageFeedbackRating().toFixed(1);

  // Prepare chart data
  const departmentData = Object.entries(getComplaintsByDepartment()).map(([name, value]) => ({
    name,
    complaints: value
  }));

  const statusData = Object.entries(getComplaintsByStatus()).map(([name, value]) => ({
    name: name.replace('-', ' '),
    value
  }));

  const categoryData = Object.entries(getComplaintsByCategory())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([name, value]) => ({
      name,
      complaints: value
    }));

  // Trend data (last 7 days)
  const trendData = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const dateStr = date.toISOString().split('T')[0];
    
    const dayComplaints = complaints.filter(c => 
      c.submittedAt.split('T')[0] === dateStr
    );

    return {
      date: date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
      submitted: dayComplaints.length,
      resolved: dayComplaints.filter(c => c.status === 'resolved').length
    };
  });

  // Priority distribution
  const priorityData = [
    { name: 'Low', value: complaints.filter(c => c.priority === 'low').length },
    { name: 'Medium', value: complaints.filter(c => c.priority === 'medium').length },
    { name: 'High', value: complaints.filter(c => c.priority === 'high').length },
    { name: 'Urgent', value: complaints.filter(c => c.priority === 'urgent').length }
  ].filter(d => d.value > 0);

  // Department performance
  const deptPerformance = Object.entries(getComplaintsByDepartment()).map(([dept, total]) => {
    const deptComplaints = complaints.filter(c => c.department === dept);
    const resolved = deptComplaints.filter(c => c.status === 'resolved').length;
    const pending = deptComplaints.filter(c => c.status !== 'resolved' && c.status !== 'rejected').length;
    const avgTime = deptComplaints
      .filter(c => c.status === 'resolved' && c.resolvedAt)
      .reduce((sum, c) => {
        const days = (new Date(c.resolvedAt!).getTime() - new Date(c.submittedAt).getTime()) / (1000 * 60 * 60 * 24);
        return sum + days;
      }, 0) / Math.max(resolved, 1);

    return {
      department: dept,
      total,
      resolved,
      pending,
      resolutionRate: ((resolved / total) * 100).toFixed(1),
      avgResolutionTime: avgTime.toFixed(1)
    };
  });

  // Colors
  const COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-purple-600 to-purple-700 text-white p-6 sticky top-0 z-10 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <ArrowLeft size={24} />
            </button>
            <div className="flex-1">
              <h1 className="text-2xl mb-1">Analytics & Insights</h1>
              <p className="text-purple-100 text-sm">Comprehensive system performance metrics</p>
            </div>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as any)}
              className="px-4 py-2 bg-white/20 rounded-lg text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              <option value="7d" className="text-gray-900">Last 7 Days</option>
              <option value="30d" className="text-gray-900">Last 30 Days</option>
              <option value="90d" className="text-gray-900">Last 90 Days</option>
              <option value="all" className="text-gray-900">All Time</option>
            </select>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-xs text-purple-100 mb-1">Total Complaints</p>
              <p className="text-2xl">{totalComplaints}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-xs text-purple-100 mb-1">Resolution Rate</p>
              <p className="text-2xl">{resolutionRate}%</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-xs text-purple-100 mb-1">SLA Compliance</p>
              <p className="text-2xl">{slaCompliance}%</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <p className="text-xs text-purple-100 mb-1">Avg Resolution</p>
              <p className="text-2xl">{avgResolutionTime}d</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-[168px] z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-2 overflow-x-auto">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'overview'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('departments')}
              className={`px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'departments'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Departments
            </button>
            <button
              onClick={() => setActiveTab('trends')}
              className={`px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'trends'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Trends
            </button>
            <button
              onClick={() => setActiveTab('performance')}
              className={`px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${
                activeTab === 'performance'
                  ? 'border-purple-600 text-purple-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Performance
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Status Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <Activity size={24} className="text-blue-600" />
                  <TrendingUp size={16} className="text-green-600" />
                </div>
                <p className="text-2xl text-gray-900 mb-1">{pendingComplaints}</p>
                <p className="text-sm text-gray-600">Pending</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <CheckCircle size={24} className="text-green-600" />
                  <TrendingUp size={16} className="text-green-600" />
                </div>
                <p className="text-2xl text-gray-900 mb-1">{resolvedComplaints}</p>
                <p className="text-sm text-gray-600">Resolved</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <AlertTriangle size={24} className="text-orange-600" />
                  {overdueComplaints > 0 && <TrendingDown size={16} className="text-red-600" />}
                </div>
                <p className="text-2xl text-gray-900 mb-1">{overdueComplaints}</p>
                <p className="text-sm text-gray-600">Overdue</p>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
                <div className="flex items-center justify-between mb-3">
                  <Clock size={24} className="text-purple-600" />
                </div>
                <p className="text-2xl text-gray-900 mb-1">{reopenRate}%</p>
                <p className="text-sm text-gray-600">Reopen Rate</p>
              </div>
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Complaints by Status */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-lg mb-4 flex items-center gap-2">
                  <PieChartIcon size={20} className="text-purple-600" />
                  Complaints by Status
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {statusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Priority Distribution */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-lg mb-4 flex items-center gap-2">
                  <BarChart3 size={20} className="text-purple-600" />
                  Priority Distribution
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={priorityData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#8b5cf6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 gap-6">
              {/* Complaints by Department */}
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="text-lg mb-4 flex items-center gap-2">
                  <BarChart3 size={20} className="text-purple-600" />
                  Complaints by Department
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={departmentData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="complaints" fill="#2563eb" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'departments' && (
          <div className="space-y-6">
            {/* Top Categories */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg mb-4 flex items-center gap-2">
                <BarChart3 size={20} className="text-purple-600" />
                Top 10 Categories
              </h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={categoryData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={150} />
                  <Tooltip />
                  <Bar dataKey="complaints" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Department Performance Table */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg mb-4">Department Performance Metrics</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-700">Department</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Total</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Resolved</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Pending</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Resolution Rate</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-gray-700">Avg Time (days)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {deptPerformance.map((dept, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-sm text-gray-900">{dept.department}</td>
                        <td className="py-3 px-4 text-sm text-gray-900 text-right">{dept.total}</td>
                        <td className="py-3 px-4 text-sm text-green-600 text-right">{dept.resolved}</td>
                        <td className="py-3 px-4 text-sm text-orange-600 text-right">{dept.pending}</td>
                        <td className="py-3 px-4 text-sm text-right">
                          <span className={`px-2 py-1 rounded text-xs ${
                            parseFloat(dept.resolutionRate) >= 80 ? 'bg-green-100 text-green-700' :
                            parseFloat(dept.resolutionRate) >= 60 ? 'bg-yellow-100 text-yellow-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {dept.resolutionRate}%
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-900 text-right">{dept.avgResolutionTime}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'trends' && (
          <div className="space-y-6">
            {/* 7-Day Trend */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="text-lg mb-4 flex items-center gap-2">
                <TrendingUp size={20} className="text-purple-600" />
                Last 7 Days Trend
              </h3>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="submitted" stroke="#2563eb" strokeWidth={2} name="Submitted" />
                  <Line type="monotone" dataKey="resolved" stroke="#10b981" strokeWidth={2} name="Resolved" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'performance' && (
          <div className="space-y-6">
            {/* Performance KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-gray-700">SLA Compliance</h3>
                  <CheckCircle size={20} className="text-green-600" />
                </div>
                <p className="text-3xl text-gray-900 mb-2">{slaCompliance}%</p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full" 
                    style={{ width: `${slaCompliance}%` }}
                  ></div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-gray-700">Avg Feedback Rating</h3>
                  <Activity size={20} className="text-yellow-600" />
                </div>
                <p className="text-3xl text-gray-900 mb-2">{avgRating}/5</p>
                <div className="flex gap-1">
                  {Array.from({ length: 5 }, (_, i) => (
                    <div
                      key={i}
                      className={`h-2 flex-1 rounded ${
                        i < Math.floor(parseFloat(avgRating)) ? 'bg-yellow-500' : 'bg-gray-200'
                      }`}
                    ></div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-gray-700">Reopen Rate</h3>
                  <AlertTriangle size={20} className="text-orange-600" />
                </div>
                <p className="text-3xl text-gray-900 mb-2">{reopenRate}%</p>
                <p className="text-sm text-gray-600">
                  {parseFloat(reopenRate) < 5 ? 'Excellent' : parseFloat(reopenRate) < 10 ? 'Good' : 'Needs Attention'}
                </p>
              </div>
            </div>

            {/* Overdue Complaints */}
            {overdueComplaints > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-6 border border-red-200">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle size={20} className="text-red-600" />
                  <h3 className="text-lg text-red-900">Overdue Complaints ({overdueComplaints})</h3>
                </div>
                <p className="text-sm text-red-700">
                  {overdueComplaints} complaint{overdueComplaints !== 1 ? 's have' : ' has'} exceeded the SLA deadline and require immediate attention.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
