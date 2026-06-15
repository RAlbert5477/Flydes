import React from 'react';
import '@google/model-viewer'; // Pamiętaj o: npm install @google/model-viewer

export default function ModelBrowser({ modelPath, altText }) {
  return (
    <div style={styles.container}>
      <model-viewer
        src={modelPath}
        alt={altText}
        auto-rotate
        camera-controls
        shadow-intensity="2"
        environment-image="neutral"
        exposure="1.2"
        style={styles.viewer}
      >
        <div slot="poster" style={styles.loading}>Wczytywanie modelu 3D...</div>
      </model-viewer>
    </div>
  );
}

const styles = {
  container: {
    width: '100%',
    height: '450px',
    backgroundColor: '#1a1a1a',
    borderRadius: '15px',
    overflow: 'hidden',
    border: '1px solid #333',
    margin: '20px 0',
  },
  viewer: {
    width: '100%',
    height: '100%',
    outline: 'none',
    fontFamily: '"Saira", sans-serif',
  },
  loading: {
    color: '#a0a0a0',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  }
};