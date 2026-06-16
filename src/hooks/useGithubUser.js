import { useQuery } from "@tanstack/react-query";
import { getGithubUser } from "../api/github";

export const useGithubUser = (
  username
) => {
  return useQuery({
    queryKey: [
      "github-user",
      username,
    ],

    queryFn: () =>
      getGithubUser(username),

    enabled: !!username,
  });
};