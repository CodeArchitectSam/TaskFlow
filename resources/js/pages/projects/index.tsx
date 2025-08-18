import { BreadcrumbItem } from "@/types";
import { useForm, router } from "@inertiajs/react";
import { useEffect, useState } from "react";
import { CheckCircle2, Folder, Pencil, Plus, Trash2, XCircle } from 'lucide-react';
import {
    ListTodo,
    ListChecks,
    Clock,
    CalendarClock,
    ArrowRight
} from 'lucide-react';
import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';

interface Project {
    id: number;
    name: string;
    description: string;
}

interface Props {
    projects: Project[];
    flash: {
        success?: string;
        error?: string;
    };
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: "Projects",
        href: "/projects",
    },
];

export default function Index({ projects, flash }: Props) {
    
    const [isOpen, setIsOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const [toastType, setToastType] = useState<"success" | "error">("success");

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

    const { data, setData, post, put, processing, reset, delete: destroy } = useForm({
        name: "",
        description: "",
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (editingProject) {
            put(route("projects.update", editingProject.id), {
                onSuccess: () => {
                    reset();
                    setIsOpen(false);
                }
            });
        } else {
            post(route("projects.store"), {
                onSuccess: () => {
                    reset();
                    setIsOpen(false);
                }
            });
        }
    };

    const handleEdit = (project: Project) => {
        setEditingProject(project);
        setData({ name: project.name, description: project.description });
        setIsOpen(true);
    }

    const handleDelete = (projectId: number) => {
        if (confirm("Are you sure you want to delete this project?")) {
            destroy(route("projects.destroy", projectId), {
                onSuccess: () => {
                    setToastMessage("Project deleted successfully.");
                    setToastType("success");
                    setShowToast(true);
                }
            });
        }
    };

    const handleViewTasks = (projectId: number) => {
        router.visit(route('tasks.index', { project_id: projectId }), {});
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                {showToast && (
                    <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 rounded-lg p-4 shadow-lg ${toastType === 'success' ? 'bg-green-500' : 'bg-red-500'} text-white animate-in fade-in slide-in-from-top-5`}>
                        {toastType === 'success' ? (
                            <CheckCircle2 className="h-5 w-5" />
                        ) : (
                            <XCircle className="h-5 w-5" />
                        )}
                        <span>{toastMessage}</span>
                    </div>
                )}

                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Projects</h1>

                    <Dialog open={isOpen} onOpenChange={setIsOpen}>
                        <DialogTrigger asChild>
                            <Button variant="outline" onClick={() => {
                                setEditingProject(null);
                                reset();
                            }}>
                                <Plus className="h-4 w-4" />
                                Create New Project
                            </Button>
                        </DialogTrigger>

                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle className="mb-1">{editingProject ? 'Edit Project' : 'Create New Project'}</DialogTitle>
                            </DialogHeader>
                            <hr />

                            <form onSubmit={handleSubmit}>
                                <div className="space-y-2 mb-4">
                                    <label htmlFor="title">Name</label>
                                    <Input
                                        id="title"
                                        value={data.name}
                                        onChange={(e) => setData({ ...data, name: e.target.value })}
                                        required
                                    />
                                </div>

                                <div className="space-y-2 mb-4">
                                    <label htmlFor="description">Description</label>
                                    <Textarea
                                        id="description"
                                        value={data.description}
                                        onChange={(e) => setData({ ...data, description: e.target.value })}
                                    />
                                </div>

                                <hr className="mb-4" />

                                <Button type="submit" disabled={processing} className="float-right">
                                    {editingProject ? 'Update' : 'Create'}
                                </Button>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>

                {/* No projects to show */}
                {projects.length === 0 && (
                    <div className="text-center text-gray-500 mt-10">
                        <p className="text-lg">No projects found.</p>
                        <p className="mt-2">Create your first project to get started.</p>
                    </div>
                )}

                {/* Projects grid */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 h-fit"
                        >
                            {/* Header with gradient */}
                            <div className="bg-gradient-to-r from-blue-50 to-purple-50 px-6 py-4 border-b border-gray-100">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-semibold text-lg text-gray-800 flex items-center gap-2">
                                        <Folder className="h-5 w-5 text-blue-400" />
                                        <span className="truncate max-w-[180px]">{project.name}</span>
                                    </h3>
                                    <div className="flex gap-1">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleEdit(project)}
                                            className="h-8 w-8 p-0 text-gray-400 hover:bg-blue-50 hover:text-blue-400"
                                        >
                                            <Pencil className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleDelete(project.id)}
                                            className="h-8 w-8 p-0 text-gray-400 hover:bg-red-50 hover:text-red-400"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                {project.description &&
                                    <p className="text-sm text-gray-500 mb-5 line-clamp-3 leading-relaxed">
                                        {project.description}
                                    </p>
                                }

                                {/* Stats grid */}
                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div className="bg-blue-50 rounded-lg p-3 flex items-center gap-3">
                                        <div className="bg-blue-100 p-2 rounded-full">
                                            <ListTodo className="h-4 w-4 text-blue-500" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500">Tasks</p>
                                            <p className="font-medium text-gray-700">{project.task_count}</p>
                                        </div>
                                    </div>

                                    <div className="bg-green-50 rounded-lg p-3 flex items-center gap-3">
                                        <div className="bg-green-100 p-2 rounded-full">
                                            <ListChecks className="h-4 w-4 text-green-500" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500">Subtasks</p>
                                            <p className="font-medium text-gray-700">{project.sub_task_count}</p>
                                        </div>
                                    </div>

                                    <div className="bg-purple-50 rounded-lg p-3 flex items-center gap-3">
                                        <div className="bg-purple-100 p-2 rounded-full">
                                            <Clock className="h-4 w-4 text-purple-500" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500">Total Hours</p>
                                            <p className="font-medium text-gray-700">{project.hours_logged}</p>
                                        </div>
                                    </div>

                                    <div className="bg-orange-50 rounded-lg p-3 flex items-center gap-3">
                                        <div className="bg-orange-100 p-2 rounded-full">
                                            <CalendarClock className="h-4 w-4 text-orange-500" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500">Today</p>
                                            <p className="font-medium text-gray-700">{project.hours_logged_today}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Footer button */}
                                <Button
                                    variant="outline"
                                    className="w-full border-gray-200 text-gray-600 hover:bg-blue-50 hover:text-blue-500 hover:border-blue-200 transition-colors flex items-center justify-center gap-2 py-2"
                                    onClick={() => handleViewTasks(project.id)}
                                >
                                    View Tasks
                                    <ArrowRight className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}