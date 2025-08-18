import { PlusCircle } from "lucide-react";
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import SortableSubtaskItem from "./SortableSubtaskItem";
import { useForm } from "@inertiajs/react";
import { useEffect } from "react";
import { SubTaskListProps } from "@/types/task";

const SubTaskList = ({
    task,
    subtasks,
    setSubtasks,
    setEditingSubTask,
    setIsSubTaskFormOpen,
    handleEditSubtask,
    setSubTaskComplete,
    setIsTimeLogFormOpen,
    setTimeLog,
}: SubTaskListProps) => {

    const { data, setData, post } = useForm({
        subtasks_before_reordering: [],
        subtasks_after_reordering: [],
        task_id: task.id,
        reordered_subtasks: [],
    });

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const handleDragEnd = async (event: DragEndEvent) => {
        const { active, over } = event;

        if (active.id !== over?.id) {
            const newSubtasks = arrayMove(
                subtasks,
                subtasks.findIndex(item => item.id === active.id),
                subtasks.findIndex(item => item.id === over?.id)
            );

            setSubtasks(newSubtasks);
            setData('subtasks_before_reordering', subtasks);
            setData('subtasks_after_reordering', newSubtasks);
            setData('reordered_subtasks', newSubtasks.map(subtask => subtask.id));
        }
    };

    const reorderSubTasks = async () => {
        try {
            await post(`/tasks/subtasks/reorder`);
        } catch (error) {
            // Revert if API fails
            setSubtasks(data.subtasks_before_reordering);
            console.error("Failed to reorder subtasks:", error);
        }
    }

    useEffect(() => {
        if (data.reordered_subtasks.length > 0) {
            reorderSubTasks();
        }
    }, [data]);

    return (
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden p-4 mb-6 text-sm">
            <div className="flex items-center justify-between mb-1">
                <h3 className="text-lg font-semibold mb-2">Subtasks</h3>
                {task.status !== 'completed' && (
                    <PlusCircle
                        className="cursor-pointer text-blue-500"
                        onClick={() => {
                            setEditingSubTask(null);
                            setIsSubTaskFormOpen(true);
                        }}
                    />
                )}
            </div>
            {subtasks.length > 0 ? (
                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                >
                    <SortableContext
                        items={subtasks.map(subtask => subtask.id)}
                        strategy={verticalListSortingStrategy}
                    >
                        <ul className="space-y-2">
                            {subtasks.map((subtask) => (
                                <SortableSubtaskItem
                                    key={subtask.id}
                                    task={task}
                                    subtask={subtask}
                                    handleEditSubtask={handleEditSubtask}
                                    setSubTaskComplete={setSubTaskComplete}
                                    setIsTimeLogFormOpen={setIsTimeLogFormOpen}
                                    setTimeLog={setTimeLog}
                                />
                            ))}
                        </ul>
                    </SortableContext>
                </DndContext>
            ) : (
                <p className="text-gray-500">No subtasks available.</p>
            )}
        </div>
    )
}

export default SubTaskList