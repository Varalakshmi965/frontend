import React, { useEffect, useState } from 'react';
import { Layout } from '../components/Layout.jsx';
import { WellnessScoreCard } from '../components/WellnessScoreCard.jsx';
import { DashboardSummary } from '../components/DashboardSummary.jsx';
import { api } from '../services/api';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card.jsx';

export function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState({
  wellnessScore: 79,
  topPerformer: { name: "Meditation", completion: 100 },
  needsFocus: { name: "Hydration", completion: 63 },
  todayHabits: [
    { id: 1, name: "Hydration", completed: 5, goal: 8, streak: 12 },
    { id: 2, name: "Meditation", completed: 15, goal: 15, streak: 5 }
  ]
});

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await api.get('/dashboard/summary');
        setData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  return (
    <Layout>
      <div className="grid gap-4 md:grid-cols-[2fr,1.5fr]">
        <div className="space-y-4">
          <WellnessScoreCard score={data?.wellnessScore?.current} previousScore={data?.wellnessScore?.previous} />
          <DashboardSummary daily={data?.daily} weekly={data?.weekly} />
        </div>
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Reminder Center</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              {data?.reminders?.length ? (
                data.reminders.map((rem) => (
                  <div
                    key={rem.id}
                    className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-amber-900 dark:border-amber-900/50 dark:bg-amber-950 dark:text-amber-100"
                  >
                    <p className="font-medium">{rem.title}</p>
                    <p className="text-xs opacity-80">{rem.message}</p>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground">
                  No urgent reminders. Keep your streaks alive today for a stable wellness score.
                </p>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Today&apos;s Focus</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground space-y-2">
              <p>
                Based on your recent activity, prioritise the lowest-performing area first. Short,
                focused actions (like 5 minutes of stretching or journaling) are better than
                chasing perfection.
              </p>
              <ul className="list-disc pl-5">
                <li>Pick one habit you will absolutely complete today.</li>
                <li>Schedule the exact time you&apos;ll do it (e.g. after lunch).</li>
                <li>Mark it complete in the app to keep your streak alive.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
      {loading && <p className="mt-4 text-xs text-muted-foreground">Loading your dashboard…</p>}
    </Layout>
  );
}

