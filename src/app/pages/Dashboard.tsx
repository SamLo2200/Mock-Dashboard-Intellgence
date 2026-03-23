import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, AlertCircle, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import { getStatusStats, getSeverityStats, getIncidentTypeStats, getDistrictStats, mockCases } from '../data/mockData';

export default function Dashboard() {
  const statusStats = getStatusStats();
  const severityStats = getSeverityStats();
  const incidentTypeStats = getIncidentTypeStats();
  const districtStats = getDistrictStats();

  const totalCases = mockCases.length;

  const statCards = [
    { 
      title: 'Total Cases', 
      value: totalCases, 
      icon: Users, 
      color: 'text-blue-600',
      bgColor: 'bg-blue-50' 
    },
    { 
      title: 'Active Cases', 
      value: statusStats.active, 
      icon: AlertCircle, 
      color: 'text-orange-600',
      bgColor: 'bg-orange-50' 
    },
    { 
      title: 'Closed Cases', 
      value: statusStats.closed, 
      icon: CheckCircle, 
      color: 'text-green-600',
      bgColor: 'bg-green-50' 
    },
    { 
      title: 'Under Review', 
      value: statusStats.pending + statusStats.investigating, 
      icon: Clock, 
      color: 'text-purple-600',
      bgColor: 'bg-purple-50' 
    },
  ];

  const severityData = [
    { name: 'High', value: severityStats.high, color: '#ef4444' },
    { name: 'Medium', value: severityStats.medium, color: '#f59e0b' },
    { name: 'Low', value: severityStats.low, color: '#10b981' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-500 mt-1">Family victim case management and progress tracking</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.title}</p>
                  <p className="text-3xl font-semibold mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.bgColor} ${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Incident Types */}
        <Card>
          <CardHeader>
            <CardTitle>Cases by Incident Type</CardTitle>
            <CardDescription>Distribution of cases across different incident categories</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={incidentTypeStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-15} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Severity Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Case Severity Distribution</CardTitle>
            <CardDescription>Breakdown of cases by severity level</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={severityData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {severityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* District Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Cases by District</CardTitle>
          <CardDescription>Geographic distribution of cases across Hong Kong</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={districtStats} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={120} />
              <Tooltip />
              <Bar dataKey="cases" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Key Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
              <TrendingUp className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <p className="font-medium text-blue-900">Active Case Management</p>
                <p className="text-sm text-blue-700 mt-1">
                  {statusStats.active} cases currently active requiring ongoing support and follow-up
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-orange-50 rounded-lg">
              <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
              <div>
                <p className="font-medium text-orange-900">High Priority Cases</p>
                <p className="text-sm text-orange-700 mt-1">
                  {severityStats.high} high-severity cases require immediate attention and enhanced safety measures
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <p className="font-medium text-green-900">Successful Closures</p>
                <p className="text-sm text-green-700 mt-1">
                  {statusStats.closed} cases successfully closed with positive outcomes achieved
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
