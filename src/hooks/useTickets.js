// src/hooks/useTickets.js
import { useState, useEffect } from 'react';
import { ticketUtils } from '../utils/tickets';

export const useTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Load tickets on component mount
  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = () => {
    setLoading(true);
    try {
      const allTickets = ticketUtils.getTickets();
      setTickets(allTickets);
      setError('');
    } catch (err) {
      setError('Failed to load tickets');
    } finally {
      setLoading(false);
    }
  };

  const createTicket = (ticketData) => {
    setLoading(true);
    try {
      const newTicket = ticketUtils.createTicket(ticketData);
      setTickets(prev => [...prev, newTicket]);
      setError('');
      return { success: true, ticket: newTicket };
    } catch (err) {
      setError('Failed to create ticket');
      return { success: false, error: 'Failed to create ticket' };
    } finally {
      setLoading(false);
    }
  };

  const updateTicket = (id, updates) => {
    setLoading(true);
    try {
      const updatedTicket = ticketUtils.updateTicket(id, updates);
      if (updatedTicket) {
        setTickets(prev => prev.map(ticket => 
          ticket.id === id ? updatedTicket : ticket
        ));
        setError('');
        return { success: true, ticket: updatedTicket };
      } else {
        setError('Ticket not found');
        return { success: false, error: 'Ticket not found' };
      }
    } catch (err) {
      setError('Failed to update ticket');
      return { success: false, error: 'Failed to update ticket' };
    } finally {
      setLoading(false);
    }
  };

  const deleteTicket = (id) => {
    setLoading(true);
    try {
      const success = ticketUtils.deleteTicket(id);
      if (success) {
        setTickets(prev => prev.filter(ticket => ticket.id !== id));
        setError('');
        return { success: true };
      } else {
        setError('Failed to delete ticket');
        return { success: false, error: 'Failed to delete ticket' };
      }
    } catch (err) {
      setError('Failed to delete ticket');
      return { success: false, error: 'Failed to delete ticket' };
    } finally {
      setLoading(false);
    }
  };

  const getStats = () => {
    return ticketUtils.getStats();
  };

  // Helper function to filter tickets
  const filteredTickets = (filter = 'all', searchQuery = '') => {
    return tickets.filter(ticket => {
      if (filter !== 'all' && ticket.status !== filter) {
        return false;
      }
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
  };

  return {
    tickets,
    loading,
    error,
    createTicket,
    updateTicket,
    deleteTicket,
    getStats,
    filteredTickets,
    refreshTickets: loadTickets
  };
};