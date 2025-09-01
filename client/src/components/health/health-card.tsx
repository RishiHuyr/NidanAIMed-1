import { HealthReport } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import RiskBadge from "./risk-badge";
import { Eye, UserCheck, Hand, Brain, Download, Share, Calendar } from "lucide-react";

interface HealthCardProps {
  report: HealthReport;
  onViewReport?: (reportId: string) => void;
  onDownload?: (reportId: string) => void;
  onShare?: (reportId: string) => void;
}

const getIconForType = (type: string) => {
  switch (type) {
    case 'eye': return <Eye className="w-6 h-6" />;
    case 'posture': return <UserCheck className="w-6 h-6" />;
    case 'skin': return <Hand className="w-6 h-6" />;
    case 'mental': return <Brain className="w-6 h-6" />;
    default: return <Eye className="w-6 h-6" />;
  }
};

const getCardClass = (riskLevel: string) => {
  switch (riskLevel) {
    case 'low': return 'health-card-low';
    case 'medium': return 'health-card-medium'; 
    case 'high': return 'health-card-high';
    default: return 'health-card-low';
  }
};

const getIconColorClass = (type: string) => {
  switch (type) {
    case 'eye': return 'text-blue-600 bg-blue-100';
    case 'posture': return 'text-amber-600 bg-amber-100';
    case 'skin': return 'text-red-600 bg-red-100';
    case 'mental': return 'text-purple-600 bg-purple-100';
    default: return 'text-blue-600 bg-blue-100';
  }
};

export default function HealthCard({ 
  report, 
  onViewReport, 
  onDownload, 
  onShare 
}: HealthCardProps) {
  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <Card className="p-6 hover:bg-muted/50 transition-colors">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getIconColorClass(report.type)}`}>
            {getIconForType(report.type)}
          </div>
          <div>
            <h4 className="text-lg font-semibold text-card-foreground mb-1" data-testid={`text-report-title-${report.id}`}>
              {report.title}
            </h4>
            <p className="text-muted-foreground text-sm mb-2" data-testid={`text-report-description-${report.id}`}>
              {report.description}
            </p>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-muted-foreground flex items-center">
                <Calendar className="w-3 h-3 mr-1" />
                {formatDate(report.createdAt!)}
              </span>
              <RiskBadge level={report.riskLevel as "low" | "medium" | "high"} />
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="link" 
            size="sm" 
            onClick={() => onViewReport?.(report.id)}
            className="text-primary hover:text-primary/80 text-sm font-medium p-0"
            data-testid={`button-view-report-${report.id}`}
          >
            <Eye className="w-3 h-3 mr-1" />
            View Report
          </Button>
          <Button 
            variant="link" 
            size="sm" 
            onClick={() => onDownload?.(report.id)}
            className="text-muted-foreground hover:text-foreground text-sm p-0"
            data-testid={`button-download-report-${report.id}`}
          >
            <Download className="w-3 h-3 mr-1" />
            Download
          </Button>
          <Button 
            variant="link" 
            size="sm" 
            onClick={() => onShare?.(report.id)}
            className="text-muted-foreground hover:text-foreground text-sm p-0"
            data-testid={`button-share-report-${report.id}`}
          >
            <Share className="w-3 h-3 mr-1" />
            Share
          </Button>
        </div>
      </div>
    </Card>
  );
}
