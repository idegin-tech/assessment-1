"use client";
import React from "react";

import type { Task } from "@/types/task.types";

import { cn } from "@/lib/utils";

import { TableRow, TableCell } from "../ui/table";
import { Checkbox } from "../ui/checkbox";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "../ui/select";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";

interface TaskTableRowProps {
  task: Task;
  virtualRow: any;
  editingId: number | null;
  editingValue: string;
  onNameDoubleClick: (id: number, name: string) => void;
  onNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onNameBlur: (id: number) => void;
  onNameKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onStatusChange: (id: number, value: Task["status"]) => void;
  onPriorityChange: (id: number, value: Task["priority"]) => void;
}

const STATUS_OPTIONS = [
  { value: "Todo", label: "Todo" },
  { value: "In Progress", label: "In Progress" },
  { value: "Blocked", label: "Blocked" },
  { value: "Done", label: "Done" },
];

const PRIORITY_OPTIONS = [
  { value: "High", label: "High" },
  { value: "Medium", label: "Medium" },
  { value: "Low", label: "Low" },
];

function TaskTableRow({
  task,
  virtualRow,
  editingId,
  editingValue,
  onNameDoubleClick,
  onNameChange,
  onNameBlur,
  onNameKeyDown,
  onStatusChange,
  onPriorityChange,
}: TaskTableRowProps) {
  return (
    <TableRow
      className="hover:bg-muted/50 transition-colors"
      data-index={virtualRow.index}
    >
      <TableCell>
        <Checkbox />
      </TableCell>
      <TableCell
        className="font-medium"
        onDoubleClick={() => onNameDoubleClick(task.id, task.name)}
      >
        {editingId === task.id ? (
          <Input
            autoFocus
            value={editingValue}
            onChange={onNameChange}
            onBlur={() => onNameBlur(task.id)}
            onKeyDown={(e) => onNameKeyDown(e)}
            className="w-full"
          />
        ) : (
          task.name
        )}
      </TableCell>
      <TableCell>
        <Select
          value={task.status}
          onValueChange={(v) => onStatusChange(task.id, v as Task["status"])}
        >
          <SelectTrigger
            className={cn("w-32", {
              "bg-accent text-accent-foreground": task.status === "Blocked",
              "bg-primary/10 text-primary": task.status === "In Progress",
              "bg-muted text-muted-foreground": task.status === "Todo",
              "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300":
                task.status === "Done",
            })}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {STATUS_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </TableCell>
      <TableCell>
        <Select
          value={task.priority}
          onValueChange={(v) =>
            onPriorityChange(task.id, v as Task["priority"])
          }
        >
          <SelectTrigger
            className={cn("w-28", {
              "bg-destructive text-white": task.priority === "High",
              "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300":
                task.priority === "Medium",
              "bg-muted text-muted-foreground": task.priority === "Low",
            })}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {PRIORITY_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </TableCell>
      <TableCell>
        <Badge variant="secondary">{task.phase}</Badge>
      </TableCell>
      <TableCell>{task.dateAdded}</TableCell>
      <TableCell>{task.assignee}</TableCell>
    </TableRow>
  );
}

export default React.memo(TaskTableRow);
