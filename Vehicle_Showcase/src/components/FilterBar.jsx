import React from 'react';

export default function FilterBar({ search, setSearch, category, setCategory }) {
  return (
    <div style={styles.container}>
      <input
        type="text"
        placeholder="Cari mobil..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input}
      />
      
      <select 
        placeholder="Kategori"
        value={category} 
        onChange={(e) => setCategory(e.target.value)}
        style={styles.select}
      >
        <option value="All">Semua Kategori</option>
        <option value="Electric">Electric</option>
        <option value="Sports">Sports</option>
      </select>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    gap: '15px',
    padding: '0 40px',
    marginBottom: '30px'
  },
  input: {
    flex: 1,
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '16px'
  },
  select: {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    fontSize: '16px',
    backgroundColor: 'white'
  }
};