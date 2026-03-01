import React, { useEffect, useState } from 'react';
import { Layout } from '../components/Layout.jsx';
import { HabitForm } from '../components/HabitForm.jsx';
import { HabitList } from '../components/HabitList.jsx';
import { api } from '../services/api';

export function HabitsPage() {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formKey, setFormKey] = useState(0);

  const fetchHabits = async () => {
    setError('');
    try {
      const res = await api.get('/habits');
      setHabits(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to load habits');
      setHabits([]);
    }
  };

  useEffect(() => {
    fetchHabits();
  }, []);

  const handleCreate = async (payload) => {
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await api.post('/habits', payload);
      setSuccess('Habit created successfully!');
      setFormKey((k) => k + 1);
      await fetchHabits();
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to create habit');
    } finally {
      setLoading(false);
    }
  };

  const handleLogToday = async (log) => {
    setError('');
    try {
      await api.post('/habits/logs', log);
      setSuccess('Log updated!');
      await fetchHabits();
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to log habit');
    }
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      await api.delete(`/habits/${id}`);
      await fetchHabits();
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to delete habit');
    }
  };

  return (
    <Layout>
      <div className="space-y-4">
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-400">
            {error}
          </div>
        )}
        {success && (
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/50 dark:text-emerald-400">
            {success}
          </div>
        )}
        <HabitForm key={formKey} onSubmit={handleCreate} loading={loading} />
        <HabitList habits={habits} onLogToday={handleLogToday} onDelete={handleDelete} />
      </div>
    </Layout>
  );
}

