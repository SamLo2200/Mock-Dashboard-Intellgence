import { useParams, useNavigate } from 'react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Separator } from '../components/ui/separator';
import { 
  ArrowLeft, 
  User, 
  MapPin, 
  Calendar, 
  AlertTriangle, 
  Phone,
  CheckCircle2,
  Clock,
  XCircle,
  Home,
  PhoneCall,
  Heart,
  Scale,
  Stethoscope,
  Shield
} from 'lucide-react';
import { mockCases } from '../data/mockData';

export default function CaseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const caseItem = mockCases.find(c => c.id === id);

  if (!caseItem) {
    return (
      <div className="p-8">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900">Case not found</h2>
          <Button onClick={() => navigate('/cases')} className="mt-4">
            Return to Cases
          </Button>
        </div>
      </div>
    );
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-orange-100 text-orange-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-blue-100 text-blue-800';
      case 'Closed': return 'bg-gray-100 text-gray-800';
      case 'Pending Review': return 'bg-purple-100 text-purple-800';
      case 'Under Investigation': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getFollowUpIcon = (type: string) => {
    switch (type) {
      case 'home_visit': return Home;
      case 'phone_call': return PhoneCall;
      case 'counseling': return Heart;
      case 'legal_aid': return Scale;
      case 'medical': return Stethoscope;
      case 'shelter': return Shield;
      default: return CheckCircle2;
    }
  };

  const getFollowUpLabel = (type: string) => {
    switch (type) {
      case 'home_visit': return 'Home Visit';
      case 'phone_call': return 'Phone Call';
      case 'counseling': return 'Counseling';
      case 'legal_aid': return 'Legal Aid';
      case 'medical': return 'Medical';
      case 'shelter': return 'Shelter';
      default: return type;
    }
  };

  const getFollowUpStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return CheckCircle2;
      case 'scheduled': return Clock;
      case 'cancelled': return XCircle;
      default: return Clock;
    }
  };

  const getFollowUpStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600';
      case 'scheduled': return 'text-blue-600';
      case 'cancelled': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-6">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/cases')}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Cases
        </Button>
        
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900 mb-2">{caseItem.victimName}</h1>
            <p className="text-gray-500">Case #{caseItem.caseNumber}</p>
          </div>
          <div className="flex gap-2">
            <Badge className={getSeverityColor(caseItem.severity)}>
              {caseItem.severity} Priority
            </Badge>
            <Badge className={getStatusColor(caseItem.status)}>
              {caseItem.status}
            </Badge>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Case Information */}
          <Card>
            <CardHeader>
              <CardTitle>Case Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Incident Type</p>
                  <p className="font-medium">{caseItem.incidentType}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Assigned Worker</p>
                  <p className="font-medium">{caseItem.assignedWorker}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Report Date</p>
                  <p className="font-medium">
                    {new Date(caseItem.reportDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Last Follow-up</p>
                  <p className="font-medium">
                    {new Date(caseItem.lastFollowUp).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Victim Details */}
          <Card>
            <CardHeader>
              <CardTitle>Victim Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Age & Gender</p>
                    <p className="font-medium">{caseItem.age} years old, {caseItem.gender}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">District</p>
                    <p className="font-medium">{caseItem.district}</p>
                  </div>
                </div>
              </div>
              {caseItem.emergencyContact && (
                <div className="flex items-center gap-2 pt-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Emergency Contact</p>
                    <p className="font-medium">{caseItem.emergencyContact}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Background */}
          <Card>
            <CardHeader>
              <CardTitle>Background</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{caseItem.background}</p>
            </CardContent>
          </Card>

          {/* Current Situation */}
          <Card>
            <CardHeader>
              <CardTitle>Current Situation</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{caseItem.currentSituation}</p>
            </CardContent>
          </Card>

          {/* Safety Concerns */}
          {caseItem.safetyConcerns && (
            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-900">
                  <AlertTriangle className="w-5 h-5" />
                  Safety Concerns
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-red-800">{caseItem.safetyConcerns}</p>
              </CardContent>
            </Card>
          )}

          {/* Follow-up Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Follow-up Timeline</CardTitle>
              <CardDescription>Chronological record of all follow-up activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {caseItem.followUps
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .map((followUp, index) => {
                    const Icon = getFollowUpIcon(followUp.type);
                    const StatusIcon = getFollowUpStatusIcon(followUp.status);
                    const statusColor = getFollowUpStatusColor(followUp.status);
                    
                    return (
                      <div key={followUp.id} className="relative">
                        {index !== caseItem.followUps.length - 1 && (
                          <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-gray-200" />
                        )}
                        <div className="flex gap-4">
                          <div className="relative flex-shrink-0">
                            <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                              <Icon className="w-6 h-6 text-blue-600" />
                            </div>
                          </div>
                          <div className="flex-1 pb-8">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-medium text-gray-900">
                                {getFollowUpLabel(followUp.type)}
                              </h4>
                              <StatusIcon className={`w-4 h-4 ${statusColor}`} />
                              <span className={`text-sm capitalize ${statusColor}`}>
                                {followUp.status}
                              </span>
                            </div>
                            <p className="text-sm text-gray-500 mb-2">
                              {new Date(followUp.date).toLocaleDateString()} • {followUp.worker}
                            </p>
                            <p className="text-sm text-gray-700">{followUp.notes}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Services Provided */}
          <Card>
            <CardHeader>
              <CardTitle>Services Provided</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {caseItem.servicesProvided.map((service) => (
                  <div 
                    key={service}
                    className="flex items-center gap-2 p-2 bg-gray-50 rounded"
                  >
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span className="text-sm">{service}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Follow-up Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-500">Total Follow-ups</p>
                <p className="text-2xl font-semibold">{caseItem.followUps.length}</p>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-gray-500">Completed</p>
                <p className="text-2xl font-semibold text-green-600">
                  {caseItem.followUps.filter(f => f.status === 'completed').length}
                </p>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-gray-500">Scheduled</p>
                <p className="text-2xl font-semibold text-blue-600">
                  {caseItem.followUps.filter(f => f.status === 'scheduled').length}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
