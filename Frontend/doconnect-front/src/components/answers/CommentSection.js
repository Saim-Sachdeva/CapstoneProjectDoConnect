import React, { useState } from 'react';
import { Form, Button, Spinner } from 'react-bootstrap';
import questionService from '../../services/questionService';

const CommentSection = ({ answerId, comments: initialComments }) => {
  const [comments, setComments] = useState(initialComments || []);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    setLoading(true);
    try {
      const newComment = await questionService.addComment(answerId, { content });
      setComments([...comments, newComment]);
      setContent('');
      setShowForm(false);
    } catch (err) {
      // silently fail
    } finally {
      setLoading(false);
    }
  };

  const approvedComments = comments.filter(comment => comment.isApproved !== false);

  return (
    <div className="mt-3" style={{ borderTop: '1px solid #e0e0e0', paddingTop: '1rem' }}>
      {/* Comments List */}
      {approvedComments.length > 0 ? (
        <div className="mb-3" style={{ maxHeight: '300px', overflowY: 'auto' }}>
          {approvedComments.map((comment) => (
            <div key={comment.id} className="mb-3">
              <div className="d-flex gap-2">
                <div style={{ flex: 1 }}>
                  <small>
                    <strong style={{ color: '#262626' }}>{comment.username}</strong>
                    <span className="ms-2" style={{ color: '#737373', fontSize: '0.85rem' }}>
                      {formatDate(comment.createdAt)}
                    </span>
                  </small>
                  <p className="mb-0 small" style={{ color: '#262626', marginTop: '0.25rem' }}>
                    {comment.content}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <small className="text-muted" style={{ display: 'block', marginBottom: '1rem' }}>
          No comments yet. Be the first to comment!
        </small>
      )}

      {/* Add Comment Form */}
      {!showForm ? (
        <Button 
          variant="link" 
          size="sm" 
          className="p-0" 
          onClick={() => setShowForm(true)}
          style={{ color: '#0095f6', textDecoration: 'none' }}
        >
          Add a comment
        </Button>
      ) : (
        <Form onSubmit={handleSubmit} className="mt-2">
          <div className="d-flex gap-2">
            <Form.Control
              type="text"
              size="sm"
              placeholder="Add a comment..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              autoFocus
              style={{ borderRadius: '1rem', borderColor: '#e0e0e0' }}
            />
            <Button 
              variant="link" 
              size="sm" 
              type="submit" 
              disabled={loading || !content.trim()}
              style={{ color: '#0095f6', textDecoration: 'none', padding: '0' }}
            >
              {loading ? <Spinner animation="border" size="sm" /> : 'Post'}
            </Button>
          </div>
          <Button 
            variant="outline-secondary" 
            size="sm" 
            className="mt-2"
            onClick={() => { setShowForm(false); setContent(''); }}
            style={{ borderRadius: '1rem' }}
          >
            Cancel
          </Button>
        </Form>
      )}
    </div>
  );
};

export default CommentSection;
