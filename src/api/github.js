export const getGithubUser = async (
  username
) => {
  const response = await fetch(
    `https://api.github.com/users/${username}`
  );

  if (!response.ok) {
    throw new Error("User not found");
  }

  return response.json();
};

export const getGithubRepos = async (
  username
) => {
  const response = await fetch(
    `https://api.github.com/users/${username}/repos`
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch repos"
    );
  }

  return response.json();
};