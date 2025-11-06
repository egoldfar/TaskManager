export class Goal {
  private static counter: number = 1

  id: number = Goal.counter++
  title: string // Short name (e.g. "Learn Vue 3")
  description?: string // Optional longer explanation
  startDate?: string // When the goal begins
  targetDate?: string // Target completion date
  milestones: Milestone[] // Sub-steps toward the goal
  completed: boolean = false // True when goal is done

  constructor({
    title,
    description,
    startDate,
    targetDate,
    milestones,
  }: {
    title: string
    description?: string
    startDate?: string
    targetDate?: string
    milestones?: Milestone[]
  }) {
    this.title = title
    this.description = description
    this.startDate = startDate
    this.targetDate = targetDate
    // If no milestones, add default 'Halfway Done'
    if (!milestones || milestones.length === 0) {
      this.milestones = [
        { title: 'Halfway Done', done: false },
        { title: 'Goal Complete', done: false },
      ]
    } else {
      this.milestones = milestones
    }
    // Set initial completed state based on milestones
    this.updateCompletedStatus()
  }

  updateCompletedStatus(): void {
    if (this.milestones && this.milestones.length > 0) {
      const allDone = this.milestones.every((m) => m.done)
      this.completed = allDone
    }
  }

  get progress(): number {
    if (!this.milestones || this.milestones.length === 0) return 0
    const completed = this.milestones.filter((m) => m.done).length
    return Math.round((completed / this.milestones.length) * 100)
  }
}

export interface Milestone {
  title: string
  done: boolean
}
