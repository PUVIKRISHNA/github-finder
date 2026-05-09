import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import UserCard from './components/UserCard';
import RepoList from './components/RepoList';

function App() {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function searchUser(username) {
    setLoading(true);
    setError('');
    setUser(null);
    setRepos([]);

    try {
      // Fetch user data
      const userRes = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (!userRes.ok) {
        setError('❌ User not found! Please check the username.');
        setLoading(false);
        return;
      }

      const userData = await userRes.json();
      setUser(userData);

      // Fetch repos
      const reposRes = await fetch(
        `https://api.github.com/users/${username}/repos?sort=stars&per_page=6`
      );
      const reposData = await reposRes.json();
      setRepos(reposData);

    } catch (err) {
      setError('❌ Something went wrong. Please try again!');
    }

    setLoading(false);
  }

  return (
    <div>
      <SearchBar onSearch={searchUser} />

      {loading && (
        <p style={styles.message}>🔍 Searching...</p>
      )}

      {error && (
        <p style={styles.error}>{error}</p>
      )}

      {user && <UserCard user={user} />}

      {repos.length > 0 && <RepoList repos={repos} />}

    </div>
  );
}

const styles = {
  message: {
    textAlign: 'center',
    color: '#8b949e',
    fontSize: '16px',
    marginTop: '40px',
  },
  error: {
    textAlign: 'center',
    color: '#f85149',
    fontSize: '16px',
    marginTop: '40px',
  }
};

export default App;