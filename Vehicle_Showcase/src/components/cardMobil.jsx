import React from 'react';

export default function VehicleCard({ item, onToggleFav, isFav }) {
  return (
    <div style={styles.card}>
      <img src={item.image} alt={item.name} style={styles.image} />
      <div style={styles.content}>
        <span style={styles.badge}>{item.category}</span>
        <h3 style={styles.title}>{item.name}</h3>
        <p style={styles.tagline}>"{item.tagline}"</p>
        <h4 style={styles.price}>{item.price}</h4>
        
        <button 
          onClick={() => onToggleFav(item.id)} 
          style={{
            ...styles.button, 
            backgroundColor: isFav ? '#cc3300' : '#ff6600'
          }}
        >
          {isFav ? 'Hapus Favorit' : 'Tambah Favorit'}
        </button>
      </div>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column'
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover'
  },
  content: {
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    flex: 1
  },
  badge: {
    alignSelf: 'start',
    backgroundColor: '#ffe0cc',
    color: '#ff6600',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: 'bold'
  },
  title: {
    margin: 0,
    fontSize: '20px'
  },
  tagline: {
    margin: 0,
    color: 'gray',
    fontStyle: 'italic',
    fontSize: '14px'
  },
  price: {
    margin: '10px 0',
    color: '#ff6600',
    fontSize: '18px'
  },
  button: {
    color: 'white',
    border: 'none',
    padding: '10px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginTop: 'auto',
    transition: '0.2s'
  }
};