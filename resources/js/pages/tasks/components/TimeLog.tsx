import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

const TimeLog = ({
    taskId,
    formatDate,
    formatTime
}: {
    taskId: number;
    formatDate: (dateString: string) => string;
    formatTime: (timeString: string) => string;
}) => {

    const [viewMode, setViewMode] = useState('day');
    const [currentDate, setCurrentDate] = useState(new Date());
    const [timeLogs, setTimeLogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [hasLoaded, setHasLoaded] = useState(false);

    useEffect(() => {
        if (!hasLoaded) {
            loadTimeLogs();
        }
    }, [taskId]);

    const loadTimeLogs = async () => {
        try {
            setLoading(true);
            const response = await fetch(`/tasks/${taskId}/timelogs`);
            if (!response.ok) {
                throw new Error('Failed to fetch time logs');
            }
            const data = await response.json();
            setTimeLogs(data);
            setHasLoaded(true);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // Filter logs based on view mode
    const filteredLogs = () => {
        const dateStr = currentDate.toISOString().split('T')[0];
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const day = currentDate.getDate();

        switch (viewMode) {
            case 'day':
                return timeLogs.filter(log => log.date === dateStr);
            case 'week':
                const startOfWeek = new Date(currentDate);
                startOfWeek.setDate(day - currentDate.getDay());
                const endOfWeek = new Date(startOfWeek);
                endOfWeek.setDate(startOfWeek.getDate() + 6);

                return timeLogs.filter(log => {
                    const logDate = new Date(log.date);
                    return logDate >= startOfWeek && logDate <= endOfWeek;
                });
            case 'month':
                return timeLogs.filter(log => {
                    const logDate = new Date(log.date);
                    return logDate.getFullYear() === year && logDate.getMonth() === month;
                });
            default:
                return timeLogs;
        }
    };

    // Navigation functions
    const prevPeriod = () => {
        const newDate = new Date(currentDate);
        if (viewMode === 'day') newDate.setDate(newDate.getDate() - 1);
        else if (viewMode === 'week') newDate.setDate(newDate.getDate() - 7);
        else if (viewMode === 'month') newDate.setMonth(newDate.getMonth() - 1);
        setCurrentDate(newDate);
    };

    const nextPeriod = () => {
        const newDate = new Date(currentDate);
        if (viewMode === 'day') newDate.setDate(newDate.getDate() + 1);
        else if (viewMode === 'week') newDate.setDate(newDate.getDate() + 7);
        else if (viewMode === 'month') newDate.setMonth(newDate.getMonth() + 1);
        setCurrentDate(newDate);
    };

    // Format date based on view mode
    const formatDateHeader = () => {
        if (viewMode === 'day') {
            return currentDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        } else if (viewMode === 'week') {
            const startOfWeek = new Date(currentDate);
            startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
            const endOfWeek = new Date(startOfWeek);
            endOfWeek.setDate(startOfWeek.getDate() + 6);

            return `${startOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - 
              ${endOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
        } else if (viewMode === 'month') {
            return currentDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
        }
    };

    // Calendar view for month mode
    const renderCalendarView = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        const startDay = firstDay.getDay();
        const daysInMonth = lastDay.getDate();

        const weeks = [];
        let week = [];

        // Add empty cells for days before the first day of month
        for (let i = 0; i < startDay; i++) {
            week.push(<div key={`empty-${i}`} className="h-24 p-1 border"></div>);
        }

        // Add cells for each day of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const dayLogs = timeLogs.filter(log => log.date === dateStr);

            week.push(
                <div key={`day-${day}`} className="h-24 p-1 border overflow-y-auto">
                    <div className="font-bold flex justify-between items-center">
                        <span className="text-red-500 font-semibold">
                            {
                                dayLogs.reduce((total, log) => addPreviousTime(total, calculateDuration(log.startTime, log.endTime)), 0) || ''
                            }
                        </span>
                        <span>{day}</span>
                    </div>
                    {dayLogs.map(log => (
                        <div key={log.id} className="text-xs p-1 mb-1 bg-blue-100 border-0 border-l-4 border-l-blue-500 rounded">
                            <div>{formatTime(log.startTime)} - {formatTime(log.endTime)}</div>
                            <div className="truncate">{
                                log.subTask ? '(ST) ' + log.subTask.substring(0, 20) : (log.task ? '(T) ' + log.task.substring(0, 20) : '')
                            }</div>
                        </div>
                    ))}
                </div>
            );

            if (week.length === 7) {
                weeks.push(<div key={`week-${weeks.length}`} className="grid grid-cols-7">{week}</div>);
                week = [];
            }
        }

        // Add empty cells for days after the last day of month
        if (week.length > 0) {
            while (week.length < 7) {
                week.push(<div key={`empty-end-${week.length}`} className="h-24 p-1 border"></div>);
            }
            weeks.push(<div key={`week-${weeks.length}`} className="grid grid-cols-7">{week}</div>);
        }

        return (
            <div className="mt-4">
                <div className="grid grid-cols-7 text-center font-bold bg-gray-100 rounded-t-md">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day} className="p-2">{day}</div>
                    ))}
                </div>
                {weeks}
            </div>
        );
    };

    // List view for day and week modes
    const renderListView = () => {
        const logs = filteredLogs();

        return (
            <div className="mt-4">
                {logs.length === 0 ? (
                    <div className="text-center py-4 text-gray-500">No time logs for this period</div>
                ) : (
                    <div className="space-y-2">
                        {logs.map(log => (
                            <div key={log.id} className="p-3 border rounded-lg hover:bg-gray-50">
                                <div className="flex justify-between">
                                    <span className="font-medium">{
                                        log.subTask ? '(ST) ' + log.subTask.substring(0, 20) : (log.task ? '(T) ' + log.task.substring(0, 20) : '')
                                    }</span>
                                    <span className="text-sm text-gray-600">{formatDate(log.date)}</span>
                                </div>
                                <div className="text-sm text-gray-500 mt-1">
                                    {formatTime(log.startTime)} - {formatTime(log.endTime)}
                                    <span className='ml-2 font-bold text-red-500'>({calculateDuration(log.startTime, log.endTime)})</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    };

    // Helper function to calculate duration
    const calculateDuration = (start, end) => {
        console.log(start, end);
        const [startHours, startMins] = start.split(':').map(Number);
        const [endHours, endMins] = end.split(':').map(Number);
        const totalMins = (endHours * 60 + endMins) - (startHours * 60 + startMins);
        const hours = Math.floor(totalMins / 60);
        const mins = totalMins % 60;
        return `${hours < 10 ? '0' + hours : hours}h ${mins < 10 ? '0' + mins : mins}m`;
    };

    const addPreviousTime = (first, second) => {
        if (!first) return second;
        first = first.replace('h', '').replace('m', '').trim();
        second = second.replace('h', '').replace('m', '').trim();
        const [firstHours, firstMins] = first.split(' ').map(Number);
        const [secondHours, secondMins] = second.split(' ').map(Number);
        const totalMins = (firstHours * 60 + firstMins) + (secondHours * 60 + secondMins);
        const hours = Math.floor(totalMins / 60);
        const mins = totalMins % 60;
        return `${hours < 10 ? '0' + hours : hours}h ${mins < 10 ? '0' + mins : mins}m`;
    }

    return (
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden p-4 mb-6 text-sm">
            <div className="mx-auto">
                <div className="flex justify-between items-center mb-4">
                    <div className="flex space-x-1">
                        <Button
                            onClick={() => setViewMode('day')}
                            className={`px-3 py-1 rounded-full ${viewMode === 'day' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-900'} hover:bg-blue-600 hover:text-white cursor-pointer`}
                        >
                            Day
                        </Button>
                        <Button
                            onClick={() => setViewMode('week')}
                            className={`px-3 py-1 rounded-full ${viewMode === 'week' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-900'} hover:bg-blue-600 hover:text-white cursor-pointer`}
                        >
                            Week
                        </Button>
                        <Button
                            onClick={() => setViewMode('month')}
                            className={`px-3 py-1 rounded-full ${viewMode === 'month' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-900'} hover:bg-blue-600 hover:text-white cursor-pointer`}
                        >
                            Month
                        </Button>
                    </div>

                    <div className="flex items-center space-x-4">
                        <Button
                            onClick={prevPeriod}
                            className="p-1 rounded-full bg-blue-500 text-white hover:bg-gray-400 cursor-pointer"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                        </Button>
                        <div className="font-medium">{formatDateHeader()}</div>
                        <Button
                            onClick={nextPeriod}
                            className="p-1 rounded-full bg-blue-500 text-white hover:bg-gray-400 cursor-pointer"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                            </svg>
                        </Button>
                    </div>
                </div>

                {viewMode === 'month' ? renderCalendarView() : renderListView()}
            </div>
        </div>
    );
};

export default TimeLog;