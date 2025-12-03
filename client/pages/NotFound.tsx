import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background py-20 px-4">
      <div className="text-center max-w-2xl">
        <div className="mb-8">
          <h1 className="text-6xl md:text-7xl font-bold text-primary mb-4">
            404
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Page Not Found
          </p>
          <p className="text-lg text-muted-foreground mb-8">
            Sorry, the page you're looking for doesn't exist yet. Would you like
            to continue exploring our site or check back later?
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/">
            <Button className="w-full sm:w-auto">
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <Button variant="outline" className="w-full sm:w-auto">
            <a href="mailto:support@pawjoint.com">Contact Support</a>
          </Button>
        </div>

        {/* Placeholder message */}
        <div className="mt-16 p-8 bg-secondary rounded-lg border border-border">
          <p className="text-sm text-muted-foreground mb-4">
            Looking for something specific? Let us know what you'd like to see!
          </p>
          <p className="text-foreground font-medium">
            This is a placeholder page. Continue prompting to add more content
            to this section.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
