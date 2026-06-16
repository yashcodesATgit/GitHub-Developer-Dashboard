import { Trophy } from "lucide-react";

function DeveloperScore({
  repos,
  user,
}) {
  if (!repos || !user) return null;

  const totalStars = repos.reduce(
    (sum, repo) =>
      sum + repo.stargazers_count,
    0
  );

  const totalForks = repos.reduce(
    (sum, repo) =>
      sum + repo.forks_count,
    0
  );

  const reposScore = Math.min(
    100,
    user.public_repos * 2
  );

  const starsScore = Math.min(
    100,
    totalStars / 10
  );

  const forksScore = Math.min(
    100,
    totalForks / 5
  );

  const followersScore = Math.min(
    100,
    user.followers / 5
  );

  const score = Math.round(
    reposScore * 0.2 +
      starsScore * 0.4 +
      forksScore * 0.2 +
      followersScore * 0.2
  );

  let level = "Beginner";

  if (score > 20)
    level = "Explorer";

  if (score > 40)
    level = "Builder";

  if (score > 60)
    level = "Advanced Developer";

  if (score > 80)
    level = "Open Source Pro";

  return (
    <div
      className="
        bg-gray-950
        border
        border-zinc-900
        rounded-3xl
        p-6
        h-full
        hover:scale-105
        transition-all
        duration-300
      "
    >
      <div className="flex items-center gap-3 mt-10">
        <Trophy
          size={28}
          className="text-yellow-400"
        />

        <h2 className="text-5xl font-bold">
          Developer Score
        </h2>
      </div>

      <h2 className="text-6xl font-bold text-yellow-400 ml-8">
        {score}
      </h2>

      <p className="text-zinc-400 text-2xl mt-2 ">
        {level}
      </p>

      <div className="w-full bg-zinc-800 rounded-full h-3 mt-6">
        <div
          className="
            bg-yellow-400
            h-3
            rounded-full
            transition-all
            duration-500
          "
          style={{
            width: `${score}%`,
          }}
        />
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
      </div>
    </div>
  );
}

export default DeveloperScore;