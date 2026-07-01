import React, { useState } from 'react';
import { Modal, Button, Form, Container } from 'react-bootstrap';

const AddMovie = ({ addMovie }) => {
  const [show, setShow] = useState(false);
  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: ''
  });

  const handleClose = () => {
    setShow(false);
    setNewMovie({
      title: '',
      description: '',
      posterURL: '',
      rating: ''
    });
  };

  const handleShow = () => setShow(true);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewMovie(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    const { title, description, posterURL, rating } = newMovie;
    if (title && description && posterURL && rating) {
      addMovie({
        ...newMovie,
        rating: parseFloat(rating)
      });
      handleClose();
    } else {
      alert('Please fill in all fields!');
    }
  };

  return (
    <Container style={{ textAlign: 'center', marginBottom: '30px' }}>
      <Button 
        variant="primary" 
        onClick={handleShow}
        style={{
          padding: '12px 40px',
          fontSize: '1.2rem',
          borderRadius: '30px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          border: 'none'
        }}
      >
        ➕ Add New Movie
      </Button>

      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add a New Movie</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label><strong>Movie Title</strong></Form.Label>
              <Form.Control
                type="text"
                name="title"
                placeholder="Enter movie title"
                value={newMovie.title}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label><strong>Description</strong></Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                placeholder="Enter movie description"
                value={newMovie.description}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label><strong>Poster URL</strong></Form.Label>
              <Form.Control
                type="text"
                name="posterURL"
                placeholder="Enter poster image URL"
                value={newMovie.posterURL}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label><strong>Rating (0-10)</strong></Form.Label>
              <Form.Control
                type="number"
                name="rating"
                placeholder="Enter rating"
                min="0"
                max="10"
                step="0.1"
                value={newMovie.rating}
                onChange={handleChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSubmit}>
            Add Movie
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default AddMovie;