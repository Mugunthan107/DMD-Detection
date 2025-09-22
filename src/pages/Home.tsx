import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { 
  Activity, 
  Heart, 
  Wind, 
  Users, 
  FileSearch, 
  Info,
  ArrowRight,
  Dna
} from "lucide-react";
import dnaHero from "@/assets/dna-hero.jpg";
import muscleFibers from "@/assets/muscle-fibers.jpg";

const Home = () => {
  const features = [
    {
      icon: Activity,
      title: "Gait Analysis",
      description: "Advanced walking pattern detection using sensor data and clinical assessments."
    },
    {
      icon: Heart,
      title: "Cardiac Monitoring",
      description: "Heart function assessment and early detection of cardiac complications."
    },
    {
      icon: Wind,
      title: "Respiratory Care",
      description: "Breathing pattern analysis and respiratory function monitoring."
    },
    {
      icon: Dna,
      title: "Genetic Insights",
      description: "Understanding the genetic basis and progression patterns of DMD."
    }
  ];

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/10 py-20">
        <div className="absolute inset-0 opacity-10">
          <img 
            src={dnaHero} 
            alt="DNA Structure Background" 
            className="w-full h-full object-cover animate-float-slow"
          />
        </div>
        <div className="container relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl animate-fade-in-up">
              <span className="text-primary animate-pulse-glow">Duchenne Muscular Dystrophy</span>
              <br />
              <span className="text-foreground">Awareness & Research</span>
            </h1>
            
            <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground sm:text-xl animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              Understanding DMD through advanced gait analysis, sensor data, and clinical research. 
              Supporting early detection and monitoring of this childhood-onset muscular condition 
              affecting muscle weakness, mobility, and cardiorespiratory function.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center animate-fade-in-up" style={{animationDelay: '0.4s'}}>
              <Button size="lg" asChild className="group hover-lift">
                <Link to="/detection" className="flex items-center space-x-2">
                  <FileSearch className="h-5 w-5 animate-bounce-subtle" />
                  <span>Try Detection Tool</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              
              <Button size="lg" variant="outline" asChild className="hover-lift">
                <Link to="/model-info" className="flex items-center space-x-2">
                  <Info className="h-5 w-5" />
                  <span>Learn More</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 relative">
        <div className="absolute inset-0 opacity-5">
          <img 
            src={muscleFibers} 
            alt="Muscle Fibers Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container relative z-10">
          <div className="mx-auto max-w-3xl text-center animate-fade-in-up">
            <h2 className="mb-4 text-3xl font-bold">Understanding DMD</h2>
            <p className="mb-8 text-lg text-muted-foreground">
              Duchenne Muscular Dystrophy is a genetic disorder characterized by progressive muscle 
              degeneration and weakness, typically manifesting in early childhood.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover-lift animate-fade-in-up"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 animate-pulse-glow">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-16">
        <div className="container">
          <div className="mx-auto max-w-4xl">
            <h3 className="mb-8 text-center text-2xl font-bold">Key Clinical Manifestations</h3>
            
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="hover-lift animate-slide-in-left">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-lg">
                    <Users className="h-5 w-5 text-primary animate-bounce-subtle" />
                    <span>Early Onset</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Symptoms typically appear in early childhood (ages 2-5), with delayed motor milestones 
                    and difficulty with activities requiring muscle strength.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-lift animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-lg">
                    <Activity className="h-5 w-5 text-primary animate-bounce-subtle" style={{animationDelay: '0.5s'}} />
                    <span>Gait Issues</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Progressive walking difficulties, abnormal gait patterns, frequent falls, 
                    and characteristic toe-walking or waddling gait.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-lift animate-slide-in-right">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-lg">
                    <Heart className="h-5 w-5 text-primary animate-bounce-subtle" style={{animationDelay: '1s'}} />
                    <span>Complications</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Progressive respiratory complications and cardiomyopathy typically develop 
                    in the second decade of life.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;