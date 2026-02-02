import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Briefcase } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Software Engineer (Freelancer)",
      company: "Beyond Desk",
      period: "Current",
      location: "Remote",
      type: "Freelance",
      description: "Currently working on Angular and React Native projects, delivering high-quality mobile and web applications for clients.",
      skills: ["Angular", "React Native", "TypeScript", "Mobile Development"]
    },
    {
      title: "Software Engineer",
      company: "CorestratAI Solutions",
      period: "May 2024 - Present",
      location: "Remote",
      type: "Full-time",
      description: "Developed secure authentication systems with Firebase, built AI-powered content generation tools, and deployed applications on Azure Cloud.",
      skills: ["Firebase", "OpenAI API", "Azure", "ModelsLab API", "RBAC"]
    },
    {
      title: "Software Engineer & Project Lead",
      company: "Wimera Systems",
      period: "July 2022 - Feb 2024",
      location: "Chennai, India",
      type: "Full-time",
      description: "Led digitalization projects, implemented paperless solutions, and developed multiple dashboard applications including Switchgear monitoring and Environment dashboards.",
      skills: ["Angular", "Node.js", "MongoDB", "Dashboard Development", "Project Leadership"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Work <span className="hero-text">Experience</span>
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="card-glow border-primary/20 hover:border-primary/40 transition-all duration-300">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl text-primary mb-2">{exp.title}</CardTitle>
                      <div className="flex items-center gap-2 text-lg font-semibold">
                        <Briefcase className="h-5 w-5 text-primary" />
                        {exp.company}
                      </div>
                    </div>
                    <div className="flex flex-col md:items-end gap-2">
                      <Badge variant="outline" className="border-primary text-primary w-fit">
                        {exp.type}
                      </Badge>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {exp.period}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {exp.location}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex} 
                        variant="secondary" 
                        className="bg-primary/10 text-primary border-primary/20"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;