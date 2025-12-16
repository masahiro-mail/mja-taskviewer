import { Task } from '@/types';

export function getMockTasks(): Task[] {
    const now = new Date();

    // Helpers
    const addDays = (d: Date, days: number) => {
        const res = new Date(d);
        res.setDate(res.getDate() + days);
        return res.toISOString();
    };

    const members = [
        { id: 'M001', name: '田中 太郎', profile: 'https://example.com/profiles/M001' },
        { id: 'M002', name: '鈴木 花子', profile: 'https://example.com/profiles/M002' },
        { id: 'M003', name: '佐藤 次郎', profile: null },
        { id: 'M004', name: '高橋 美咲', profile: 'https://example.com/profiles/M004' },
        { id: 'M005', name: '伊藤 健太', profile: 'https://example.com/profiles/M005' },
    ];

    const tools = ['LINE', 'Mail', 'Slack', 'Zoom', 'Discord', 'Other'];
    const titles = [
        '初回面談', '契約書送付', '案件詳細確認', 'Slack招待対応', 'フォローアップMTG',
        '請求書作成', 'アカウント発行', 'キックオフMTG', '進捗確認', 'トラブル対応',
        '月次報告', '契約更新確認', '報酬振込', 'アンケート回収', '資料共有'
    ];

    const tasks: Task[] = [];

    // Generate 35 tasks
    for (let i = 0; i < 35; i++) {
        const member = members[Math.floor(Math.random() * members.length)];
        const tool = tools[Math.floor(Math.random() * tools.length)];
        const title = titles[Math.floor(Math.random() * titles.length)];

        // Random days offset (-5 to +14 days)
        const dayOffset = Math.floor(Math.random() * 20) - 5;
        const dueDate = addDays(now, dayOffset);

        // Status logic: if overdue, mostly '未完了', else mixed
        let status = '未完了';
        if (dayOffset < 0) {
            status = Math.random() > 0.8 ? '完了' : '未完了';
        } else {
            status = Math.random() > 0.3 ? '未完了' : '完了';
        }

        tasks.push({
            id: `mock-${i}`,
            member_id: member.id,
            member_name: member.name,
            member_profile_url: member.profile,
            title: `${title} (${tool})`,
            task_detail_url: Math.random() > 0.3 ? 'https://example.com/task' : null,
            due_date: dueDate,
            status: status,
            tool_type: tool,
            created_at: now.toISOString(),
            updated_at: now.toISOString(),
        });
    }

    // Add specific critical overdue tasks for demo
    tasks.push({
        id: 'critical-1',
        member_id: 'M001',
        member_name: '田中 太郎',
        member_profile_url: 'https://example.com/profiles/M001',
        title: '【至急】契約書未回収',
        task_detail_url: 'https://example.com/critical',
        due_date: addDays(now, -3),
        status: '未完了',
        tool_type: 'Mail',
    });

    return tasks;
}
