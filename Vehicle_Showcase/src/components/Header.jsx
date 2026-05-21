import React from 'react';

export default function Header({ favoriteCount }) {
  return (
    <header style={styles.header}>
      <h1>OtoBuy Showcase</h1>
    </header>
  );
}

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'between',
    alignItems: 'center',
    padding: '20px 40px',
    backgroundColor: '#ff6600',
    color: 'white',
    borderRadius: '0 0 16px 16px',
    marginBottom: '30px'
  },
  favBadge: {
    backgroundColor: 'white',
    color: '#ff6600',
    padding: '8px 16px',
    borderRadius: '20px',
    fontWeight: 'bold'
  }
};