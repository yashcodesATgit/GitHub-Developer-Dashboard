import { useGithubUser } from "../hooks/useGithubUser";

export const UserCard = ({
  username,
}) => {
  const {
    data: user,
    isLoading,
    isError,
  } = useGithubUser(username);

  if (!username) return null;

  if (isLoading) {
    return (
      <div className="bg-zinc-900 rounded-3xl p-6">
        Loading profile...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-red-500/20 rounded-3xl p-6">
        Error loading profile
      </div>
    );
  }

  return (
    <div className="bg-gray-950 border border-zinc-900 rounded-3xl p-8 hover:scale-105
transition-all
duration-300">
      <div className="flex items-center gap-6 ">

        <img
          src={user.avatar_url}
          alt={user.login}
          className="
            w-32
            h-32
            rounded-full
            object-cover
            border-4
            border-sky-800
          "
        />

        <div>
          <h2 className="text-6xl font-bold">
            {user.name}
          </h2>

          <p className="text-zinc-400 text-2xl ml-2">
            @{user.login}
          </p>

          <p className="mt-2 text-zinc-300 font-medium text-xl">
            {user.bio}
          </p>

          <div className="mt-4 flex flex-wrap gap-4 text-lg text-zinc-400">

  {user.location && (
    <p>
      📍 {user.location}
    </p>
  )}

  <a
    href={user.html_url}
    target="_blank"
    rel="noreferrer"
    className="text-sky-600 hover:underline text-2xl"
  >
    🔗 GitHub Profile
  </a>

  <p className="text-2xl ml-5">
    📅 Joined{" "}
    {new Date(
      user.created_at
    ).getFullYear()}
  </p>

</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-8">

        <div>
          <p className="text-zinc-400 text-xl">
            Followers
          </p>

          <h3 className="text-3xl font-bold">
            {user.followers}
          </h3>
        </div>

        <div>
          <p className="text-zinc-400 text-xl">
            Following
          </p>

          <h3 className="text-3xl font-bold">
            {user.following}
          </h3>
        </div>

        <div>
          <p className="text-zinc-400 text-xl">
            Repositories
          </p>

          <h3 className="text-3xl font-bold">
            {user.public_repos}
          </h3>
        </div>

      </div>
    </div>
  );
};