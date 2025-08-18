export interface Task {
    id: number;
    title: string;
    description?: string;
    status: string;
    start_date: string;
    end_date: string;
    hours_logged_today?: number;
    subtasks?: SubTask[];
}

export interface SubTask {
    id: number;
    title: string;
    completed: number;
}

export interface TimeLogFormData {
    task_id: string;
    task: string;
    sub_task_id: string;
    sub_task: string;
    start_time: string;
    end_time: string;
}

export interface TaskCompleteData {
    id: string;
    title: string;
    project_id: string;
    status: string;
}

export interface TaskDetailHeaderProps {
    task: Task;
    editTask: (task: Task) => void;
    setTaskComplete: (data: TaskCompleteData) => void;
    setTimeLog: (data: TimeLogFormData) => void;
    formatDate: (dateString: string) => string;
}

export interface SubTaskListProps {
    task: Task;
    subtasks: SubTask[];
    setSubtasks: React.Dispatch<React.SetStateAction<SubTask[]>>;
    setEditingSubTask: React.Dispatch<React.SetStateAction<SubTask | null>>;
    setIsSubTaskFormOpen: React.Dispatch<React.SetStateAction<boolean>>;
    handleEditSubtask: (task: SubTask) => void;
    setSubTaskComplete: (data: SubTask) => void;
    setIsTimeLogFormOpen: React.Dispatch<React.SetStateAction<boolean>>;
    setTimeLog: (data: SubTask) => void;
}

export interface SortableSubtaskItemProps {
    task: Task;
    subtask: SubTask;
    handleEditSubtask: (task: SubTask) => void;
    setSubTaskComplete: (data: SubTask) => void;
    setIsTimeLogFormOpen: React.Dispatch<React.SetStateAction<boolean>>;
    setTimeLog: (data: SubTask) => void;
}

export interface SubTaskFormProps {
    taskId: number;
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    editingSubTask: { id: number; task_id: number; title: string; completed: boolean } | null;
    setEditingSubTask: (subTask: { id: number; task_id: number; title: string; completed: boolean } | null) => void;
    setToastMessage: (message: string) => void;
    setToastType: (type: "success" | "error") => void;
    setShowToast: (show: boolean) => void;
}
