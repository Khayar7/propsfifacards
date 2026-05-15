import React from 'react';
import Player from './Player.jsx';
import players from './players.js';

function PlayersList() {
  return (
    <div style={styles.page}>

      <div style={styles.header}>
        <h1 style={styles.titre}>⚽ FIFA <span style={styles.accent}>Cards</span></h1>
        <p style={styles.sousTitre}>{players.length} joueurs • Saison 2024/25</p>
      </div>

      <div style={styles.grille}>
        {players.map((joueur, index) => (
          <Player
            key={index}
            {...joueur}
          />
        ))}
      </div>

    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#0a0a0f',
    padding: '60px 40px',
    textAlign: 'center',
  },
  header: {
    textAlign: 'center',
    marginBottom: '50px',
  },
  titre: {
    color: 'white',
    fontSize: '3rem',
    fontWeight: '900',
    marginBottom: '8px',
    fontFamily: 'Georgia, serif',
  },
  accent: {
    color: '#e94560',
  },
  sousTitre: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: '0.95rem',
  },
  grille: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '30px',
    justifyContent: 'center',
  },
};

export default PlayersList;