import { Info, Umbrella, Snowflake, Sun, Wind, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface SafetyTip {
  title: string;
  description: string;
  icon: typeof Info;
  variant: "default" | "destructive";
}

const safetyTips: SafetyTip[] = [
  {
    title: "Severe Weather Alert",
    description:
      "Heavy rainfall expected this evening. Avoid low-lying areas and watch for flash flooding.",
    icon: Umbrella,
    variant: "destructive",
  },
  {
    title: "UV Index High",
    description:
      "Strong UV levels today. Apply sunscreen and limit sun exposure during peak hours (10 AM - 4 PM).",
    icon: Sun,
    variant: "default",
  },
];

const weatherTips = [
  {
    icon: Snowflake,
    title: "Cold Weather",
    tip: "Layer clothing and protect extremities in freezing conditions",
  },
  {
    icon: Wind,
    title: "High Winds",
    tip: "Secure outdoor items and avoid open areas during strong winds",
  },
  {
    icon: Zap,
    title: "Thunderstorms",
    tip: "Stay indoors, avoid water, and unplug electronics during storms",
  },
];

export const SafetyInfo = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Info className="w-8 h-8 text-primary" />
        <h2 className="text-2xl font-bold text-foreground">
          Safety Information
        </h2>
      </div>

      <div className="space-y-4">
        {safetyTips.map((tip, index) => {
          const Icon = tip.icon;
          return (
            <Alert
              key={index}
              variant={tip.variant}
              className="backdrop-blur-xl bg-card/80 border-border/50"
            >
              <Icon className="h-5 w-5" />
              <AlertTitle className="font-semibold">{tip.title}</AlertTitle>
              <AlertDescription className="text-sm">
                {tip.description}
              </AlertDescription>
            </Alert>
          );
        })}
      </div>

      <Card className="p-6 backdrop-blur-xl bg-card/80 border-border/50">
        <h3 className="font-semibold text-lg text-foreground mb-4">
          Weather Safety Tips
        </h3>
        <div className="space-y-4">
          {weatherTips.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.tip}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
};
