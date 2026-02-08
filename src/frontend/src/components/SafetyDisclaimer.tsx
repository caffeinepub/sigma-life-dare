import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export function SafetyDisclaimer() {
  return (
    <div className="container py-4">
      <Alert className="border-primary/20 bg-primary/5">
        <AlertCircle className="h-4 w-4 text-primary" />
        <AlertDescription className="text-sm">
          <strong>This app is for fun and personal growth only.</strong> All challenges are designed to be safe, positive, and inclusive. Never do anything that makes you uncomfortable or unsafe.
        </AlertDescription>
      </Alert>
    </div>
  );
}
