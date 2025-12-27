import { ReactNode } from "react";

type IconVariant = "cyan" | "blue" | "purple" | "pink" | "teal";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  variant?: IconVariant;
}

const variantClasses: Record<IconVariant, string> = {
  cyan: "bg-icon-cyan text-icon-cyan-fg",
  blue: "bg-icon-blue text-icon-blue-fg",
  purple: "bg-icon-purple text-icon-purple-fg",
  pink: "bg-icon-pink text-icon-pink-fg",
  teal: "bg-icon-teal text-icon-teal-fg",
};

const FeatureCard = ({ icon, title, description, variant = "cyan" }: FeatureCardProps) => {
  return (
    <div className="group bg-card rounded-xl border border-border p-5 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1">
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 ${variantClasses[variant]}`}
      >
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
};

export default FeatureCard;
