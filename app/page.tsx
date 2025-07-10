import React from 'react'
import TaskPage from './task-page'

async function getTasks(limit = 20) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/tasks?limit=${limit}`, { cache: 'no-store' })
  if (!res.ok) throw new Error('Failed to fetch tasks')
  return res.json()
}

export default async function page() {
  const TASKS = await getTasks(400)
  return (
    <TaskPage allTasks={TASKS} />
  )
}
