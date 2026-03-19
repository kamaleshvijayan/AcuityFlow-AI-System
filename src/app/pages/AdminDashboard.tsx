import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getPatients, getBeds, getDoctors, subscribe, getQueueStats, getBedStats, resetAllData } from '../lib/data';
import { LayoutDashboard, Users, BedDouble, Activity, Clock, TrendingUp, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export function AdminDashboard() {
  const [patients, setPatients] = useState(getPatients());
  const [beds, setBeds] = useState(getBeds());
  const [doctors, setDoctors] = useState(getDoctors());
  const [lastUpdate, setLastUpdate] = useState(new Date());
  
  const loadData = () => {
    setPatients(getPatients());
    setBeds(getBeds());
    setDoctors(getDoctors());
    setLastUpdate(new Date());
  };
  
  useEffect(() => {
    const unsubscribe = subscribe(loadData);
    
    // Auto-refresh every 10 seconds
    const interval = setInterval(loadData, 10000);
    
    return () => {
      unsubscribe();
      clearInterval(interval);
    };
  }, []);
  
  const queueStats = getQueueStats();
  const bedStats = getBedStats();
  
  // Chart data
  const queueByPriority = [
    { id: 'emergency', name: 'Emergency', value: queueStats.emergencyCount, color: '#DC2626' },
    { id: 'moderate', name: 'Moderate', value: queueStats.moderateCount, color: '#EAB308' },
    { id: 'normal', name: 'Normal', value: queueStats.normalCount, color: '#16A34A' }
  ];
  
  const patientStatusData = [
    { 
      id: 'waiting',
      name: 'Waiting', 
      count: patients.filter(p => p.status === 'Waiting').length,
      color: '#3B82F6'
    },
    { 
      id: 'inprogress',
      name: 'In Progress', 
      count: patients.filter(p => p.status === 'In Progress').length,
      color: '#9333EA'
    },
    { 
      id: 'completed',
      name: 'Completed', 
      count: patients.filter(p => p.status === 'Completed').length,
      color: '#16A34A'
    }
  ];
  
  const bedOccupancyData = [
    { id: 'icu', name: 'ICU', occupied: beds.filter(b => b.type === 'ICU' && b.isOccupied).length, available: beds.filter(b => b.type === 'ICU' && !b.isOccupied).length },
    { id: 'general', name: 'General', occupied: beds.filter(b => b.type === 'General' && b.isOccupied).length, available: beds.filter(b => b.type === 'General' && !b.isOccupied).length }
  ];
  
  const doctorUtilization = doctors.map((doc, idx) => ({
    id: `doctor-${idx}`,
    name: doc.name.replace('Dr. ', ''),
    utilization: Math.round((doc.currentPatients / doc.maxCapacity) * 100),
    patients: doc.currentPatients,
    capacity: doc.maxCapacity
  }));
  
  const hourlyQueue = Array.from({ length: 12 }, (_, i) => {
    const hour = new Date().getHours() - 11 + i;
    const displayHour = hour >= 0 ? hour : hour + 24;
    return {
      time: `${displayHour}:00`,
      patients: Math.floor(Math.random() * 15) + 5,
      id: `hour-${i}` // Add unique ID
    };
  });
  
  const handleReset = () => {
    if (confirm('Reset all data to default sample data? This cannot be undone.')) {
      resetAllData();
      toast.success('Data reset successfully');
      loadData();
    }
  };
  
  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="bg-orange-100 p-2 rounded-lg">
              <LayoutDashboard className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Real-time analytics and system overview</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="text-sm text-gray-600 hidden sm:block">
              Last updated: {lastUpdate.toLocaleTimeString()}
            </div>
            <Button variant="outline" size="sm" onClick={loadData}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>
      </div>
      
      {/* Key Metrics */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600 font-medium">Total Patients</p>
                <p className="text-4xl font-bold text-blue-900">{patients.length}</p>
                <p className="text-xs text-blue-600 mt-1">{queueStats.totalPatients} in queue</p>
              </div>
              <div className="bg-blue-100 p-4 rounded-xl">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600 font-medium">Available Beds</p>
                <p className="text-4xl font-bold text-green-900">{bedStats.availableBeds}</p>
                <p className="text-xs text-green-600 mt-1">of {bedStats.totalBeds} total</p>
              </div>
              <div className="bg-green-100 p-4 rounded-xl">
                <BedDouble className="h-8 w-8 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-purple-600 font-medium">Avg Wait Time</p>
                <p className="text-4xl font-bold text-purple-900">{queueStats.averageWaitTime}m</p>
                <p className="text-xs text-purple-600 mt-1">estimated</p>
              </div>
              <div className="bg-purple-100 p-4 rounded-xl">
                <Clock className="h-8 w-8 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-2 border-orange-200 bg-gradient-to-br from-orange-50 to-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-orange-600 font-medium">Active Doctors</p>
                <p className="text-4xl font-bold text-orange-900">{doctors.filter(d => d.isAvailable).length}</p>
                <p className="text-xs text-orange-600 mt-1">of {doctors.length} total</p>
              </div>
              <div className="bg-orange-100 p-4 rounded-xl">
                <Activity className="h-8 w-8 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Queue by Priority */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Queue by Priority</CardTitle>
            <CardDescription>Current patient distribution by severity level</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={queueByPriority}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {queueByPriority.map((entry, index) => (
                    <Cell key={entry.id} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            
            <div className="grid grid-cols-3 gap-2 mt-4">
              {queueByPriority.map((item) => (
                <div key={item.id} className="text-center p-2 bg-gray-50 rounded">
                  <div className="w-4 h-4 rounded-full mx-auto mb-1" style={{ backgroundColor: item.color }}></div>
                  <p className="text-xs text-gray-600">{item.name}</p>
                  <p className="font-bold">{item.value}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        {/* Bed Occupancy */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Bed Occupancy</CardTitle>
            <CardDescription>ICU and General ward capacity utilization</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={bedOccupancyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="occupied" fill="#DC2626" name="Occupied" />
                <Bar dataKey="available" fill="#16A34A" name="Available" />
              </BarChart>
            </ResponsiveContainer>
            
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="bg-purple-50 p-3 rounded-lg border border-purple-200">
                <p className="text-sm text-purple-600 font-medium">ICU Occupancy</p>
                <p className="text-2xl font-bold text-purple-900">{bedStats.icuOccupancy}%</p>
              </div>
              <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-600 font-medium">General Occupancy</p>
                <p className="text-2xl font-bold text-blue-900">{bedStats.generalOccupancy}%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        {/* Doctor Utilization */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Doctor Utilization</CardTitle>
            <CardDescription>Current patient load per doctor</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={doctorUtilization} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" domain={[0, 100]} />
                <YAxis dataKey="name" type="category" width={100} />
                <Tooltip 
                  formatter={(value, name, props) => {
                    if (name === 'utilization') {
                      return [`${value}%`, 'Utilization'];
                    }
                    return [value, name];
                  }}
                  labelFormatter={(label) => {
                    const doc = doctorUtilization.find(d => d.name === label);
                    return `Dr. ${label} - ${doc?.patients}/${doc?.capacity} patients`;
                  }}
                />
                <Bar dataKey="utilization" fill="#8B5CF6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        {/* Hourly Queue Trend */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Queue Trend (Simulated)</CardTitle>
            <CardDescription>Patient queue over time (last 12 hours)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={hourlyQueue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="patients" stroke="#3B82F6" strokeWidth={2} name="Patients in Queue" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      
      {/* Patient Status Overview */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Patient Status Overview</CardTitle>
          <CardDescription>All patients grouped by current status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-3 gap-4">
            {patientStatusData.map((status) => (
              <div key={status.id} className="p-4 rounded-lg border-2" style={{ borderColor: status.color + '40', backgroundColor: status.color + '10' }}>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold" style={{ color: status.color }}>{status.name}</h3>
                  <Badge style={{ backgroundColor: status.color, color: 'white' }}>
                    {status.count}
                  </Badge>
                </div>
                <div className="space-y-1">
                  {patients
                    .filter(p => p.status === status.name)
                    .slice(0, 3)
                    .map(p => (
                      <div key={p.id} className="text-sm bg-white rounded p-2 border">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{p.name}</span>
                          <Badge className={
                            p.severity === 'Emergency' ? 'bg-red-100 text-red-700' :
                            p.severity === 'Moderate' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-green-100 text-green-700'
                          }>
                            {p.severity}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  {patients.filter(p => p.status === status.name).length > 3 && (
                    <p className="text-xs text-gray-500 text-center pt-1">
                      +{patients.filter(p => p.status === status.name).length - 3} more
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      {/* System Actions */}
      <Card className="border-2 mt-6">
        <CardHeader>
          <CardTitle>System Actions</CardTitle>
          <CardDescription>Administrative controls and data management</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={handleReset}
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Reset to Sample Data
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}