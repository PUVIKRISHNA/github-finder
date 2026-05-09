import React from 'react';

function UserCard({ user }) {
  return (
    <div style={styles.card}>

      <img
        src={user.avatar_url}
        alt={user.login}
        style={styles.avatar}
      />

      <h2 style={styles.name}>{user.name || user.login}</h2>
      <p style={styles.username}>@{user.login}</p>

      {user.bio && (
        <p style={styles.bio}>{user.bio}</p>
      )}

      {user.location && (
        <p style={styles.location}>📍 {user.location}</p>
      )}

      <div style={styles.stats}>
        <div style={styles.statItem}>
          <span style={styles.statNumber}>{user.public_repos}</span>
          <span style={styles.statLabel}>Repos</span>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statNumber}>{user.followers}</span>
          <span style={styles.statLabel}>Followers</span>
        </div>
        <div style={styles.statItem}>
          <span style={styles.statNumber}>{user.following}</span>
          <span style={styles.statLabel}>Following</span>
        </div>
      </div>

      <a
        href={user.html_url}
        target="_blank"
        rel="noreferrer"
        style={styles.profileBtn}
      >
        View GitHub Profile
      </a>

    </div>
  );
}

const styles = {
  card: {
    background: '#161b22',
    border: '1px solid #30363d',
    borderRadius: '16px',
    padding: '32px',
    maxWidth: '500px',
    margin: '20px auto',
    textAlign: 'center',
  },
  avatar: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    border: '3px solid #238636',
    marginBottom: '16px',
  },
  name: {
    fontSize: '24px',
    color: '#e6edf3',
    marginBottom: '4px',
  },
  username: {
    fontSize: '16px',
    color: '#8b949e',
    marginBottom: '12px',
  },
  bio: {
    fontSize: '14px',
    color: '#8b949e',
    marginBottom: '8px',
    lineHeight: '1.6',
  },
  location: {
    fontSize: '14px',
    color: '#8b949e',
    marginBottom: '20px',
  },
  stats: {
    display: 'flex',
    justifyContent: 'center',
    gap: '32px',
    background: '#0d1117',
    borderRadius: '10px',
    padding: '16px',
    marginBottom: '20px',
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
  },
  statNumber: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#e6edf3',
  },
  statLabel: {
    fontSize: '12px',
    color: '#8b949e',
  },
  profileBtn: {
    display: 'inline-block',
    background: '#238636',
    color: '#fff',
    padding: '10px 24px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontSize: '14px',
  }
};

export default UserCard;