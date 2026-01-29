import { createFileRoute } from "@tanstack/react-router";
import { Button, Card, CardContent, Badge } from "@niway-web/web-ui";
import {
  Code2,
  Sparkles,
  Rocket,
  Users,
  Zap,
  Shield,
  Globe,
  ArrowRight,
  CheckCircle2,
  Laptop,
  Database,
  Smartphone,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code2 className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold">Niway</span>
            </div>
            <div className="flex items-center gap-6">
              <a
                href="#services"
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                Services
              </a>
              <a
                href="#expertise"
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                Expertise
              </a>
              <a
                href="#contact"
                className="text-sm font-medium hover:text-primary transition-colors"
              >
                Contact
              </a>
              <Button size="sm">Get Started</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <Badge variant="outline" className="text-sm px-4 py-1">
            <Sparkles className="h-3 w-3 mr-1 inline" />
            Software Factory
          </Badge>

          <div className="space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              Building Digital
              <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent mt-2">
                Excellence
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Transform your ideas into powerful software solutions. We deliver cutting-edge
              development services that drive innovation and business growth.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button size="lg" className="text-lg">
              Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg">
              View Our Work
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-16 max-w-3xl mx-auto">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary">50+</div>
              <div className="text-sm text-muted-foreground">Projects Delivered</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary">100%</div>
              <div className="text-sm text-muted-foreground">Client Satisfaction</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary">24/7</div>
              <div className="text-sm text-muted-foreground">Support Available</div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div id="services" className="container mx-auto px-4 py-20 scroll-mt-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="outline" className="text-sm">
              Our Services
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold">
              Complete Software Development Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From concept to deployment, we provide end-to-end development services tailored to
              your business needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Service 1 */}
            <Card className="hover:shadow-lg transition-shadow border-2">
              <CardContent className="space-y-4 p-8">
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Laptop className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold">Web Development</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Modern, responsive web applications built with the latest technologies. React,
                  Next.js, and cutting-edge frameworks.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Badge variant="secondary">React</Badge>
                  <Badge variant="secondary">Next.js</Badge>
                  <Badge variant="secondary">TypeScript</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Service 2 */}
            <Card className="hover:shadow-lg transition-shadow border-2">
              <CardContent className="space-y-4 p-8">
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Smartphone className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold">Mobile Development</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Native and cross-platform mobile applications that deliver exceptional user
                  experiences on iOS and Android.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Badge variant="secondary">React Native</Badge>
                  <Badge variant="secondary">Flutter</Badge>
                  <Badge variant="secondary">Swift</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Service 3 */}
            <Card className="hover:shadow-lg transition-shadow border-2">
              <CardContent className="space-y-4 p-8">
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Database className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold">Backend & APIs</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Scalable backend systems and RESTful APIs that power your applications with
                  reliability and performance.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Badge variant="secondary">Node.js</Badge>
                  <Badge variant="secondary">PostgreSQL</Badge>
                  <Badge variant="secondary">GraphQL</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Service 4 */}
            <Card className="hover:shadow-lg transition-shadow border-2">
              <CardContent className="space-y-4 p-8">
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Globe className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold">Cloud Solutions</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Cloud infrastructure and deployment strategies that ensure your applications are
                  fast, secure, and always available.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Badge variant="secondary">AWS</Badge>
                  <Badge variant="secondary">Docker</Badge>
                  <Badge variant="secondary">Kubernetes</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Service 5 */}
            <Card className="hover:shadow-lg transition-shadow border-2">
              <CardContent className="space-y-4 p-8">
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Users className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold">Team Augmentation</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Skilled developers ready to integrate with your team and accelerate your project
                  delivery timelines.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Badge variant="secondary">Agile</Badge>
                  <Badge variant="secondary">Remote</Badge>
                  <Badge variant="secondary">Flexible</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Service 6 */}
            <Card className="hover:shadow-lg transition-shadow border-2">
              <CardContent className="space-y-4 p-8">
                <div className="h-14 w-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Shield className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold">Consulting & Strategy</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Expert guidance on technology stack selection, architecture design, and digital
                  transformation initiatives.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Badge variant="secondary">Architecture</Badge>
                  <Badge variant="secondary">Strategy</Badge>
                  <Badge variant="secondary">Optimization</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div id="expertise" className="container mx-auto px-4 py-20 scroll-mt-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <Badge variant="outline" className="text-sm">
              Why Niway
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold">Your Trusted Development Partner</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-2">
              <CardContent className="p-8 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold">Rapid Development</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We use agile methodologies and modern development practices to deliver
                  high-quality software faster, without compromising on quality or security.
                </p>
                <ul className="space-y-2 pt-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Continuous integration and deployment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Sprint-based development cycles</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Regular progress updates and demos</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="p-8 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Rocket className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold">Innovation First</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We stay ahead of the curve with the latest technologies and best practices,
                  ensuring your software is built for the future.
                </p>
                <ul className="space-y-2 pt-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Cutting-edge technology stack</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Scalable and maintainable architecture</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm">Performance optimization built-in</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div id="contact" className="container mx-auto px-4 py-20 scroll-mt-16">
        <Card className="max-w-4xl mx-auto border-2 bg-gradient-to-br from-primary/5 to-primary/10">
          <CardContent className="text-center space-y-8 p-12 md:p-16">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">Ready to Build Something Amazing?</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Let's discuss your project and explore how we can help you achieve your software
                development goals.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg">
                Schedule a Consultation <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="text-lg">
                Contact Us
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 text-left">
              <div className="space-y-2">
                <div className="font-semibold">Email</div>
                <div className="text-sm text-muted-foreground">contact@niway.com</div>
              </div>
              <div className="space-y-2">
                <div className="font-semibold">LinkedIn</div>
                <div className="text-sm text-muted-foreground">linkedin.com/company/niway</div>
              </div>
              <div className="space-y-2">
                <div className="font-semibold">Location</div>
                <div className="text-sm text-muted-foreground">Remote & Worldwide</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="border-t bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Code2 className="h-6 w-6 text-primary" />
                  <span className="text-xl font-bold">Niway</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Building exceptional software solutions that drive business growth and innovation.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">Services</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <a href="#services" className="hover:text-primary transition-colors">
                      Web Development
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-primary transition-colors">
                      Mobile Apps
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-primary transition-colors">
                      Cloud Solutions
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-primary transition-colors">
                      Consulting
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">Company</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Portfolio
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Careers
                    </a>
                  </li>
                  <li>
                    <a href="#contact" className="hover:text-primary transition-colors">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold">Connect</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <a
                      href="https://www.linkedin.com/company/106864455"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      Twitter
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-primary transition-colors">
                      GitHub
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t pt-8 text-center text-sm text-muted-foreground">
              <p>
                &copy; {new Date().getFullYear()} Niway. All rights reserved. Building software
                excellence.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
