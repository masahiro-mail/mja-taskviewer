import { google } from 'googleapis';
import { Task } from '@/types';

export async function getSheetData(): Promise<Task[]> {
    try {
        const serviceAccountKey = process.env.GOOGLE_SERVICE_ACCOUNT_KEY;
        if (!serviceAccountKey) {
            console.error('GOOGLE_SERVICE_ACCOUNT_KEY is missing');
            return [];
        }

        // Handle potential stringified JSON or direct object
        let credentials;
        try {
            credentials = JSON.parse(serviceAccountKey);
        } catch (e) {
            console.error('Failed to parse GOOGLE_SERVICE_ACCOUNT_KEY', e);
            return [];
        }

        const auth = new google.auth.GoogleAuth({
            credentials,
            scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
        });

        const sheets = google.sheets({ version: 'v4', auth });
        const spreadsheetId = process.env.SPREADSHEET_ID;

        if (!spreadsheetId) {
            console.error('SPREADSHEET_ID is missing');
            return [];
        }

        const range = 'Sheet1!A:I'; // Columns A to I

        const response = await sheets.spreadsheets.values.get({
            spreadsheetId,
            range,
        });

        const rows = response.data.values;
        if (!rows || rows.length === 0) {
            return [];
        }

        // Assume row 0 is header, data starts at row 1
        // Mapping based on assumed order:
        // 0: id, 1: member_id, 2: member_name, 3: member_profile_url, 4: title, 5: task_detail_url, 6: due_date, 7: status, 8: tool_type
        const tasks: Task[] = rows.slice(1).map((row) => ({
            id: row[0],
            member_id: row[1] || null,
            member_name: row[2] || null,
            member_profile_url: row[3] || null,
            title: row[4],
            task_detail_url: row[5] || null,
            due_date: row[6] || null,
            status: row[7] || '未完了',
            tool_type: row[8] || 'Other',
        }));

        return tasks;
    } catch (error) {
        console.error('Error fetching sheet data:', error);
        return [];
    }
}
