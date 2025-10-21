import { Cloud, MapPin, Droplets, Wind } from "lucide-react";
import { Card } from "@/components/ui/card";

interface WeatherHeroProps {
  location?: string;
  temperature?: number;
  condition?: string;
  humidity?: number;
  windSpeed?: number;
}

export const WeatherHero = ({
  location = "New York, NY",
  temperature = 72,
  condition = "Partly Cloudy",
  humidity = 65,
  windSpeed = 8,
}: WeatherHeroProps) => {
  return (
    <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-primary/20 via-secondary/10 to-background backdrop-blur-xl shadow-[var(--shadow-soft)]">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />

      <div className="relative p-8 md:p-12">
        <div className="flex items-center gap-2 mb-6 text-muted-foreground">
          <MapPin className="w-5 h-5" />
          <span className="text-lg font-medium">{location}</span>
        </div>

        <div className="flex items-start justify-between gap-8">
          <div className="flex-1">
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-7xl md:text-8xl font-bold bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent">
                {temperature}°
              </span>
              <span className="text-2xl text-muted-foreground">F</span>
            </div>

            <div className="flex items-center gap-3 mb-6">
              <Cloud className="w-8 h-8 text-primary" />
              <span className="text-2xl font-medium text-foreground">
                {condition}
              </span>
            </div>

            <div className="flex gap-6">
              <div className="flex items-center gap-2">
                <Droplets className="w-5 h-5 text-secondary" />
                <span className="text-sm text-muted-foreground">
                  Humidity: {humidity}%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Wind className="w-5 h-5 text-secondary" />
                <span className="text-sm text-muted-foreground">
                  Wind: {windSpeed} mph
                </span>
              </div>
            </div>
          </div>

          <div className="hidden md:block">
            <Cloud className="w-32 h-32 text-primary/20" strokeWidth={1} />
          </div>
        </div>
      </div>
    </Card>
  );
};
