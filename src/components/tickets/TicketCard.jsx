// src/components/tickets/TicketCard.jsx
import React, { useState } from 'react';

const TicketCard = ({ ticket, onEdit, onDelete }) => {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDelete = () => {
    onDelete(ticket.id);
    setShowDeleteConfirm(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-blue-600 bg-blue-100';
      case 'high': return 'text-orange-600 bg-orange-100';
      case 'urgent': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900 flex-1 pr-4">
          {ticket.title}
        </h3>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(ticket)}
            className="btn btn-ghost btn-sm"
            title="Edit ticket"
          >
            ✏️
          </button>
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="btn btn-ghost btn-sm text-error-600"
            title="Delete ticket"
          >
            🗑️
          </button>
        </div>
      </div>

      {ticket.description && (
        <p className="text-gray-600 mb-4 line-clamp-2">
          {ticket.description}
        </p>
      )}

      <div className="flex flex-wrap gap-2 mb-4">
        <span className={`status-badge status-${ticket.status}`}>
          {ticket.status.replace('_', ' ')}
        </span>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(ticket.priority)}`}>
          {ticket.priority}
        </span>
      </div>

      <div className="flex justify-between items-center text-sm text-gray-500">
        <span>Created: {formatDate(ticket.createdAt)}</span>
        {ticket.updatedAt !== ticket.createdAt && (
          <span>Updated: {formatDate(ticket.updatedAt)}</span>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="card max-w-md mx-4">
            <h3 className="text-lg font-semibold mb-4">Confirm Delete</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete this ticket? This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="btn btn-ghost"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="btn btn-danger"
              >
                Delete Ticket
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TicketCard;