import { useForm } from "@inertiajs/react";
import { Input } from '@/components/ui/input';
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import React, { useEffect } from "react";

const TimeLogForm = ({
    isTimeLogFormOpen,
    setIsTimeLogFormOpen,
    timeLog,
    setToastMessage,
    setToastType,
    setShowToast
}: {
    isTimeLogFormOpen: boolean;
    setIsTimeLogFormOpen: (open: boolean) => void;
    timeLog: { task_id: string; task: string; sub_task_id: string; sub_task: string; start_time: string; end_time: string } | null;
    setToastMessage: (message: string) => void;
    setToastType: (type: "success" | "error") => void;
    setShowToast: (show: boolean) => void
}) => {

    const { data, setData, post, put, processing, reset, errors, clearErrors } = useForm({
        task_id: timeLog?.task_id || "",
        sub_task_id: timeLog?.sub_task_id || "",
        start_time: timeLog?.start_time || "",
        end_time: timeLog?.end_time || "",
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        clearErrors();

        post(route("timelog.store"), {
            onSuccess: () => {
                reset();
                setIsTimeLogFormOpen(false);
            },
            onError: () => {
                setToastMessage("Error creating task.");
                setToastType("error");
                setShowToast(true);
            }
        });
    };

    useEffect(() => {
        if (timeLog) {
            setData("task_id", timeLog.task_id || "");
            setData("sub_task_id", timeLog.sub_task_id || "");
            setData("start_time", timeLog.start_time || "");
            setData("end_time", timeLog.end_time || "");
        }
    }, [timeLog]);

    return (
        <Sheet open={isTimeLogFormOpen} onOpenChange={setIsTimeLogFormOpen}>
            <SheetContent className="max-h-[100vh] max-w-md flex flex-col">
                <form onSubmit={handleSubmit} className="flex flex-col h-full">
                    <SheetHeader className="sticky top-0 bg-background z-10 border-b p-4 shrink-0">
                        <SheetTitle>Add Time Log</SheetTitle>
                    </SheetHeader>
                    <div className="flex-1 overflow-y-auto p-4">
                        <div className="space-y-4 py-2">
                            {timeLog?.task && (
                                <div className="grid gap-2">
                                    <Label>Task</Label>
                                    <Label className="block text-sm font-medium text-gray-700 border border-gray-300 rounded p-2">
                                        {timeLog?.task || ""}
                                    </Label>
                                </div>
                            )}
                            {timeLog?.sub_task_id && (
                                <div className="grid gap-2">
                                    <Label>Sub Task</Label>
                                    <Label className="block text-sm font-medium text-gray-700 border border-gray-300 rounded p-2">
                                        {timeLog?.sub_task || ""}
                                    </Label>
                                </div>
                            )}
                            <div className="grid gap-2">
                                <Label htmlFor="description">Start Time</Label>
                                <Input
                                    id="start_time"
                                    type="datetime-local"
                                    name="start_time"
                                    value={data.start_time}
                                    onChange={e => setData("start_time", e.target.value)}
                                    required
                                />
                                {errors.start_time && <p className="text-red-500 text-xs">{errors.start_time}</p>}
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="description">End Time</Label>
                                <Input
                                    id="end_time"
                                    type="datetime-local"
                                    name="end_time"
                                    value={data.end_time}
                                    onChange={e => setData("end_time", e.target.value)}
                                    required
                                />
                                {errors.end_time && <p className="text-red-500 text-xs">{errors.end_time}</p>}
                            </div>
                        </div>
                    </div>
                    <SheetFooter className="sticky bottom-0 bg-background z-10 border-t p-4 shrink-0">
                        <Button type="submit">Save</Button>
                        <SheetClose asChild>
                            <Button variant="outline">Close</Button>
                        </SheetClose>
                    </SheetFooter>
                </form>
            </SheetContent>
        </Sheet>
    );
};

export default TimeLogForm; 