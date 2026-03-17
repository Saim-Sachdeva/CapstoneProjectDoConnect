import React, { useState } from 'react';
import { Card, Modal } from 'react-bootstrap';
import CommentSection from './CommentSection';
import questionService from '../../services/questionService';

const AnswerCard = ({ answer }) => {
  const [liked, setLiked] = useState(answer.likedByCurrentUser);
  const [likeCount, setLikeCount] = useState(answer.likeCount);
  const [showLikesModal, setShowLikesModal] = useState(false);
  const [showCommentsModal, setShowCommentsModal] = useState(false);
  const [showCommentForm, setShowCommentForm] = useState(false);
  const [likes, setLikes] = useState([]);
  const [likesLoading, setLikesLoading] = useState(false);
  const commentCount = answer.comments ? answer.comments.length : 0;

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) return 'now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const fetchLikes = async () => {
    setLikesLoading(true);
    try {
      const data = await questionService.getLikes(answer.id);
      setLikes(data.likes || []);
    } catch (err) {
      // silently fail
    } finally {
      setLikesLoading(false);
    }
  };

  const handleLike = async () => {
    try {
      const result = await questionService.toggleLike(answer.id);
      setLiked(result.liked);
      setLikeCount(result.likeCount);
    } catch (err) {
      // silently fail
    }
  };

  const handleShowLikesModal = () => {
    fetchLikes();
    setShowLikesModal(true);
  };

  const instagramActionStyle = {
    display: 'flex',
    gap: '1.5rem',
    padding: '0.75rem 0',
    borderTop: '1px solid #e0e0e0',
    borderBottom: '1px solid #e0e0e0',
    margin: '1rem 0'
  };

  const actionButtonStyle = {
    background: 'none',
    border: 'none',
    padding: '0.25rem 0',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.95rem',
    color: '#262626',
    transition: 'opacity 0.2s',
  };

  const countStyle = {
    cursor: 'pointer',
    textDecoration: 'underline',
    color: '#0095f6',
  };

  return (
    <>
      <Card className="mb-3" style={{ border: '1px solid #e0e0e0' }}>
        <Card.Body>
          {/* Author Info */}
          <div className="mb-2">
            <small className="text-muted">
              <strong>{answer.username}</strong> answered on {formatDate(answer.createdAt)}
            </small>
          </div>

          {/* Answer Content */}
          <Card.Text style={{ whiteSpace: 'pre-wrap', marginBottom: '1rem' }}>{answer.content}</Card.Text>

          {/* Instagram-style Action Buttons */}
          <div style={instagramActionStyle}>
            <button
              style={actionButtonStyle}
              onClick={handleLike}
              onMouseEnter={(e) => e.target.style.opacity = '0.7'}
              onMouseLeave={(e) => e.target.style.opacity = '1'}
            >
              <span style={{ fontSize: '1.2rem' }}>{liked ? '❤️' : '🤍'}</span>
              <span style={countStyle} onClick={(e) => {
                e.stopPropagation();
                handleShowLikesModal();
              }}>
                {likeCount}
              </span>
            </button>

            <button
              style={actionButtonStyle}
              onClick={() => setShowCommentForm(!showCommentForm)}
              onMouseEnter={(e) => e.target.style.opacity = '0.7'}
              onMouseLeave={(e) => e.target.style.opacity = '1'}
            >
              <span style={{ fontSize: '1.2rem' }}>💬</span>
              <span style={countStyle} onClick={(e) => {
                e.stopPropagation();
                setShowCommentsModal(true);
              }}>
                {commentCount}
              </span>
            </button>
          </div>

          {/* Comments Section */}
          {showCommentForm && <CommentSection answerId={answer.id} comments={answer.comments} />}
        </Card.Body>
      </Card>

      {/* Likes Modal */}
      <Modal show={showLikesModal} onHide={() => setShowLikesModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Likes</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ maxHeight: '400px', overflowY: 'auto' }}>
          {likesLoading ? (
            <p className="text-muted text-center">Loading likes...</p>
          ) : likes && likes.length > 0 ? (
            <div>
              {likes.map((like, index) => (
                <div key={index} className="d-flex justify-content-between align-items-center mb-3 pb-3" style={{ borderBottom: '1px solid #e0e0e0' }}>
                  <div>
                    <div style={{ fontWeight: '600', color: '#262626' }}>
                      {like.username || like.userName}
                    </div>
                    <small style={{ color: '#737373' }}>
                      Liked {formatDate(like.likedAt || like.timestamp)}
                    </small>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted">No likes yet</p>
          )}
        </Modal.Body>
      </Modal>

      {/* Comments Modal */}
      <Modal show={showCommentsModal} onHide={() => setShowCommentsModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Comments</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ maxHeight: '400px', overflowY: 'auto' }}>
          {answer.comments && answer.comments.length > 0 ? (
            <div>
              {answer.comments.map((comment) => (
                <div key={comment.id} className="mb-3 pb-3" style={{ borderBottom: '1px solid #e0e0e0' }}>
                  <div style={{ fontWeight: '600', color: '#262626', marginBottom: '0.5rem' }}>
                    {comment.username}
                  </div>
                  <div style={{ color: '#262626', marginBottom: '0.5rem' }}>
                    {comment.content}
                  </div>
                  <small style={{ color: '#737373' }}>
                    Commented {formatDate(comment.createdAt)}
                  </small>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted">No comments yet</p>
          )}
        </Modal.Body>
      </Modal>
    </>
  );
};

export default AnswerCard;
