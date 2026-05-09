import React from 'react';

function RepoList({ repos }) {
  return (
    <div style={styles.wrapper}>
      <h3 style={styles.heading}>Top Repositories</h3>
      <div style={styles.grid}>
        {repos.map(function(repo) {
          return (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              style={styles.card}
            >
              <h4 style={styles.repoName}>{repo.name}</h4>
              {repo.description && (
                <p style={styles.desc}>{repo.description}</p>
              )}
              <div style={styles.meta}>
                <span style={styles.badge}>⭐ {repo.stargazers_count}</span>
                <span style={styles.badge}>🍴 {repo.forks_count}</span>
                {repo.language && (
                  <span style={styles.lang}>{repo.language}</span>
                )}
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '0 20px 40px',
  },
  heading: {
    fontSize: '20px',
    color: '#e6edf3',
    marginBottom: '16px',
    textAlign: 'center',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '16px',
  },
  card: {
    background: '#161b22',
    border: '1px solid #30363d',
    borderRadius: '10px',
    padding: '16px',
    textDecoration: 'none',
    display: 'block',
  },
  repoName: {
    fontSize: '15px',
    color: '#58a6ff',
    marginBottom: '8px',
  },
  desc: {
    fontSize: '13px',
    color: '#8b949e',
    marginBottom: '12px',
    lineHeight: '1.5',
  },
  meta: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
  },
  badge: {
    fontSize: '12px',
    color: '#8b949e',
  },
  lang: {
    fontSize: '12px',
    color: '#e6edf3',
    background: '#238636',
    padding: '2px 8px',
    borderRadius: '10px',
  }
};

export default RepoList;