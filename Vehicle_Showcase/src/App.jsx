import React, { useState } from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import VehicleCard from './components/cardMobil';
import { vehicleData } from './data/dataMobil.js';

export default function App() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [favorites, setFavorites] = useState([]);

  // Fungsi toggle favorit (tambah / hapus id dari state)
  const handleToggleFav = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
    }
  };

  // Logika Filter Data secara Realtime (Client-side)
  const filteredVehicles = vehicleData.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'All' || item.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f6f6f6', minHeight: '100vh', margin: 0 }}>
      <Header favoriteCount={favorites.length} />
      
      <FilterBar 
        search={search} 
        setSearch={setSearch} 
        category={category} 
        setCategory={setCategory} 
      />

      {/* Grid List Kendaraan */}
      <main style={styles.grid}>
        {filteredVehicles.length > 0 ? (
          filteredVehicles.map((vehicle) => (
            <VehicleCard 
              key={vehicle.id} 
              item={vehicle} 
              onToggleFav={handleToggleFav}
              isFav={favorites.includes(vehicle.id)}
            />
          ))
        ) : (
          <p style={styles.emptyState}>Kendaraan tidak ditemukan...</p>
        )}
      </main>
    </div>
  );
}

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '24px',
    padding: '0 40px 40px 40px'
  },
  emptyState: {
    gridColumn: '1 / -1',
    textAlign: 'center',
    color: 'gray',
    fontSize: '18px',
    marginTop: '40px'
  }
};