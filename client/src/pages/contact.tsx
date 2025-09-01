import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { contactSchema, type ContactData } from "@shared/schema";
import { contactAPI } from "@/lib/api";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Linkedin, Github, Mail, Send, MapPin, Phone, Clock } from "lucide-react";

const teamMembers = [
  {
    id: 1,
    name: "Arjun Patel",
    role: "Lead AI Developer",
    description: "Full-stack developer specializing in machine learning and computer vision. 5+ years experience in healthcare AI.",
    initials: "AP",
    gradient: "from-blue-500 to-purple-600",
    linkedin: "#",
    github: "#",
    email: "arjun@nidanai.com"
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "UI/UX Designer",
    description: "Creative designer focused on accessible healthcare interfaces. Expert in user research and interaction design.",
    initials: "PS",
    gradient: "from-pink-500 to-rose-600",
    linkedin: "#",
    github: "#",
    email: "priya@nidanai.com"
  },
  {
    id: 3,
    name: "Rajesh Kumar",
    role: "Backend Developer",
    description: "Backend specialist with expertise in Node.js, MongoDB, and cloud infrastructure. Ensures secure data handling.",
    initials: "RK",
    gradient: "from-green-500 to-teal-600",
    linkedin: "#",
    github: "#",
    email: "rajesh@nidanai.com"
  }
];

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    details: ["123 Healthcare Innovation Hub", "Bangalore, Karnataka 560001", "India"]
  },
  {
    icon: Phone,
    title: "Phone",
    details: ["+91 80 1234 5678", "+91 80 8765 4321"]
  },
  {
    icon: Clock,
    title: "Office Hours",
    details: ["Monday - Friday: 9:00 AM - 6:00 PM", "Saturday: 10:00 AM - 4:00 PM", "Sunday: Closed"]
  },
  {
    icon: Mail,
    title: "Email",
    details: ["support@nidanai.com", "hello@nidanai.com"]
  }
];

export default function Contact() {
  const { toast } = useToast();

  const contactForm = useForm<ContactData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: contactAPI.sendMessage,
    onSuccess: (data) => {
      toast({
        title: "Message Sent!",
        description: data.message || "Thank you for contacting us. We'll get back to you soon!",
      });
      contactForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Failed to Send Message",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactData) => {
    contactMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-16 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Contact Us
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Have questions about NIDAN AI? We'd love to hear from you. Reach out to our team for support, partnerships, or general inquiries.
            </p>
          </motion.div>

          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          >
            {contactInfo.map((info, index) => {
              const IconComponent = info.icon;
              return (
                <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-card-foreground mb-3">{info.title}</h3>
                  <div className="space-y-1">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-sm text-muted-foreground" data-testid={`text-contact-${info.title.toLowerCase()}-${idx}`}>
                        {detail}
                      </p>
                    ))}
                  </div>
                </Card>
              );
            })}
          </motion.div>

          {/* Team Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Meet Our Team</h2>
              <p className="text-xl text-muted-foreground">The passionate developers behind NIDAN AI</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                >
                  <Card className="p-8 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className={`w-24 h-24 bg-gradient-to-br ${member.gradient} rounded-full mx-auto mb-6 flex items-center justify-center text-white text-2xl font-bold`}>
                      {member.initials}
                    </div>
                    <h3 className="text-xl font-semibold text-card-foreground mb-2" data-testid={`text-team-name-${member.id}`}>
                      {member.name}
                    </h3>
                    <p className="text-primary font-medium mb-4" data-testid={`text-team-role-${member.id}`}>
                      {member.role}
                    </p>
                    <p className="text-muted-foreground text-sm mb-6" data-testid={`text-team-description-${member.id}`}>
                      {member.description}
                    </p>
                    <div className="flex justify-center gap-4">
                      <a 
                        href={member.linkedin} 
                        className="text-muted-foreground hover:text-primary transition-colors"
                        data-testid={`link-team-linkedin-${member.id}`}
                      >
                        <Linkedin className="w-5 h-5" />
                      </a>
                      <a 
                        href={member.github} 
                        className="text-muted-foreground hover:text-primary transition-colors"
                        data-testid={`link-team-github-${member.id}`}
                      >
                        <Github className="w-5 h-5" />
                      </a>
                      <a 
                        href={`mailto:${member.email}`} 
                        className="text-muted-foreground hover:text-primary transition-colors"
                        data-testid={`link-team-email-${member.id}`}
                      >
                        <Mail className="w-5 h-5" />
                      </a>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-2xl mx-auto"
          >
            <Card className="p-8 shadow-lg">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-card-foreground mb-2">Get in Touch</h3>
                <p className="text-muted-foreground">
                  Have questions about NIDAN AI? We'd love to hear from you.
                </p>
              </div>
              
              <form onSubmit={contactForm.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="contact-name" className="block text-sm font-medium text-card-foreground mb-2">
                      Your Name
                    </Label>
                    <Input
                      id="contact-name"
                      type="text"
                      placeholder="John Doe"
                      {...contactForm.register("name")}
                      data-testid="input-contact-name"
                    />
                    {contactForm.formState.errors.name && (
                      <p className="text-destructive text-sm mt-1">{contactForm.formState.errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="contact-email" className="block text-sm font-medium text-card-foreground mb-2">
                      Email Address
                    </Label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="john@example.com"
                      {...contactForm.register("email")}
                      data-testid="input-contact-email"
                    />
                    {contactForm.formState.errors.email && (
                      <p className="text-destructive text-sm mt-1">{contactForm.formState.errors.email.message}</p>
                    )}
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="contact-subject" className="block text-sm font-medium text-card-foreground mb-2">
                    Subject
                  </Label>
                  <Input
                    id="contact-subject"
                    type="text"
                    placeholder="How can we help you?"
                    {...contactForm.register("subject")}
                    data-testid="input-contact-subject"
                  />
                  {contactForm.formState.errors.subject && (
                    <p className="text-destructive text-sm mt-1">{contactForm.formState.errors.subject.message}</p>
                  )}
                </div>
                
                <div>
                  <Label htmlFor="contact-message" className="block text-sm font-medium text-card-foreground mb-2">
                    Message
                  </Label>
                  <Textarea
                    id="contact-message"
                    rows={5}
                    placeholder="Tell us more about your inquiry..."
                    {...contactForm.register("message")}
                    data-testid="textarea-contact-message"
                    className="resize-none"
                  />
                  {contactForm.formState.errors.message && (
                    <p className="text-destructive text-sm mt-1">{contactForm.formState.errors.message.message}</p>
                  )}
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full btn-primary text-white py-3 font-semibold"
                  disabled={contactMutation.isPending}
                  data-testid="button-send-message"
                >
                  {contactMutation.isPending ? (
                    "Sending Message..."
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Additional Info Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 text-center"
          >
            <Card className="p-8 bg-muted/50">
              <h3 className="text-xl font-semibold text-card-foreground mb-4">
                Need Immediate Medical Attention?
              </h3>
              <p className="text-muted-foreground mb-4">
                NIDAN AI is a preliminary diagnostic tool and should not replace professional medical advice. 
                If you're experiencing a medical emergency, please contact your local emergency services immediately.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="outline" data-testid="button-emergency-services">
                  Emergency Services: 108
                </Button>
                <Button variant="outline" data-testid="button-find-doctor">
                  Find Nearby Doctor
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
