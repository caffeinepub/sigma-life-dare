import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Category } from '../backend';

interface CategorySelectorProps {
  value: Category | null;
  onChange: (value: Category | null) => void;
}

export function CategorySelector({ value, onChange }: CategorySelectorProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="category">Category (Optional)</Label>
      <Select
        value={value || 'all'}
        onValueChange={(val) => onChange(val === 'all' ? null : (val as Category))}
      >
        <SelectTrigger id="category">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Categories</SelectItem>
          <SelectItem value={Category.confidence}>Confidence</SelectItem>
          <SelectItem value={Category.social}>Social</SelectItem>
          <SelectItem value={Category.selfReflection}>Self-Reflection</SelectItem>
          <SelectItem value={Category.productivity}>Productivity</SelectItem>
          <SelectItem value={Category.kindness}>Kindness</SelectItem>
          <SelectItem value={Category.fun}>Fun</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
