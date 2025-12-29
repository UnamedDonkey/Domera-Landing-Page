import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Phone, Calendar, Settings, Clock, Headphones, BarChart3 } from "lucide-react";
import logo from "@/assets/logo.svg";
import { cn } from "@/lib/utils";
import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const features = [
  {
    icon: Phone,
    title: "24/7 Call Answering",
    description: "Never miss a lead with instant AI pickup.",
    sectionId: "call-answering",
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description: "Automatic booking with conflict detection.",
    sectionId: "scheduling",
  },
  {
    icon: Settings,
    title: "Fully Customizable",
    description: "Tailor the AI to your business needs.",
    sectionId: "customizable",
  },
  {
    icon: Clock,
    title: "Instant Response",
    description: "No hold times, just instant service.",
    sectionId: "call-answering",
  },
  {
    icon: Headphones,
    title: "Year-Round Support",
    description: "Custom changes & questions answered anytime.",
    sectionId: "dashboard",
  },
  {
    icon: BarChart3,
    title: "User Friendly Interface",
    description: "Intuitive design that's easy to navigate.",
    sectionId: "dashboard",
  },
];

const ListItem = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<"button"> & { icon?: React.ElementType; title: string; sectionId: string }
>(({ className, title, children, icon: Icon, sectionId, ...props }, ref) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = () => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        element?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      element?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <li>
      <NavigationMenuLink asChild>
        <button
          ref={ref}
          onClick={handleClick}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-all duration-200 hover:translate-x-1 text-left w-full",
            className
          )}
          {...props}
        >
          <div className="flex items-center gap-2">
            {Icon && <Icon className="h-4 w-4 text-primary" />}
            <div className="text-sm font-medium leading-none">{title}</div>
          </div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </button>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";

const Navbar = () => {
  const location = useLocation();
  
  const handleLogoClick = (e: React.MouseEvent) => {
    if (location.pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/40">
      <div className="container px-4 mx-auto">
        <div className="flex items-center justify-between h-16">
{/* Logo */}
          <Link to="/" onClick={handleLogoClick} className="flex items-center">
            <img src={logo} alt="Logo" className="h-12 w-auto" />
          </Link>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-4 h-full">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent">Features</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      {features.map((feature) => (
                        <ListItem
                          key={feature.title}
                          title={feature.title}
                          sectionId={feature.sectionId}
                          icon={feature.icon}
                        >
                          {feature.description}
                        </ListItem>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            <Link to="/how-it-works" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors relative h-full flex items-center after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left">
              How It Works
            </Link>
            <Link to="/pricing" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors relative h-full flex items-center after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left">
              Pricing
            </Link>
          </div>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden sm:inline-flex hover:bg-muted/50 hover:text-foreground" asChild>
              <Link to="/try-it-out">Try It Out</Link>
            </Button>
            <Button variant="default" asChild>
              <Link to="/demo-request">Get Started</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
