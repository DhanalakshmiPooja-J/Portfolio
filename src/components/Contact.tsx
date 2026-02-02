import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Linkedin, Github, MapPin, Send } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "dhanapooja1211@gmail.com",
      href: "mailto:dhanapooja1211@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 8248586636",
      href: "tel:+918248586636"
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "dhanalakshmi-j-93145626b",
      href: "https://www.linkedin.com/in/dhanalakshmi-j-93145626b"
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/dhanalakshmi",
      href: "https://github.com/dhanalakshmi"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Let's <span className="hero-text">Connect</span>
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              Ready to bring your ideas to life? Let's discuss how we can work together 
              to create amazing digital solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-primary">Get In Touch</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  I'm currently available for freelance opportunities and full-time positions. 
                  Whether you have a project in mind or just want to say hello, I'd love to hear from you.
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((item, index) => (
                  <Card key={index} className="card-glow border-primary/20 hover:border-primary/40 transition-all duration-300">
                    <CardContent className="p-4">
                      <a 
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="flex items-center gap-4 hover:text-primary transition-colors duration-300"
                      >
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <item.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{item.label}</p>
                          <p className="text-muted-foreground">{item.value}</p>
                        </div>
                      </a>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Quick Contact Card */}
            <div className="space-y-8">
              <Card className="card-glow border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Send className="h-8 w-8 text-primary" />
                  </div>
                  
                  <h3 className="text-2xl font-semibold mb-4 text-primary">Ready to Start?</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Let's discuss your project requirements and how I can help bring your vision to life 
                    with modern, scalable solutions.
                  </p>
                  
                  <div className="space-y-4">
                    <Button 
                      size="lg" 
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                      asChild
                    >
                      <a href="mailto:dhanapooja1211@gmail.com">
                        Send Email
                        <Mail className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                    
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                      asChild
                    >
                      <a href="https://www.linkedin.com/in/dhanalakshmi-j-93145626b" target="_blank" rel="noopener noreferrer">
                        Connect on LinkedIn
                        <Linkedin className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Current Status */}
              <Card className="card-glow border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-3 h-3 bg-green-500 rounded-full mt-2 animate-pulse"></div>
                    <div>
                      <h4 className="font-semibold mb-2">Currently Available</h4>
                      <p className="text-muted-foreground text-sm">
                        Open for new opportunities and exciting projects. 
                        Freelancing at Beyond Desk while exploring full-time roles.
                      </p>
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

export default Contact;