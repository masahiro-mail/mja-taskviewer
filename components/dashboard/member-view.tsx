'use client';
import { Task } from '@/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CalendarClock, Link2, AlertCircle, CheckCircle2 } from 'lucide-react';

interface MemberViewProps {
    tasks: Task[];
}

export function MemberView({ tasks }: MemberViewProps) {
    const grouped = tasks.reduce((acc, task) => {
        const key = task.member_id || 'Unknown';
        if (!acc[key]) acc[key] = [];
        acc[key].push(task);
        return acc;
    }, {} as Record<string, Task[]>);

    return (
        <div className="flex gap-6 overflow-x-auto p-4 pb-8 h-full items-start">
            {Object.entries(grouped).map(([memberId, memberTasks]) => {
                const memberName = memberTasks[0]?.member_name || memberId;
                const profileUrl = memberTasks[0]?.member_profile_url;

                const sortedTasks = [...memberTasks].sort((a, b) => {
                    const da = a.due_date ? new Date(a.due_date).getTime() : 0;
                    const db = b.due_date ? new Date(b.due_date).getTime() : 0;
                    return da - db;
                });

                return (
                    <div key={memberId} className="min-w-[340px] max-w-[340px] bg-gray-50/50 dark:bg-slate-900/50 rounded-xl p-3 flex flex-col gap-4 max-h-[80vh] overflow-y-auto border border-gray-100 dark:border-gray-800 shadow-inner">
                        <div className="flex items-center justify-between px-1 sticky top-0 bg-gray-50/95 dark:bg-slate-900/95 z-10 py-2 backdrop-blur-sm">
                            <div className="flex items-center gap-3 w-full">
                                <Avatar className="h-10 w-10 border-2 border-white shadow-sm cursor-pointer hover:scale-105 transition-transform">
                                    <AvatarImage src="" />
                                    <AvatarFallback className="bg-gradient-to-br from-blue-400 to-indigo-500 text-white font-bold">
                                        {memberName.charAt(0)}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex flex-col overflow-hidden">
                                    <a href={profileUrl || '#'} target="_blank" className="font-bold text-gray-800 dark:text-gray-100 truncate hover:text-indigo-600 transition-colors">
                                        {memberName}
                                    </a>
                                    <span className="text-xs text-gray-400 font-mono">{memberId}</span>
                                </div>
                            </div>
                            <Badge variant="secondary" className="shadow-sm bg-white dark:bg-gray-800">{memberTasks.length}</Badge>
                        </div>

                        <div className="space-y-3">
                            {sortedTasks.map(task => {
                                const now = new Date();
                                const dueDate = task.due_date ? new Date(task.due_date) : null;
                                const isOverdue = task.status !== '完了' && dueDate && dueDate < now;
                                const isToday = dueDate && dueDate.toDateString() === now.toDateString();

                                const dateStr = dueDate ? dueDate.toLocaleString('ja-JP', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'No Date';

                                // Tool Colors & Icons
                                let toolColor = 'bg-gray-400';
                                let toolBorder = 'border-l-gray-400';
                                if (task.tool_type === 'LINE') { toolColor = 'bg-[#06C755]'; toolBorder = 'border-l-[#06C755]'; }
                                else if (task.tool_type === 'Mail') { toolColor = 'bg-[#007BFF]'; toolBorder = 'border-l-[#007BFF]'; }
                                else if (task.tool_type === 'Slack') { toolColor = 'bg-[#4A154B]'; toolBorder = 'border-l-[#4A154B]'; }
                                else if (task.tool_type === 'Zoom') { toolColor = 'bg-[#2D8CFF]'; toolBorder = 'border-l-[#2D8CFF]'; }

                                // Status Styling
                                const isCompleted = task.status === '完了';

                                return (
                                    <Card key={task.id} className={`
                                    relative overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg border-0 border-l-4 ${toolBorder} bg-white dark:bg-gray-800
                                    ${isOverdue ? 'ring-2 ring-red-100 dark:ring-red-900 shadow-red-100' : 'shadow-sm'}
                                    ${isCompleted ? 'opacity-60 grayscale-[0.5]' : 'opacity-100'}
                                `}>
                                        <CardContent className="p-4">
                                            <div className="flex justify-between items-start mb-2">
                                                <div className="flex flex-col">
                                                    <div className={`text-2xl font-black tracking-tight flex items-center gap-2 ${isOverdue ? 'text-red-500' : 'text-gray-800 dark:text-gray-100'}`}>
                                                        {dateStr}
                                                        {isToday && <span className="text-xs bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded-full font-bold tracking-wide">TODAY</span>}
                                                    </div>
                                                    <div className="text-[10px] uppercase font-bold text-gray-400 tracking-wider flex items-center gap-1">
                                                        <span className={`w-2 h-2 rounded-full ${toolColor}`}></span>
                                                        {task.tool_type}
                                                    </div>
                                                </div>
                                                {isCompleted ? <CheckCircle2 className="text-green-500 h-6 w-6" /> : isOverdue ? <AlertCircle className="text-red-500 h-6 w-6 animate-pulse" /> : null}
                                            </div>

                                            <div className="font-medium text-sm text-gray-700 dark:text-gray-300 leading-snug mb-4 line-clamp-3">
                                                {task.title}
                                            </div>

                                            <div className="flex justify-between items-center border-t border-gray-100 dark:border-gray-700 pt-3 mt-2">
                                                <Badge variant={isCompleted ? 'outline' : 'default'} className={isCompleted ? 'text-gray-400' : isOverdue ? 'bg-red-500 hover:bg-red-600' : 'bg-indigo-600 hover:bg-indigo-700'}>
                                                    {task.status}
                                                </Badge>

                                                {task.task_detail_url && (
                                                    <a href={task.task_detail_url} target="_blank" className="text-indigo-500 hover:text-indigo-700 flex items-center gap-1 text-xs font-semibold group transition-colors">
                                                        Open
                                                        <Link2 className="h-3 w-3 transition-transform group-hover:rotate-45" />
                                                    </a>
                                                )}
                                            </div>
                                        </CardContent>
                                    </Card>
                                )
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
