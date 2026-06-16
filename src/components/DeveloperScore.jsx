import { Trophy } from "lucide-react";

function DeveloperScore({ repos }) {
  const totalStars = repos.reduce(
    (total, repo) =>
      total + repo.stargazers_count,
    0
  );

  const score = Math.min(
    100,
    repos.length * 5 + totalStars
  );

  return (
    <div className="bg-gray-950 border border-zinc-900 rounded-3xl p-6 h-full hover:scale-105
transition-all
duration-300">
      <div className="flex items-center gap-3 mb-4">
  <Trophy
    size={28}
    className="text-yellow-400"
  />

  <h2 className="text-2xl font-bold">
    Developer Score
  </h2>
</div>

      <h2 className="text-6xl font-bold text-yellow-400">
        {score}
      </h2>

      <p className="text-zinc-400 text-xl mt-2">
        Based on repositories and stars
      </p>

      <div className="w-full bg-zinc-800 rounded-full h-3 mt-6">
        <div
          className="bg-yellow-400 h-3 rounded-full"
          style={{
            width: `${score}%`,
          }}
        />
      </div>
    </div>
  );
}

export default DeveloperScore;