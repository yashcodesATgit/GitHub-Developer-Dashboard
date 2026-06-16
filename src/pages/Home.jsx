import { useState } from "react";
import { Search } from "lucide-react";
import { UserCard } from "../components/UserCard";
import RepoList from "../components/RepoList";
import StatsCards from "../components/StatsCards";
import DeveloperScore from "../components/DeveloperScore";
import { useGithubRepos } from "../hooks/useGithubRepos";
import LanguageChart from "../components/LanguageChart";

import SearchHistory from "../components/SearchHistory";

import useSearchStore from "../store/searchStore";


export function Home() {
  const [input, setInput] = useState("");
  const [username, setUsername] = useState("");

  const addSearch = useSearchStore(
  (state) => state.addSearch
);

  const {
    data: repos,
    isLoading,
    isError,
  } = useGithubRepos(username);

  const topRepos = [...(repos || [])]
    .sort(
      (a, b) =>
        b.stargazers_count -
        a.stargazers_count
    )
    .slice(0, 5);
    
const [showAllRepos, setShowAllRepos] =
  useState(false);


  return (
  <div className="min-h-screen bg-gray-950 text-white flex flex-col">

    <div className="w-[85%] mx-auto px-6 py-10">

       <div className="flex flex-col items-center mb-6">

  <div className="flex items-center gap-6">
    <img
      className="w-30 h-30"
      src="https://i.pinimg.com/736x/39/b8/80/39b880fff49f6ada33e058efad96cee3.jpg"
      alt="GitHub"
    />

    <h1 className="text-6xl font-bold text-white">
      GitHub Developer Dashboard
    </h1>
  </div>

  <h2 className="text-3xl text-zinc-300 text-center ml-25">
    Analyze GitHub profiles with real-time insights
  </h2>

</div>

        {/* Search Bar */}
        <div className="flex gap-4 mb-5 ">

          <div className="relative flex-1">

            <Search
  size={25}
  className="
    absolute
    left-4
    top-1/2
    -translate-y-1/2
    text-zinc-200
    
  "
/>

            <input
              type="text"
              placeholder="Search GitHub Username... (eg; vercel)"
              value={input}
              onChange={(e) =>
                setInput(e.target.value)
              }
              onKeyDown={(e) => {
  if (e.key === "Enter") {
    setUsername(input);
    addSearch(input);
  }
}}
              className="
                w-full
                bg-gray-950
                border
                border-zinc-800
                rounded-xl
                px-10 py-8
                outline-none
                focus:border-sky-600
                transition-all
                text-3xl
              "
            />

          </div>

          <button
            onClick={() =>
              setUsername(input)
            }
            className="
              bg-sky-600
              hover:bg-sky-500
              hover:scale-105
              px-10 py-8
              rounded-2xl
              text-3xl
              font-semibold
              transition-all
              duration-300
            "
          >
            Search
          </button>

        </div>

        {/* Empty State */}
        {!username && (
  <div className="p-20">
    <div
      className="
        p-16
        text-center
        text-zinc-500
        backdrop-blur-md
        text-3xl
        font-bold
      "
    >
      <div>Enter a GitHub username above to get started.</div>
      <div className="mt-4 text-xl font-normal">
        Try searching for torvalds, gaearon, or vercel
      </div>
    </div>
  </div>
)}
 
        {/* Loading State */}
        {isLoading && (
          <div className="grid md:grid-cols-3 gap-4">

            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="
                  h-32
                  bg-zinc-900
                  rounded-3xl
                  animate-pulse
                "
              />
            ))}

          </div>
        )}

        {/* Error State */}
        {isError && (
          <div
            className="
              bg-red-500/10
              border
              border-red-500/20
              rounded-3xl
              p-6
            "
          >
            Failed to load GitHub data.
          </div>
        )}

        {/* Hero Section */}
        {username && repos && (
          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-6 mb-8">

            <UserCard
              username={username}
            />

            <DeveloperScore
              repos={repos}
            />

          </div>
        )}

        {/* Stats */}
        {repos && (
          <StatsCards repos={repos} />
        )}

        {repos && (
  <div className="mb-8">
    <LanguageChart repos={repos} />
  </div>
        )}

 {/* Show all Repositories */}
{repos && (
  <div className="flex justify-end mb-4">
    <button
      onClick={() =>
        setShowAllRepos(
          !showAllRepos
        )
      }
      className="px-5
        py-2
        bg-sky-600
        hover:bg-sky-500
        rounded-xl
        font-semibold
        transition-all" >
      {showAllRepos
        ? "Show Top 5"
        : "View All Repositories"}
    </button>
  </div>
)}

        {/* Top Repositories */}
{repos && (
 <RepoList
  repos={
    showAllRepos
      ? repos
      : topRepos
  }
  totalRepos={repos.length}
/>
)}

      </div>
      {/* Footer */}
<footer
  className="
    mt-16
    py-8
    border-t
    border-zinc-800
    text-center
    text-zinc-400
  "
>
  <p className="text-xl">
    Built with React, TanStack Query, Zustand &
    Tailwind CSS
  </p>

  <p className="mt-2">
    Data provided by{" "}
    <a
      href="https://api.github.com"
      target="_blank"
      rel="noreferrer"
      className="
        text-sky-600
        hover:text-cyan-300
      "
    >
      GitHub API
    </a>
  </p>

  <p className="mt-4 text-lg text-zinc-500">
    © 2026 GitHub Developer Dashboard• Built by
    Yash Pandey
  </p>
</footer>
    </div>
  );
}
 
