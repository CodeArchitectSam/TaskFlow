import { useForm } from "@inertiajs/react";
import { Input } from '@/components/ui/input';
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import React from "react";
import { useTaskForm } from "@/contexts/TaskFormContext";

const TaskForm = () => {
    const {
        isOpen,
        setIsOpen,
        editingTask,
        setEditingTask,
        projectsAll,
        setToastMessage,
        setToastType,
        setShowToast,
    } = useTaskForm();

    const { data, setData, post, put, processing, reset, errors, clearErrors } = useForm({
        project_id: editingTask ? String(editingTask.project_id) : "",
        title: editingTask ? editingTask.title : "",
        description: editingTask ? editingTask.description || "" : "",
        status: editingTask ? editingTask.status : "",
        start_date: editingTask ? editingTask.start_date : "",
        end_date: editingTask ? editingTask.end_date : "",
    });

    React.useEffect(() => {
        if (editingTask) {
            setData({
                project_id: String(editingTask.projectId), // Using task.id as project_id for now
                title: editingTask.title,
                description: editingTask.description || "",
                status: editingTask.status,
                start_date: editingTask.start_date ? editingTask.start_date : "",
                end_date: editingTask.end_date ? editingTask.end_date : "",
            });
        } else {
            reset();
        }
    }, [editingTask]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        clearErrors();
        if (editingTask) {
            put(route("tasks.update", editingTask.id), {
                onSuccess: () => {
                    setEditingTask(null);
                    reset();
                    setIsOpen(false);
                },
                onError: () => {
                    setToastMessage("Error updating task.");
                    setToastType("error");
                    setShowToast(true);
                }
            });
        } else {
            post(route("tasks.store"), {
                onSuccess: () => {
                    reset();
                    setIsOpen(false);
                },
                onError: () => {
                    setToastMessage("Error creating task.");
                    setToastType("error");
                    setShowToast(true);
                }
            });
        }
    };

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetContent className="max-h-[100vh] w-full sm:max-w-lg flex flex-col">
                <form onSubmit={handleSubmit} className="flex flex-col h-full">
                    <SheetHeader className="sticky top-0 bg-background z-10 border-b p-4 shrink-0">
                        <SheetTitle>{editingTask ? 'Edit Task' : 'Create New Task'}</SheetTitle>
                    </SheetHeader>
                    <div className="flex-1 overflow-y-auto p-4">
                        <div className="space-y-4 py-2">
                            <div className="grid gap-2">
                                <Label>Project</Label>
                                <Select
                                    value={data.project_id}
                                    onValueChange={value => setData("project_id", value)}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a project" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {projectsAll.map((project) => (
                                            <SelectItem key={project.id} value={String(project.id)}>
                                                {project.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.project_id && <p className="text-red-500 text-xs">Project is required</p>}
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    id="title"
                                    value={data.title}
                                    onChange={e => setData("title", e.target.value)}
                                    required
                                />
                                {errors.title && <p className="text-red-500 text-xs">{errors.title}</p>}
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="description">Description</Label>
                                <Textarea
                                    id="description"
                                    value={data.description}
                                    onChange={e => setData("description", e.target.value)}
                                />
                                {errors.description && <p className="text-red-500 text-xs">{errors.description}</p>}
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="status">Status</Label>
                                    <Select
                                        value={editingTask ? data.status : 'in_progress'}
                                        onValueChange={value => setData("status", value)}
                                        disabled={!editingTask}
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Select status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="in_progress">In Progress</SelectItem>
                                            <SelectItem value="completed">Completed</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.status && <p className="text-red-500 text-xs">{errors.status}</p>}
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="start_date">Start Date</Label>
                                    <Input
                                        id="start_date"
                                        type="date"
                                        value={data.start_date}
                                        onChange={e => setData("start_date", e.target.value)}
                                    />
                                    {errors.start_date && <p className="text-red-500 text-xs">{errors.start_date}</p>}
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor="end_date">End Date</Label>
                                    <Input
                                        id="end_date"
                                        type="date"
                                        value={data.end_date}
                                        onChange={e => setData("end_date", e.target.value)}
                                    />
                                    {errors.end_date && <p className="text-red-500 text-xs">{errors.end_date}</p>}
                                </div>
                            </div>
                        </div>
                    </div>
                    <SheetFooter className="sticky bottom-0 bg-background z-10 border-t p-4 shrink-0">
                        <Button type="submit">{editingTask ? 'Update' : 'Create'}</Button>
                        <SheetClose asChild>
                            <Button variant="outline">Close</Button>
                        </SheetClose>
                    </SheetFooter>
                </form>
            </SheetContent>
        </Sheet>
    );
};

export default TaskForm; 