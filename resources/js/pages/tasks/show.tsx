import { BreadcrumbItem } from "@/types";
import { useEffect, useState } from "react";
import AppLayout from '@/layouts/app-layout';
import Toast from "@/components/toast";
import TaskForm from "./modals/TaskForm";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs";
import { useTaskForm } from '@/contexts/TaskFormContext';
import SubTaskForm from "./modals/subTaskForm";
import TaskDetailTitle from "./components/TaskDetailTitle";
import TaskDetailHeader from "./components/TaskDetailHeader";
import SubTaskList from "./components/SubTaskList";
import { useForm } from "@inertiajs/react";
import TimeLogForm from "./modals/TimeLogForm";
import TimeLog from "./components/TimeLog";

interface Project {
    id: number;
    name: string;
}

interface Task {
    id: number;
    title: string;
    description?: string;
    status: string;
    start_date: string;
    end_date: string;
    hours_logged_today?: number;
    subtasks?: SubTask[];
}

interface SubTask {
    id: number;
    title: string;
    completed: number;
}

interface TimeLog {
    id: number;
    start_time: string | null;
    end_time: string | null;
    duration?: number | null;
}

interface Props {
    projectsAll: Project[];
    task: Task;
    flash: {
        success?: string;
        error?: string;
    };
}

export default function Show({ projectsAll, task, flash }: Props) {

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: "Tasks",
            href: "/tasks",
        },
        {
            title: "Task Details",
            href: `/tasks/${task.id}`,
        },
    ];

    const [isSubTaskFormOpen, setIsSubTaskFormOpen] = useState(false);
    const [isTimeLogFormOpen, setIsTimeLogFormOpen] = useState(false);
    const [editingSubTask, setEditingSubTask] = useState<{ id: number; task_id: number; title: string; completed: boolean } | null>(null);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const [toastType, setToastType] = useState<"success" | "error">("success");
    const [subtasks, setSubtasks] = useState([]);

    const { data: subTaskComplete, setData: setSubTaskComplete, put } = useForm({
        id: "",
        completed: 0,
    });

    const { data: taskComplete, setData: setTaskComplete, put: putTaskComplete } = useForm({
        id: "",
        title: "",
        project_id: "",
        status: "",
    });

    const { data: timeLog, setData: setTimeLog, post: postTimeLog } = useForm({
        task_id: "",
        task: "",
        sub_task_id: "",
        sub_task: "",
        start_time: "",
        end_time: "",
    });

    const { openEditForm, setProjectsAll } = useTaskForm();

    const editTask = (task: Task) => {
        task.start_date = task.start_date ? task.start_date.split(" ")[0] : "";
        task.end_date = task.end_date ? task.end_date.split(" ")[0] : "";
        openEditForm(task);
    }

    useEffect(() => {
        if (flash.success) {
            setShowToast(true);
            setToastMessage(flash.success);
            setToastType("success");
        }
        if (flash.error) {
            setShowToast(true);
            setToastMessage(flash.error);
            setToastType("error");
        }
    }, [flash]);

    useEffect(() => {
        if (showToast) {
            const timer = setTimeout(() => {
                setShowToast(false);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [showToast]);

    useEffect(() => {
        setProjectsAll(projectsAll);
    }, [projectsAll]);

    useEffect(() => {
        if (task.subtasks) {
            setSubtasks(task.subtasks);
        }
    }, [task.subtasks]);

    useEffect(() => {
        handleMarkSubTaskAsDone();
    }, [subTaskComplete]);

    useEffect(() => {
        handleMarkTaskAsDone();
    }, [taskComplete]);

    useEffect(() => {
        if (timeLog.task_id || timeLog.sub_task_id) {
            setIsTimeLogFormOpen(true);
            return;
        }
    }, [timeLog]);

    const handleMarkTaskAsDone = () => {

        if (!taskComplete.id) {
            return;
        }

        if (!confirm(`Are you sure you want to mark task as complete?`)) {
            return;
        }

        putTaskComplete(route("tasks.update", taskComplete.id), {
            onSuccess: () => {
                setTaskComplete({
                    id: "",
                    title: "",
                    project_id: "",
                    status: "",
                });
            },
            onError: () => { }
        });
    };

    const handleMarkSubTaskAsDone = () => {

        if (!subTaskComplete.id) {
            return;
        }

        if (!confirm(`Are you sure you want to mark subtask as complete?`)) {
            return;
        }

        put(route("subtasks.update", subTaskComplete.id), {
            onSuccess: () => {
                setSubTaskComplete({
                    id: "",
                    completed: 0,
                });
            },
            onError: () => {

            }
        });
    };

    const handleEditSubtask = (subtask: any) => {
        setEditingSubTask(subtask);
        setIsSubTaskFormOpen(true);
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0'); // Ensure two digits for day
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Ensure two digits for month
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    };

    const formatTime = (timeString: string) => {
        const time = timeString.split(':');
        const hours = parseInt(time[0]);
        const minutes = parseInt(time[1]);
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const formattedHours = hours % 12 || 12; // Convert to 12-hour format
        const formattedMinutes = String(minutes).padStart(2, '0'); // Ensure two digits for minutes
        return `${formattedHours}:${formattedMinutes} ${ampm}`;
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <TaskDetailTitle />
            {showToast && (
                <Toast show={showToast} type={toastType} message={toastMessage} />
            )}
            <div className="mx-auto px-4 w-full">
                <TaskDetailHeader
                    task={task}
                    editTask={editTask}
                    setTaskComplete={setTaskComplete}
                    setTimeLog={setTimeLog}
                    formatDate={formatDate}
                />
                <Tabs defaultValue="sub-tasks">
                    <TabsList className='bg-sky-100'>
                        <TabsTrigger key="sub-tasks" value="sub-tasks">
                            Sub Tasks
                        </TabsTrigger>
                        <TabsTrigger key="timelog" value="timelog">
                            Time Log
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="sub-tasks" key="sub-tasks">
                        <SubTaskList
                            task={task}
                            subtasks={subtasks}
                            setSubtasks={setSubtasks}
                            setEditingSubTask={setEditingSubTask}
                            setIsSubTaskFormOpen={setIsSubTaskFormOpen}
                            handleEditSubtask={handleEditSubtask}
                            setSubTaskComplete={setSubTaskComplete}
                            setIsTimeLogFormOpen={setIsTimeLogFormOpen}
                            setTimeLog={setTimeLog}
                        />
                    </TabsContent>
                    <TabsContent value="timelog" key="timelog">
                        <TimeLog
                            taskId={task.id}
                            formatDate={formatDate}
                            formatTime={formatTime}
                        />
                    </TabsContent>
                </Tabs>
            </div>
            <TaskForm />
            <SubTaskForm
                taskId={task.id}
                isOpen={isSubTaskFormOpen}
                setIsOpen={setIsSubTaskFormOpen}
                editingSubTask={editingSubTask}
                setEditingSubTask={setEditingSubTask}
                setToastMessage={setToastMessage}
                setToastType={setToastType}
                setShowToast={setShowToast}
            />
            <TimeLogForm
                isTimeLogFormOpen={isTimeLogFormOpen}
                setIsTimeLogFormOpen={setIsTimeLogFormOpen}
                timeLog={timeLog}
                setToastMessage={setToastMessage}
                setToastType={setToastType}
                setShowToast={setShowToast}
            />
        </AppLayout >
    );
}
