import React from 'react'
import useGithubUser from '../hooks/useGithubUser';
import SearchBar from '../SearchBar/SearchBar';
import Loader from "../SearchBar/Loader/Loader"
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import UserCard from '../UserCard/userCard';



function Home() {
  const {
    user,
    loading,
    error,
    getUser,
  } = useGithubUser();

  return (
    <div>
      <h1>GitHub Profile Search</h1>

      <SearchBar onSearch={getUser} />

      {loading && <Loader />}

      {error && (
        <ErrorMessage message={error} />
      )}

      {user && <UserCard user={user} />}
    </div>
  );
}

export default Home;