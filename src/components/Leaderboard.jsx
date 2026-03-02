export function Leaderboard({ leaderboard }) {
  return (
    <div className="space-y-2">
      {leaderboard.map((user, index) => (
        <div
          key={user.user_id}
          className="flex justify-between p-3 rounded-xl bg-gray-100 dark:bg-gray-800"
        >
          <span>#{index + 1}</span>
          <span>{user.score} completions</span>
        </div>
      ))}
    </div>
  );
}