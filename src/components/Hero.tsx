import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, ExternalLink } from "lucide-react";
import profilePhoto from "@/assets/react.svg";

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content Side */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 bg-secondary/50 rounded-full px-4 py-2 text-sm">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                Hey! it's me <span className="font-semibold text-primary">Dhanalakshmi J</span>
              </div>
              
              <div className="space-y-2">
                <p className="text-muted-foreground text-lg">Full Stack Developer</p>
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                  Crafting modern{" "}
                  <span className="hero-text">full-stack solutions</span>{" "}
                  that inspire & perform.
                </h1>
              </div>
              
              <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
                Currently freelancing at Beyond Desk, specializing in Angular, React Native, 
                and cloud technologies. Passionate about creating scalable, user-friendly applications.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <Button
                variant="outline"
                size="icon"
                className="border-primary/30 hover:border-primary hover:bg-primary/10"
                asChild
              >
                <a href="https://www.linkedin.com/in/dhanalakshmi-j-93145626b" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="border-primary/30 hover:border-primary hover:bg-primary/10"
                asChild
              >
                <a href="https://github.com/dhanalakshmi" target="_blank" rel="noopener noreferrer">
                  <Github className="h-5 w-5" />
                </a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="border-primary/30 hover:border-primary hover:bg-primary/10"
                asChild
              >
                <a href="mailto:dhanapooja1211@gmail.com">
                  <Mail className="h-5 w-5" />
                </a>
              </Button>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={() => scrollToSection("#contact")}
              >
                Get In Touch
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                onClick={() => scrollToSection("#about")}
              >
                Learn More
              </Button>
            </div>
          </div>

          {/* Profile Photo Side */}
          <div className="flex justify-center animate-slide-in-right">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden card-glow bg-gradient-to-br from-primary/20 to-accent/20 p-1">
                <img
                  src={profilePhoto}
                  alt="Dhanalakshmi J - Full Stack Developer"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary/20 rounded-full animate-float"></div>
              <div className="absolute -bottom-6 -left-6 w-6 h-6 bg-accent/30 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;