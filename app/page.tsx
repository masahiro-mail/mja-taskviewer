import { Header } from '@/components/dashboard/header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DateView } from '@/components/dashboard/date-view';
import { MemberView } from '@/components/dashboard/member-view';
import { createClient } from '@supabase/supabase-js';
import { Task } from '@/types';
import { getMockTasks } from '@/lib/mock-data';

export const revalidate = 0; // Disable cache for this page to always get fresh data on refresh

export default async function DashboardPage() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  let tasks: Task[] = [];

  if (supabaseUrl && supabaseServiceKey) {
    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    const { data, error } = await supabase.from('tasks').select('*');
    if (!error && data) {
      tasks = data as unknown as Task[];
    } else {
      console.error("Fetch error:", error);
      // Fallback to mock on error for demo purposes
      console.log("Falling back to mock data due to error.");
      tasks = getMockTasks();
    }
  } else {
    console.warn("Missing Supabase credentials for server-side fetch. Using Mock Data.");
    tasks = getMockTasks();
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
      <Header />
      <main className="flex-1 p-6 overflow-hidden flex flex-col">
        <Tabs defaultValue="date" className="h-full flex flex-col space-y-4">
          <div className="flex items-center justify-between shrink-0">
            <TabsList className="grid w-full max-w-[400px] grid-cols-2">
              <TabsTrigger value="date">Calendar (Date)</TabsTrigger>
              <TabsTrigger value="member">Member (List)</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="date" className="border-none p-0 outline-none flex-1 overflow-auto">
            <DateView tasks={tasks} />
          </TabsContent>

          <TabsContent value="member" className="border-none p-0 outline-none flex-1 overflow-auto">
            <MemberView tasks={tasks} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
