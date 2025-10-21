"use client";

import {
  Phone,
  Flame,
  Shield,
  Heart,
  AlertTriangle,
  Users,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface EmergencyContact {
  name: string;
  number: string;
  icon: typeof Phone;
  color: string;
}

const emergencyNumbers: EmergencyContact[] = [
  {
    name: "Emergency (911)",
    number: "911",
    icon: AlertTriangle,
    color: "text-destructive",
  },
  {
    name: "Fire Department",
    number: "911",
    icon: Flame,
    color: "text-orange-500",
  },
  { name: "Police", number: "911", icon: Shield, color: "text-primary" },
  {
    name: "Medical Emergency",
    number: "911",
    icon: Heart,
    color: "text-red-500",
  },
  {
    name: "Poison Control",
    number: "1-800-222-1222",
    icon: Phone,
    color: "text-purple-500",
  },
  {
    name: "Disaster Hotline",
    number: "1-800-621-3362",
    icon: Users,
    color: "text-secondary",
  },
];

export const EmergencyContacts = () => {
  const handleCall = (number: string) => {
    window.location.href = `tel:${number}`;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <AlertTriangle className="w-8 h-8 text-destructive" />
        <h2 className="text-2xl font-bold text-foreground">
          Emergency Contacts
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {emergencyNumbers.map((contact, index) => {
          const Icon = contact.icon;

          return (
            <Card
              key={index}
              className="p-6 backdrop-blur-xl bg-card/80 border-border/50 hover:bg-card/90 transition-all duration-300 hover:shadow-[var(--shadow-soft)]"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`p-3 rounded-full bg-primary/10 ${contact.color}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-1">
                    {contact.name}
                  </h3>
                  <p className="text-2xl font-bold text-primary mb-3">
                    {contact.number}
                  </p>
                  <Button
                    onClick={() => handleCall(contact.number)}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    size="sm"
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
