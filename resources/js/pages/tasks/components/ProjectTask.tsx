import { useState, useEffect } from 'react';
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs"
import TaskList from './TaskList';
import { router } from '@inertiajs/react';

type TaskStatus = 'in-progress' | 'completed';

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
}

interface ProjectTaskProps {
    projects: Project[];
    activeProjectId?: number;
}

const ProjectTask = ({
    projects,
    activeProjectId = 0,
}: ProjectTaskProps) => {

    const [tasks, setTasks] = useState<Task[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);
    const [taskReordered, setTaskReordered] = useState(false);
    const [taskLoading, setTaskLoading] = useState(false);

    const [activeProjectTaskTab, setActiveProjectTaskTab] = useState({
        projectId: activeProjectId ? activeProjectId : (projects[0].id ?? 0),
        status: 'in-progress',
    });

    const handleTabChange = (projectId: number, status: TaskStatus) => {
        setActiveProjectTaskTab({
            projectId: projectId,
            status: status,
        });
        setCurrentPage(1);
    };

    const moveTask = (projectId: number, taskId: number, direction: 'up' | 'down', status: string) => {
        handleReorder(projectId, taskId, direction, status);
    };

    const handleReorder = (projectId: number, taskId: number, direction: 'up' | 'down', status: string) => {
        router.post('/tasks/reorder', {
            project_id: projectId,
            task_id: taskId,
            direction: direction,
            status: status,
        }, {
            onSuccess: () => {
                setTaskReordered(true);
            }
        });
    };

    const loadTasks = () => {
        setTaskLoading(true);
        fetch('/tasks/list?project_id=' + activeProjectTaskTab.projectId + '&status=' + activeProjectTaskTab.status + '&page=' + currentPage)
            .then(res => res.json())
            .then(data => {
                setTasks(data.tasks.data);
                setCurrentPage(data.tasks.current_page);
                setLastPage(data.tasks.last_page);
            })
            .finally(() => {
                setTaskLoading(false);
            });
    };

    useEffect(() => {
        loadTasks();
    }, [projects, activeProjectTaskTab, currentPage]);

    useEffect(() => {
        if (taskReordered) {
            loadTasks();
            setTaskReordered(false);
        }
    }, [taskReordered]);

    return (
        <div className="w-full mx-auto px-4 mb-6 space-y-8">
            <Tabs defaultValue={activeProjectId ? activeProjectId : (projects[0].id ?? 0)}>
                <TabsList className='bg-sky-100'>
                    {projects.map(project => (
                        <TabsTrigger
                            key={project.id}
                            value={project.id}
                            id={'p-' + project.id}
                            onClick={() => handleTabChange(project.id, 'in-progress')}
                        >
                            {project.name}
                            <div
                                className="h-5 min-w-5 rounded-full px-1 font-mono bg-red-400 text-white flex items-center justify-center"
                            >
                                {project.tasksInProgressCount}
                            </div>
                        </TabsTrigger>
                    ))}
                </TabsList>
                <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
                    {projects.map(project => (
                        <TabsContent value={project.id} key={project.id}>
                            <Tabs defaultValue={'in_progress_' + (project.id ?? 0)}>
                                <TabsList className='bg-amber-100 ml-3 mt-3'>
                                    <TabsTrigger
                                        value={'in_progress_' + (project.id ?? 0)}
                                        onClick={() => handleTabChange(project.id, 'in-progress')}
                                    >
                                        In Progress
                                    </TabsTrigger>
                                    <TabsTrigger
                                        value={'completed_' + (project.id ?? 0)}
                                        onClick={() => handleTabChange(project.id, 'completed')}
                                    >
                                        Completed
                                    </TabsTrigger>
                                </TabsList>
                                <TabsContent value={'in_progress_' + (project.id ?? 0)}>
                                    <TaskList
                                        project={project}
                                        tasks={tasks}
                                        moveTask={moveTask}
                                        currentPage={currentPage}
                                        setCurrentPage={setCurrentPage}
                                        lastPage={lastPage}
                                        taskLoading={taskLoading}
                                        activeProjectTaskTab={activeProjectTaskTab}
                                    />
                                </TabsContent>
                                <TabsContent value={'completed_' + (project.id ?? 0)}>
                                    <TaskList
                                        project={project}
                                        tasks={tasks}
                                        moveTask={moveTask}
                                        currentPage={currentPage}
                                        setCurrentPage={setCurrentPage}
                                        lastPage={lastPage}
                                        taskLoading={taskLoading}
                                        activeProjectTaskTab={activeProjectTaskTab}
                                    />
                                </TabsContent>
                            </Tabs>
                        </TabsContent>
                    ))}
                </div>
            </Tabs>
        </div>
    );
};

export default ProjectTask;