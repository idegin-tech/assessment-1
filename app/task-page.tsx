"use client";
import React from "react";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@/components/ui/select";
import {
    Table,
    TableHeader,
    TableBody,
    TableRow,
    TableHead,
    TableCell,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Task } from "@/types/task.types";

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

export default function TaskPage({ allTasks }: { allTasks: Task[] }) {
    const [search, setSearch] = React.useState("");
    const [statusFilter, setStatusFilter] = React.useState("all");
    const [tasks, setTasks] = React.useState(allTasks);
    const [scrolled, setScrolled] = React.useState(false);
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

    const filteredTasks = tasks.filter(
        (task) =>
            (statusFilter === "all" || task.status === statusFilter) &&
            (task.name.toLowerCase().includes(search.toLowerCase()) ||
                task.assignee.toLowerCase().includes(search.toLowerCase()))
    );

    const handleStatusChange = (id: number, value: Task["status"]) => {
        setTasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, status: value } : task
            )
        );
    };

    const handlePriorityChange = (id: number, value: Task["priority"]) => {
        setTasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, priority: value } : task
            )
        );
    };

    return (
        <main
            ref={mainRef}
            className="pb-20"
        >
            <header
                className={cn(`px-4 flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 sticky top-0 pt-10 z-40 bg-card pb-5 transition-all duration-300`, {
                    "border-b shadow-md":scrolled,
                    "border-b border-transparent shadow-none": !scrolled,
                })}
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
                        onChange={(e) => setSearch(e.target.value)}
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
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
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
                            filteredTasks.map((task) => (
                                <TableRow
                                    key={task.id}
                                    className="hover:bg-muted/50 transition-colors"
                                >
                                    <TableCell>
                                        <Checkbox />
                                    </TableCell>
                                    <TableCell className="font-medium">{task.name}</TableCell>
                                    <TableCell>
                                        <Select
                                            value={task.status}
                                            onValueChange={(v) => handleStatusChange(task.id, v as Task["status"])}
                                        >
                                            <SelectTrigger
                                                className={cn("w-32", {
                                                    "bg-accent text-accent-foreground":
                                                        task.status === "Blocked",
                                                    "bg-primary/10 text-primary":
                                                        task.status === "In Progress",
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
                                            onValueChange={(v) => handlePriorityChange(task.id, v as Task["priority"])}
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
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </main>
    );
}
