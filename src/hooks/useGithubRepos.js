import { useQuery } from "@tanstack/react-query";
import { getGithubRepos } from "../api/github";

export const useGithubRepos = (
  username
) => {
  return useQuery({
    queryKey: [
      "github-repos",
      username,
    ],

    queryFn: () =>
      getGithubRepos(username),

    enabled: !!username,

    staleTime: 1000 * 60 * 5,
  });
};