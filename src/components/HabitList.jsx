import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';
import { Button } from './ui/button.jsx';

export function HabitList({ habits, onLogToday, onDelete }) {
  const today = new Date().toISOString().slice(0, 10);

  return (
    <Card className="mt-4">
      <CardHeader>
        <CardTitle>Your Habits</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {habits.length === 0 && (
          <p className="text-sm text-muted-foreground">No habits yet. Start by adding one above.</p>
        )}
        {habits.map((habit) => {
          const goalValue = habit.goal_value ?? habit.goalValue ?? 1;
          const goalType = habit.goal_type ?? habit.goalType ?? 'daily';
          return (
          <div
            key={habit.id}
            className="flex flex-col items-start justify-between gap-2 rounded-md border border-border px-3 py-2 md:flex-row md:items-center"
          >
            <div>
              <p className="text-sm font-medium">
                {habit.name}{' '}
                <span className="text-xs text-muted-foreground">({habit.category})</span>
              </p>
              <p className="text-xs text-muted-foreground">
                Goal: {goalValue} {habit.unit} {goalType}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={() =>
                  onLogToday({
                    habitId: habit.id,
                    date: today,
                    value: goalValue,
                    completed: true
                  })
                }
              >
                Mark today done
              </Button>
              <Button variant="outline" size="sm" onClick={() => onDelete(habit.id)}>
                Delete
              </Button>
            </div>
          </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

