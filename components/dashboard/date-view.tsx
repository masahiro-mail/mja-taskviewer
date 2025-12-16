'use client';

import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { Task } from '@/types';
import { useRouter } from 'next/navigation';

const TOOL_COLORS = {
    LINE: '#06C755',
    Mail: '#007BFF',
    Slack: '#4A154B',
    Zoom: '#2D8CFF',
    Discord: '#5865F2',
    Other: '#6B7280',
};

interface DateViewProps {
    tasks: Task[];
}

export function DateView({ tasks }: DateViewProps) {
    const events = tasks.map(task => {
        // Determine color
        const type = task.tool_type as keyof typeof TOOL_COLORS;
        const color = TOOL_COLORS[type] || TOOL_COLORS.Other;

        return {
            id: task.id,
            title: `${task.title} (${task.member_name})`,
            start: task.due_date ? new Date(task.due_date) : undefined,
            allDay: true, // Force all-day for cleaner look in month view
            backgroundColor: color,
            borderColor: 'transparent',
            extendedProps: {
                taskDetailUrl: task.task_detail_url,
                toolType: task.tool_type
            },
            classNames: ['shadow-sm', 'hover:shadow-md', 'transition-all', 'border-0', 'text-xs', 'font-medium']
        };
    });

    const handleEventClick = (info: any) => {
        info.jsEvent.preventDefault();
        const url = info.event.extendedProps.taskDetailUrl;
        if (url) {
            window.open(url, '_blank');
        }
    };

    return (
        <div className="p-6 bg-white dark:bg-gray-900 rounded-3xl shadow-xl h-full border border-gray-100 dark:border-gray-800">
            <style jsx global>{`
        .fc-event {
          cursor: pointer;
          border-radius: 6px;
          padding: 2px 4px;
          margin-bottom: 2px;
        }
        .fc-toolbar-title {
           font-size: 1.5rem !important;
           font-weight: 800 !important;
           color: #333;
        }
        .dark .fc-toolbar-title {
            color: #f3f4f6;
        }
        .fc-button-primary {
           background-color: #4f46e5 !important;
           border: none !important;
           font-weight: 600 !important;
           text-transform: uppercase !important;
           letter-spacing: 0.05em !important;
           border-radius: 9999px !important;
           padding: 0.5rem 1.2rem !important;
           font-size: 0.75rem !important;
        }
        .fc-day-today {
           background-color: #eef2ff !important;
        }
        .dark .fc-day-today {
            background-color: #312e81 !important;
        }
        .fc-col-header-cell-cushion {
            padding: 10px 0 !important;
            font-weight: 600 !important;
            color: #6b7280;
        }
        .fc-theme-standard td, .fc-theme-standard th {
            border-color: #f3f4f6 !important;
        }
        .dark .fc-theme-standard td, .dark .fc-theme-standard th {
            border-color: #374151 !important;
        }
        .fc .fc-daygrid-day-number {
            font-weight: 600 !important;
            color: #374151;
            padding: 8px !important;
        }
        .dark .fc .fc-daygrid-day-number {
             color: #d1d5db;
        }
      `}</style>
            <FullCalendar
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                initialView="dayGridMonth"
                headerToolbar={{
                    left: 'prev,next today',
                    center: 'title',
                    right: 'dayGridMonth,timeGridWeek'
                }}
                events={events}
                eventClick={handleEventClick}
                height="100%"
                dayMaxEvents={3}
            />
        </div>
    );
}
