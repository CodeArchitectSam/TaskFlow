interface User {
    id: number;
    name: string;
    email: string;
}

interface TaskStatusItem {
    name: string;
    value: number;
}

interface TimeLogDay {
    day: string;
    date: string;
    hours: number;
}

interface TimeLogData {
    timeLogDataCurrentMonth: TimeLogDay[];
    totalHoursCurrentMonth: number;
    totalHoursPreviousMonth: number;
    startOfMonth: string;
    now: string;
}

interface HoursPerTask {
    id: number;
    task: string;
    hours: number;
}

interface Project {
    id: number;
    name: string;
    tasks: number;
    subtasks: number;
    progress: number;
}

interface UpcomingTask {
    id: number;
    title: string;
    project: string;
    due: string;
    status: string;
}

interface DashboardStats {
    active_projects: number;
    total_tasks: number;
    overdue_tasks: number;
    tasks_attended_today: number;
    tasks_to_be_attended_today: number;
}

interface DashboardData {
    user: User;
    taskStatusData: TaskStatusItem[];
    timeLogData: TimeLogData;
    hoursPerTaskLastWeek: HoursPerTask[];
    projects: Project[];
    tasksToBeCompletedSoon: UpcomingTask[];
    stats: DashboardStats;
}

export interface DashboardProps {
    user: User;
    taskStatusData: TaskStatusItem[];
    timeLogData: TimeLogData;
    hoursPerTaskLastWeek: HoursPerTask[];
    projects: Project[];
    tasksToBeCompletedSoon: UpcomingTask[];
    stats: DashboardStats;
}