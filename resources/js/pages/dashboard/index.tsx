import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router } from '@inertiajs/react';
import { useMemo } from "react";
import {
  CalendarDays,
  Clock,
  ListChecks,
  ListTodo,
  Folder,
  ChevronRight,
  FolderKanban,
  AlertCircle,
  Loader2,
  Check,
  CalendarCheck,
  CalendarClock,
  PieChartIcon,
  ArrowDown,
  ArrowUp
} from "lucide-react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip as ReTooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import {
  CheckCircleIcon,
  ActivityIcon,
  AlertCircleIcon,
} from 'lucide-react';
import { DashboardProps } from '@/types/dashboard';

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
  },
];

export default function Dashboard(
  {
    user, 
    taskStatusData, 
    timeLogData, 
    hoursPerTaskLastWeek, 
    projects, 
    tasksToBeCompletedSoon, 
    stats 
  }: DashboardProps
) {

  const timeLogDataCurrentMonth = timeLogData['timeLogDataCurrentMonth'];
  const totalHoursCurrentMonth = parseFloat(timeLogData['totalHoursCurrentMonth']);
  const totalHoursLastMonth = parseFloat(timeLogData['totalHoursPreviousMonth']);
  const startOfMonth = timeLogData['startOfMonth'];
  const now = timeLogData['now'];

  const percentageChangeInHours = useMemo(() => {
    if (totalHoursLastMonth === 0) {
      return totalHoursCurrentMonth > 0 ? 100 : 0;
    }
    return (parseInt(((totalHoursCurrentMonth - totalHoursLastMonth) / totalHoursLastMonth * 100).toPrecision(4) ?? 0));
  }, [totalHoursCurrentMonth, totalHoursLastMonth]);

  const handleViewProject = (projectId: number) => {
    router.visit(route('tasks.index', { project_id: projectId }), {});
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Dashboard" />
      <div className="min-h-screen font-sans text-gray-800">
        <div className="w-full mx-auto bg-white/70 overflow-hidden">
          <div className="flex">
            <main className="flex-1 p-6">
              <header className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold">Welcome back, <span className="text-indigo-600">{user.name}</span></h2>
                  <p className="text-sm text-gray-500">Your productivity and project updates</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-green-50 rounded-xl shadow px-4 py-3">
                    <p className="text-xs text-gray-500">Tasks Attended Today</p>
                    <p className="text-lg font-bold text-green-600">{
                      (stats['tasks_attended_today'] ?? 0) + ' / ' + (stats['tasks_to_be_attended_today'] ?? 0)
                    }</p>
                  </div>
                </div>
              </header>

              <section className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock className="w-5 h-5 text-indigo-400" />
                        <p className="text-sm font-medium text-gray-500">Monthly Time Tracking</p>
                      </div>
                      <div className="flex items-end gap-3">
                        <h3 className="text-3xl font-bold text-gray-800">
                          {totalHoursCurrentMonth}
                          <span className="text-lg font-normal"> hours</span>
                        </h3>
                        <span className={`flex items-center text-sm px-2 py-1 rounded-full mb-1 ${percentageChangeInHours < 0
                          ? 'bg-rose-100 text-rose-700'
                          : 'bg-emerald-100 text-emerald-700'
                          }`}>
                          {percentageChangeInHours < 0 ? (
                            <ArrowDown className="w-4 h-4 mr-1" />
                          ) : (
                            <ArrowUp className="w-4 h-4 mr-1" />
                          )}
                          {Math.abs(percentageChangeInHours)}%
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">
                        {startOfMonth} - {now}
                      </p>
                    </div>

                    <div className="flex gap-6">
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <Folder className="w-4 h-4 text-indigo-400" />
                          <p className="text-xs text-gray-500">Active Projects</p>
                        </div>
                        <p className="text-xl font-semibold text-gray-800">
                          {stats['active_projects'] ?? 0}
                        </p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <ListTodo className="w-4 h-4 text-indigo-400" />
                          <p className="text-xs text-gray-500">Total Tasks</p>
                        </div>
                        <p className="text-xl font-semibold text-gray-800">
                          {stats['total_tasks'] ?? 0}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="h-60">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={timeLogDataCurrentMonth}
                        margin={{ top: 10, right: 10, left: 10, bottom: 30 }}
                      >
                        <defs>
                          <linearGradient id="timeGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#578FCA" /> {/* Lavender 100 */}
                            <stop offset="100%" stopColor="#3674B5" /> {/* Lavender 200 */}
                          </linearGradient>
                        </defs>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                          stroke="#F3F4F6"
                        />
                        <XAxis
                          dataKey="day"
                          tick={{ fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                          label={{
                            value: 'Days',
                            position: 'insideBottom',
                            offset: -15,
                            fontSize: 12,
                            fill: '#6B7280'
                          }}
                        />
                        <YAxis
                          dataKey="hours"
                          tick={{ fontSize: 11 }}
                          axisLine={false}
                          tickLine={false}
                          label={{
                            value: 'Hours',
                            angle: -90,
                            position: 'insideLeft',
                            fontSize: 12,
                            fill: '#6B7280'
                          }}
                        />
                        <Tooltip
                          contentStyle={{
                            borderRadius: '8px',
                            border: '1px solid #E5E7EB',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                            fontSize: '12px'
                          }}
                          formatter={(value) => [`${value} hours`, 'Time Logged']}
                          labelFormatter={(label) => {
                            const item = timeLogDataCurrentMonth.find(item => item.day === label);
                            return item ? (item.date ? item.date.split('-').reverse().join('-') : label) : label;
                          }}
                        />
                        <Bar
                          dataKey="hours"
                          fill="url(#timeGradient)"
                          radius={[4, 4, 0, 0]}
                          animationDuration={1500}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-white rounded-2xl p-4 shadow">
                    <div className="flex items-center gap-2 text-indigo-500">
                      <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600">
                        <ActivityIcon className="w-5 h-5" />
                      </div>
                      <p className="text-sm font-medium text-gray-600">Overall Tasks</p>
                    </div>
                    <p className="text-2xl font-bold mt-1">{stats['total_tasks'] ?? 0}</p>
                    <p className="text-xs text-gray-400">
                      {
                        taskStatusData.map((task) => {
                          return (
                            <span key={task.name} className="text-xs text-gray-400">
                              {task.name}: {task.value}
                              {task !== taskStatusData[taskStatusData.length - 1] ? ', ' : ''}
                            </span>
                          );
                        })
                      }
                    </p>
                  </div>
                  <div className="bg-white rounded-2xl p-4 shadow">
                    <div className="flex items-center gap-2 text-green-500">
                      <div className="p-2 rounded-lg bg-emerald-100 text-emerald-600">
                        <CheckCircleIcon className="w-5 h-5" />
                      </div>
                      <p className="text-sm font-medium text-gray-600">Time Logged Today</p>
                    </div>
                    <p className="text-2xl font-bold mt-1">{timeLogDataCurrentMonth[timeLogDataCurrentMonth.length - 1].hours ?? 0} h</p>
                    <p className="text-xs text-gray-400">Since 12:00 AM</p>
                  </div>
                  <div className="bg-white rounded-2xl p-4 shadow">
                    <div className="flex items-center gap-2 text-rose-500">
                      <div className="p-2 rounded-lg bg-rose-100 text-rose-600">
                        <AlertCircleIcon className="w-5 h-5" />
                      </div>
                      <p className="text-sm font-medium text-gray-600">Overdue Tasks</p>
                    </div>
                    <p className="text-2xl font-bold mt-1">{stats['overdue_tasks'] ?? 0}</p>
                    <p className="text-xs text-gray-400">Tasks past due date</p>
                  </div>
                </div>
              </section>

              <section className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-y-6 md:gap-6">
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-5">
                    <h4 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                      <PieChartIcon className="w-5 h-5 text-indigo-500" />
                      Task Status
                    </h4>
                  </div>
                  <div className="flex flex-col items-center">
                    <div className="h-56 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={taskStatusData}
                            dataKey="value"
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={90}
                            paddingAngle={0}
                            animationDuration={1000}
                            animationEasing="ease-out"
                          >
                            {taskStatusData.map((entry, index) => (
                              <Cell
                                key={`cell-${index}`}
                                fill={[
                                  '#7DD3FC',
                                  '#A7F3D0',
                                  '#3B82F6',
                                  '#10B981',
                                  '#F59E0B',
                                ][index % 5]}
                                stroke="#FFF"
                                strokeWidth={2}
                              />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={{
                              borderRadius: '8px',
                              border: '1px solid #E5E7EB',
                              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                              fontSize: '12px'
                            }}
                            formatter={(value, name) => {
                              const total = taskStatusData.reduce((sum, item) => sum + item.value, 0);
                              const percentage = ((value / total) * 100).toFixed(1);

                              return [
                                <div key={name} className="flex flex-col">
                                  <span className="font-medium">{name}</span>
                                  <span className="text-gray-600">
                                    {value} tasks ({percentage}%)
                                  </span>
                                </div>
                              ];
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="flex flex-wrap justify-center gap-3">
                      {taskStatusData.map((entry, index) => {
                        const total = taskStatusData.reduce((sum, item) => sum + item.value, 0);
                        const percentage = ((entry.value / total) * 100).toFixed(1);

                        return (
                          <div key={entry.name} className="flex items-center gap-2">
                            <div
                              className="w-3 h-3 rounded-full"
                              style={{
                                backgroundColor: ['#7DD3FC', '#A7F3D0', '#3B82F6'][index % 3]
                              }}
                            />
                            <span className="text-sm font-medium">
                              {entry.name} {entry.value} ({percentage}%)
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-5">
                    <h4 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-indigo-500" />
                      Time Logged Per Task (Last 7 Days)
                    </h4>
                  </div>

                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={hoursPerTaskLastWeek}
                        margin={{ top: 5, right: 10, left: 10, bottom: 30 }}
                      >
                        <defs>
                          <linearGradient id="peachGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#FED7AA" />
                            <stop offset="100%" stopColor="#FDBA74" />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                        <XAxis
                          dataKey="task"
                          tick={{ fontSize: 12 }}
                          tickFormatter={(taskName, index) => {
                            return index + 1;
                          }}
                          axisLine={false}
                          tickLine={false}
                          label={{
                            value: 'Tasks',
                            position: 'insideBottom',
                            offset: -15,
                            fontSize: 12,
                            fill: '#6B7280'
                          }}
                        />
                        <YAxis
                          dataKey="hours"
                          tick={{ fontSize: 12 }}
                          axisLine={false}
                          tickLine={false}
                          label={{
                            value: 'Hours',
                            angle: -90,
                            position: 'insideLeft',
                            fontSize: 12,
                            fill: '#6B7280'
                          }}
                        />
                        <Tooltip
                          contentStyle={{
                            borderRadius: '8px',
                            border: '1px solid #E5E7EB',
                            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                            fontSize: '12px'
                          }}
                          formatter={(value) => [`${value} hours`, 'Time Logged']}
                          labelFormatter={(label) => `Task: ${label}`}
                        />
                        <Bar
                          dataKey="hours"
                          fill="url(#peachGradient)"
                          radius={[4, 4, 0, 0]}
                          animationDuration={1500}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="flex items-center justify-center gap-4 mt-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[#FDBA74]"></div>
                      <span className="text-xs text-gray-600">Hours Logged</span>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mt-6 grid grid-cols-1 pb-6">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                    <h4 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                      <FolderKanban className="w-5 h-5 text-indigo-500" />
                      My Projects
                    </h4>
                    <button className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer" onClick={() => router.visit(route('projects.index'))}>
                      View All
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {projects.map((p) => (
                      <div
                        key={p.id}
                        className="p-5 rounded-xl border border-indigo-200 transition-colors duration-200 bg-gradient-to-br from-white to-indigo-50/30 hover:shadow-sm"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h5 className="font-medium text-gray-800 flex items-center gap-2">
                              <Folder className="w-5 h-5 text-indigo-400" />
                              <span className="truncate max-w-[180px]">{p.name}</span>
                            </h5>
                            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                              <CalendarDays className="w-3.5 h-3.5" />
                              Last updated: {p.last_updated}
                            </p>
                          </div>
                          <span>
                            <button className="text-xs px-4 py-1 rounded-full bg-emerald-100 text-emerald-800 hover:bg-emerald-200 cursor-pointer" onClick={() => handleViewProject(p.id)}>
                              View
                            </button>
                          </span>
                        </div>

                        {/* Progress bar */}
                        <div className="mb-3">
                          <div className="flex justify-between text-xs text-gray-500 mb-1">
                            <span>Progress</span>
                            <span>{p.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                            <div
                              className="h-2 rounded-full bg-gradient-to-r from-indigo-400 to-blue-400 transition-all duration-500"
                              style={{ width: `${p.progress}%` }}
                            />
                          </div>
                        </div>

                        {/* Stats */}
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2 text-gray-600">
                            <ListTodo className="w-4 h-4 text-indigo-400" />
                            <span>{p.tasks} tasks</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <ListChecks className="w-4 h-4 text-blue-400" />
                            <span>{p.subtasks} subtasks</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
              
              <section className="grid grid-cols-1">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                      <CalendarCheck className="w-5 h-5 text-indigo-500" />
                      Upcoming Task Deadlines
                    </h4>
                    <button className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer" onClick={() => router.visit(route('tasks.index'))}>
                      View All
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                  <ul className="space-y-2">
                    {tasksToBeCompletedSoon.map((task) => (
                      <li key={task.id} className="p-2.5 rounded-lg border border-gray-100 hover:bg-indigo-50/30 transition-colors">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <div className={`p-1.5 rounded-md ${task.status === 'Completed' ? 'bg-emerald-100 text-emerald-600' :
                              task.status === 'In Progress' ? 'bg-amber-100 text-amber-600' :
                                'bg-rose-100 text-rose-600'
                              }`}>
                              {task.status === 'Completed' ? (
                                <Check className="w-3 h-3" />
                              ) : task.status === 'In Progress' ? (
                                <Loader2 className="w-3 h-3 animate-spin" />
                              ) : (
                                <AlertCircle className="w-3 h-3" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="font-medium text-gray-800 truncate">{task.title}</p>
                              <p className="text-xs text-gray-500 flex items-center gap-1">
                                <Folder className="w-3 h-3 text-indigo-400" />
                                <span className="truncate">{task.project}</span>
                              </p>
                            </div>
                          </div>
                          <div className="flex flex-col items-end">
                            <span className={`text-xs px-2 py-0.5 rounded-full ${task.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' :
                              task.status === 'In Progress' ? 'bg-amber-50 text-amber-700' :
                                'bg-rose-50 text-rose-700'
                              }`}>
                              {task.status}
                            </span>
                            <span className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                              <CalendarClock className="w-3 h-3" />
                              {task.due}
                            </span>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </main>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
