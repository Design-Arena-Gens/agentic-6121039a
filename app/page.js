'use client';

import { useState, useRef } from 'react';

export default function Home() {
  const [curtainColor, setCurtainColor] = useState('#ffffff');
  const [pattern, setPattern] = useState('solid');
  const [uploadedImage, setUploadedImage] = useState(null);
  const [textContent, setTextContent] = useState('');
  const [textColor, setTextColor] = useState('#000000');
  const [fontSize, setFontSize] = useState(48);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const downloadMockup = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');
    link.download = 'shower-curtain-mockup.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  const patterns = {
    solid: null,
    stripes: 'repeating-linear-gradient(0deg, transparent, transparent 35px, rgba(0,0,0,0.1) 35px, rgba(0,0,0,0.1) 40px)',
    dots: 'radial-gradient(circle, rgba(0,0,0,0.1) 2px, transparent 2px)',
    waves: 'repeating-radial-gradient(circle at 0 0, transparent 0, transparent 40px, rgba(0,0,0,0.05) 40px, rgba(0,0,0,0.05) 50px)'
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>🚿 Shower Curtain Mockup Designer</h1>
        <p style={styles.subtitle}>Design and preview your custom shower curtain</p>
      </header>

      <div style={styles.mainContent}>
        <div style={styles.controlPanel}>
          <h2 style={styles.sectionTitle}>Design Controls</h2>

          <div style={styles.controlGroup}>
            <label style={styles.label}>Base Color</label>
            <div style={styles.colorPickerWrapper}>
              <input
                type="color"
                value={curtainColor}
                onChange={(e) => setCurtainColor(e.target.value)}
                style={styles.colorInput}
              />
              <span style={styles.colorValue}>{curtainColor}</span>
            </div>
          </div>

          <div style={styles.controlGroup}>
            <label style={styles.label}>Pattern</label>
            <select
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              style={styles.select}
            >
              <option value="solid">Solid</option>
              <option value="stripes">Horizontal Stripes</option>
              <option value="dots">Dots</option>
              <option value="waves">Waves</option>
            </select>
          </div>

          <div style={styles.controlGroup}>
            <label style={styles.label}>Upload Custom Image</label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={styles.fileInput}
            />
            {uploadedImage && (
              <button
                onClick={() => setUploadedImage(null)}
                style={styles.clearButton}
              >
                Clear Image
              </button>
            )}
          </div>

          <div style={styles.controlGroup}>
            <label style={styles.label}>Add Text</label>
            <input
              type="text"
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              placeholder="Enter text..."
              style={styles.textInput}
            />
          </div>

          {textContent && (
            <>
              <div style={styles.controlGroup}>
                <label style={styles.label}>Text Color</label>
                <div style={styles.colorPickerWrapper}>
                  <input
                    type="color"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    style={styles.colorInput}
                  />
                  <span style={styles.colorValue}>{textColor}</span>
                </div>
              </div>

              <div style={styles.controlGroup}>
                <label style={styles.label}>Font Size: {fontSize}px</label>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  style={styles.slider}
                />
              </div>
            </>
          )}

          <button onClick={downloadMockup} style={styles.downloadButton}>
            💾 Download Mockup
          </button>
        </div>

        <div style={styles.previewPanel}>
          <h2 style={styles.sectionTitle}>Preview</h2>
          <div style={styles.bathroomScene}>
            <div style={styles.wall}></div>
            <div style={styles.curtainRod}></div>
            <div style={styles.curtainRodEnd}></div>
            <div style={styles.curtainRodEndRight}></div>

            <canvas
              ref={canvasRef}
              width="600"
              height="800"
              style={{display: 'none'}}
            />

            <div
              style={{
                ...styles.curtain,
                backgroundColor: curtainColor,
                backgroundImage: patterns[pattern],
                backgroundSize: pattern === 'dots' ? '20px 20px' : 'auto',
              }}
            >
              {uploadedImage && (
                <div
                  style={{
                    ...styles.uploadedImageContainer,
                    backgroundImage: `url(${uploadedImage})`,
                  }}
                />
              )}
              {textContent && (
                <div
                  style={{
                    ...styles.textOverlay,
                    color: textColor,
                    fontSize: `${fontSize}px`,
                  }}
                >
                  {textContent}
                </div>
              )}
              <div style={styles.curtainRings}>
                {[...Array(12)].map((_, i) => (
                  <div key={i} style={styles.ring}></div>
                ))}
              </div>
            </div>

            <div style={styles.bathtub}></div>
            <div style={styles.bathtubRim}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
  },
  header: {
    textAlign: 'center',
    color: 'white',
    marginBottom: '30px',
  },
  title: {
    fontSize: '2.5rem',
    margin: '0 0 10px 0',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
  },
  subtitle: {
    fontSize: '1.1rem',
    margin: 0,
    opacity: 0.9,
  },
  mainContent: {
    display: 'flex',
    gap: '20px',
    maxWidth: '1400px',
    margin: '0 auto',
    flexWrap: 'wrap',
  },
  controlPanel: {
    flex: '1',
    minWidth: '300px',
    backgroundColor: 'white',
    borderRadius: '15px',
    padding: '25px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
  },
  previewPanel: {
    flex: '2',
    minWidth: '400px',
    backgroundColor: 'white',
    borderRadius: '15px',
    padding: '25px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
  },
  sectionTitle: {
    fontSize: '1.5rem',
    marginTop: 0,
    marginBottom: '20px',
    color: '#333',
  },
  controlGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '600',
    color: '#555',
  },
  colorPickerWrapper: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  colorInput: {
    width: '60px',
    height: '40px',
    border: '2px solid #ddd',
    borderRadius: '8px',
    cursor: 'pointer',
  },
  colorValue: {
    fontFamily: 'monospace',
    fontSize: '0.9rem',
    color: '#666',
  },
  select: {
    width: '100%',
    padding: '10px',
    fontSize: '1rem',
    border: '2px solid #ddd',
    borderRadius: '8px',
    backgroundColor: 'white',
    cursor: 'pointer',
  },
  fileInput: {
    width: '100%',
    padding: '10px',
    fontSize: '0.9rem',
    border: '2px solid #ddd',
    borderRadius: '8px',
    cursor: 'pointer',
  },
  textInput: {
    width: '100%',
    padding: '10px',
    fontSize: '1rem',
    border: '2px solid #ddd',
    borderRadius: '8px',
    boxSizing: 'border-box',
  },
  slider: {
    width: '100%',
    height: '6px',
    borderRadius: '3px',
    cursor: 'pointer',
  },
  clearButton: {
    marginTop: '10px',
    padding: '8px 15px',
    backgroundColor: '#ff4757',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.9rem',
  },
  downloadButton: {
    width: '100%',
    padding: '15px',
    fontSize: '1.1rem',
    fontWeight: '600',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    marginTop: '20px',
    transition: 'background-color 0.3s',
  },
  bathroomScene: {
    position: 'relative',
    width: '100%',
    maxWidth: '600px',
    margin: '0 auto',
    aspectRatio: '3/4',
    backgroundColor: '#f0e6d6',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: 'inset 0 0 50px rgba(0,0,0,0.1)',
  },
  wall: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '100%',
    background: 'linear-gradient(to bottom, #e8dcc8 0%, #f5ede0 100%)',
  },
  curtainRod: {
    position: 'absolute',
    top: '5%',
    left: '5%',
    right: '5%',
    height: '8px',
    backgroundColor: '#c0c0c0',
    borderRadius: '4px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
    zIndex: 10,
  },
  curtainRodEnd: {
    position: 'absolute',
    top: '4%',
    left: '3%',
    width: '20px',
    height: '20px',
    backgroundColor: '#a0a0a0',
    borderRadius: '50%',
    boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
    zIndex: 11,
  },
  curtainRodEndRight: {
    position: 'absolute',
    top: '4%',
    right: '3%',
    width: '20px',
    height: '20px',
    backgroundColor: '#a0a0a0',
    borderRadius: '50%',
    boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
    zIndex: 11,
  },
  curtain: {
    position: 'absolute',
    top: '7%',
    left: '8%',
    right: '8%',
    height: '75%',
    borderRadius: '0 0 8px 8px',
    boxShadow: '0 5px 20px rgba(0,0,0,0.3)',
    zIndex: 5,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  curtainRings: {
    position: 'absolute',
    top: '0',
    left: '0',
    right: '0',
    display: 'flex',
    justifyContent: 'space-around',
    padding: '0 5%',
    zIndex: 15,
  },
  ring: {
    width: '12px',
    height: '12px',
    backgroundColor: '#b0b0b0',
    borderRadius: '50%',
    border: '2px solid #909090',
    marginTop: '-6px',
  },
  uploadedImageContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    opacity: 0.8,
  },
  textOverlay: {
    position: 'relative',
    zIndex: 10,
    fontWeight: 'bold',
    textAlign: 'center',
    padding: '20px',
    textShadow: '2px 2px 4px rgba(255,255,255,0.5)',
  },
  bathtub: {
    position: 'absolute',
    bottom: '0',
    left: '5%',
    right: '5%',
    height: '15%',
    backgroundColor: '#ffffff',
    borderRadius: '20px 20px 0 0',
    boxShadow: '0 -5px 15px rgba(0,0,0,0.2)',
    zIndex: 3,
  },
  bathtubRim: {
    position: 'absolute',
    bottom: '14%',
    left: '3%',
    right: '3%',
    height: '3%',
    backgroundColor: '#f0f0f0',
    borderRadius: '10px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
    zIndex: 4,
  },
};
