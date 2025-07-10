import { NextRequest, NextResponse } from 'next/server';
import { taskNames } from '../../data';
import type { Task } from '@/types/task.types';

let tasks: Task[] = [];

function generateTasks(limit: number) {
  const phases = ['Design', 'Development', 'Testing', 'Deployment'];
  const priorities = ['High', 'Medium', 'Low'];
  const statuses = ['Todo', 'In Progress', 'Blocked', 'Done'];
  const assignees = ['Alice', 'Bob', 'Charlie', 'Dana', 'Eve', 'Frank', 'Grace', 'Heidi'];
  const baseDate = new Date('2025-07-01');
  const result = [];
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

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const limit = parseInt(searchParams.get('limit') || '20', 10);
  if (!tasks.length || tasks.length < limit) {
    tasks = generateTasks(limit) as Task[];
  }
  return NextResponse.json(tasks.slice(0, limit));
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  const { id, ...rest } = body;
  const idx = tasks.findIndex((t) => t.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: 'Task not found' }, { status: 404 });
  }
  tasks[idx] = { ...tasks[idx], ...rest };
  return NextResponse.json(tasks[idx]);
}
