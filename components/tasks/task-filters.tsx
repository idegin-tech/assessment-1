import { cn } from "@/lib/utils";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectItem,
  SelectValue,
} from "../ui/select";

interface TaskFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string) => void;
  scrolled: boolean;
}

const STATUS_OPTIONS = [
  { value: "Todo", label: "Todo" },
  { value: "In Progress", label: "In Progress" },
  { value: "Blocked", label: "Blocked" },
  { value: "Done", label: "Done" },
];

export default function TaskFilters({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  scrolled,
}: TaskFiltersProps) {
  return (
    <header
      className={cn(
        `px-4 flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 sticky top-0 pt-10 z-40 bg-card pb-5 transition-all duration-300`,
        {
          "border-b shadow-md": scrolled,
          "border-b border-transparent shadow-none": !scrolled,
        }
      )}
    >
      <div className="flex-1 flex flex-col gap-2">
        <label
          htmlFor="search"
          className="text-sm font-medium text-muted-foreground"
        >
          Search tasks
        </label>
        <Input
          id="search"
          placeholder="Search by name or assignee..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full md:w-80"
        />
      </div>
      <div className="flex flex-col gap-2 w-full md:w-56">
        <label
          htmlFor="status-filter"
          className="text-sm font-medium text-muted-foreground"
        >
          Status filter
        </label>
        <Select value={statusFilter} onValueChange={onStatusFilterChange}>
          <SelectTrigger id="status-filter" className="w-full">
            <SelectValue placeholder="All statuses" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All statuses</SelectItem>
            {STATUS_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </header>
  );
}
