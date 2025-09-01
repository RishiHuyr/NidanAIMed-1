import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { authService } from "@/lib/auth";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import HealthCard from "@/components/health/health-card";
import { Download, Filter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { HealthReport } from "@shared/schema";

export default function Reports() {
  const { toast } = useToast();
  const user = authService.getUser();
  const [filter, setFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const reportsPerPage = 4;

  // Fetch user's health reports
  const { data: reports = [], isLoading, error } = useQuery<HealthReport[]>({
    queryKey: ["/api/reports", user?.id],
    enabled: !!user,
  });

  // Filter reports based on selected type
  const filteredReports = reports.filter((report) => 
    filter === "all" || report.type === filter
  );

  // Pagination
  const totalPages = Math.ceil(filteredReports.length / reportsPerPage);
  const startIndex = (currentPage - 1) * reportsPerPage;
  const paginatedReports = filteredReports.slice(startIndex, startIndex + reportsPerPage);

  const handleViewReport = (reportId: string) => {
    toast({
      title: "Opening Report",
      description: "Detailed report view would open here.",
    });
  };

  const handleDownload = (reportId: string) => {
    toast({
      title: "Download Started",
      description: "Your health report is being downloaded.",
    });
  };

  const handleShare = (reportId: string) => {
    toast({
      title: "Share Options",
      description: "Report sharing options would appear here.",
    });
  };

  const handleExportAll = () => {
    toast({
      title: "Export Started",
      description: "All reports are being exported to PDF.",
    });
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-16 flex items-center justify-center min-h-screen">
          <Card className="p-8 text-center">
            <p className="text-muted-foreground mb-4">Please log in to view your health reports.</p>
            <Button data-testid="button-login-redirect">Login</Button>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-16 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Health Reports History
            </h1>
            <p className="text-xl text-muted-foreground">
              Track your health journey with detailed analysis reports
            </p>
          </motion.div>
          
          <Card className="overflow-hidden">
            {/* Reports Header */}
            <div className="bg-muted px-6 py-4 border-b border-border">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <h3 className="text-lg font-semibold text-card-foreground">
                  Recent Scans & Reports
                </h3>
                <div className="flex items-center gap-3">
                  <Select value={filter} onValueChange={setFilter}>
                    <SelectTrigger className="w-48" data-testid="select-report-filter">
                      <Filter className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="Filter reports" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Reports</SelectItem>
                      <SelectItem value="eye">Eye Screening</SelectItem>
                      <SelectItem value="posture">Posture Analysis</SelectItem>
                      <SelectItem value="skin">Skin Analysis</SelectItem>
                      <SelectItem value="mental">Mental Health</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button 
                    size="sm" 
                    onClick={handleExportAll}
                    data-testid="button-export-all"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export All
                  </Button>
                </div>
              </div>
            </div>
            
            {/* Reports List */}
            <div className="divide-y divide-border">
              {isLoading ? (
                <div className="p-6 space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-muted rounded-xl animate-pulse" />
                      <div className="flex-1">
                        <div className="h-4 bg-muted rounded mb-2 animate-pulse" />
                        <div className="h-3 bg-muted rounded w-2/3 animate-pulse" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : error ? (
                <div className="p-6 text-center">
                  <p className="text-destructive">Failed to load reports. Please try again.</p>
                </div>
              ) : paginatedReports.length === 0 ? (
                <div className="p-6 text-center">
                  <p className="text-muted-foreground">
                    {filter === "all" 
                      ? "No health reports found. Start your first health scan!" 
                      : `No ${filter} reports found.`
                    }
                  </p>
                </div>
              ) : (
                paginatedReports.map((report) => (
                  <HealthCard
                    key={report.id}
                    report={report}
                    onViewReport={handleViewReport}
                    onDownload={handleDownload}
                    onShare={handleShare}
                  />
                ))
              )}
            </div>
            
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="bg-muted px-6 py-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground" data-testid="text-pagination-info">
                    Showing {startIndex + 1}-{Math.min(startIndex + reportsPerPage, filteredReports.length)} of {filteredReports.length} reports
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      data-testid="button-pagination-previous"
                    >
                      Previous
                    </Button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <Button
                        key={page}
                        size="sm"
                        variant={currentPage === page ? "default" : "outline"}
                        onClick={() => setCurrentPage(page)}
                        data-testid={`button-pagination-${page}`}
                      >
                        {page}
                      </Button>
                    ))}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      data-testid="button-pagination-next"
                    >
                      Next
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
