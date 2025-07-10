import { NextRequest, NextResponse } from 'next/server';
import { taskNames } from '../../data';
import type { Task } from '@/types/task.types';
import { promises as fs } from 'fs';
import path from 'path';

const DATA_FILE = path.join(process.cwd(), 'tasks.json');

function generateTasks(limit: number): Task[] {
  const phases = ['Design', 'Development', 'Testing', 'Deployment'] as const;
  const priorities = ['High', 'Medium', 'Low'] as const;
  const statuses = ['Todo', 'In Progress', 'Blocked', 'Done'] as const;
  const assignees = ['Alice', 'Bob', 'Charlie', 'Dana', 'Eve', 'Frank', 'Grace', 'Heidi'];
  const baseDate = new Date('2025-07-01');
  const result: Task[] = [];
  for (let i = 0; i < limit; i++) {
    result.push({
      id: i + 1,
      name: taskNames[i % taskNames.length] + (i >= taskNames.length ? ` #${Math.floor(i / taskNames.length) + 1}` : ''),
      status: statuses[i % statuses.length],
      priority: priorities[i % priorities.length],
      phase: phases[i % phases.length],
      dateAdded: new Date(baseDate.getTime() + i * 86400000).toISOString().slice(0, 10),
      assignee: assignees[i % assignees.length],
    });
  }
  return result;
}

async function readTasks(): Promise<Task[]> {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function writeTasks(tasks: Task[]): Promise<void> {
  await fs.writeFile(DATA_FILE, JSON.stringify(tasks, null, 2), 'utf-8');
}

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const limit = parseInt(searchParams.get('limit') || '20', 10);
  let tasks = await readTasks();
  if (!tasks.length) {
    tasks = generateTasks(600);
    await writeTasks(tasks);
  }
  return NextResponse.json(tasks.slice(0, limit));
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const { id, ...rest } = body;
  const tasks = await readTasks();
  const idx = tasks.findIndex((t) => t.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }
  tasks[idx] = { ...tasks[idx], ...rest };
  await writeTasks(tasks);
  return NextResponse.json(tasks[idx]);
}
