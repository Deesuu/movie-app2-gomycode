import React, { useState } from 'react';
import { Form, Row, Col, Container } from 'react-bootstrap';

const Filter = ({ setFilterTitle, setFilterRating }) => {
  const [title, setTitle] = useState('');
  const [rating, setRating] = useState('');

  const handleTitleChange = (e) => {
    const value = e.target.value;
    setTitle(value);
    setFilterTitle(value);
  };

  const handleRatingChange = (e) => {
    const value = e.target.value;
    setRating(value);
    setFilterRating(value);
  };

  return (
    <Container style={{ marginBottom: '30px' }}>
      <Row style={{ 
        background: 'white', 
        padding: '20px',
        borderRadius: '10px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <Col md={6}>
          <Form.Group>
            <Form.Label><strong>🔍 Filter by Title</strong></Form.Label>
            <Form.Control
              type="text"
              placeholder="Search movies..."
              value={title}
              onChange={handleTitleChange}
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group>
            <Form.Label><strong>⭐ Filter by Rating</strong></Form.Label>
            <Form.Control
              as="select"
              value={rating}
              onChange={handleRatingChange}
            >
              <option value="">All Ratings</option>
              <option value="9">9+ Stars</option>
              <option value="8">8+ Stars</option>
              <option value="7">7+ Stars</option>
              <option value="6">6+ Stars</option>
              <option value="5">5+ Stars</option>
            </Form.Control>
          </Form.Group>
        </Col>
      </Row>
    </Container>
  );
};

export default Filter;