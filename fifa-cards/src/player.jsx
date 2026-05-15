import React from 'react';
import Card from 'react-bootstrap/Card';
import Badge from 'react-bootstrap/Badge';

function Player({ nom, equipe, nationalite, numero, age, image }) {
  return (
    <Card style={styles.card}>
      <div style={styles.imageWrapper}>
        <div style={styles.numero}>#{numero}</div>
        <Card.Img
          variant="top"
          src={image}
          alt={nom}
          style={styles.image}
          onError={(e) => { e.target.src = 'https://via.placeholder.com/300x300?text=Joueur'; }}
        />
        <div style={styles.overlay}></div>
      </div>
      <Card.Body style={styles.body}>
        <Card.Title style={styles.nom}>{nom}</Card.Title>
        <div style={styles.infoRow}>
          <span style={styles.label}>⚽ Équipe</span>
          <Badge style={styles.badge}>{equipe}</Badge>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.label}>🌍 Nationalité</span>
          <span style={styles.value}>{nationalite}</span>
        </div>
        <div style={styles.infoRow}>
          <span style={styles.label}>🎂 Âge</span>
          <span style={styles.value}>{age} ans</span>
        </div>
      </Card.Body>
    </Card>
  );
}

Player.defaultProps = {
  nom: "Joueur Inconnu",
  equipe: "Sans équipe",
  nationalite: "Inconnue",
  numero: 0,
  age: 0,
  image: "https://via.placeholder.com/300x300?text=Joueur"
};

const styles = {
  card: {
    width: '260px',
    borderRadius: '20px',
    overflow: 'hidden',
    border: 'none',
    background: 'linear-gradient(145deg, #1a1a2e, #16213e)',
    boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
  },
  imageWrapper: {
    position: 'relative',
    height: '220px',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'top',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '60px',
    background: 'linear-gradient(to top, #1a1a2e, transparent)',
  },
  numero: {
    position: 'absolute',
    top: '12px',
    right: '12px',
    background: '#e94560',
    color: 'white',
    borderRadius: '50%',
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '0.85rem',
    zIndex: 2,
  },
  body: {
    padding: '20px',
    background: 'transparent',
  },
  nom: {
    color: 'white',
    fontWeight: '800',
    fontSize: '1.1rem',
    marginBottom: '16px',
  },
  infoRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    paddingBottom: '8px',
  },
  label: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: '0.78rem',
  },
  value: {
    color: 'white',
    fontSize: '0.85rem',
    fontWeight: '600',
  },
  badge: {
    background: 'rgba(233, 69, 96, 0.2)',
    color: '#e94560',
    border: '1px solid rgba(233, 69, 96, 0.4)',
    fontSize: '0.75rem',
  }
};

export default Player;