import { Badge } from "@/components/ui/badge";

interface RiskBadgeProps {
  level: "low" | "medium" | "high";
  className?: string;
}

export default function RiskBadge({ level, className = "" }: RiskBadgeProps) {
  const variants = {
    low: "bg-green-600 text-white",
    medium: "bg-amber-600 text-white", 
    high: "bg-red-600 text-white"
  };

  const labels = {
    low: "LOW RISK",
    medium: "MEDIUM RISK",
    high: "HIGH RISK"
  };

  return (
    <Badge 
      className={`${variants[level]} text-xs px-2 py-1 rounded-full font-medium ${className}`}
      data-testid={`badge-risk-${level}`}
    >
      {labels[level]}
    </Badge>
  );
}
