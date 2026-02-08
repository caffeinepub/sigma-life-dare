import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Difficulty } from '../backend';

interface DifficultySelectorProps {
  value: Difficulty;
  onChange: (value: Difficulty) => void;
}

export function DifficultySelector({ value, onChange }: DifficultySelectorProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="difficulty">Difficulty Level</Label>
      <Select value={value} onValueChange={(val) => onChange(val as Difficulty)}>
        <SelectTrigger id="difficulty">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={Difficulty.easy}>Easy - Gentle & Comfortable</SelectItem>
          <SelectItem value={Difficulty.medium}>Medium - Step Outside Comfort Zone</SelectItem>
          <SelectItem value={Difficulty.hard}>Hard - Challenge Yourself</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
