// src/pages/Tickets.jsx
import React, { useState } from 'react';
import { useTickets } from '../hooks/useTickets';
import TicketForm from '../components/tickets/TicketForm';
import TicketCard from '../components/tickets/TicketCard';

const Tickets = () => {
  const { tickets, loading, error, createTicket, updateTicket, deleteTicket } = useTickets();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingTicket, setEditingTicket] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [ticketToDelete, setTicketToDelete] = useState(null);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [messageModalText, setMessageModalText] = useState('');
  const [messageModalType, setMessageModalType] = useState('success');

  const handleCreateTicket = async (ticketData) => {
    const result = await createTicket(ticketData);
    if (result.success) {
      setShowCreateForm(false);
      showMessage('Ticket created successfully!', 'success');
    } else {
      showMessage(`Failed to create ticket: ${result.error}`, 'error');
    }
  };

  const handleUpdateTicket = async (ticketData) => {
    const result = await updateTicket(editingTicket.id, ticketData);
    if (result.success) {
      setEditingTicket(null);
      showMessage('Ticket updated successfully!', 'success');
    } else {
      showMessage(`Failed to update ticket: ${result.error}`, 'error');
    }
  };

  const handleDeleteTicket = async (ticketId) => {
    setTicketToDelete(ticketId);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    const result = await deleteTicket(ticketToDelete);
    if (result.success) {
      showMessage('Ticket deleted successfully!', 'success');
    } else {
      showMessage(`Failed to delete ticket: ${result.error}`, 'error');
    }
    setShowDeleteModal(false);
    setTicketToDelete(null);
  };

  const handleEditTicket = (ticket) => {
    setEditingTicket(ticket);
  };

  const handleCancelForm = () => {
    setShowCreateForm(false);
    setEditingTicket(null);
  };

  const showMessage = (message, type = 'success') => {
    setMessageModalText(message);
    setMessageModalType(type);
    setShowMessageModal(true);
  };

  // Filter and search tickets
  const filteredTickets = tickets.filter(ticket => {
    // Status filter
    if (filter !== 'all' && ticket.status !== filter) {
      return false;
    }
    
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        ticket.title.toLowerCase().includes(query) ||
        ticket.description.toLowerCase().includes(query) ||
        ticket.priority.toLowerCase().includes(query)
      );
    }
    
    return true;
  });

  const clearFilters = () => {
    setSearchQuery('');
    setFilter('all');
  };

  return (
    <div className="container">
      {/* Header */}
      <div className="tickets-header">
        <div>
          <h1>Ticket Management</h1>
          <p>Manage and track all support tickets</p>
        </div>
        <div className="tickets-actions">
          <input
            type="text"
            placeholder="Search tickets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input"
            style={{ minWidth: '200px' }}
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="form-select"
          >
            <option value="all">All Tickets</option>
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="closed">Closed</option>
          </select>
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn btn-primary"
            disabled={loading}
          >
            + Create New Ticket
          </button>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {/* Search and Filter Info */}
      {(searchQuery || filter !== 'all') && (
        <div className="alert alert-info">
          Showing {filteredTickets.length} tickets
          {searchQuery && ` matching "${searchQuery}"`}
          {filter !== 'all' && ` with status "${filter.replace('_', ' ')}"`}
          {(searchQuery || filter !== 'all') && (
            <button
              onClick={clearFilters}
              className="ml-2 underline hover:no-underline"
            >
              Clear filters
            </button>
          )}
        </div>
      )}

      {/* Create Ticket Modal */}
      {showCreateForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Create New Ticket</h2>
            </div>
            <div className="modal-body">
              <TicketForm
                loading={loading}
                onSubmit={handleCreateTicket}
                onCancel={() => setShowCreateForm(false)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Edit Ticket Modal */}
      {editingTicket && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Edit Ticket</h2>
            </div>
            <div className="modal-body">
              <TicketForm
                ticket={editingTicket}
                loading={loading}
                onSubmit={handleUpdateTicket}
                onCancel={() => setEditingTicket(null)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Confirm Delete</h2>
            </div>
            <div className="modal-body">
              <p className="modal-message">
                Are you sure you want to delete this ticket? This action cannot be undone.
              </p>
            </div>
            <div className="modal-footer">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="btn btn-ghost"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="btn btn-danger"
              >
                Delete Ticket
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success/Error Modal */}
      {showMessageModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{messageModalType === 'success' ? 'Success' : 'Error'}</h2>
            </div>
            <div className="modal-body">
              <div className={`modal-icon ${messageModalType}`}>
                {messageModalType === 'success' ? '✅' : '❌'}
              </div>
              <p className="modal-message">{messageModalText}</p>
            </div>
            <div className="modal-footer">
              <button
                onClick={() => setShowMessageModal(false)}
                className={`btn ${messageModalType === 'success' ? 'btn-success' : 'btn-primary'}`}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tickets Grid */}
      {loading && tickets.length === 0 ? (
        <div className="flex justify-center items-center py-20">
          <div className="spinner"></div>
          <span className="ml-2">Loading tickets...</span>
        </div>
      ) : filteredTickets.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <h3>
            {searchQuery || filter !== 'all' ? 'No matching tickets' : 'No tickets found'}
          </h3>
          <p>
            {searchQuery 
              ? `No tickets found matching "${searchQuery}"` 
              : filter !== 'all'
                ? `No ${filter.replace('_', ' ')} tickets found.`
                : "Get started by creating your first ticket!"
            }
          </p>
          <div className="flex gap-4 justify-center">
            {(searchQuery || filter !== 'all') && (
              <button
                onClick={clearFilters}
                className="btn btn-ghost"
              >
                Clear Filters
              </button>
            )}
            <button
              onClick={() => setShowCreateForm(true)}
              className="btn btn-primary"
            >
              Create Your First Ticket
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTickets.map(ticket => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              onEdit={handleEditTicket}
              onDelete={handleDeleteTicket}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Tickets;