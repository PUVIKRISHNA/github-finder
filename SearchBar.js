import React, { useState } from 'react';

function SearchBar({ onSearch }) {
  const [input, setInput] = useState('');

  function handleSearch() {
    if (input.trim() === '') return;
    onSearch(input.trim());
  }

  function handleKeyPress(e) {
    if (e.key === 'Enter') handleSearch();
  }

  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>GitHub Finder 🐙</h1>
      <div style={styles.row}>
        <input
          style={styles.input}
          type="text"
          placeholder="Enter GitHub username..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button style={styles.btn} onClick={handleSearch}>
          Search
        </button>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    textAlign: 'center',
    padding: '40px 20px 20px',
  },
  title: {
    fontSize: '32px',
    marginBottom: '24px',
    color: '#e6edf3',
  },
  row: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    maxWidth: '500px',
    margin: '0 auto',
  },
  input: {
    flex: 1,
    padding: '12px 16px',
    borderRadius: '8px',
    border: '1px solid #30363d',
    background: '#161b22',
    color: '#e6edf3',
    fontSize: '15px',
    outline: 'none',
  },
  btn: {
    padding: '12px 20px',
    background: '#238636',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '15px',
    cursor: 'pointer',
  }
};

export default SearchBar;