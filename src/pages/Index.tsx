import { MadeWithDyad } from "@/components/made-with-dyad";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-extrabold text-gray-900 dark:text-gray-50 mb-4">
          Welcome to Your Dyad App
        </h1>
        <p className="text-xl text-gray-700 dark:text-gray-300 max-w-prose mx-auto">
          This is your starting point. Explore the features or begin building your amazing project here!
        </p>
        <div className="flex justify-center mt-8">
          <Link to="/image-generator">
            <Button size="lg" className="text-lg px-8 py-4">
              Go to AI Image Generator
            </Button>
          </Link>
        </div>
      </div>
      <div className="absolute bottom-4">
        <MadeWithDyad />
      </div>
    </div>
  );
};

export default Index;