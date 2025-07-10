export type Task = {
  id: number;
  name: string;
  status: 'Todo' | 'In Progress' | 'Blocked' | 'Done';
  priority: 'High' | 'Medium' | 'Low';
  phase: 'Design' | 'Development' | 'Testing' | 'Deployment';
  dateAdded: string;
  assignee: string;
};
