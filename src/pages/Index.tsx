import { MessageSquare, Phone, Sparkles, MapPin, Video, Users, Bell, Shield, Mail } from "lucide-react";
import FeatureCard from "@/components/FeatureCard";
import BottomNavigation from "@/components/BottomNavigation";

const Index = () => {
  const mainFeatures = [
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "WhatsApp Features",
      description: "Messages, status, communities, and AI-powered chat",
      variant: "cyan" as const,
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Truecaller",
      description: "Caller ID, spam blocking, and smart messaging",
      variant: "blue" as const,
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "AI Assistant",
      description: "ChatGPT & Perplexity powered conversations",
      variant: "purple" as const,
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Location Services",
      description: "Maps, navigation, and location sharing",
      variant: "pink" as const,
    },
  ];

  const allFeatures = [
    {
      icon: <Video className="w-6 h-6" />,
      title: "HD Voice & Video Calls",
      description: "Crystal clear AI-enhanced calls",
      variant: "cyan" as const,
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Group Meetings",
      description: "Host meetings with up to 9 members",
      variant: "blue" as const,
    },
    {
      icon: <Bell className="w-6 h-6" />,
      title: "Smart Notifications",
      description: "Silent mode and priority alerts",
      variant: "purple" as const,
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Advanced Security",
      description: "Biometric & end-to-end encryption",
      variant: "teal" as const,
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Gmail Integration",
      description: "Manage emails, folders, and labels",
      variant: "pink" as const,
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <main className="container max-w-3xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <header className="mb-10 animate-fade-in">
          <h1 className="text-4xl font-bold text-foreground tracking-tight mb-2">
            Unilink AT
          </h1>
          <p className="text-lg text-muted-foreground">
            Your complete super application platform
          </p>
        </header>

        {/* Main Features Section */}
        <section className="mb-10">
          <h2 className="text-xl font-semibold text-foreground mb-5">
            Main Features
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {mainFeatures.map((feature, index) => (
              <div
                key={index}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <FeatureCard {...feature} />
              </div>
            ))}
          </div>
        </section>

        {/* All Features Section */}
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-5">
            All Features
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {allFeatures.map((feature, index) => (
              <div
                key={index}
                className="animate-slide-up"
                style={{ animationDelay: `${(index + 4) * 100}ms` }}
              >
                <FeatureCard {...feature} />
              </div>
            ))}
          </div>
        </section>
      </main>

      <BottomNavigation />
    </div>
  );
};

export default Index;
