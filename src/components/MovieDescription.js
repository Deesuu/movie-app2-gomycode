import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const MovieDescription = ({ movies }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const movie = movies.find(m => m.id === parseInt(id));

  if (!movie) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Movie not found!</h2>
        <button 
          onClick={() => navigate('/')}
          style={{
            padding: '10px 30px',
            fontSize: '1rem',
            borderRadius: '5px',
            border: 'none',
            backgroundColor: '#667eea',
            color: 'white',
            cursor: 'pointer',
            marginTop: '20px'
          }}
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div style={{ 
      maxWidth: '800px',
      margin: '40px auto',
      padding: '20px',
      backgroundColor: 'white',
      borderRadius: '10px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
    }}>
      <button 
        onClick={() => navigate('/')}
        style={{
          padding: '10px 20px',
          fontSize: '1rem',
          borderRadius: '5px',
          border: 'none',
          backgroundColor: '#667eea',
          color: 'white',
          cursor: 'pointer',
          marginBottom: '20px'
        }}
      >
        ← Back to Home
      </button>

      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        <div style={{ flex: '1', minWidth: '250px' }}>
          <img 
            src={movie.posterURL} 
            alt={movie.title}
            style={{ 
              width: '100%', 
              maxHeight: '400px',
              objectFit: 'cover',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x450?text=No+Poster';
            }}
          />
        </div>

        <div style={{ flex: '2', minWidth: '300px' }}>
          <h1 style={{ 
            fontSize: '2.5rem',
            marginBottom: '10px',
            color: '#2c3e50'
          }}>
            {movie.title}
          </h1>
          
          <div style={{
            display: 'inline-block',
            padding: '8px 16px',
            backgroundColor: '#ffc107',
            borderRadius: '5px',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            marginBottom: '20px'
          }}>
            ⭐ {movie.rating}/10
          </div>

          <h3 style={{ 
            color: '#34495e',
            marginBottom: '10px'
          }}>
            Description
          </h3>
          <p style={{ 
            fontSize: '1.1rem',
            lineHeight: '1.6',
            color: '#555',
            marginBottom: '30px'
          }}>
            {movie.description}
          </p>

          <h3 style={{ 
            color: '#34495e',
            marginBottom: '15px'
          }}>
            🎬 Trailer
          </h3>
          <div style={{
            position: 'relative',
            paddingBottom: '56.25%',
            height: 0,
            overflow: 'hidden',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <iframe
              src={movie.trailer}
              title={`${movie.title} Trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                border: 'none'
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDescription;