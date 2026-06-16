function StatsCards({ repos }) {

   const languageCount = {};
repos.forEach((repo) => {
  if (!repo.language) return;
  languageCount[repo.language] =
    (languageCount[repo.language] || 0) + 1;
});

const topLanguage =
  Object.keys(languageCount).length
    ? Object.keys(languageCount).reduce(
        (a, b) =>
          languageCount[a] >
          languageCount[b]
            ? a
            : b
      )
    : "N/A";

  const totalStars = repos.reduce(
    (total, repo) =>
      total + repo.stargazers_count,
    0
  );

  const totalForks = repos.reduce(
    (total, repo) =>
      total + repo.forks_count,
    0
  );

  const topRepo = repos.reduce(
    (best, current) =>
      current.stargazers_count >
      best.stargazers_count
        ? current
        : best
  );

  return (
    <div className="grid md:grid-cols-5 gap-4 mb-8 ">

      <div className="bg-gray-950 border border-zinc-900 rounded-3xl p-8 hover:scale-105
transition-all
duration-300">
        <p className="text-zinc-400 text-2xl">
          Total Stars
        </p>

        <h2 className="text-3xl font-bold text-white">
          {totalStars}
        </h2>
      </div>

      <div className="bg-gray-950 border border-zinc-900 rounded-3xl p-8 hover:scale-105
transition-all
duration-300">
        <p className="text-zinc-400 text-3xl">
          Total Forks
        </p>

        <h2 className="text-4xl font-bold text-white">
          {totalForks}
        </h2>
      </div>

      <div className="bg-gray-950 border border-zinc-900 rounded-3xl p-8 hover:scale-105
transition-all
duration-300">
        <p className="text-zinc-400 text-3xl">
          Repositories
        </p>

        <h2 className="text-4xl font-bold text-white">
          {repos.length}
        </h2>
      </div>

       <div className="bg-gray-950 border border-zinc-900 rounded-3xl p-8 hover:scale-105
transition-all
duration-300">
        <p className="text-zinc-400 text-3xl">
          Top Repo
        </p>

        <h2 className="font-bold text-white text-4xl">
          {topRepo.name}
        </h2>
      </div>
         
            <div className="bg-gray-950 border border-zinc-900 rounded-3xl p-8 hover:scale-105
transition-all
duration-300">
        <p className="text-zinc-400 text-2xl">
    Top Language
       </p>

         <h2 className="text-3xl font-bold text-white">
       {topLanguage}
        </h2>
</div>

    </div>
  );
}

export default StatsCards;