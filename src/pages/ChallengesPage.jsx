import React, { useEffect, useState } from "react";
import { api } from "../services/api";

export function ChallengesPage() {
  const [challenges, setChallenges] = useState([]);

  useEffect(() => {
    fetchChallenges();
  }, []);

  const fetchChallenges = async () => {
    const res = await api.get("/challenges");
    setChallenges(res.data);
  };

  return (
    <div className="grid gap-4">
      {challenges.map((challenge) => (
        <div
          key={challenge.id}
          className="p-4 rounded-2xl shadow-md bg-white dark:bg-gray-800"
        >
          <h2 className="font-bold text-lg">{challenge.title}</h2>
          <p className="text-sm text-muted-foreground">
            {challenge.description}
          </p>
        </div>
      ))}
    </div>
  );
}