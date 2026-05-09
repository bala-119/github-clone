import { useState } from "react";
import { fetchGitHubUser } from "../services/githubServices";

function useGithubUser() {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function getUser(username) {

    try {

      setLoading(true);
      setError("");

      const data = await fetchGitHubUser(username);
      console.log(data);

      setUser(data);

    } catch (err) {

      setError(err.message);
      setUser(null);

    } finally {

      setLoading(false);

    }
  }

  return {
    user,
    loading,
    error,
    getUser,
  };
}

export default useGithubUser;