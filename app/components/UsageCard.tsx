'use client';

import { useEffect, useState } from 'react';
import { BarChart2, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface UsageData {
  usage: {
    today: number;
    thisMonth: number;
    total: number;
    remainingMonthCredits: number;
  };
  remainingMonthCredits: number;
}

export default function UsageCard({ userId }: { userId: string }) {
  const [data, setData] = useState<UsageData | null>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchUsage = async () => {
      try {
        const res = await fetch(`/api/v1/usagestats/${userId}`, {
          cache: 'no-store',
        });
        const usage = await res.json();
            console.log("data", usage)

        setData(usage);
      } catch (error) {
        console.error('Failed to fetch usage stats:', error);
      } finally {
        setLoading(false);
      }
    };
  if(!userId) {
      console.error("User ID is not provided");
      return;
    }
    fetchUsage();
  }, [userId,]);

  return (
    <Card className="w-full  shadow-md rounded-2xl">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-semibold">API Usage</CardTitle>
        <BarChart2 className="h-5 w-5 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
          </div>
        ) : data ? (
          <div className="grid grid-cols-4 gap-2 text-center">
            <div>
              <div className="text-sm text-muted-foreground">Today</div>
              <div className="text-lg font-medium">{data.usage.today}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">This Month</div>
              <div className="text-lg font-medium">{data.usage.thisMonth}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Total</div>
              <div className="text-lg font-medium">{data.usage.total}</div>
            </div>

             <div>
              <div className="text-sm text-muted-foreground">Remaining Credits</div>
              <div className="text-lg font-medium">{data.usage.remainingMonthCredits}</div>
            </div>
            
          </div>
        ) : (
          <div className="text-sm text-red-500">Failed to load usage stats</div>
        )}
      </CardContent>
    </Card>
  );
}
