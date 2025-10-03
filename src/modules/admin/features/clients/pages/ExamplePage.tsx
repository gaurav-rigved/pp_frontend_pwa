import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ExamplePage() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Example Page</h1>
        <p className="text-muted-foreground">
          This is a simple example page to demonstrate the routing structure.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Welcome</CardTitle>
            <CardDescription>
              This is an example card component
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4">
              You can use this page as a template for creating new features and pages.
            </p>
            <Button>Get Started</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Features</CardTitle>
            <CardDescription>
              Available UI components
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li>• Responsive design</li>
              <li>• Dark mode support</li>
              <li>• Accessible components</li>
              <li>• Form validation</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Resources</CardTitle>
            <CardDescription>
              Helpful links and documentation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Button variant="outline" size="sm" className="w-full">
                Documentation
              </Button>
              <Button variant="outline" size="sm" className="w-full">
                Components
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}