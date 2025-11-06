import { ref, /*computed,*/ nextTick, markRaw /*onMounted, onUnmounted*/ } from 'vue'
import type { Component } from 'vue'
import { useRouter } from 'vue-router'
import { format, isAfter, isBefore } from 'date-fns'
import { Task } from '@/types/Task'
import { useTaskStore } from '@/stores/taskStore'
import { useGoalStore } from '@/stores/goalStore'
import type { Goal } from '@/types/Goal'

export function useCalendarLogic() {
  const router = useRouter()
  const taskStore = useTaskStore()
  const goalStore = useGoalStore()

  const selectedSlot = ref<{ date: string; time: string; endTime?: string } | null>(null)
  const calendarComponent = ref<Component | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const calendarOptions = ref<any>({})
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const calendarApi = ref<any>(null)
  const tasks = ref<Task[]>([])
  const selectedEvent = ref<Task | null>(null)
  const selectedTask = ref<Task | null>(null)
  const selectedDate = ref<Date>(new Date()) // Track the selected date from date picker - defaults to today
  const previousViewType = ref<string | null>(null) // Track previous view to detect view changes
  const isInitialLoad = ref(true) // Track if this is the first calendar load
  const dateClickInProgress = ref(false) // Track if a date click is in progress
  const datePickerNavigationInProgress = ref(false) // Track if navigation is from date picker
  const todaysTasks = ref<Task[]>([])
  const todaysGoals = ref<{ starts: Goal[]; targets: Goal[] }>({ starts: [], targets: [] })
  const upcomingTasks = ref<Task[]>([])
  const pastTasks = ref<Task[]>([])
  const selectedFilter = ref('all')
  const showEventDialog = ref(false)
  const showTaskDialog = ref(false)
  const showSlotChoiceDialog = ref(false)

  // Function to handle calendar resize
  function handleCalendarResize() {
    if (calendarApi.value) {
      // Small delay to allow DOM to update
      setTimeout(() => {
        calendarApi.value.updateSize()
      }, 300)
    }
  }

  // Setup resize observer and listeners
  let resizeObserver: ResizeObserver | null = null
  let sidebarObserver: MutationObserver | null = null
  let todayButtonListener: ((e: Event) => void) | null = null
  let toolbarObserver: MutationObserver | null = null

  function setupResizeHandling() {
    // Listen for window resize
    window.addEventListener('resize', handleCalendarResize)

    // Use a more reliable approach with intersection observer for sidebar changes
    setTimeout(() => {
      const sidebarWrapper = document.querySelector('[data-slot="sidebar-wrapper"]')
      const mainContent =
        document.querySelector('[data-slot="sidebar-inset"]') || document.querySelector('main')

      if (sidebarWrapper && mainContent) {
        // Watch for sidebar state changes
        sidebarObserver = new MutationObserver((mutations) => {
          mutations.forEach((mutation) => {
            if (
              mutation.type === 'attributes' &&
              (mutation.attributeName === 'data-state' || mutation.attributeName === 'class')
            ) {
              handleCalendarResize()
            }
          })
        })
        sidebarObserver.observe(sidebarWrapper, {
          attributes: true,
          attributeFilter: ['data-state', 'class', 'style'],
        })

        // Also observe the main content area for size changes
        resizeObserver = new ResizeObserver(() => {
          // Debounce the resize calls
          handleCalendarResize()
        })
        resizeObserver.observe(mainContent)
      }

      // Listen for sidebar trigger clicks
      document.addEventListener('click', (e) => {
        const target = e.target as Element
        if (target?.closest('[data-sidebar="trigger"]')) {
          // Delay to allow sidebar animation to complete
          setTimeout(handleCalendarResize, 350)
        }
      })
    }, 100)
  }

  function cleanupResizeHandling() {
    window.removeEventListener('resize', handleCalendarResize)
    document.removeEventListener('click', handleCalendarResize)
    if (resizeObserver) {
      resizeObserver.disconnect()
      resizeObserver = null
    }
    if (sidebarObserver) {
      sidebarObserver.disconnect()
      sidebarObserver = null
    }
    if (todayButtonListener) {
      document.removeEventListener('click', todayButtonListener, true)
      todayButtonListener = null
    }
    if (toolbarObserver) {
      toolbarObserver.disconnect()
      toolbarObserver = null
    }
  }

  // Helper functions
  function formatDate(dateString: string) {
    if (!dateString) return ''
    return format(new Date(dateString), 'MMM d, yyyy h:mm a')
  }

  function formatTime(dateString: string) {
    if (!dateString) return ''
    return format(new Date(dateString), 'h:mm a')
  }

  function handleTaskClick(event: Task) {
    selectedEvent.value = event
    showEventDialog.value = true
  }

  function getTaskColor(task: Task): string {
    if (task.currentStage === 'Completed') return '#10b981' // green
    if (task.priority === 'high') return '#ef4444' // red
    if (task.priority === 'medium') return '#f59e0b' // orange
    if (task.priority === 'low') return '#3b82f6' // blue
    return '#6b7280' // gray default
  }

  function getGoalColor(goal: Goal): string {
    // Gold if completed, silver otherwise
    return goal.completed ? '#FFD700' : '#C0C0C0'
  }

  function handleDateChange(date: Date) {
    console.log('handleDateChange called with', date)
    selectedDate.value = date
    // Set flag to prevent handleCalendarNavigation from interfering
    datePickerNavigationInProgress.value = true

    // Navigate calendar to the selected date
    if (calendarApi.value) {
      console.log('Calling gotoDate')
      calendarApi.value.gotoDate(date)
    }

    // Refresh the tasks for the selected date
    const selectedDateStr = format(selectedDate.value, 'yyyy-MM-dd')
    todaysTasks.value = taskStore.tasks.filter((e: Task) => {
      if (!e.dueDate) return false
      const taskDate = new Date(e.dueDate).toISOString().split('T')[0]
      return taskDate === selectedDateStr
    })

    // Refresh the goals for the selected date
    todaysGoals.value = {
      starts: goalStore.goals.filter((g: Goal) => g.startDate === selectedDateStr),
      targets: goalStore.goals.filter((g: Goal) => g.targetDate === selectedDateStr),
    }

    // Update calendar styling
    updateCalendarStyles()

    // Reset the flag after calendar has processed the navigation
    setTimeout(() => {
      console.log('Clearing datePickerNavigationInProgress flag')
      datePickerNavigationInProgress.value = false
    }, 200)
  }
  function updateCalendarStyles() {
    if (!calendarApi.value) return

    // Remove previous selected-date class from all cells
    const allCells = document.querySelectorAll('.fc-day')
    allCells.forEach((cell) => {
      cell.classList.remove('fc-day-selected')
    })

    // Add selected-date class to the selected date cell
    const selectedDateStr = format(selectedDate.value, 'yyyy-MM-dd')
    const selectedCell = document.querySelector(`[data-date="${selectedDateStr}"]`)
    if (selectedCell) {
      selectedCell.classList.add('fc-day-selected')
    }
  }

  function goToTasksPage() {
    router.push('/tasks')
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function handleCalendarNavigation(info: any) {
    const currentViewType = info.view.type

    console.log('handleCalendarNavigation called', {
      currentViewType,
      isInitialLoad: isInitialLoad.value,
      datePickerNavigationInProgress: datePickerNavigationInProgress.value,
      dateClickInProgress: dateClickInProgress.value,
      previousViewType: previousViewType.value,
    })

    // Skip on initial load to keep today as selected date
    if (isInitialLoad.value) {
      isInitialLoad.value = false
      previousViewType.value = currentViewType
      setTimeout(() => updateCalendarStyles(), 100)
      console.log('Initial load, skipping')
      return
    }

    // Check if this is just a view type change (not navigation)
    const isViewChange =
      previousViewType.value !== null && previousViewType.value !== currentViewType
    previousViewType.value = currentViewType

    // Don't update selected date if:
    // 1. Only the view type changed
    // 2. A date click is in progress
    // 3. Navigation is from the date picker
    if (isViewChange || dateClickInProgress.value || datePickerNavigationInProgress.value) {
      // Just update styling without changing the date
      console.log('Skipping update', {
        isViewChange,
        dateClickInProgress: dateClickInProgress.value,
        datePickerNavigationInProgress: datePickerNavigationInProgress.value,
      })
      setTimeout(() => updateCalendarStyles(), 50)
      if (dateClickInProgress.value) {
        dateClickInProgress.value = false
      }
      return
    }

    // This is navigation (prev/next button), so update the selected date
    console.log('Processing navigation')
    let newDate: Date

    if (currentViewType === 'dayGridMonth') {
      // For month view, select the first day of the visible month
      newDate = new Date(info.view.currentStart)
    } else if (currentViewType === 'timeGridWeek') {
      // For week view, select Sunday (first day of the week)
      newDate = new Date(info.view.currentStart)
    } else if (currentViewType === 'timeGridDay') {
      // For day view, select the current displayed day
      newDate = new Date(info.view.currentStart)
    } else {
      newDate = new Date(info.view.currentStart)
    }

    console.log('Updating selectedDate to', newDate)
    // Update selected date
    selectedDate.value = newDate

    // Refresh the tasks for the selected date
    const selectedDateStr = format(selectedDate.value, 'yyyy-MM-dd')
    todaysTasks.value = taskStore.tasks.filter((e: Task) => {
      if (!e.dueDate) return false
      const taskDate = new Date(e.dueDate).toISOString().split('T')[0]
      return taskDate === selectedDateStr
    })

    // Refresh the goals for the selected date
    todaysGoals.value = {
      starts: goalStore.goals.filter((g: Goal) => g.startDate === selectedDateStr),
      targets: goalStore.goals.filter((g: Goal) => g.targetDate === selectedDateStr),
    }

    // Update calendar styling
    setTimeout(() => updateCalendarStyles(), 50)
  } // eslint-disable-next-line @typescript-eslint/no-explicit-any
  async function openCreateTaskDialogWithSlot(info: any) {
    const startDate = new Date(info.start)
    const endDate = new Date(info.end || info.start)

    const date = startDate.toISOString().split('T')[0] || ''
    const startTime = format(startDate, 'HH:mm')
    const endTimeFormatted = format(endDate, 'HH:mm')

    console.log('Calendar selection details:', {
      startDate,
      endDate,
      date,
      startTime,
      endTime: endTimeFormatted,
      originalInfo: info,
    })

    selectedSlot.value = {
      date: date,
      time: startTime,
      endTime: endTimeFormatted || startTime,
    }
    showSlotChoiceDialog.value = true
  }

  function handleRightClickDay(date: string) {
    selectedSlot.value = { date, time: '09:00', endTime: '10:00' }
    showSlotChoiceDialog.value = true
  }

  function handleSlotChoice() {
    showSlotChoiceDialog.value = false

    const navigationPath = {
      path: '/tasks/createTask',
      query: {
        date: selectedSlot.value?.date,
        time: selectedSlot.value?.time,
        endTime: selectedSlot.value?.endTime,
      },
    }
    router.push(navigationPath)
  }

  async function initializeCalendar() {
    const [
      { default: FullCalendar },
      { default: dayGridPlugin },
      { default: timeGridPlugin },
      { default: interactionPlugin },
    ] = await Promise.all([
      import('@fullcalendar/vue3'),
      import('@fullcalendar/daygrid'),
      import('@fullcalendar/timegrid'),
      import('@fullcalendar/interaction'),
    ])

    // Use tasks from the store
    tasks.value = taskStore.tasks

    const now = new Date()
    const selectedDateStr = format(selectedDate.value, 'yyyy-MM-dd')

    todaysTasks.value = taskStore.tasks.filter((e: Task) => {
      if (!e.dueDate) return false
      const taskDate = new Date(e.dueDate).toISOString().split('T')[0]
      return taskDate === selectedDateStr
    })

    todaysGoals.value = {
      starts: goalStore.goals.filter((g: Goal) => g.startDate === selectedDateStr),
      targets: goalStore.goals.filter((g: Goal) => g.targetDate === selectedDateStr),
    }

    upcomingTasks.value = taskStore.tasks.filter(
      (e: Task) => e.dueDate && isAfter(new Date(e.dueDate), now),
    )
    pastTasks.value = taskStore.tasks.filter(
      (e: Task) => e.dueDate && isBefore(new Date(e.dueDate), now),
    )
    calendarComponent.value = markRaw(FullCalendar)
    calendarOptions.value = {
      plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
      initialView: 'dayGridMonth',
      customButtons: {
        dayGridMonth: {
          text: 'Month',
          click: function () {
            if (calendarApi.value?.view.type !== 'dayGridMonth') {
              calendarApi.value?.changeView('dayGridMonth')
            }
          },
        },
        timeGridWeek: {
          text: 'Week',
          click: function () {
            if (calendarApi.value?.view.type !== 'timeGridWeek') {
              calendarApi.value?.changeView('timeGridWeek')
            }
          },
        },
        timeGridDay: {
          text: 'Day',
          click: function () {
            if (calendarApi.value?.view.type !== 'timeGridDay') {
              calendarApi.value?.changeView('timeGridDay')
            }
          },
        },
      },
      headerToolbar: {
        left: 'prev,next today',
        center: 'title',
        right: 'dayGridMonth,timeGridWeek,timeGridDay',
      },
      // Enable title clicking to show date picker
      titleFormat: { year: 'numeric', month: 'long' },
      height: 'auto',
      aspectRatio: 1.35,
      expandRows: true,
      dayMaxEventRows: true,
      // Enable keyboard navigation
      navLinks: true, // Make day/week names clickable
      navLinkDayClick: (date: Date) => {
        // Set flag to prevent handleCalendarNavigation from overriding our selected date
        dateClickInProgress.value = true
        // Update selected date and events
        handleDateChange(date)
        // Change to day view
        if (calendarApi.value) {
          calendarApi.value.changeView('timeGridDay', date)
        }
      },
      // Handle calendar navigation (prev/next/today buttons, view changes)
      datesSet: handleCalendarNavigation,
      // Add keyboard shortcuts
      windowResizeDelay: 100,
      eventDisplay: 'block',
      selectable: true,
      selectMirror: false,
      // Make calendar responsive
      handleWindowResize: true,
      stickyHeaderDates: false,
      // Capture calendar API when it's ready
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      viewDidMount: function (info: any) {
        if (!calendarApi.value) {
          calendarApi.value = info.view.calendar
          // Setup resize handling after calendar API is available
          nextTick(() => {
            setupResizeHandling()
            // Apply initial selected date styling
            setTimeout(() => updateCalendarStyles(), 100)

            // Add click handler for today button using event delegation
            // This ensures it works even when already in current month
            if (!todayButtonListener) {
              todayButtonListener = (e: Event) => {
                const target = e.target as HTMLElement
                // Check if clicked element is the today button or is inside it
                const todayButton = target.closest('.fc-today-button')
                if (todayButton) {
                  // Prevent default behavior
                  e.preventDefault()
                  e.stopPropagation()
                  e.stopImmediatePropagation()
                  // Always update to today
                  const today = new Date()
                  if (calendarApi.value) {
                    calendarApi.value.today()
                  }
                  handleDateChange(today)
                  return false
                }
              }
              // Use capture phase to intercept before FullCalendar
              document.addEventListener('click', todayButtonListener, true)

              // Function to replace the today button
              const replaceTodayButton = () => {
                const todayButtons = document.querySelectorAll('.fc-today-button')
                // If there are multiple buttons or the button doesn't have our marker, replace it
                todayButtons.forEach((btn, index) => {
                  const todayBtn = btn as HTMLButtonElement
                  if (index > 0 || !todayBtn.hasAttribute('data-custom-handler')) {
                    // Remove duplicates or unreplaced buttons
                    if (index > 0) {
                      todayBtn.remove()
                    } else if (!todayBtn.hasAttribute('data-custom-handler')) {
                      // Replace the first one if it doesn't have our handler
                      const newBtn = todayBtn.cloneNode(true) as HTMLButtonElement
                      newBtn.setAttribute('data-custom-handler', 'true')
                      newBtn.disabled = false
                      newBtn.removeAttribute('disabled')
                      newBtn.addEventListener(
                        'click',
                        (e) => {
                          e.preventDefault()
                          e.stopPropagation()
                          e.stopImmediatePropagation()
                          const today = new Date()
                          if (calendarApi.value) {
                            calendarApi.value.today()
                          }
                          handleDateChange(today)
                          return false
                        },
                        { capture: true },
                      )
                      todayBtn.parentNode?.replaceChild(newBtn, todayBtn)
                    }
                  }
                })
              }

              // Initial replacement
              setTimeout(replaceTodayButton, 200)

              // Watch for toolbar changes and replace button when it's re-rendered
              if (!toolbarObserver) {
                toolbarObserver = new MutationObserver(() => {
                  replaceTodayButton()
                })

                // Start observing after a delay to let calendar render
                setTimeout(() => {
                  const toolbar = document.querySelector('.fc-header-toolbar')
                  if (toolbar) {
                    toolbarObserver?.observe(toolbar, {
                      childList: true,
                      subtree: true,
                    })
                  }
                }, 300)
              }
            }
          })
        }
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      selectAllow: (selectInfo: any) => {
        const calendarApi = selectInfo.view.calendar
        // Get current view from calendar API since selectInfo.view is undefined
        const currentView = calendarApi.value?.view
        if (!currentView) {
          return false
        }

        // Only allow selection in week and day views, not month view
        const isWeekOrDayView =
          currentView.type === 'timeGridWeek' || currentView.type === 'timeGridDay'
        return isWeekOrDayView
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      taskClick: ({ task }: { task: any }) => {
        selectedTask.value = {
          id: task.id,
          title: task.title,
          dueDate: task.dueDate,
          description: task.description,
          currentStage: task.currentStage,
        }
        showTaskDialog.value = true
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      eventClick: (info: any) => {
        const task = taskStore.tasks.find((t: Task) => t.id === info.event.id)
        if (task) {
          selectedTask.value = task
          showTaskDialog.value = true
        }
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      dateClick: (info: any) => {
        // Set flag to prevent handleCalendarNavigation from overriding our selected date
        dateClickInProgress.value = true
        // Update selected date and events
        const clickedDate = new Date(info.dateStr)
        handleDateChange(clickedDate)
        // Change to day view
        const calendarApi = info.view.calendar
        calendarApi.changeView('timeGridDay', info.date)
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      select: (info: any) => {
        const [, time] = info.startStr.split('T')
        if (!time) return

        openCreateTaskDialogWithSlot(info)
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      taskDidMount(info: any) {
        info.el.style.whiteSpace = 'normal'
        info.el.style.overflow = 'visible'
        info.el.style.textOverflow = 'unset'

        info.el.addEventListener('mouseenter', (e: MouseEvent) => {
          const task = info.task
          const tooltip = document.createElement('div')
          tooltip.className = 'event-tooltip'
          tooltip.innerHTML = `
            <div class="bg-gray-900 text-white text-xs rounded-lg p-3 shadow-lg max-w-xs">
              <div class="font-semibold">${task.title}</div>
              <div class="text-gray-300 mt-1">${formatDate(task.startStr)}</div>
              ${task.endStr ? `<div class="text-gray-300">to ${formatDate(task.endStr)}</div>` : ''}
            </div>
          `
          tooltip.style.cssText = `
            position: absolute;
            z-index: 1000;
            pointer-events: none;
          `
          document.body.appendChild(tooltip)

          const updatePosition = (e: MouseEvent) => {
            tooltip.style.left = e.pageX + 10 + 'px'
            tooltip.style.top = e.pageY - 10 + 'px'
          }
          updatePosition(e)

          const mouseMoveHandler = (e: MouseEvent) => updatePosition(e)
          document.addEventListener('mousemove', mouseMoveHandler)

          info.el.addEventListener(
            'mouseleave',
            () => {
              document.removeEventListener('mousemove', mouseMoveHandler)
              tooltip.remove()
            },
            { once: true },
          )
        })
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      eventDidMount(info: any) {
        info.el.style.whiteSpace = 'normal'
        info.el.style.overflow = 'visible'
        info.el.style.textOverflow = 'unset'

        info.el.addEventListener('mouseenter', (e: MouseEvent) => {
          const event = info.event
          const tooltip = document.createElement('div')
          tooltip.className = 'event-tooltip'
          // Format date without time for all-day events
          const dateOnly = event.startStr ? format(new Date(event.startStr), 'MMM d, yyyy') : ''
          tooltip.innerHTML = `
            <div class="bg-gray-900 text-white text-xs rounded-lg p-3 shadow-lg max-w-xs">
              <div class="font-semibold">${event.title}</div>
              ${dateOnly ? `<div class="text-gray-300 mt-1">${dateOnly}</div>` : ''}
            </div>
          `
          tooltip.style.cssText = `
            position: absolute;
            z-index: 1000;
            pointer-events: none;
          `
          document.body.appendChild(tooltip)

          const updatePosition = (e: MouseEvent) => {
            tooltip.style.left = e.pageX + 10 + 'px'
            tooltip.style.top = e.pageY - 10 + 'px'
          }
          updatePosition(e)

          const mouseMoveHandler = (e: MouseEvent) => updatePosition(e)
          document.addEventListener('mousemove', mouseMoveHandler)

          info.el.addEventListener(
            'mouseleave',
            () => {
              document.removeEventListener('mousemove', mouseMoveHandler)
              tooltip.remove()
            },
            { once: true },
          )
        })
      },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      dayCellDidMount(info: any) {
        info.el.addEventListener('contextmenu', (e: MouseEvent) => {
          e.preventDefault()
          const date = info.date.toISOString().split('T')[0]
          handleRightClickDay(date)
        })
      },
      events: [
        // Add tasks
        ...taskStore.tasks
          .filter((e: Task) => e.dueDate)
          .map((e: Task) => ({
            id: `task-${e.id}`,
            title: e.title,
            start: new Date(e.dueDate!).toISOString().split('T')[0],
            allDay: true,
            description: e.description,
            priority: e.priority,
            currentStage: e.currentStage,
            backgroundColor: getTaskColor(e),
            borderColor: getTaskColor(e),
            textColor: '#fff',
            extendedProps: {
              type: 'task',
              task: e,
            },
          })),
        // Add goals - start dates
        ...goalStore.goals
          .filter((g: Goal) => g.startDate)
          .map((g: Goal) => ({
            id: `goal-start-${g.id}`,
            title: `Start: ${g.title} Goal`,
            start: g.startDate!,
            allDay: true,
            backgroundColor: getGoalColor(g),
            borderColor: getGoalColor(g),
            textColor: '#000',
            extendedProps: {
              type: 'goal',
              goalType: 'start',
              goal: g,
            },
          })),
        // Add goals - target dates
        ...goalStore.goals
          .filter((g: Goal) => g.targetDate)
          .map((g: Goal) => ({
            id: `goal-target-${g.id}`,
            title: `Target Completion: ${g.title} Goal`,
            start: g.targetDate!,
            allDay: true,
            backgroundColor: getGoalColor(g),
            borderColor: getGoalColor(g),
            textColor: '#000',
            extendedProps: {
              type: 'goal',
              goalType: 'target',
              goal: g,
            },
          })),
      ],
    }

    tasks.value = taskStore.tasks
  }

  // Cleanup function to be called on unmount
  function cleanup() {
    cleanupResizeHandling()
  }

  return {
    selectedSlot,
    calendarComponent,
    calendarOptions,
    calendarApi,
    tasks,
    selectedTask,
    selectedDate,
    todaysTasks,
    todaysGoals,
    upcomingTasks,
    pastTasks,
    selectedFilter,
    showTaskDialog,
    showSlotChoiceDialog,
    taskStore,

    formatDate,
    formatTime,
    handleTaskClick,
    handleDateChange,
    goToTasksPage,
    handleSlotChoice,
    initializeCalendar,
    openCreateTaskDialogWithSlot,
    handleRightClickDay,
    cleanup,
  }
}
