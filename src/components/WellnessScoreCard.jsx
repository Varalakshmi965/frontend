import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';

export function WellnessScoreCard({ score, previousScore }) {
  const diff = previousScore != null ? score - previousScore : 0;
  const dropping = diff < 0;

  return (
    <Card className={dropping ? 'border-destructive animate-score-drop' : ''}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Wellness Score</span>
          <span className="text-xs font-normal text-muted-foreground">
            0 = low, 100 = excellent
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-3">
          <span className="text-4xl font-bold">{Math.round(score || 0)}</span>
          {previousScore != null && (
            <span
              className={`text-sm ${
                dropping ? 'text-destructive' : 'text-emerald-600 dark:text-emerald-400'
              }`}
            >
              {dropping ? '' : '+'}
              {Math.round(diff)} vs last period
            </span>
          )}
        </div>
        {dropping ? (
          <p className="mt-2 text-sm text-destructive">
            Your wellness score is dropping. Focus on sleep, hydration, and mindfulness today. Small
            actions now prevent burnout later.
          </p>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">
            Consistency compounds. Keep balancing movement, rest, hydration, and mindfulness.
          </p>
        )}
      </CardContent>
    </Card>
  );
}

