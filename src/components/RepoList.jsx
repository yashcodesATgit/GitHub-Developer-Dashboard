import { FolderGit2 } from "lucide-react";

function RepoList({ repos, totalRepos }) {
  return (
    <div>

      {/* Heading */}

      <div className="flex items-center gap-3 mb-6">
        <FolderGit2
          size={32}
          className="text-sky-400"
        />

        <h2 className="text-4xl font-bold">
          Repositories

          <span className="text-zinc-400 ml-2 text-2xl">
            ({totalRepos})
          </span>
        </h2>
      </div>

      {/* Grid */}

      <div className="grid md:grid-cols-2 gap-6">

        {repos.map((repo) => (
          <div
            key={repo.id}
            className="
              bg-gray-950
              border
              border-zinc-800
              rounded-2xl
              p-5
              hover:border-sky-500
              hover:scale-105
              transition-all
              duration-300
            "
          >

            <div className="flex justify-between items-start">

              <div>

                <h3 className="text-3xl font-semibold">
                  {repo.name}
                </h3>

                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    text-sky-600
                    hover:text-sky-300
                    text-lg
                    mt-3
                    inline-block
                  "
                >
                  View Repository →
                </a>

                <div>
                  <span
                    className="
                      inline-block
                      px-3
                      py-1
                      rounded-full
                      bg-sky-700
                      text-white
                      text-lg
                      mt-2
                    "
                  >
                    {repo.language || "Unknown"}
                  </span>
                </div>

              </div>

              <div className="text-right">

                <p className="text-yellow-400 text-2xl">
                  ⭐ {repo.stargazers_count}
                </p>

                <p className="text-white text-2xl">
                  🍴 {repo.forks_count}
                </p>

              </div>

            </div>

            <p className="mt-6 text-zinc-300 text-lg min-h-20">
              {repo.description ||
                "No description available"}
            </p>

            <p className="text-zinc-500 text-md mt-4 font-bold">
              Last Updated:-{" "}
              {new Date(
                repo.updated_at
              ).toLocaleDateString()}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default RepoList;