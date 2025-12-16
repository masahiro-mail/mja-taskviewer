'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2, RefreshCw } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function Header() {
    const [isSyncing, setIsSyncing] = useState(false);
    const router = useRouter();

    const handleSync = async () => {
        setIsSyncing(true);
        try {
            const res = await fetch('/api/sync', { method: 'POST' });
            if (!res.ok) throw new Error('Sync failed');
            router.refresh();
            alert('Sync successful');
        } catch (error) {
            console.error(error);
            alert('Sync failed');
        } finally {
            setIsSyncing(false);
        }
    };

    return (
        <div className="border-b px-8 py-4 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm transition-all dark:bg-gray-900/80">
            <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 w-8 h-8 rounded-lg shadow-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">TV</span>
                </div>
                <h1 className="text-xl font-bold tracking-tight text-gray-800 dark:text-gray-100 font-sans">
                    Task<span className="text-indigo-600">Viewer</span>
                </h1>
            </div>
            <Button
                onClick={handleSync}
                disabled={isSyncing}
                variant="outline"
                className="rounded-full shadow-sm hover:shadow-md transition-all border-indigo-100 hover:bg-indigo-50 hover:text-indigo-600 dark:border-gray-700 dark:hover:bg-gray-800"
            >
                {isSyncing ? <Loader2 className="mr-2 h-4 w-4 animate-spin text-indigo-600" /> : <RefreshCw className="mr-2 h-4 w-4 text-indigo-600" />}
                {isSyncing ? 'Syncing...' : 'Sync Data'}
            </Button>
        </div>
    );
}
