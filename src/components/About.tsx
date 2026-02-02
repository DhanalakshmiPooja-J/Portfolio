import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              About <span className="hero-text">Me</span>
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">
                I'm <span className="text-primary font-semibold">Dhanalakshmi J</span>, 
                an experienced Full Stack Developer passionate about building responsive, 
                accessible, and scalable web applications.
              </p>
              
              <p className="text-muted-foreground leading-relaxed">
                With expertise in <span className="text-primary">Angular</span>, <span className="text-primary">React Native</span>, 
                <span className="text-primary"> Node.js</span>, and <span className="text-primary">Azure Cloud</span>, 
                I specialize in crafting seamless user experiences that are both visually engaging and performance-driven.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Currently working as a freelancer at <span className="text-primary font-semibold">Beyond Desk</span> 
                and as a Software Engineer at <span className="text-primary font-semibold">CoreStratAI</span> with 
                <span className="text-primary"> Python</span>, I bring strong problem-solving skills, modern 
                development practices, and a focus on delivering high-quality solutions that drive business growth.
              </p>
            </div>

            <div className="space-y-6">
              <Card className="card-glow border-primary/20">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-primary">Education</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium">MCA - Master of Computer Applications</h4>
                      <p className="text-muted-foreground">Ayya Nadar Janaki Ammal College (2020-2022)</p>
                    </div>
                    <div>
                      <h4 className="font-medium">BCA - Bachelor of Computer Applications</h4>
                      <p className="text-muted-foreground">SFR Women's College (2017-2020)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="card-glow border-primary/20">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-primary">Certifications</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>Diploma in IoT</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>Shopify Development (Coursera)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>Deep Learning AI</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>Prompt Engineering (Coursera)</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;