"use client";

import { useVirtualizer } from "@tanstack/react-virtual";

import TaskFilters from "@/components/tasks/task-filters";
import TaskTableRow from "@/components/tasks/task-table-row";

import React from "react";

import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

import type { Task } from "@/types/task.types";

export default function TaskPage({ allTasks }: { allTasks: Task[] }) {
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [tasks, setTasks] = React.useState(allTasks);
  const [scrolled, setScrolled] = React.useState(false);
  const [editingId, setEditingId] = React.useState<number | null>(null);
  const [editingValue, setEditingValue] = React.useState("");
  const mainRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleScroll = () => {
      if (!mainRef.current) return;
      setScrolled(mainRef.current.scrollTop > 0);
    };
    const node = mainRef.current;
    if (node) {
      node.addEventListener("scroll", handleScroll);
    }
    return () => {
      if (node) node.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const filteredTasks = React.useMemo(
    () =>
      tasks.filter(
        (task) =>
          (statusFilter === "all" || task.status === statusFilter) &&
          (task.name.toLowerCase().includes(search.toLowerCase()) ||
            task.assignee.toLowerCase().includes(search.toLowerCase()))
      ),
    [tasks, statusFilter, search]
  );

  const rowVirtualizer = useVirtualizer({
    count: filteredTasks.length,
    getScrollElement: () => mainRef.current,
    estimateSize: () => 73,
    overscan: 20,
  });

  const updateTaskInState = (id: number, update: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...update } : task))
    );
  };

  const updateTaskAPI = async (id: number, update: Partial<Task>) => {
    const res = await fetch("/api/tasks", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...update }),
    });
    if (!res.ok) throw new Error("Failed to update task");
    return res.json();
  };

  const handleNameDoubleClick = (id: number, name: string) => {
    setEditingId(id);
    setEditingValue(name);
  };
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditingValue(e.target.value);
  };
  const handleNameBlurOrEnter = async (id: number) => {
    if (editingValue.trim().length > 2) {
      updateTaskInState(id, { name: editingValue });
      await updateTaskAPI(id, { name: editingValue });
    }
    setEditingId(null);
    setEditingValue("");
  };
  const handleNameKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      (e.target as HTMLInputElement).blur();
    } else if (e.key === "Escape") {
      setEditingId(null);
      setEditingValue("");
    }
  };

  const handleStatusChange = async (id: number, value: Task["status"]) => {
    updateTaskInState(id, { status: value });
    await updateTaskAPI(id, { status: value });
  };
  const handlePriorityChange = async (id: number, value: Task["priority"]) => {
    updateTaskInState(id, { priority: value });
    await updateTaskAPI(id, { priority: value });
  };

  return (
    <main ref={mainRef} className="pb-20 overflow-y-auto">
      <TaskFilters
        search={search}
        onSearchChange={setSearch}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        scrolled={scrolled}
      />
      <div className="max-w-5xl mx-auto  px-4 rounded-xl border bg-card shadow-sm overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-10"></TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Phase</TableHead>
              <TableHead>Date Added</TableHead>
              <TableHead>Assignee</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTasks.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="text-center text-muted-foreground py-8"
                >
                  No tasks found.
                </TableCell>
              </TableRow>
            ) : (
              rowVirtualizer.getVirtualItems().map((virtualRow) => {
                const task = filteredTasks[virtualRow.index];

                return (
                  <TaskTableRow
                    key={task.id}
                    task={task}
                    virtualRow={virtualRow}
                    editingId={editingId}
                    editingValue={editingValue}
                    onNameDoubleClick={handleNameDoubleClick}
                    onNameChange={handleNameChange}
                    onNameBlur={handleNameBlurOrEnter}
                    onNameKeyDown={handleNameKeyDown}
                    onStatusChange={handleStatusChange}
                    onPriorityChange={handlePriorityChange}
                  />
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </main>
  );
}
