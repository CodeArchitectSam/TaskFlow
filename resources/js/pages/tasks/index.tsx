import { BreadcrumbItem } from "@/types";
import { Head, Link } from "@inertiajs/react";
import { useEffect, useState } from "react";
import AppLayout from '@/layouts/app-layout';
import Toast from "@/components/toast";
import TaskForm from "./modals/TaskForm";
import ProjectTask from "./components/ProjectTask";
import { useTaskForm } from "@/contexts/TaskFormContext";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface Project {
    id: number;
    name: string;
    description?: string;
    tasks: Task[];
}

interface Task {
    id: number;
    title: string;
    description?: string;
    status: string;
    start_date: string;
    end_date: string;
    hours_logged_today?: number;
    subTasks?: SubTask[];
}

interface SubTask {
    id: number;
    title: string;
    description?: string;
    timeLogs?: TimeLog[];
}

interface TimeLog {
    id: number;
    start_time: string | null;
    end_time: string | null;
    duration?: number | null;
}

interface Props {
    projectsAll: Project[];
    activeProjectId: number,
    flash: {
        success?: string;
        error?: string;
    };
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: "Tasks",
        href: "/tasks",
    },
];

export default function Index({ projectsAll, activeProjectId, flash }: Props) {
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const [toastType, setToastType] = useState<"success" | "error">("success");

    const { setIsOpen, setEditingTask, setProjectsAll, openCreateForm, openEditForm } = useTaskForm();

    useEffect(() => {
        setProjectsAll(projectsAll);
    }, [projectsAll, setProjectsAll]);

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

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Tasks" />
            <div className="w-full mx-auto p-4">
                <div className="mb-4 flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Tasks</h1>
                    {projectsAll.length != 0 && (
                        <Button className="cursor-pointer" variant={"outline"} onClick={() => {
                            openCreateForm();
                        }}>
                            <Plus className="h-4 w-4" />
                            Create New Task
                        </Button>
                    )}
                </div>
            </div>
            <div>
                {showToast && (
                    <Toast show={showToast} type={toastType} message={toastMessage} />
                )}
            </div>

            {/* no projects to show tasks */}
            {projectsAll.length === 0 && (
                <div className="text-center mt-10">
                    <p className="text-gray-500">No projects available to show tasks.</p>
                    <Link href="/projects" className="text-blue-500 hover:underline">
                        Create a new project
                    </Link>
                </div>
            ) || (
                    <ProjectTask
                        projects={projectsAll}
                        activeProjectId={activeProjectId}
                    />
                )}
            <TaskForm />
        </AppLayout >
    );
}
