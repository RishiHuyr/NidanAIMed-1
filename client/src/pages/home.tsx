import { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { UserCheck, Hand, Brain, Eye, CheckCircle, Camera, Upload, Mic, Download, Calendar } from "lucide-react";
import { authService } from "@/lib/auth";

export default function Home() {
  const user = authService.getUser();

  useEffect(() => {
    // Intersection Observer for fade-in animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fadeInUp');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.section-fade-in').forEach(section => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section id="home" className="pt-16 section-fade-in">
        <div className="gradient-bg text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div 
                className="text-center lg:text-left"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                  India's First<br />
                  <span className="text-yellow-300">AI-Powered</span><br />
                  Diagnostic System
                </h1>
                <p className="text-xl md:text-2xl mb-8 text-blue-100">
                  Get preliminary health screenings using advanced AI technology. Detect health issues early with our comprehensive diagnostic suite.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  {user ? (
                    <Link href="/dashboard" data-testid="link-start-diagnosis">
                      <Button className="bg-white text-primary px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all transform hover:scale-105">
                        Start Diagnosis
                      </Button>
                    </Link>
                  ) : (
                    <Link href="/auth" data-testid="link-start-diagnosis-auth">
                      <Button className="bg-white text-primary px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all transform hover:scale-105">
                        Start Diagnosis
                      </Button>
                    </Link>
                  )}
                  <Button 
                    variant="outline" 
                    className="border border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition-all"
                    onClick={() => scrollToSection('features')}
                    data-testid="button-watch-demo"
                  >
                    Watch Demo
                  </Button>
                </div>
              </motion.div>
              
              <motion.div 
                className="relative"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-400/20 p-4 rounded-lg">
                      <Eye className="w-6 h-6 text-green-400 mb-2" />
                      <div className="text-sm text-green-300">Eye Screening</div>
                      <div className="text-xs text-green-200">Normal</div>
                    </div>
                    <div className="bg-blue-400/20 p-4 rounded-lg">
                      <UserCheck className="w-6 h-6 text-blue-400 mb-2" />
                      <div className="text-sm text-blue-300">Posture Check</div>
                      <div className="text-xs text-blue-200">Good</div>
                    </div>
                    <div className="bg-purple-400/20 p-4 rounded-lg">
                      <Brain className="w-6 h-6 text-purple-400 mb-2" />
                      <div className="text-sm text-purple-300">Mental Health</div>
                      <div className="text-xs text-purple-200">Stable</div>
                    </div>
                    <div className="bg-orange-400/20 p-4 rounded-lg">
                      <Hand className="w-6 h-6 text-orange-400 mb-2" />
                      <div className="text-sm text-orange-300">Skin Analysis</div>
                      <div className="text-xs text-orange-200">Healthy</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-muted section-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
              Comprehensive Health Screening
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our AI-powered diagnostic system offers multiple screening modules to give you a complete picture of your health status.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div 
              className="feature-card bg-card p-8 rounded-2xl shadow-sm border border-border cursor-pointer"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              data-testid="card-feature-posture"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <UserCheck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-card-foreground">Posture Detection</h3>
              <p className="text-muted-foreground mb-6">
                AI-powered analysis of your posture to detect spinal issues and muscle imbalances early.
              </p>
              <div className="text-sm text-primary font-medium flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                Real-time analysis
              </div>
            </motion.div>
            
            <motion.div 
              className="feature-card bg-card p-8 rounded-2xl shadow-sm border border-border cursor-pointer"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              data-testid="card-feature-skin"
            >
              <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                <Hand className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-card-foreground">Skin Analysis</h3>
              <p className="text-muted-foreground mb-6">
                Advanced computer vision to identify skin conditions and potential dermatological concerns.
              </p>
              <div className="text-sm text-primary font-medium flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                99% accuracy
              </div>
            </motion.div>
            
            <motion.div 
              className="feature-card bg-card p-8 rounded-2xl shadow-sm border border-border cursor-pointer"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              data-testid="card-feature-mental"
            >
              <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <Brain className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-card-foreground">Mental Health</h3>
              <p className="text-muted-foreground mb-6">
                Voice and text analysis to assess mental well-being and stress levels using NLP.
              </p>
              <div className="text-sm text-primary font-medium flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                Confidential
              </div>
            </motion.div>
            
            <motion.div 
              className="feature-card bg-card p-8 rounded-2xl shadow-sm border border-border cursor-pointer"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3 }}
              data-testid="card-feature-eye"
            >
              <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-card-foreground">Eye Screening</h3>
              <p className="text-muted-foreground mb-6">
                Comprehensive eye health analysis including vision clarity and potential eye diseases.
              </p>
              <div className="text-sm text-primary font-medium flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                Quick results
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Dashboard Preview Section */}
      <section id="dashboard" className="py-20 bg-background section-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Health Diagnostic Dashboard</h2>
            <p className="text-xl text-muted-foreground">Upload your data and get instant AI-powered health insights</p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Upload Preview */}
            <div className="lg:col-span-2 space-y-8">
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-card-foreground flex items-center">
                  <Camera className="w-5 h-5 mr-3 text-primary" />
                  Visual Analysis
                </h3>
                <div className="upload-zone rounded-xl p-8 text-center cursor-pointer">
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-lg font-medium text-card-foreground mb-2">Upload Image or Use Camera</p>
                  <p className="text-muted-foreground mb-4">Drag and drop files here, or click to select</p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button className="bg-primary text-white" data-testid="button-take-photo">
                      <Camera className="w-4 h-4 mr-2" />
                      Take Photo
                    </Button>
                    <Button variant="outline" data-testid="button-upload-file">
                      <Upload className="w-4 h-4 mr-2" />
                      Upload File
                    </Button>
                  </div>
                </div>
              </Card>
              
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4 text-card-foreground flex items-center">
                  <Mic className="w-5 h-5 mr-3 text-secondary" />
                  Voice & Text Analysis
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">Describe your symptoms or concerns</label>
                    <textarea 
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition-all resize-none" 
                      rows={4} 
                      placeholder="Please describe any symptoms, pain, or health concerns you're experiencing..."
                      data-testid="textarea-symptoms"
                    />
                  </div>
                  <div className="flex items-center gap-4">
                    <Button className="bg-secondary text-white" data-testid="button-record-voice">
                      <Mic className="w-4 h-4 mr-2" />
                      Record Voice
                    </Button>
                    <div className="text-sm text-muted-foreground">
                      Or type your symptoms above
                    </div>
                  </div>
                </div>
              </Card>
              
              {user ? (
                <Link href="/dashboard" data-testid="link-start-analysis">
                  <Button className="w-full btn-primary text-white py-4 rounded-xl text-lg font-semibold">
                    <Brain className="w-5 h-5 mr-3" />
                    Start AI Analysis
                  </Button>
                </Link>
              ) : (
                <Link href="/auth" data-testid="link-start-analysis-auth">
                  <Button className="w-full btn-primary text-white py-4 rounded-xl text-lg font-semibold">
                    <Brain className="w-5 h-5 mr-3" />
                    Login to Start Analysis
                  </Button>
                </Link>
              )}
            </div>
            
            {/* Results Preview */}
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-6 text-card-foreground">Sample Analysis Results</h3>
                
                <div className="health-card-low p-4 rounded-lg mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-green-700">Eye Screening</span>
                    <span className="bg-green-600 text-white text-xs px-2 py-1 rounded-full">LOW RISK</span>
                  </div>
                  <p className="text-sm text-green-600 mb-2">No significant issues detected in your eye examination.</p>
                  <div className="text-xs text-green-600">
                    <strong>Recommendation:</strong> Regular checkups every 6 months
                  </div>
                </div>
                
                <div className="health-card-medium p-4 rounded-lg mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-amber-700">Posture Analysis</span>
                    <span className="bg-amber-600 text-white text-xs px-2 py-1 rounded-full">MEDIUM RISK</span>
                  </div>
                  <p className="text-sm text-amber-600 mb-2">Slight forward head posture detected. May cause neck strain.</p>
                  <div className="text-xs text-amber-600">
                    <strong>Recommendation:</strong> Ergonomic workspace setup, stretching exercises
                  </div>
                </div>
                
                <div className="health-card-high p-4 rounded-lg mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-red-700">Skin Analysis</span>
                    <span className="bg-red-600 text-white text-xs px-2 py-1 rounded-full">HIGH RISK</span>
                  </div>
                  <p className="text-sm text-red-600 mb-2">Unusual mole patterns detected. Requires immediate attention.</p>
                  <div className="text-xs text-red-600">
                    <strong>Recommendation:</strong> Consult dermatologist within 48 hours
                  </div>
                </div>
                
                <Button className="w-full bg-primary text-white" data-testid="button-view-detailed-report">
                  View Detailed Report
                </Button>
              </Card>
              
              <Card className="p-6">
                <h4 className="font-semibold text-card-foreground mb-4">Health Score Overview</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Overall Health</span>
                    <div className="flex items-center">
                      <div className="w-20 bg-muted rounded-full h-2 mr-3">
                        <div className="bg-amber-500 h-2 rounded-full" style={{width: '75%'}}></div>
                      </div>
                      <span className="text-sm font-medium" data-testid="text-health-score">75%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Risk Factors</span>
                    <span className="text-sm font-medium text-amber-600" data-testid="text-risk-factors">2 identified</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Last Scan</span>
                    <span className="text-sm font-medium" data-testid="text-last-scan">2 hours ago</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Sample Reports Section */}
      <section id="reports" className="py-20 bg-muted section-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Health Reports History</h2>
            <p className="text-xl text-muted-foreground">Track your health journey with detailed analysis reports</p>
          </div>
          
          <Card className="overflow-hidden">
            <div className="bg-muted px-6 py-4 border-b border-border">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <h3 className="text-lg font-semibold text-card-foreground">Recent Scans & Reports</h3>
                <div className="flex items-center gap-3">
                  <select className="px-3 py-2 rounded-lg border border-input bg-background text-sm" data-testid="select-report-filter">
                    <option>All Reports</option>
                    <option>Eye Screening</option>
                    <option>Posture Analysis</option>
                    <option>Skin Analysis</option>
                    <option>Mental Health</option>
                  </select>
                  <Button size="sm" data-testid="button-export-reports">
                    <Download className="w-4 h-4 mr-2" />
                    Export All
                  </Button>
                </div>
              </div>
            </div>
            
            <div className="divide-y divide-border">
              {/* Sample Report Items */}
              <div className="p-6 hover:bg-muted/50 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Eye className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-card-foreground mb-1">Comprehensive Eye Screening</h4>
                      <p className="text-muted-foreground text-sm mb-2">Vision clarity, retinal scan, and eye pressure analysis</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-muted-foreground flex items-center">
                          <Calendar className="w-3 h-3 mr-1" />
                          December 15, 2024
                        </span>
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                          Low Risk
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
          
          <div className="text-center mt-8">
            {user ? (
              <Link href="/reports" data-testid="link-view-all-reports">
                <Button className="btn-primary text-white">
                  View All Reports
                </Button>
              </Link>
            ) : (
              <Link href="/auth" data-testid="link-view-all-reports-auth">
                <Button className="btn-primary text-white">
                  Login to View Reports
                </Button>
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Contact Preview Section */}
      <section id="contact" className="py-20 bg-background section-fade-in">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Meet Our Team</h2>
            <p className="text-xl text-muted-foreground">The passionate developers behind NIDAN AI</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="p-8 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-2xl font-bold">
                AP
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-2">Arjun Patel</h3>
              <p className="text-primary font-medium mb-4">Lead AI Developer</p>
              <p className="text-muted-foreground text-sm mb-6">
                Full-stack developer specializing in machine learning and computer vision. 5+ years experience in healthcare AI.
              </p>
            </Card>
            
            <Card className="p-8 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-pink-500 to-rose-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-2xl font-bold">
                PS
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-2">Priya Sharma</h3>
              <p className="text-primary font-medium mb-4">UI/UX Designer</p>
              <p className="text-muted-foreground text-sm mb-6">
                Creative designer focused on accessible healthcare interfaces. Expert in user research and interaction design.
              </p>
            </Card>
            
            <Card className="p-8 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-teal-600 rounded-full mx-auto mb-6 flex items-center justify-center text-white text-2xl font-bold">
                RK
              </div>
              <h3 className="text-xl font-semibold text-card-foreground mb-2">Rajesh Kumar</h3>
              <p className="text-primary font-medium mb-4">Backend Developer</p>
              <p className="text-muted-foreground text-sm mb-6">
                Backend specialist with expertise in Node.js, MongoDB, and cloud infrastructure. Ensures secure data handling.
              </p>
            </Card>
          </div>
          
          <div className="text-center">
            <Link href="/contact" data-testid="link-contact-us">
              <Button className="btn-primary text-white px-8 py-3">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
