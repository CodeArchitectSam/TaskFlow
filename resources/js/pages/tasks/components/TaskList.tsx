import { ArrowUp, ArrowDown, Clock, ChevronRight, Calendar, Pencil, ChevronLeft, ListChecks, ClipboardList } from 'lucide-react';
import { ListTodo } from 'lucide-react';
import { Link } from '@inertiajs/react';
import { useTaskForm } from '@/contexts/TaskFormContext';

interface Project {
    id: number;
    name: string;
}

interface Task {
    id: number;
    title: string;
    description?: string;
    status: string;
    priority: string;
    start_date: string;
    end_date: string;
    hours_logged_today?: number;
}

type TaskStatus = 'in-progress' | 'completed';

const TaskList = (
    {
        project,
        tasks,
        moveTask,
        currentPage,
        setCurrentPage,
        lastPage,
        taskLoading,
        activeProjectTaskTab
    }:
        {
            project: Project,
            tasks: Task[],
            moveTask: (projectId: number, taskId: number, direction: 'up' | 'down') => void,
            currentPage: number,
            setCurrentPage: (page: number) => void,
            lastPage: number,
            taskLoading: boolean
            activeProjectTaskTab: {
                projectId: number;
                status: TaskStatus;
            }
        }
) => {

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
        });
    };

    const { openEditForm } = useTaskForm();

    return (
        <>
            <div className="relative bg-white border border-gray-100 overflow-hidden">

                {/* Loading Overlay */}
                {taskLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm z-10">
                        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500"></div>
                    </div>
                )}

                {/* Task List */}
                <ul className={`divide-y divide-gray-100 ${taskLoading ? 'opacity-90 pointer-events-none' : 'opacity-100'}`} id="task-list">
                    {tasks.length === 0 && (
                        <li className="px-6 py-8 text-center">
                            <div className="flex flex-col items-center justify-center text-gray-400">
                                <ClipboardList className="w-10 h-10 mb-3" />
                                <p className="text-sm font-medium">No tasks found</p>
                                {(activeProjectTaskTab.status === 'in-progress') && (
                                    <p className="text-xs mt-1">Create your first task to get started</p>
                                )}
                            </div>
                        </li>
                    )}

                    {tasks.map((task, index) => (
                        <li key={task.id} className="p-4 hover:bg-blue-50/50 transition-colors duration-150 group">
                            <div className="flex justify-between items-start gap-3">
                                {/* Task Title */}
                                <div className="flex items-start gap-3 flex-1 min-w-0">
                                    <div className="mt-0.5 flex-shrink-0">
                                        <ListTodo className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <div className="min-w-0">
                                        <h6 className="font-medium text-gray-800 text-sm truncate">
                                            {task.title.trim()}
                                        </h6>

                                        {/* Dates */}
                                        <div className="flex items-center mt-1.5 text-xs text-gray-500">
                                            <Calendar className="w-3.5 h-3.5 mr-1 text-gray-400" />
                                            <span>
                                                {task.start_date ? formatDate(task.start_date) : 'No start date'} → {task.end_date ? formatDate(task.end_date) : 'No end date'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions and Metadata */}
                                <div className="flex items-center gap-2">
                                    {/* Subtask Count */}
                                    <div className="flex items-center px-2 py-1 rounded-full bg-purple-50 border border-purple-100 text-xs font-medium text-purple-700">
                                        <ListChecks className="w-3.5 h-3.5 mr-1" />
                                        {task.subTasks.length}
                                    </div>

                                    {/* Time Logged */}
                                    <div className={`flex items-center px-2 py-1 rounded-full text-xs font-medium ${task.hours_logged_today === '00:00' ? 'bg-rose-50 border-rose-100 text-rose-700' : 'bg-emerald-50 border-emerald-100 text-emerald-700'}`}>
                                        <Clock className="w-3.5 h-3.5 mr-1" />
                                        {task.hours_logged_today}
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-1">
                                        <button
                                            onClick={() => openEditForm(task)}
                                            className="p-1.5 rounded-full hover:bg-yellow-50 text-yellow-500 hover:text-yellow-600"
                                            title="Edit task"
                                        >
                                            <Pencil className="w-4 h-4" />
                                        </button>

                                        <Link
                                            href={route('tasks.show', task.id)}
                                            className="p-1.5 rounded-full hover:bg-blue-50 text-blue-500 hover:text-blue-600"
                                            title="View details"
                                        >
                                            <ChevronRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Priority Controls */}
                            <div className="flex items-center justify-between mt-1">
                                <div className="flex items-center gap-1">
                                    <button
                                        onClick={() => moveTask(project.id, task.id, 'up', task.status)}
                                        disabled={index === 0}
                                        className={`p-1.5 rounded-full ${index === 0 ? 'text-gray-300' : 'text-gray-500 hover:bg-blue-100 hover:text-blue-600'}`}
                                        title="Move up"
                                    >
                                        <ArrowUp className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => moveTask(project.id, task.id, 'down', task.status)}
                                        disabled={index === tasks.length - 1}
                                        className={`p-1.5 rounded-full ${index === tasks.length - 1 ? 'text-gray-300' : 'text-gray-500 hover:bg-blue-100 hover:text-blue-600'}`}
                                        title="Move down"
                                    >
                                        <ArrowDown className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>

                {/* Pagination */}
                <div className="flex items-center justify-between p-4 border-t border-gray-100 bg-gray-50">
                    <div className="text-sm text-gray-500">
                        Showing page {currentPage} of {lastPage}
                    </div>

                    <div className="flex items-center gap-1">
                        <button
                            className="px-3 py-1.5 rounded-md bg-white border border-gray-200 text-gray-700 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-1"
                            disabled={currentPage === 1 || taskLoading}
                            onClick={() => setCurrentPage(currentPage - 1)}
                        >
                            <ChevronLeft className="w-4 h-4" />
                            <span>Previous</span>
                        </button>

                        <div className="flex items-center gap-1 mx-2">
                            {Array.from({ length: Math.min(5, lastPage) }, (_, i) => {
                                const page = currentPage <= 3 ? i + 1 :
                                    currentPage >= lastPage - 2 ? lastPage - 4 + i :
                                        currentPage - 2 + i;
                                return (
                                    <button
                                        key={page}
                                        className={`w-8 h-8 rounded-md flex items-center justify-center text-sm ${currentPage === page ? 'bg-blue-500 text-white' : 'bg-white text-gray-700 hover:bg-blue-50 border border-gray-200'}`}
                                        onClick={() => setCurrentPage(page)}
                                        disabled={currentPage === page || page < 1 || page > lastPage}
                                    >
                                        {page}
                                    </button>
                                );
                            })}
                        </div>

                        <button
                            className="px-3 py-1.5 rounded-md bg-white border border-gray-200 text-gray-700 hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-1"
                            disabled={currentPage === lastPage || taskLoading}
                            onClick={() => setCurrentPage(currentPage + 1)}
                        >
                            <span>Next</span>
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default TaskList;