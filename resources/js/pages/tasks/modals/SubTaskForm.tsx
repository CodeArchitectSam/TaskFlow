import { useForm } from "@inertiajs/react";
import { Input } from '@/components/ui/input';
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import React from "react";
import { SubTaskFormProps } from "@/types/task";

const SubTaskForm = ({
    taskId,
    isOpen,
    setIsOpen,
    editingSubTask,
    setEditingSubTask,
    setToastMessage,
    setToastType,
    setShowToast,
}: SubTaskFormProps) => {

    const { data, setData, post, put, processing, reset, errors, clearErrors } = useForm({
        id: editingSubTask ? String(editingSubTask.id) : "",
        task_id: taskId ? taskId : "",
        title: editingSubTask ? editingSubTask.title : "",
        completed: editingSubTask ? editingSubTask.completed : false,
    });

    React.useEffect(() => {
        if (editingSubTask) {
            setData({
                id: String(editingSubTask.id),
                task_id: String(editingSubTask.task_id),
                title: editingSubTask.title,
                completed: editingSubTask.completed,
            });
        } else {
            reset();
            setData({
                task_id: String(taskId),
            });
        }
    }, [editingSubTask]);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        clearErrors();
        if (editingSubTask) {
            put(route("subtasks.update", editingSubTask.id), {
                onSuccess: () => {
                    setEditingSubTask(null);
                    reset();
                    setIsOpen(false);
                },
                onError: () => {
                    setToastMessage("Error updating sub task.");
                    setToastType("error");
                    setShowToast(true);
                }
            });
        } else {
            setData("task_id", taskId);
            post(route("subtasks.store"), {
                onSuccess: () => {
                    reset();
                    setIsOpen(false);
                },
                onError: () => {
                    setToastMessage("Error creating sub task.");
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
                        <SheetTitle>{editingSubTask ? 'Edit Sub Task' : 'Create New Sub Task'}</SheetTitle>
                    </SheetHeader>
                    <div className="flex-1 overflow-y-auto p-4">
                        <div className="space-y-4 py-2">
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
                            <input type="hidden" name="task_id" value={data.task_id} />
                            <div className="grid gap-2">
                                <Label htmlFor="description">Completed</Label>
                                <Input
                                    id="completed"
                                    type="checkbox"
                                    className="h-4 w-4"
                                    checked={data.completed == 1 ? 'checked' : ''}
                                    onChange={e => setData("completed", e.target.checked)}
                                />
                                {errors.completed && <p className="text-red-500 text-xs">{errors.completed}</p>}
                            </div>
                        </div>
                    </div>
                    <SheetFooter className="sticky bottom-0 bg-background z-10 border-t p-4 shrink-0">
                        <Button type="submit">{editingSubTask ? 'Update' : 'Create'}</Button>
                        <SheetClose asChild>
                            <Button variant="outline">Close</Button>
                        </SheetClose>
                    </SheetFooter>
                </form>
            </SheetContent>
        </Sheet>
    );
};

export default SubTaskForm; 