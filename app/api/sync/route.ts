import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { getSheetData } from '@/lib/google-sheets';

export async function POST() {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !supabaseServiceKey) {
        return NextResponse.json(
            { success: false, error: 'Missing Supabase environment variables (URL or SERVICE_ROLE_KEY)' },
            { status: 500 }
        );
    }

    try {
        const tasks = await getSheetData();
        console.log(`Fetched ${tasks.length} tasks from Sheets.`);

        const supabase = createClient(supabaseUrl, supabaseServiceKey, {
            auth: {
                autoRefreshToken: false,
                persistSession: false,
            },
        });

        const { error } = await supabase
            .from('tasks')
            .upsert(tasks, { onConflict: 'id' });

        if (error) {
            console.error('Supabase Upsert Error:', error);
            throw error;
        }

        return NextResponse.json({ success: true, count: tasks.length });
    } catch (error: any) {
        console.error('Sync Error:', error);
        return NextResponse.json(
            { success: false, error: error.message || 'Unknown error' },
            { status: 500 }
        );
    }
}
