import { useState } from 'react';
import { Flag } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { useReportContent } from '@/hooks/useQueries';

interface ReportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contentId: bigint | null;
}

export function ReportDialog({ open, onOpenChange, contentId }: ReportDialogProps) {
  const [reason, setReason] = useState('');
  const reportContent = useReportContent();

  const handleSubmit = async () => {
    if (!contentId || !reason.trim()) {
      toast.error('Please provide a reason for reporting');
      return;
    }

    try {
      await reportContent.mutateAsync({ contentId, reason: reason.trim() });
      toast.success('Report submitted', {
        description: 'Thank you for helping keep our community safe.',
      });
      setReason('');
      onOpenChange(false);
    } catch (error) {
      toast.error('Failed to submit report', {
        description: 'Please try again later.',
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <img
              src="/assets/generated/report-flag-transparent.dim_32x32.png"
              alt=""
              className="h-5 w-5"
            />
            Report Content
          </DialogTitle>
          <DialogDescription>
            Help us maintain a safe and positive environment. Please describe why this content is
            inappropriate.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2">
          <Label htmlFor="reason">Reason for reporting</Label>
          <Textarea
            id="reason"
            placeholder="Please explain what's wrong with this content..."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={4}
            className="resize-none"
          />
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={reportContent.isPending || !reason.trim()}>
            {reportContent.isPending ? 'Submitting...' : 'Submit Report'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
