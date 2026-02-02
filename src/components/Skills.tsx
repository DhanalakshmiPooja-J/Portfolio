import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: ["HTML", "CSS", "JavaScript", "TypeScript", "Angular", "Bootstrap", "Figma"],
      icon: "🎨"
    },
    {
      title: "Backend Development", 
      skills: ["Node.js", "Python", "Flask", "MongoDB", "REST APIs"],
      icon: "⚙️"
    },
    {
      title: "Mobile Development",
      skills: ["React Native", "Cross-platform Development", "Mobile UI/UX"],
      icon: "📱"
    },
    {
      title: "Cloud & DevOps",
      skills: ["Azure", "Cloud Deployment", "CI/CD", "Scalability"],
      icon: "☁️"
    },
    {
      title: "E-commerce & Analytics",
      skills: ["Shopify", "PowerBI", "Data Visualization", "Business Intelligence"],
      icon: "📊"
    },
    {
      title: "Emerging Technologies",
      skills: ["IoT", "Deep Learning AI", "Machine Learning", "AI Integration"],
      icon: "🤖"
    }
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Technical <span className="hero-text">Skills</span>
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              A comprehensive skill set spanning modern web technologies, mobile development, 
              and emerging technologies to deliver complete solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <Card 
                key={index} 
                className="card-glow border-primary/20 hover:border-primary/40 transition-all duration-300 group"
              >
                <CardContent className="p-6">
                  <div className="text-center mb-6">
                    <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                      {category.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-primary">
                      {category.title}
                    </h3>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 justify-center">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex}
                        variant="secondary"
                        className="bg-secondary/50 hover:bg-primary/20 hover:text-primary transition-colors duration-300 cursor-default"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Skills Section */}
          <div className="mt-16 text-center">
            <Card className="card-glow border-primary/20 bg-secondary/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6 text-primary">Core Competencies</h3>
                <div className="grid md:grid-cols-2 gap-6 text-left">
                  <div>
                    <h4 className="font-semibold mb-3">Development Approach</h4>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Responsive & Accessible Design</li>
                      <li>• SEO-Optimized Applications</li>
                      <li>• Performance-Driven Solutions</li>
                      <li>• Modern UI/UX Implementation</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Project Management</h4>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Cross-functional Team Leadership</li>
                      <li>• Agile Development Methodologies</li>
                      <li>• Client Communication & Requirements</li>
                      <li>• Quality Assurance & Testing</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;