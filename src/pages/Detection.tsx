import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Upload, FileText, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import gaitAnalysis from "@/assets/gait-analysis.jpg";
import wearableSensors from "@/assets/wearable-sensors.jpg";

interface PatientData {
  patient_id?: string | number;
  risk_score?: number;
  risk_category?: string;
  status?: string;
  prediction?: string;
  age?: string;
  nsaa_score?: string;
  walking_velocity?: string;
  cadence?: string;
  step_length?: string;
  stride_variability?: string;
}

const Detection = () => {
  const [csvData, setCsvData] = useState<PatientData[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploaded, setIsUploaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const getStatusInfo = (result: string) => {
    const safeResult = (result || "").toLowerCase();
    switch (safeResult) {
      case 'high':
      case 'critical':
        return { 
          color: 'destructive', 
          icon: AlertTriangle, 
          text: 'High Risk - Immediate Attention Required' 
        };
      case 'medium':
      case 'monitoring':
        return { 
          color: 'warning', 
          icon: Clock, 
          text: 'Medium Risk - Regular Follow-up Needed' 
        };
      case 'low':
      case 'routine':
      default:
        return { 
          color: 'success', 
          icon: CheckCircle, 
          text: 'Low Risk - Standard Monitoring' 
        };
    }
  };

  const handleFileUpload = useCallback(async (file: File) => {
    if (!file.name.endsWith('.csv')) {
      toast({
        title: "Invalid file type",
        description: "Please upload a CSV file.",
        variant: "destructive",
      });
      return;
    }

    try {
      setLoading(true);
      
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("http://localhost:8000/predict_csv", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }

      const transformedData = data.results.map((result: any) => ({
        patient_id: result.patient_id,
        risk_score: parseFloat(result.risk_score) || 0,
        risk_category: result.risk_category,
        status: result.status,
        prediction: result.status,
        age: result.age || "",
        nsaa_score: result.nsaa_score || "",
        walking_velocity: result.walking_velocity || "",
        cadence: result.cadence || "",
        step_length: result.step_length || "",
        stride_variability: result.stride_variability || "",
      }));

      setCsvData(transformedData);
      setIsUploaded(true);
      toast({
        title: "Predictions ready!",
        description: `Processed ${transformedData.length} patient records with ML predictions.`,
      });
    } catch (error: any) {
      console.error("Upload error:", error);
      toast({
        title: "Upload failed",
        description: error.message || "Failed to get predictions from backend",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  }, [handleFileUpload]);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  }, [handleFileUpload]);

  return (
    <div className="container py-8 relative">
      <div className="absolute inset-0 opacity-10">
        <img 
          src={gaitAnalysis} 
          alt="Gait Analysis Background" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="mx-auto max-w-6xl relative z-10">
        <div className="mb-8 text-center animate-fade-in-up">
          <h1 className="mb-4 text-3xl font-bold animate-pulse-glow">DMD Gait Data Detection Tool</h1>
          <p className="text-lg text-muted-foreground">
            Upload CSV files containing patient gait analysis data to get ML-powered risk predictions.
          </p>
        </div>
        
        <div className="mb-8 grid gap-6 md:grid-cols-2">
          <Card className="hover-lift animate-slide-in-left">
            <CardHeader>
              <CardTitle>Gait Analysis Technology</CardTitle>
            </CardHeader>
            <CardContent>
              <img 
                src={gaitAnalysis} 
                alt="Gait Analysis" 
                className="w-full h-32 object-cover rounded-lg mb-4"
              />
              <p className="text-sm text-muted-foreground">
                Advanced motion tracking and biomechanical analysis for precise gait pattern detection.
              </p>
            </CardContent>
          </Card>
          
          <Card className="hover-lift animate-slide-in-right">
            <CardHeader>
              <CardTitle>Sensor Integration</CardTitle>
            </CardHeader>
            <CardContent>
              <img 
                src={wearableSensors} 
                alt="Wearable Sensors" 
                className="w-full h-32 object-cover rounded-lg mb-4"
              />
              <p className="text-sm text-muted-foreground">
                Wearable sensors collect real-time data for comprehensive movement analysis.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-8 hover-lift animate-fade-in-up" style={{animationDelay: '0.3s'}}>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Upload className="h-5 w-5 animate-bounce-subtle" />
              <span>Upload Gait Data</span>
            </CardTitle>
            <CardDescription>
              Drag and drop your CSV file here, or click to browse and select a file.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div
              className={`relative rounded-lg border-2 border-dashed transition-colors ${
                isDragOver
                  ? 'border-primary bg-primary/5'
                  : 'border-muted-foreground/25 hover:border-primary/50'
              } p-8 text-center`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <p className="mb-2 text-sm font-medium">
                {isDragOver ? 'Drop your CSV file here' : 'Drag & drop your CSV file here'}
              </p>
              <p className="mb-4 text-sm text-muted-foreground">
                Files should contain: patient_id, age, nsaa_score, walking_velocity, cadence, step_length, stride_variability
              </p>
              <input
                type="file"
                accept=".csv"
                onChange={handleFileSelect}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
              <Button variant="outline" disabled={loading}>
                {loading ? "Processing..." : "Browse Files"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {isUploaded && csvData.length > 0 && (
          <>
            <div className="mb-8 grid gap-4 md:grid-cols-3">
              {['low', 'medium', 'high'].map((status, index) => {
                const count = csvData.filter(
                  (patient) => (patient.status || patient.prediction || "").toLowerCase() === status
                ).length;
                const statusInfo = getStatusInfo(status);
                const Icon = statusInfo.icon;

                return (
                  <Card 
                    key={status}
                    className="hover-lift animate-fade-in-up"
                    style={{animationDelay: `${index * 0.1}s`}}
                  >
                    <CardContent className="flex items-center space-x-4 p-6">
                      <div className={`rounded-full p-3 animate-pulse-glow ${
                        status === 'high' ? 'bg-destructive/10' :
                        status === 'medium' ? 'bg-warning/10' : 'bg-success/10'
                      }`}>
                        <Icon className={`h-6 w-6 animate-bounce-subtle ${
                          status === 'high' ? 'text-destructive' :
                          status === 'medium' ? 'text-warning' : 'text-success'
                        }`} />
                      </div>
                      <div>
                        <p className="text-2xl font-bold animate-pulse">{count}</p>
                        <p className="text-sm capitalize text-muted-foreground">
                          {status} Risk
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <Card className="hover-lift animate-fade-in-up" style={{animationDelay: '0.4s'}}>
              <CardHeader>
                <CardTitle className="animate-pulse-glow">ML Predictions</CardTitle>
                <CardDescription>
                  Risk predictions for {csvData.length} patients
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px] w-full">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Patient ID</TableHead>
                        <TableHead>Risk Score</TableHead>
                        <TableHead>Risk Category</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {csvData.map((patient, index) => {
                        const statusInfo = getStatusInfo(patient.status || patient.prediction || "");
                        return (
                          <TableRow key={index}>
                            <TableCell className="font-medium">
                              Patient {patient.patient_id}
                            </TableCell>
                            <TableCell>
                              {patient.risk_score?.toFixed(3) || "N/A"}
                            </TableCell>
                            <TableCell>
                              {patient.risk_category || "Unknown"}
                            </TableCell>
                            <TableCell>
                              <Badge 
                                variant={
                                  statusInfo.color === 'success' ? 'default' :
                                  statusInfo.color === 'warning' ? 'secondary' : 'destructive'
                                }
                                className="capitalize"
                              >
                                {patient.status || patient.prediction || "Unknown"}
                              </Badge>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </ScrollArea>
              </CardContent>
            </Card>
          </>
        )}

        {isUploaded && csvData.length === 0 && (
          <Card>
            <CardContent className="py-8 text-center">
              <AlertTriangle className="mx-auto mb-4 h-12 w-12 text-warning" />
              <h3 className="mb-2 text-lg font-semibold">No Predictions Found</h3>
              <p className="text-muted-foreground">
                The uploaded file couldn't be processed or no predictions were returned.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Detection;