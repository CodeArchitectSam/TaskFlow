import { Calendar, CalendarCheck, Check, CheckCircle, ChevronDown, Circle, Clock, Edit, Sun } from 'lucide-react';
import { TaskDetailHeaderProps } from '@/types/task';

const TaskDetailHeader = ({
    task,
    editTask,
    setTaskComplete,
    setTimeLog,
    formatDate
}: TaskDetailHeaderProps) => {

    return (
        <div>
            <div className="rounded-xl border border-gray-100 bg-white shadow-sm overflow-hidden transition-all mb-4">
                {/* Header Section */}
                <div className="p-5 pb-3 border-b border-gray-100">
                    <div className="flex justify-between items-start gap-4">
                        <div className="flex-1 min-w-0">
                            <h1 className="text-xl font-semibold text-gray-800 mb-1 truncate">
                                {task.title}
                            </h1>
                            {task.description && (
                                <p className="text-sm text-gray-500 line-clamp-2">
                                    {task.description}
                                </p>
                            )}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-2">
                            {task.status !== 'completed' && (
                                <button
                                    onClick={() => setTimeLog({ task_id: task.id, task: task.title })}
                                    className="p-2 rounded-full hover:bg-blue-50 text-blue-400 hover:text-blue-500 transition-colors"
                                    title="Log time"
                                >
                                    <Clock className="w-5 h-5" />
                                </button>
                            )}

                            {task.status === 'completed' ? (
                                <div className="p-2 rounded-full bg-emerald-100 text-emerald-500" title="Completed">
                                    <Check className="w-5 h-5" />
                                </div>
                            ) : (
                                <button
                                    onClick={() => setTaskComplete({
                                        id: task.id,
                                        title: task.title,
                                        project_id: task.project_id,
                                        status: "completed"
                                    })}
                                    className="p-2 rounded-full hover:bg-emerald-50 text-emerald-400 hover:text-emerald-500 transition-colors"
                                    title="Mark complete"
                                >
                                    <CheckCircle className="w-5 h-5" />
                                </button>
                            )}

                            <button
                                onClick={() => editTask(task)}
                                className="p-2 rounded-full hover:bg-amber-50 text-amber-400 hover:text-amber-500 transition-colors"
                                title="Edit task"
                            >
                                <Edit className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-5 divide-x divide-y divide-gray-100">
                    {/* Status */}
                    <div className="p-3 flex flex-col items-left pb-4">
                        <div className="text-xs text-gray-500 mb-1.5 flex items-center">
                            <Circle className="w-3 h-3 mr-1" />
                            Status
                            <ChevronDown className="inline-block w-4 h-4 ml-1 text-gray-500" />
                        </div>
                        <div className={`w-fit text-sm font-medium px-2.5 py-1 rounded-full ${task.status === 'in_progress' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'}`}>
                            {task.status === 'in_progress' ? 'In Progress' : 'Completed'}
                        </div>
                    </div>

                    {/* Start Date */}
                    <div className="p-3 flex flex-col items-left">
                        <div className="text-xs text-gray-500 mb-1.5 flex items-center">
                            <Calendar className="w-3 h-3 mr-1" />
                            Start Date
                            <ChevronDown className="inline-block w-4 h-4 ml-1 text-gray-500" />
                        </div>
                        <div className="text-sm font-medium text-gray-700">
                            {task.start_date ? formatDate(task.start_date) : '-'}
                        </div>
                    </div>

                    {/* End Date */}
                    <div className="p-3 flex flex-col items-left">
                        <div className="text-xs text-gray-500 mb-1.5 flex items-center">
                            <CalendarCheck className="w-3 h-3 mr-1" />
                            End Date
                            <ChevronDown className="inline-block w-4 h-4 ml-1 text-gray-500" />
                        </div>
                        <div className="text-sm font-medium text-gray-700">
                            {task.end_date ? formatDate(task.end_date) : '-'}
                        </div>
                    </div>

                    {/* Hours Logged */}
                    <div className="p-3 flex flex-col items-left">
                        <div className="text-xs text-gray-500 mb-1.5 flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            Total Hours
                            <ChevronDown className="inline-block w-4 h-4 ml-1 text-gray-500" />
                        </div>
                        <div className={`w-fit text-sm font-medium px-2.5 py-1 rounded-full ${task.hours_logged === '00:00' ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}`}>
                            {task.hours_logged || '00:00'} h
                        </div>
                    </div>

                    {/* Hours Today */}
                    <div className="p-3 flex flex-col items-left">
                        <div className="text-xs text-gray-500 mb-1.5 flex items-center">
                            <Sun className="w-3 h-3 mr-1" />
                            Today
                            <ChevronDown className="inline-block w-4 h-4 ml-1 text-gray-500" />
                        </div>
                        <div className={`w-fit text-sm font-medium px-2.5 py-1 rounded-full ${task.hours_logged_today === '00:00' ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'}`}>
                            {task.hours_logged_today || '00:00'} h
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TaskDetailHeader