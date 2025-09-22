import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Activity, 
  Heart, 
  Smartphone, 
  Microscope,
  CheckCircle,
  User,
  Target,
  ArrowRight
} from "lucide-react";
import medicalResearch from "@/assets/medical-research.jpg";
import wearableSensors from "@/assets/wearable-sensors.jpg";

const ModelInfo = () => {
  const inputDataTypes = [
    {
      icon: User,
      title: "Clinical Scoring Dataset",
      description: "NSAA, BMI, Age, Velocity, and other clinical assessments",
      metrics: ["Demographic (Age)", "Clinical Functional Score (NSAA)", "Anthropometric (BMI)", "Clinical Performance (Walking Velocity)"],
      details: [
        "age → demographic",
        "nsaa_score → clinical functional score", 
        "bmi → anthropometric",
        "walking_velocity → clinical performance"
      ]
    },
    {
      icon: Smartphone,
      title: "UC Davis Accelerometer Dataset",
      description: "Wearable sensor signals for real-world gait analysis",
      metrics: ["Accelerometer-derived Speed", "Accelerometer-derived Step Frequency", "Accelerometer-derived Step Length", "Gait Variability from Accelerometer"],
      details: [
        "acc_speed → accelerometer-derived speed",
        "acc_step_freq → accelerometer-derived step frequency",
        "acc_step_length → accelerometer-derived step length", 
        "stride_variability → gait variability from accelerometer"
      ]
    },
    {
      icon: Microscope,
      title: "KU Leuven Gait Dataset",
      description: "Biomechanical lab-based motion capture with kinetics and kinematics",
      metrics: ["Kinematics (Angles/Positions)", "Kinetics (Moments/Forces/Powers)", "Temporal-Spatial Parameters"],
      details: [
        "Kinematics: cadence, step_length, step_width, pelvic_tilt, hip_extension, hip_flexion, knee_flexion, ankle_dorsiflexion, plantar_flexion, trunk_lean, foot_progression",
        "Kinetics: hip_moment, knee_moment, ankle_moment, hip_power, ankle_power, force_index, total_power, vertical_power, mediolateral_power, anteroposterior_power"
      ]
    },
    {
      icon: Target,
      title: "Combined / Index Measures",
      description: "Derived combined scores and integrated gait parameters",
      metrics: ["Gait Deviation Index (GDI)", "Double Support Time", "Integrated Performance Metrics"],
      details: [
        "gdi → Gait Deviation Index (derived, combined score)",
        "double_support_time → temporal-spatial gait parameter"
      ]
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: "Data Collection",
      description: "Multi-modal data acquisition from clinical assessments, wearable sensors, and standardized tests"
    },
    {
      step: 2,
      title: "Feature Extraction",
      description: "Advanced signal processing to extract meaningful gait and functional parameters"
    },
    {
      step: 3,
      title: "Pattern Analysis",
      description: "Machine learning algorithms identify disease-specific patterns and progression markers"
    },
    {
      step: 4,
      title: "Clinical Assessment",
      description: "Integration with clinical expertise to provide actionable insights for patient care"
    }
  ];

  return (
    <div className="container py-8 relative">
      <div className="absolute inset-0 opacity-10">
        <img 
          src={medicalResearch} 
          alt="Medical Research Background" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="mx-auto max-w-6xl relative z-10">
        <div className="mb-12 text-center animate-fade-in-up">
          <h1 className="mb-4 text-3xl font-bold animate-pulse-glow">How Detection Works</h1>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Our detection system combines multiple data sources and advanced analytics to support 
            clinical assessment and monitoring of Duchenne Muscular Dystrophy progression.
          </p>
        </div>
        
        <div className="mb-12">
          <Card className="hover-lift animate-slide-in-left">
            <CardHeader>
              <CardTitle>Advanced Research Infrastructure</CardTitle>
            </CardHeader>
            <CardContent>
              <img 
                src={medicalResearch} 
                alt="Medical Research Laboratory" 
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <p className="text-muted-foreground">
                State-of-the-art laboratory equipment and computational resources enable 
                comprehensive analysis of gait patterns and biomechanical data.
              </p>
            </CardContent>
          </Card>
        </div>

        <section className="mb-16">
          <h2 className="mb-8 text-center text-2xl font-bold animate-fade-in-up">Detection Process</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <div key={step.step} className="relative">
                <Card 
                  className="h-full transition-all duration-300 hover:shadow-xl hover-lift animate-fade-in-up"
                  style={{animationDelay: `${index * 0.2}s`}}
                >
                  <CardHeader className="text-center">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground text-lg font-bold animate-pulse-glow">
                      {step.step}
                    </div>
                    <CardTitle className="text-lg">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center">
                      {step.description}
                    </CardDescription>
                  </CardContent>
                </Card>
                {index < processSteps.length - 1 && (
                  <ArrowRight className="absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 text-primary lg:block animate-bounce-subtle" />
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="mb-8 text-center text-2xl font-bold animate-fade-in-up">Input Data Sources</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {inputDataTypes.map((dataType, index) => (
              <Card 
                key={index} 
                className="transition-all duration-300 hover:shadow-xl hover-lift animate-fade-in-up"
                style={{animationDelay: `${index * 0.15}s`}}
              >
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 animate-pulse-glow">
                      <dataType.icon className="h-5 w-5 text-primary animate-bounce-subtle" />
                    </div>
                    <span>{dataType.title}</span>
                  </CardTitle>
                  <CardDescription>{dataType.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {dataType.metrics.map((metric, metricIndex) => (
                        <Badge key={metricIndex} variant="secondary" className="text-xs">
                          {metric}
                        </Badge>
                      ))}
                    </div>
                    <div className="border-t pt-3">
                      <h4 className="mb-2 text-sm font-medium text-muted-foreground">Feature Mapping:</h4>
                      <div className="space-y-1">
                        {dataType.details.map((detail, detailIndex) => (
                          <p key={detailIndex} className="text-xs text-muted-foreground font-mono">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>



        <section>
          <h2 className="mb-8 text-center text-2xl font-bold animate-fade-in-up">Clinical Applications</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border-success/20 bg-success/5 hover-lift animate-slide-in-left">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-success">
                  <CheckCircle className="h-5 w-5 animate-bounce-subtle" />
                  <span>Early Detection</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Identify subtle gait changes before clinical symptoms become apparent, 
                  enabling earlier intervention strategies.
                </p>
              </CardContent>
            </Card>

            <Card className="border-warning/20 bg-warning/5 hover-lift animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-warning">
                  <Activity className="h-5 w-5 animate-bounce-subtle" style={{animationDelay: '0.5s'}} />
                  <span>Progress Monitoring</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Track disease progression over time with objective, quantitative measures 
                  to guide treatment decisions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-primary/5 hover-lift animate-slide-in-right">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-primary">
                  <Heart className="h-5 w-5 animate-bounce-subtle" style={{animationDelay: '1s'}} />
                  <span>Care Optimization</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Support personalized treatment plans and optimize therapeutic interventions 
                  based on individual progression patterns.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ModelInfo;