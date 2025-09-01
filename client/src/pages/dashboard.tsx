import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { authService } from "@/lib/auth";
import { healthAPI } from "@/lib/api";
import { HealthReport } from "@shared/schema";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import RiskBadge from "@/components/health/risk-badge";
import { Camera, Upload, Mic, Brain, UserCheck, Hand, Eye, Loader2 } from "lucide-react";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const user = authService.getUser();
  
  const [symptoms, setSymptoms] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [selectedType, setSelectedType] = useState<string>("eye");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  // Redirect if not authenticated
  useEffect(() => {
    if (!user) {
      setLocation("/auth");
    }
  }, [user, setLocation]);

  // Fetch user's health reports
  const { data: reports = [], isLoading: reportsLoading } = useQuery<HealthReport[]>({
    queryKey: ["/api/reports", user?.id],
    enabled: !!user,
  });

  const analysisMutation = useMutation({
    mutationFn: healthAPI.analyze,
    onSuccess: (data) => {
      toast({
        title: "Analysis Complete!",
        description: `Your ${selectedType} analysis has been completed successfully.`,
      });
      queryClient.invalidateQueries({ queryKey: ["/api/reports", user?.id] });
    },
    onError: (error: any) => {
      toast({
        title: "Analysis Failed",
        description: error.message || "Failed to process your health data",
        variant: "destructive",
      });
    },
  });

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      toast({
        title: "File uploaded",
        description: `${file.name} has been uploaded successfully.`,
      });
    }
  };

  const startAnalysis = () => {
    if (!user) return;
    
    const analysisData = {
      type: selectedType,
      data: {
        symptoms,
        fileName: uploadedFile?.name,
        fileSize: uploadedFile?.size,
      },
      userId: user.id,
    };

    analysisMutation.mutate(analysisData);
  };

  const simulateVoiceRecording = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      setSymptoms(prev => prev + " [Voice recording processed]");
      toast({
        title: "Voice recorded",
        description: "Your voice has been recorded and processed successfully.",
      });
    }, 3000);
  };

  if (!user) {
    return null; // Will redirect in useEffect
  }

  const diagnosticTypes = [
    { id: "eye", label: "Eye Screening", icon: Eye, color: "text-blue-600", bgColor: "bg-blue-100" },
    { id: "posture", label: "Posture Analysis", icon: UserCheck, color: "text-amber-600", bgColor: "bg-amber-100" },
    { id: "skin", label: "Skin Analysis", icon: Hand, color: "text-red-600", bgColor: "bg-red-100" },
    { id: "mental", label: "Mental Health", icon: Brain, color: "text-purple-600", bgColor: "bg-purple-100" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-16 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Health Diagnostic Dashboard
            </h1>
            <p className="text-xl text-muted-foreground">
              Upload your data and get instant AI-powered health insights
            </p>
          </motion.div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Upload Section */}
            <div className="lg:col-span-2 space-y-8">
              {/* Diagnostic Type Selection */}
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-card-foreground">
                  Select Diagnostic Type
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {diagnosticTypes.map((type) => {
                    const IconComponent = type.icon;
                    return (
                      <button
                        key={type.id}
                        onClick={() => setSelectedType(type.id)}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          selectedType === type.id
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/50'
                        }`}
                        data-testid={`button-select-${type.id}`}
                      >
                        <div className={`w-12 h-12 ${type.bgColor} rounded-lg flex items-center justify-center mx-auto mb-2`}>
                          <IconComponent className={`w-6 h-6 ${type.color}`} />
                        </div>
                        <div className="text-sm font-medium text-center">{type.label}</div>
                      </button>
                    );
                  })}
                </div>
              </Card>

              {/* Image/Camera Upload */}
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-card-foreground flex items-center">
                  <Camera className="w-5 h-5 mr-3 text-primary" />
                  Visual Analysis
                </h3>
                <div className="upload-zone rounded-xl p-8 text-center cursor-pointer">
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-lg font-medium text-card-foreground mb-2">Upload Image or Use Camera</p>
                  <p className="text-muted-foreground mb-4">Drag and drop files here, or click to select</p>
                  {uploadedFile && (
                    <p className="text-sm text-primary mb-4" data-testid="text-uploaded-file">
                      Uploaded: {uploadedFile.name}
                    </p>
                  )}
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button className="bg-primary text-white" data-testid="button-take-photo">
                      <Camera className="w-4 h-4 mr-2" />
                      Take Photo
                    </Button>
                    <label htmlFor="file-upload">
                      <Button variant="outline" className="cursor-pointer" data-testid="button-upload-file">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload File
                      </Button>
                    </label>
                    <input
                      id="file-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </div>
                </div>
              </Card>
              
              {/* Voice/Text Input */}
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-card-foreground flex items-center">
                  <Mic className="w-5 h-5 mr-3 text-secondary" />
                  Voice & Text Analysis
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="symptoms" className="block text-sm font-medium text-card-foreground mb-2">
                      Describe your symptoms or concerns
                    </Label>
                    <Textarea
                      id="symptoms"
                      value={symptoms}
                      onChange={(e) => setSymptoms(e.target.value)}
                      className="resize-none"
                      rows={4}
                      placeholder="Please describe any symptoms, pain, or health concerns you're experiencing..."
                      data-testid="textarea-symptoms"
                    />
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <Button 
                      className="bg-secondary text-white"
                      onClick={simulateVoiceRecording}
                      disabled={isRecording}
                      data-testid="button-record-voice"
                    >
                      {isRecording ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Recording...
                        </>
                      ) : (
                        <>
                          <Mic className="w-4 h-4 mr-2" />
                          Record Voice
                        </>
                      )}
                    </Button>
                    <div className="text-sm text-muted-foreground">
                      Or type your symptoms above
                    </div>
                  </div>
                </div>
              </Card>
              
              {/* Analysis Button */}
              <Button 
                className="w-full btn-primary text-white py-4 rounded-xl text-lg font-semibold"
                onClick={startAnalysis}
                disabled={analysisMutation.isPending || (!symptoms && !uploadedFile)}
                data-testid="button-start-analysis"
              >
                {analysisMutation.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Brain className="w-5 h-5 mr-3" />
                    Start AI Analysis
                  </>
                )}
              </Button>
            </div>
            
            {/* Results Panel */}
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-6 text-card-foreground">Latest Analysis Results</h3>
                
                {reportsLoading ? (
                  <div className="space-y-4">
                    <div className="h-20 bg-muted rounded-lg animate-pulse" />
                    <div className="h-20 bg-muted rounded-lg animate-pulse" />
                    <div className="h-20 bg-muted rounded-lg animate-pulse" />
                  </div>
                ) : reports.length > 0 ? (
                  <div className="space-y-4">
                    {reports.slice(0, 3).map((report) => (
                      <div key={report.id} className={`p-4 rounded-lg ${
                        report.riskLevel === 'low' ? 'health-card-low' :
                        report.riskLevel === 'medium' ? 'health-card-medium' :
                        'health-card-high'
                      }`}>
                        <div className="flex items-center justify-between mb-2">
                          <span className={`font-medium ${
                            report.riskLevel === 'low' ? 'text-green-700' :
                            report.riskLevel === 'medium' ? 'text-amber-700' :
                            'text-red-700'
                          }`}>
                            {report.title}
                          </span>
                          <RiskBadge level={report.riskLevel as "low" | "medium" | "high"} />
                        </div>
                        <p className={`text-sm mb-2 ${
                          report.riskLevel === 'low' ? 'text-green-600' :
                          report.riskLevel === 'medium' ? 'text-amber-600' :
                          'text-red-600'
                        }`}>
                          {report.description}
                        </p>
                        <div className={`text-xs ${
                          report.riskLevel === 'low' ? 'text-green-600' :
                          report.riskLevel === 'medium' ? 'text-amber-600' :
                          'text-red-600'
                        }`}>
                          <strong>Recommendation:</strong> {report.recommendations}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Brain className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No analysis results yet. Start your first health scan!</p>
                  </div>
                )}
                
                <Button className="w-full bg-primary text-white mt-4" data-testid="button-view-all-reports">
                  View All Reports
                </Button>
              </Card>
              
              {/* Health Score Overview */}
              <Card className="p-6">
                <h4 className="font-semibold text-card-foreground mb-4">Health Score Overview</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Overall Health</span>
                    <div className="flex items-center">
                      <Progress value={75} className="w-20 mr-3" />
                      <span className="text-sm font-medium" data-testid="text-overall-health">75%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Risk Factors</span>
                    <span className="text-sm font-medium text-amber-600" data-testid="text-risk-factors">
                      {reports.filter((r) => r.riskLevel !== 'low').length} identified
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Total Scans</span>
                    <span className="text-sm font-medium" data-testid="text-total-scans">{reports.length}</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
