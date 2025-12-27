import { Home, MessageSquare, Phone, Sparkles, MapPin } from "lucide-react";

interface NavItem {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

const navItems: NavItem[] = [
  { icon: <Home className="w-5 h-5" />, label: "Home", active: true },
  { icon: <MessageSquare className="w-5 h-5" />, label: "Chat" },
  { icon: <Phone className="w-5 h-5" />, label: "Calls" },
  { icon: <Sparkles className="w-5 h-5" />, label: "AI" },
  { icon: <MapPin className="w-5 h-5" />, label: "Location" },
];

const BottomNavigation = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border backdrop-blur-lg bg-opacity-95 z-50">
      <div className="container max-w-3xl mx-auto">
        <div className="flex items-center justify-around py-3">
          {navItems.map((item, index) => (
            <button
              key={index}
              className={`flex flex-col items-center gap-1 px-4 py-1 rounded-lg transition-all duration-200 ${
                item.active
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span className={item.active ? "text-foreground" : ""}>
                {item.icon}
              </span>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default BottomNavigation;
