export interface Task {
  id: string;
  member_id: string | null;
  member_name: string | null;
  member_profile_url: string | null;
  title: string;
  task_detail_url: string | null;
  due_date: string | null;
  status: '未完了' | '完了' | string;
  tool_type: 'LINE' | 'Mail' | 'Slack' | 'Other' | string;
  created_at?: string;
  updated_at?: string;
}

export type ToolType = 'LINE' | 'Mail' | 'Slack' | 'Other' | string;
