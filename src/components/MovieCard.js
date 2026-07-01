import React from 'react';
import { Card, Badge } from 'react-bootstrap';

const MovieCard = ({ movie }) => {
  const { title, description, posterURL, rating } = movie;

  return (
    <Card style={{ 
      width: '18rem', 
      margin: '15px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
      transition: 'transform 0.3s, box-shadow 0.3s',
      cursor: 'pointer',
      borderRadius: '10px',
      overflow: 'hidden'
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.transform = 'scale(1.05)';
      e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.3)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = 'scale(1)';
      e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
    }}
    >
      <Card.Img 
        variant="top" 
        src={posterURL} 
        alt={title}
        style={{ height: '300px', objectFit: 'cover' }}
        onError={(e) => {
          e.target.src = 'https://via.placeholder.com/300x450?text=No+Poster';
        }}
      />
      <Card.Body>
        <Card.Title style={{ 
          fontSize: '1.2rem',
          fontWeight: 'bold',
          marginBottom: '10px'
        }}>
          {title}
        </Card.Title>
        <Badge bg="warning" text="dark" style={{ fontSize: '0.9rem', marginBottom: '10px' }}>
          ⭐ {rating}/10
        </Badge>
        <Card.Text style={{ 
          fontSize: '0.9rem',
          color: '#666',
          marginTop: '10px'
        }}>
          {description.length > 100 
            ? description.substring(0, 100) + '...' 
            : description}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

export default MovieCard;