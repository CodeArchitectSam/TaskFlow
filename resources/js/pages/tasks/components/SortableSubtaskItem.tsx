import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Edit, CheckCircle, Check, Clock, GripVertical } from "lucide-react";
import { SortableSubtaskItemProps } from "@/types/task";


const SortableSubtaskItem = (
    {
        task,
        subtask,
        handleEditSubtask,
        setSubTaskComplete,
        setIsTimeLogFormOpen,
        setTimeLog,
    }: SortableSubtaskItemProps
) => {

    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
        id: subtask.id,
    });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <li
            ref={setNodeRef}
            style={style}
            className={`group relative flex items-center justify-between rounded-xl p-3 mb-2 transition-all duration-200 ${subtask.completed
                ? 'bg-emerald-50 border border-emerald-100'
                : 'bg-white border border-gray-200 hover:border-blue-200 hover:bg-blue-50/30'
                }`}
        >
            {/* Left side - Drag handle and title */}
            <div className="flex items-center gap-3 flex-1 min-w-0">
                {/* Drag handle */}
                <div
                    {...attributes}
                    {...listeners}
                    className="flex items-center p-1 rounded-lg cursor-grab hover:bg-gray-100 transition-colors"
                >
                    <GripVertical className="h-4 w-4 text-gray-400" />
                </div>

                {/* Title with completion indicator */}
                <div className="flex items-center gap-2 min-w-0">
                    {subtask.completed ? (
                        <div className="flex-shrink-0 h-5 w-5 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center">
                            <Check className="h-3 w-3 text-emerald-600" />
                        </div>
                    ) : (
                        <div className="flex-shrink-0 h-5 w-5 rounded-full border border-gray-300 bg-white" />
                    )}
                    <span className={`truncate font-medium text-sm ${subtask.completed ? 'text-gray-500' : 'text-gray-700'
                        }`}>
                        {subtask.title}
                    </span>
                </div>
            </div>

            {/* Right side - Time tracking and actions */}
            <div className="flex items-center gap-3 ml-2">
                {/* Time indicators */}
                <div className="flex items-center gap-2">
                    <div className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${subtask.hours_logged_today === '00:00'
                        ? 'bg-rose-50 text-rose-700 border border-rose-100'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                        }`}>
                        <Clock className="h-3.5 w-3.5" />
                        <span>{subtask.hours_logged_today} today</span>
                    </div>

                    <div className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${subtask.hours_logged === '00:00'
                        ? 'bg-rose-50 text-rose-700 border border-rose-100'
                        : 'bg-blue-50 text-blue-700 border border-blue-100'
                        }`}>
                        <Clock className="h-3.5 w-3.5" />
                        <span>{subtask.hours_logged} total</span>
                    </div>
                </div>

                {/* Action buttons (shown on hover) */}
                {task.status !== 'completed' && (
                    <div className="flex items-center gap-1">
                        {!subtask.completed && (
                            <>
                                <button
                                    onClick={() => {
                                        setTimeLog({
                                            task_id: task.id,
                                            sub_task_id: subtask.id,
                                            sub_task: subtask.title,
                                        });
                                        setIsTimeLogFormOpen(true);
                                    }}
                                    className="p-1.5 rounded-full hover:bg-blue-100 text-blue-500 hover:text-blue-600 transition-colors"
                                    title="Log time"
                                >
                                    <Clock className="h-4 w-4" />
                                </button>

                                <button
                                    onClick={() => setSubTaskComplete({
                                        id: subtask.id,
                                        completed: !subtask.completed
                                    })}
                                    className="p-1.5 rounded-full hover:bg-emerald-100 text-emerald-500 hover:text-emerald-600 transition-colors"
                                    title="Mark complete"
                                >
                                    <CheckCircle className="h-4 w-4" />
                                </button>
                            </>
                        )}

                        <button
                            onClick={() => handleEditSubtask(subtask)}
                            className={`p-1.5 rounded-full hover:bg-amber-100 text-amber-500 hover:text-amber-600 transition-colors ${subtask.completed ? 'opacity-50' : ''
                                }`}
                            title="Edit subtask"
                        >
                            <Edit className="h-4 w-4" />
                        </button>
                    </div>
                )}
            </div>
        </li>
    );
}

export default SortableSubtaskItem