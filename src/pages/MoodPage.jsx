import React, { useEffect, useState } from 'react';
import { Layout } from '../components/Layout.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { Button } from '../components/ui/button.jsx';
import { Input } from '../components/ui/input.jsx';
import { api } from '../services/api';

const MOODS = [
  { value: 1, label: 'Very low' },
  { value: 2, label: 'Low' },
  { value: 3, label: 'OK' },
  { value: 4, label: 'Good' },
  { value: 5, label: 'Great' }
];

export function MoodPage() {
  const [selected, setSelected] = useState(3);
  const [note, setNote] = useState('');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchHistory = async () => {
    setError('');
    try {
      const res = await api.get('/moods');
      setHistory(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load mood history');
      setHistory([]);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleSave = async () => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await api.post('/moods', { mood: selected, note });
      setNote('');
      setSuccess('Mood saved!');
      await fetchHistory();
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to save mood');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="grid gap-4 md:grid-cols-[1.3fr,1.7fr]">
        {error && (
          <div className="md:col-span-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-400">
            {error}
          </div>
        )}
        {success && (
          <div className="md:col-span-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/50 dark:text-emerald-400">
            {success}
          </div>
        )}
        <Card>
          <CardHeader>
            <CardTitle>How are you feeling today?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex flex-wrap gap-2">
              {MOODS.map((m) => (
                <button
                  key={m.value}
                  type="button"
                  onClick={() => setSelected(m.value)}
                  className={`rounded-full border px-3 py-1 text-xs ${
                    selected === m.value
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'border-border text-muted-foreground hover:bg-muted'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">
                Reflection (optional)
              </label>
              <Input
                placeholder="Anything impacting your mood today?"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
            <Button onClick={handleSave} disabled={loading}>
              {loading ? 'Saving…' : 'Save mood'}
            </Button>
            <p className="text-xs text-muted-foreground">
              Over time, you&apos;ll see how consistent habits influence your mental well-being.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent mood log</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            {history.length === 0 && (
              <p className="text-xs text-muted-foreground">
                Log your mood for a few days to see patterns.
              </p>
            )}
            {history.map((entry) => (
              <div
                key={entry.id || `${entry.date}-${entry.mood}`}
                className="flex flex-col gap-1 rounded-md border border-border px-3 py-2 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="text-xs text-muted-foreground">
                    {entry.date ? new Date(entry.date).toLocaleDateString() : '—'}
                  </p>
                  {entry.note && <p className="text-xs">{entry.note}</p>}
                </div>
                <span className="text-xs font-medium">
                  {MOODS.find((m) => m.value === entry.mood)?.label ?? String(entry.mood ?? '—')}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

