import { Link } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Activity, UserPlus, Clock, Bed, LayoutDashboard, Brain, TrendingUp, Shield } from 'lucide-react';

export function Home() {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Prioritization',
      description: 'Intelligent queue management based on severity levels and real-time patient data',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: TrendingUp,
      title: 'Predictive Wait Times',
      description: 'Machine learning algorithms predict accurate waiting times based on queue length and doctor availability',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Shield,
      title: 'Smart Bed Allocation',
      description: 'Automated bed management system with real-time ICU and general ward availability tracking',
      color: 'from-green-500 to-green-600'
    }
  ];
  
  const quickActions = [
    {
      to: '/register',
      icon: UserPlus,
      label: 'Register Patient',
      description: 'Add new patient to queue',
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      to: '/queue',
      icon: Clock,
      label: 'View Queue',
      description: 'Monitor patient queue',
      color: 'bg-green-600 hover:bg-green-700'
    },
    {
      to: '/beds',
      icon: Bed,
      label: 'Bed Management',
      description: 'Allocate hospital beds',
      color: 'bg-purple-600 hover:bg-purple-700'
    },
    {
      to: '/dashboard',
      icon: LayoutDashboard,
      label: 'Admin Dashboard',
      description: 'View analytics & stats',
      color: 'bg-orange-600 hover:bg-orange-700'
    }
  ];
  
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
            <Activity className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">AcuityFlow AI</h1>
            <p className="text-blue-100">Smart Hospital Queue & Bed Allocation System</p>
          </div>
        </div>
        <p className="text-lg text-blue-50 max-w-3xl">
          Revolutionizing hospital operations with AI-powered patient queue management, 
          predictive wait time calculations, and intelligent bed allocation. Improve patient 
          care and optimize resource utilization with real-time insights.
        </p>
      </div>
      
      {/* Features */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Core Features</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="border-2 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-3`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      
      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <Link key={index} to={action.to}>
              <Card className="border-2 hover:shadow-lg transition-all hover:scale-105 cursor-pointer h-full">
                <CardContent className="p-6">
                  <div className={`${action.color} w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-colors`}>
                    <action.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-1">{action.label}</h3>
                  <p className="text-sm text-gray-600">{action.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
      
      {/* System Overview */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>How It Works</CardTitle>
          <CardDescription>AcuityFlow AI streamlines hospital operations in four simple steps</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 text-blue-700 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-xl">
                1
              </div>
              <h4 className="font-semibold mb-2">Patient Registration</h4>
              <p className="text-sm text-gray-600">Register patient with symptoms and severity level</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 text-green-700 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-xl">
                2
              </div>
              <h4 className="font-semibold mb-2">Smart Prioritization</h4>
              <p className="text-sm text-gray-600">AI assigns priority and calculates wait time</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 text-purple-700 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-xl">
                3
              </div>
              <h4 className="font-semibold mb-2">Queue Management</h4>
              <p className="text-sm text-gray-600">Real-time queue updates and patient tracking</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 text-orange-700 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-xl">
                4
              </div>
              <h4 className="font-semibold mb-2">Bed Allocation</h4>
              <p className="text-sm text-gray-600">Automatic bed assignment based on availability</p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Tech Stack */}
      <Card className="border-2 bg-gradient-to-br from-gray-50 to-blue-50">
        <CardHeader>
          <CardTitle>Technology Stack</CardTitle>
          <CardDescription>Built with modern technologies for reliability and performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-4 border">
              <h4 className="font-semibold text-sm mb-1">Frontend</h4>
              <p className="text-xs text-gray-600">React.js, TypeScript, Tailwind CSS</p>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <h4 className="font-semibold text-sm mb-1">Routing</h4>
              <p className="text-xs text-gray-600">React Router v7</p>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <h4 className="font-semibold text-sm mb-1">Charts</h4>
              <p className="text-xs text-gray-600">Recharts for data visualization</p>
            </div>
            <div className="bg-white rounded-lg p-4 border">
              <h4 className="font-semibold text-sm mb-1">UI Components</h4>
              <p className="text-xs text-gray-600">Radix UI, Shadcn/ui</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
