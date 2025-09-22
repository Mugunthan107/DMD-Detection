import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  AlertTriangle, 
  BookOpen, 
  Users, 
  Target,
  Shield,
  Mail,
  ExternalLink,
  Microscope,
  Heart
} from "lucide-react";
import medicalTeam from "@/assets/medical-team.jpg";
import medicalResearch from "@/assets/medical-research.jpg";

const About = () => {
  const projectGoals = [
    {
      icon: BookOpen,
      title: "Education & Awareness",
      description: "Increase understanding of DMD symptoms, progression patterns, and the importance of early detection in clinical care."
    },
    {
      icon: Microscope,
      title: "Research Demonstration",
      description: "Showcase how modern sensor technology and data analysis can support clinical assessment and monitoring."
    },
    {
      icon: Users,
      title: "Community Support",
      description: "Provide resources and tools that can benefit patients, families, caregivers, and healthcare professionals."
    },
    {
      icon: Target,
      title: "Clinical Insights",
      description: "Demonstrate the potential of quantitative gait analysis in understanding DMD progression and treatment response."
    }
  ];



  return (
    <div className="container py-8 relative">
      <div className="absolute inset-0 opacity-10">
        <img 
          src={medicalTeam} 
          alt="Medical Team Background" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="mx-auto max-w-4xl relative z-10">
        <div className="mb-12 text-center animate-fade-in-up">
          <h1 className="mb-4 text-3xl font-bold animate-pulse-glow">About This Project</h1>
          <p className="text-lg text-muted-foreground">
            Understanding our mission, approach, and technical methodology
          </p>
        </div>
        
        <div className="mb-12">
          <Card className="hover-lift animate-slide-in-left">
            <CardHeader>
              <CardTitle>Our Research Team</CardTitle>
            </CardHeader>
            <CardContent>
              <img 
                src={medicalTeam} 
                alt="Medical Research Team" 
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <p className="text-muted-foreground">
                Collaborative effort bringing together expertise in medical research, 
                data science, and clinical practice to advance DMD understanding.
              </p>
            </CardContent>
          </Card>
        </div>



        <section className="mb-12">
          <Card className="border-primary/20 bg-primary/5 hover-lift animate-slide-in-right">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-primary animate-bounce-subtle" />
                <span>Development Team</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-muted-foreground">
                This DMD Detector is developed by a dedicated team of researchers and developers:
              </p>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="space-y-1 animate-fade-in-up" style={{animationDelay: '0.1s'}}>
                  <p className="font-medium">Mugunthan N</p>
                  <p className="text-sm text-muted-foreground">Lead Developer & Project Coordinator</p>
                </div>
                <div className="space-y-1 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                  <p className="font-medium">Niranjan Kumar P</p>
                  <p className="text-sm text-muted-foreground">Research & Data Analysis</p>
                </div>
                <div className="space-y-1 animate-fade-in-up" style={{animationDelay: '0.3s'}}>
                  <p className="font-medium">Mohan Sarathi S</p>
                  <p className="text-sm text-muted-foreground">Frontend Development & UI/UX</p>
                </div>
                <div className="space-y-1 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
                  <p className="font-medium">Mohammed Abdul Wasim M</p>
                  <p className="text-sm text-muted-foreground">Backend Development & ML Integration</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Heart className="h-5 w-5 text-primary" />
                <span>Project Mission</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-muted-foreground">
                This educational platform demonstrates how gait analysis and sensor data can contribute to 
                understanding Duchenne Muscular Dystrophy (DMD) progression. Our goal is to showcase the 
                potential of technology-assisted clinical assessment while maintaining the highest standards 
                of medical ethics and safety.
              </p>
              <p className="text-muted-foreground">
                DMD is a serious genetic condition that affects thousands of children and families worldwide. 
                Through this project, we aim to support awareness, education, and the advancement of 
                research methodologies that may one day contribute to better patient outcomes.
              </p>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="mb-6 text-2xl font-bold animate-fade-in-up">Project Objectives</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {projectGoals.map((goal, index) => (
              <Card 
                key={index} 
                className="transition-all duration-300 hover:shadow-xl hover-lift animate-fade-in-up"
                style={{animationDelay: `${index * 0.15}s`}}
              >
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-lg">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 animate-pulse-glow">
                      <goal.icon className="h-5 w-5 text-primary animate-bounce-subtle" />
                    </div>
                    <span>{goal.title}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{goal.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Technical Approach</CardTitle>
              <CardDescription>
                How we process and analyze gait data for educational purposes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="mb-2 font-semibold">Data Sources</h4>
                  <p className="text-sm text-muted-foreground">
                    Our analysis incorporates multiple data modalities including temporal-spatial gait parameters, 
                    functional assessment scores, and clinical measurements commonly used in DMD research.
                  </p>
                </div>
                <div>
                  <h4 className="mb-2 font-semibold">Analysis Methods</h4>
                  <p className="text-sm text-muted-foreground">
                    We demonstrate simplified pattern recognition and classification techniques that highlight 
                    how quantitative analysis might support clinical assessment in research settings.
                  </p>
                </div>
                <div>
                  <h4 className="mb-2 font-semibold">Visualization</h4>
                  <p className="text-sm text-muted-foreground">
                    Interactive data visualization helps users understand complex relationships between 
                    different clinical and biomechanical parameters in an accessible format.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <Card className="border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-primary" />
                <span>Data Privacy & Ethics</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <p>
                  <strong>Privacy First:</strong> All data processing occurs locally in your browser. 
                  No patient data is transmitted to external servers or stored remotely.
                </p>
                <p>
                  <strong>Educational Use:</strong> This platform is designed exclusively for educational, 
                  demonstration, and research awareness purposes.
                </p>
                <p>
                  <strong>Ethical Standards:</strong> We adhere to the highest ethical standards in 
                  medical software development and health data handling.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>

        <section>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-primary" />
                <span>Contact & Resources</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="mb-2 font-semibold">Development Team</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>This project is developed by:</p>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Mugunthan N</li>
                      <li>Niranjan Kumar P</li>
                      <li>Mohan Sarathi S</li>
                      <li>Mohammed Abdul Wasim M</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h4 className="mb-2 font-semibold">Project Contact</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p><strong>Name:</strong> Mugunthan N</p>
                    <p><strong>Contact No:</strong> 6381525588</p>
                    <p>
                      <strong>Email:</strong> 
                      <a href="mailto:mugunthan@gmail.com" className="ml-1 text-primary hover:underline">
                        mugunthan@gmail.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default About;