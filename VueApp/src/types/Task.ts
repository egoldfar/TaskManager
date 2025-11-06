export type Stage = 'Completed' | 'To Do' | 'In Progress'
export type Priority = 'high' | 'medium' | 'low' 

export class Task {

private static counter: number = 1;

  id: number = Task.counter++
  title: string
  description?: string
  dueDate?: Date
  priority?: Priority
  currentStage: Stage

  constructor({
    title,
    description,
    dueDate,
    priority,
    currentStage,
  }: {
    title: string
    description?: string
    dueDate?: Date
    priority?: Priority
    currentStage: Stage
  }) {
    this.title = title
    this.description = description
    this.dueDate = dueDate
    this.priority = priority
    this.currentStage = currentStage
  }

}
