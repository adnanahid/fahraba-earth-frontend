import { EmergencyContacts } from "@/components/homepage/EmergencyContacts";
import { SafetyInfo } from "@/components/homepage/SafetyInfo";
import { WeatherForecast } from "@/components/homepage/WeatherForecast";
import { WeatherHero } from "@/components/homepage/WeatherHero";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-secondary/10">
      <div className="container mx-auto px-4 py-8 md:py-12 space-y-8 md:space-y-12">
        {/* Header */}
        <header className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Weather & Emergency Hub
          </h1>
          <p className="text-muted-foreground text-lg">
            Stay informed, stay safe
          </p>
        </header>

        {/* Weather Hero Section */}
        <section>
          <WeatherHero />
        </section>

        {/* Weather Forecast */}
        <section>
          <WeatherForecast />
        </section>

        {/* Emergency Contacts */}
        <section>
          <EmergencyContacts />
        </section>

        {/* Safety Information */}
        <section>
          <SafetyInfo />
        </section>

        {/* Footer */}
        <footer className="text-center text-sm text-muted-foreground pt-8 border-t border-border/50">
          <p>
            Weather data updates every hour. Emergency services available 24/7.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default HomePage;
