import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { getPatients, updatePatient, deletePatient, subscribe, getQueueStats } from '../lib/data';
import { Patient } from '../lib/types';
import { Clock, Users, AlertCircle, CheckCircle2, Trash2, Timer, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';

export function QueueDisplay() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [filter, setFilter] = useState<'all' | 'Emergency' | 'Moderate' | 'Normal'>('all');
  const [autoRefresh, setAutoRefresh] = useState(true);
  
  const loadPatients = () => {
    const allPatients = getPatients();
    setPatients(allPatients);
  };
  
  useEffect(() => {
    loadPatients();
    const unsubscribe = subscribe(loadPatients);
    return unsubscribe;
  }, []);
  
  useEffect(() => {
    if (!autoRefresh) return;
    
    const interval = setInterval(() => {
      loadPatients();
    }, 5000); // Refresh every 5 seconds
    
    return () => clearInterval(interval);
  }, [autoRefresh]);
  
  const stats = getQueueStats();
  
  const filteredPatients = patients
    .filter(p => p.status === 'Waiting')
    .filter(p => filter === 'all' || p.severity === filter)
    .sort((a, b) => {
      const severityOrder = { 'Emergency': 0, 'Moderate': 1, 'Normal': 2 };
      if (severityOrder[a.severity] !== severityOrder[b.severity]) {
        return severityOrder[a.severity] - severityOrder[b.severity];
      }
      return a.registeredAt.getTime() - b.registeredAt.getTime();
    });
  
  const handleStatusChange = (patientId: string, newStatus: Patient['status']) => {
    updatePatient(patientId, { status: newStatus });
    toast.success('Patient status updated');
  };
  
  const handleDelete = (patientId: string, patientName: string) => {
    if (confirm(`Remove ${patientName} from the queue?`)) {
      deletePatient(patientId);
      toast.success(`${patientName} removed from queue`);
    }
  };
  
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Emergency': return 'bg-red-100 text-red-700 border-red-300';
      case 'Moderate': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'Normal': return 'bg-green-100 text-green-700 border-green-300';
      default: return 'bg-gray-100 text-gray-700';
    }
  };
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Waiting': return 'bg-blue-100 text-blue-700';
      case 'In Progress': return 'bg-purple-100 text-purple-700';
      case 'Completed': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };
  
  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };
  
  const getWaitingTime = (registeredAt: Date) => {
    const minutes = Math.floor((Date.now() - new Date(registeredAt).getTime()) / 60000);
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  };
  
  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-2 rounded-lg">
              <Clock className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Patient Queue</h1>
              <p className="text-gray-600">Real-time patient queue monitoring</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant={autoRefresh ? 'default' : 'outline'}
              size="sm"
              onClick={() => setAutoRefresh(!autoRefresh)}
              className={autoRefresh ? 'bg-green-600 hover:bg-green-700' : ''}
            >
              <Timer className="h-4 w-4 mr-2" />
              {autoRefresh ? 'Auto-refresh ON' : 'Auto-refresh OFF'}
            </Button>
          </div>
        </div>
      </div>
      
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total in Queue</p>
                <p className="text-2xl font-bold text-gray-900">{stats.totalPatients}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Emergency</p>
                <p className="text-2xl font-bold text-red-600">{stats.emergencyCount}</p>
              </div>
              <div className="bg-red-100 p-3 rounded-lg">
                <AlertCircle className="h-5 w-5 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Moderate</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.moderateCount}</p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg">
                <TrendingUp className="h-5 w-5 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg. Wait Time</p>
                <p className="text-2xl font-bold text-gray-900">{stats.averageWaitTime}m</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <Clock className="h-5 w-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Card className="border-2">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <CardTitle>Active Queue</CardTitle>
              <CardDescription>Patients waiting to be seen, sorted by priority</CardDescription>
            </div>
            
            <Select value={filter} onValueChange={(v) => setFilter(v as any)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Patients</SelectItem>
                <SelectItem value="Emergency">Emergency Only</SelectItem>
                <SelectItem value="Moderate">Moderate Only</SelectItem>
                <SelectItem value="Normal">Normal Only</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          {filteredPatients.length === 0 ? (
            <div className="text-center py-12">
              <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-3" />
              <h3 className="font-semibold text-lg mb-1">No patients in queue</h3>
              <p className="text-gray-600 text-sm">
                {filter === 'all' 
                  ? 'The queue is currently empty' 
                  : `No ${filter.toLowerCase()} priority patients waiting`}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">Pos.</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Age</TableHead>
                    <TableHead>Symptoms</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Registered</TableHead>
                    <TableHead>Waiting</TableHead>
                    <TableHead>Est. Wait</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPatients.map((patient) => (
                    <TableRow key={patient.id}>
                      <TableCell className="font-bold text-center">
                        {patient.queuePosition}
                      </TableCell>
                      <TableCell className="font-medium">{patient.name}</TableCell>
                      <TableCell>{patient.age}</TableCell>
                      <TableCell className="max-w-xs truncate">{patient.symptoms}</TableCell>
                      <TableCell>
                        <Badge className={getSeverityColor(patient.severity)}>
                          {patient.severity}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {formatTime(patient.registeredAt)}
                      </TableCell>
                      <TableCell className="text-sm">
                        {getWaitingTime(patient.registeredAt)}
                      </TableCell>
                      <TableCell className="font-medium text-blue-600">
                        {patient.estimatedWaitTime}m
                      </TableCell>
                      <TableCell>
                        <Select
                          value={patient.status}
                          onValueChange={(value) => handleStatusChange(patient.id, value as Patient['status'])}
                        >
                          <SelectTrigger className="w-[130px]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Waiting">Waiting</SelectItem>
                            <SelectItem value="In Progress">In Progress</SelectItem>
                            <SelectItem value="Completed">Completed</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(patient.id, patient.name)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
