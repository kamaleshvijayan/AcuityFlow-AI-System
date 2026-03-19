import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { getBeds, getPatients, allocateBed, releaseBed, subscribe, getBedStats } from '../lib/data';
import { Bed, Patient } from '../lib/types';
import { BedDouble, Activity, CheckCircle2, XCircle, UserPlus, LogOut } from 'lucide-react';
import { toast } from 'sonner';

export function BedManagement() {
  const [beds, setBeds] = useState<Bed[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedBed, setSelectedBed] = useState<Bed | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<string>('');
  const [dialogOpen, setDialogOpen] = useState(false);
  
  const loadData = () => {
    setBeds(getBeds());
    setPatients(getPatients().filter(p => p.status === 'Waiting'));
  };
  
  useEffect(() => {
    loadData();
    const unsubscribe = subscribe(loadData);
    return unsubscribe;
  }, []);
  
  const stats = getBedStats();
  
  const icuBeds = beds.filter(b => b.type === 'ICU');
  const generalBeds = beds.filter(b => b.type === 'General');
  
  const handleAllocate = () => {
    if (!selectedBed || !selectedPatient) return;
    
    const patient = patients.find(p => p.id === selectedPatient);
    if (!patient) return;
    
    allocateBed(selectedBed.id, patient.id, patient.name);
    toast.success(`Bed ${selectedBed.bedNumber} allocated to ${patient.name}`);
    setDialogOpen(false);
    setSelectedBed(null);
    setSelectedPatient('');
  };
  
  const handleRelease = (bed: Bed) => {
    if (!bed.patientName) return;
    
    if (confirm(`Release bed ${bed.bedNumber} (${bed.patientName})?`)) {
      releaseBed(bed.id);
      toast.success(`Bed ${bed.bedNumber} released and available`);
    }
  };
  
  const formatAdmittedTime = (date?: Date) => {
    if (!date) return '-';
    const now = Date.now();
    const admitted = new Date(date).getTime();
    const hours = Math.floor((now - admitted) / 3600000);
    const minutes = Math.floor((now - admitted) / 60000) % 60;
    
    if (hours > 0) return `${hours}h ${minutes}m ago`;
    return `${minutes}m ago`;
  };
  
  const BedCard = ({ bed }: { bed: Bed }) => (
    <Card 
      className={`border-2 transition-all ${
        bed.isOccupied 
          ? 'border-red-200 bg-red-50' 
          : 'border-green-200 bg-green-50 hover:shadow-md cursor-pointer'
      }`}
      onClick={() => {
        if (!bed.isOccupied) {
          setSelectedBed(bed);
          setDialogOpen(true);
        }
      }}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-lg ${bed.isOccupied ? 'bg-red-200' : 'bg-green-200'}`}>
              <BedDouble className={`h-5 w-5 ${bed.isOccupied ? 'text-red-700' : 'text-green-700'}`} />
            </div>
            <div>
              <h3 className="font-bold text-lg">{bed.bedNumber}</h3>
              <p className="text-xs text-gray-600">{bed.type} Ward</p>
            </div>
          </div>
          
          <Badge className={bed.isOccupied ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}>
            {bed.isOccupied ? (
              <>
                <XCircle className="h-3 w-3 mr-1" />
                Occupied
              </>
            ) : (
              <>
                <CheckCircle2 className="h-3 w-3 mr-1" />
                Available
              </>
            )}
          </Badge>
        </div>
        
        {bed.isOccupied ? (
          <div className="space-y-2">
            <div className="bg-white rounded p-2 border border-red-200">
              <p className="text-xs text-gray-600">Patient</p>
              <p className="font-medium">{bed.patientName}</p>
            </div>
            <div className="bg-white rounded p-2 border border-red-200">
              <p className="text-xs text-gray-600">Admitted</p>
              <p className="text-sm font-medium">{formatAdmittedTime(bed.admittedAt)}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full text-blue-600 hover:text-blue-700 hover:bg-blue-50"
              onClick={(e) => {
                e.stopPropagation();
                handleRelease(bed);
              }}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Release Bed
            </Button>
          </div>
        ) : (
          <div className="text-center py-4">
            <UserPlus className="h-8 w-8 text-green-600 mx-auto mb-2" />
            <p className="text-sm text-gray-600">Click to allocate</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
  
  return (
    <div>
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-purple-100 p-2 rounded-lg">
            <BedDouble className="h-6 w-6 text-purple-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Bed Management</h1>
            <p className="text-gray-600">Monitor and allocate hospital beds</p>
          </div>
        </div>
      </div>
      
      {/* Statistics */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-sm text-gray-600">Total Beds</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalBeds}</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-sm text-gray-600">Available</p>
              <p className="text-3xl font-bold text-green-600">{stats.availableBeds}</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-sm text-gray-600">Occupied</p>
              <p className="text-3xl font-bold text-red-600">{stats.occupiedBeds}</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-sm text-gray-600">ICU Occupancy</p>
              <p className="text-3xl font-bold text-purple-600">{stats.icuOccupancy}%</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-sm text-gray-600">General Occupancy</p>
              <p className="text-3xl font-bold text-blue-600">{stats.generalOccupancy}%</p>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Bed Displays */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Bed Status</CardTitle>
          <CardDescription>Real-time bed availability and allocation</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="all">
                All Beds ({stats.totalBeds})
              </TabsTrigger>
              <TabsTrigger value="icu">
                ICU ({stats.icuBeds})
              </TabsTrigger>
              <TabsTrigger value="general">
                General ({stats.generalBeds})
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="mt-6">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Activity className="h-5 w-5 text-purple-600" />
                    ICU Beds
                  </h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                    {icuBeds.map(bed => <BedCard key={bed.id} bed={bed} />)}
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <BedDouble className="h-5 w-5 text-blue-600" />
                    General Beds
                  </h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                    {generalBeds.map(bed => <BedCard key={bed.id} bed={bed} />)}
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="icu" className="mt-6">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {icuBeds.map(bed => <BedCard key={bed.id} bed={bed} />)}
              </div>
            </TabsContent>
            
            <TabsContent value="general" className="mt-6">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {generalBeds.map(bed => <BedCard key={bed.id} bed={bed} />)}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      
      {/* Allocation Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Allocate Bed {selectedBed?.bedNumber}</DialogTitle>
            <DialogDescription>
              Select a patient to allocate this {selectedBed?.type} bed
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Select Patient</label>
              <Select value={selectedPatient} onValueChange={setSelectedPatient}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a patient from queue" />
                </SelectTrigger>
                <SelectContent>
                  {patients.length === 0 ? (
                    <div className="p-2 text-sm text-gray-500">No patients in queue</div>
                  ) : (
                    patients.map(patient => (
                      <SelectItem key={patient.id} value={patient.id}>
                        <div className="flex items-center gap-2">
                          <Badge className={
                            patient.severity === 'Emergency' ? 'bg-red-100 text-red-700' :
                            patient.severity === 'Moderate' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-green-100 text-green-700'
                          }>
                            {patient.severity}
                          </Badge>
                          <span>{patient.name} - {patient.age}y - {patient.symptoms.substring(0, 30)}...</span>
                        </div>
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex gap-2">
              <Button
                onClick={handleAllocate}
                disabled={!selectedPatient}
                className="flex-1 bg-blue-600 hover:bg-blue-700"
              >
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Allocate Bed
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setDialogOpen(false);
                  setSelectedBed(null);
                  setSelectedPatient('');
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
