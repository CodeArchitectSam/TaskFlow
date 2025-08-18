import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Project {
    id: number;
    name: string;
    description?: string;
}

interface Task {
    id: number;
    project_id: number;
    title: string;
    description?: string;
    status: string;
    start_date: string;
    end_date: string;
    hours_logged_today?: number;
    subTasks?: any[];
}

interface TaskFormContextType {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    editingTask: Task | null;
    setEditingTask: (task: Task | null) => void;
    projectsAll: Project[];
    setProjectsAll: (projects: Project[]) => void;
    toastMessage: string;
    setToastMessage: (msg: string) => void;
    toastType: "success" | "error";
    setToastType: (type: "success" | "error") => void;
    showToast: boolean;
    setShowToast: (show: boolean) => void;
    openCreateForm: () => void;
    openEditForm: (task: Task) => void;
}

const TaskFormContext = createContext<TaskFormContextType | undefined>(undefined);

export const useTaskForm = () => {
    const context = useContext(TaskFormContext);
    if (context === undefined) {
        throw new Error('useTaskForm must be used within a TaskFormProvider');
    }
    return context;
};

interface TaskFormProviderProps {
    children: ReactNode;
}

export const TaskFormProvider: React.FC<TaskFormProviderProps> = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [projectsAll, setProjectsAll] = useState<Project[]>([]);
    const [toastMessage, setToastMessage] = useState("");
    const [toastType, setToastType] = useState<"success" | "error">("success");
    const [showToast, setShowToast] = useState(false);

    const openCreateForm = () => {
        setEditingTask(null);
        setIsOpen(true);
    };

    const openEditForm = (task: Task) => {
        setEditingTask(task);
        setIsOpen(true);
    };

    const value = {
        isOpen,
        setIsOpen,
        editingTask,
        setEditingTask,
        projectsAll,
        setProjectsAll,
        toastMessage,
        setToastMessage,
        toastType,
        setToastType,
        showToast,
        setShowToast,
        openCreateForm,
        openEditForm,
    };

    return (
        <TaskFormContext.Provider value={value}>
            {children}
        </TaskFormContext.Provider>
    );
}; 