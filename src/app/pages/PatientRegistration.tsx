import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Alert, AlertDescription } from '../components/ui/alert';
import { addPatient } from '../lib/data';
import { SeverityLevel } from '../lib/types';
import { UserPlus, AlertCircle, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export function PatientRegistration() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    symptoms: '',
    severity: '' as SeverityLevel | ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Patient name is required';
    }
    
    if (!formData.age || parseInt(formData.age) < 0 || parseInt(formData.age) > 150) {
      newErrors.age = 'Please enter a valid age (0-150)';
    }
    
    if (!formData.symptoms.trim()) {
      newErrors.symptoms = 'Symptoms description is required';
    }
    
    if (!formData.severity) {
      newErrors.severity = 'Severity level must be selected';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate processing delay
    setTimeout(() => {
      const patient = addPatient({
        name: formData.name,
        age: parseInt(formData.age),
        symptoms: formData.symptoms,
        severity: formData.severity as SeverityLevel,
        status: 'Waiting'
      });
      
      setIsSubmitting(false);
      toast.success(`Patient ${patient.name} registered successfully!`, {
        description: `Queue position: ${patient.queuePosition}, Est. wait: ${patient.estimatedWaitTime} min`
      });
      
      // Reset form
      setFormData({ name: '', age: '', symptoms: '', severity: '' });
      
      // Navigate to queue after 1.5 seconds
      setTimeout(() => {
        navigate('/queue');
      }, 1500);
    }, 500);
  };
  
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Emergency': return 'bg-red-100 text-red-700 border-red-300';
      case 'Moderate': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'Normal': return 'bg-green-100 text-green-700 border-green-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };
  
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-blue-100 p-2 rounded-lg">
            <UserPlus className="h-6 w-6 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Patient Registration</h1>
        </div>
        <p className="text-gray-600">Register a new patient and add them to the queue</p>
      </div>
      
      <div className="grid gap-6">
        {/* Info Alert */}
        <Alert className="border-blue-200 bg-blue-50">
          <AlertCircle className="h-4 w-4 text-blue-600" />
          <AlertDescription className="text-blue-900">
            Patients are automatically prioritized based on severity level. Emergency cases are processed first.
          </AlertDescription>
        </Alert>
        
        {/* Registration Form */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Patient Information</CardTitle>
            <CardDescription>Enter patient details and severity assessment</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name">
                  Patient Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="name"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={errors.name ? 'border-red-500' : ''}
                />
                {errors.name && (
                  <p className="text-sm text-red-500">{errors.name}</p>
                )}
              </div>
              
              {/* Age */}
              <div className="space-y-2">
                <Label htmlFor="age">
                  Age <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="Enter age"
                  min="0"
                  max="150"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  className={errors.age ? 'border-red-500' : ''}
                />
                {errors.age && (
                  <p className="text-sm text-red-500">{errors.age}</p>
                )}
              </div>
              
              {/* Symptoms */}
              <div className="space-y-2">
                <Label htmlFor="symptoms">
                  Symptoms <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="symptoms"
                  placeholder="Describe symptoms and medical concerns"
                  rows={4}
                  value={formData.symptoms}
                  onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
                  className={errors.symptoms ? 'border-red-500' : ''}
                />
                {errors.symptoms && (
                  <p className="text-sm text-red-500">{errors.symptoms}</p>
                )}
              </div>
              
              {/* Severity Level */}
              <div className="space-y-2">
                <Label htmlFor="severity">
                  Severity Level <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={formData.severity}
                  onValueChange={(value) => setFormData({ ...formData, severity: value as SeverityLevel })}
                >
                  <SelectTrigger id="severity" className={errors.severity ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Select severity level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Emergency">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <span>Emergency - Critical condition</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="Moderate">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <span>Moderate - Needs attention soon</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="Normal">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <span>Normal - Routine checkup</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                {errors.severity && (
                  <p className="text-sm text-red-500">{errors.severity}</p>
                )}
                
                {formData.severity && (
                  <div className="flex items-center gap-2 mt-2">
                    <Badge className={getSeverityColor(formData.severity)}>
                      {formData.severity}
                    </Badge>
                    <span className="text-sm text-gray-600">
                      {formData.severity === 'Emergency' && 'Highest priority - Immediate attention'}
                      {formData.severity === 'Moderate' && 'Medium priority - Will be seen soon'}
                      {formData.severity === 'Normal' && 'Standard priority - Regular queue'}
                    </span>
                  </div>
                )}
              </div>
              
              {/* Submit Button */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                >
                  {isSubmitting ? (
                    <>Processing...</>
                  ) : (
                    <>
                      <CheckCircle2 className="h-4 w-4 mr-2" />
                      Register Patient
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setFormData({ name: '', age: '', symptoms: '', severity: '' })}
                  disabled={isSubmitting}
                >
                  Clear Form
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
        
        {/* Severity Guide */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle>Severity Level Guide</CardTitle>
            <CardDescription>Guidelines for assessing patient severity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="w-1 bg-red-500 rounded-full"></div>
                <div className="flex-1">
                  <div className="font-semibold text-red-900 mb-1">Emergency</div>
                  <p className="text-sm text-red-700">Life-threatening conditions: Chest pain, severe bleeding, difficulty breathing, loss of consciousness</p>
                </div>
              </div>
              
              <div className="flex gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="w-1 bg-yellow-500 rounded-full"></div>
                <div className="flex-1">
                  <div className="font-semibold text-yellow-900 mb-1">Moderate</div>
                  <p className="text-sm text-yellow-700">Urgent but stable: High fever, severe pain, persistent vomiting, injury requiring treatment</p>
                </div>
              </div>
              
              <div className="flex gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                <div className="w-1 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <div className="font-semibold text-green-900 mb-1">Normal</div>
                  <p className="text-sm text-green-700">Non-urgent: Minor illness, routine checkup, prescription refills, mild symptoms</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
