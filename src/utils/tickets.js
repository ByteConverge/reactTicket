// src/utils/tickets.js
export const ticketUtils = {
  // Get all tickets from localStorage
  getTickets: () => {
    let tickets = localStorage.getItem('ticketapp_tickets');
    
    if (!tickets) {
      // Create some sample tickets for demo
      const sampleTickets = [
        {
          id: '1',
          title: 'Website login issue',
          description: 'Users are unable to login to the website using their credentials. Getting "Invalid credentials" error even with correct password.',
          status: 'open',
          priority: 'high',
          createdAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
          updatedAt: new Date(Date.now() - 86400000).toISOString(),
          createdBy: 'admin@example.com'
        },
        {
          id: '2',
          title: 'Mobile app crash on startup',
          description: 'The mobile application crashes immediately after launching on iOS devices running iOS 17. Android devices seem to be working fine.',
          status: 'in_progress',
          priority: 'urgent',
          createdAt: new Date(Date.now() - 172800000).toISOString(), // 2 days ago
          updatedAt: new Date(Date.now() - 43200000).toISOString(), // 12 hours ago
          createdBy: 'support@example.com'
        },
        {
          id: '3', 
          title: 'Update user documentation',
          description: 'Need to update the user guide with new features added in the last release including the new dashboard analytics and ticket assignment system.',
          status: 'closed',
          priority: 'medium',
          createdAt: new Date(Date.now() - 259200000).toISOString(), // 3 days ago
          updatedAt: new Date(Date.now() - 86400000).toISOString(), // 1 day ago
          createdBy: 'tech@example.com'
        },
        {
          id: '4',
          title: 'Email notifications not sending',
          description: 'Customers are not receiving email notifications when their ticket status changes. Check SMTP settings and email service.',
          status: 'open',
          priority: 'high',
          createdAt: new Date(Date.now() - 7200000).toISOString(), // 2 hours ago
          updatedAt: new Date(Date.now() - 7200000).toISOString(),
          createdBy: 'admin@example.com'
        },
        {
          id: '5',
          title: 'Slow dashboard loading',
          description: 'The dashboard takes more than 10 seconds to load when there are many tickets. Need to optimize database queries.',
          status: 'in_progress',
          priority: 'medium',
          createdAt: new Date(Date.now() - 345600000).toISOString(), // 4 days ago
          updatedAt: new Date(Date.now() - 21600000).toISOString(), // 6 hours ago
          createdBy: 'dev@example.com'
        },
        {
          id: '6',
          title: 'Add dark mode support',
          description: 'Users have requested a dark mode theme for the application to reduce eye strain during nighttime usage.',
          status: 'open',
          priority: 'low',
          createdAt: new Date(Date.now() - 432000000).toISOString(), // 5 days ago
          updatedAt: new Date(Date.now() - 432000000).toISOString(),
          createdBy: 'user@example.com'
        }
      ];
      
      localStorage.setItem('ticketapp_tickets', JSON.stringify(sampleTickets));
      tickets = JSON.stringify(sampleTickets);
    }
    
    return JSON.parse(tickets);
  },

  // Save tickets to localStorage
  saveTickets: (tickets) => {
    localStorage.setItem('ticketapp_tickets', JSON.stringify(tickets));
  },

  // Create a new ticket
  createTicket: (ticketData) => {
    const tickets = ticketUtils.getTickets();
    const newTicket = {
      id: Date.now().toString(),
      title: ticketData.title,
      description: ticketData.description || '',
      status: ticketData.status || 'open',
      priority: ticketData.priority || 'medium',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: JSON.parse(localStorage.getItem('ticketapp_user'))?.email || 'Unknown'
    };
    
    tickets.push(newTicket);
    ticketUtils.saveTickets(tickets);
    return newTicket;
  },

  // Update a ticket
  updateTicket: (id, updates) => {
    const tickets = ticketUtils.getTickets();
    const ticketIndex = tickets.findIndex(ticket => ticket.id === id);
    
    if (ticketIndex !== -1) {
      tickets[ticketIndex] = {
        ...tickets[ticketIndex],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      ticketUtils.saveTickets(tickets);
      return tickets[ticketIndex];
    }
    return null;
  },

  // Delete a ticket
  deleteTicket: (id) => {
    const tickets = ticketUtils.getTickets();
    const filteredTickets = tickets.filter(ticket => ticket.id !== id);
    ticketUtils.saveTickets(filteredTickets);
    return true;
  },

  // Get ticket statistics
  getStats: () => {
    const tickets = ticketUtils.getTickets();
    return {
      total: tickets.length,
      open: tickets.filter(t => t.status === 'open').length,
      in_progress: tickets.filter(t => t.status === 'in_progress').length,
      closed: tickets.filter(t => t.status === 'closed').length
    };
  },

  // Search tickets by title or description
  searchTickets: (query) => {
    const tickets = ticketUtils.getTickets();
    const lowercaseQuery = query.toLowerCase();
    
    return tickets.filter(ticket => 
      ticket.title.toLowerCase().includes(lowercaseQuery) ||
      ticket.description.toLowerCase().includes(lowercaseQuery)
    );
  },

  // Get tickets by status
  getTicketsByStatus: (status) => {
    const tickets = ticketUtils.getTickets();
    return tickets.filter(ticket => ticket.status === status);
  },

  // Get tickets by priority
  getTicketsByPriority: (priority) => {
    const tickets = ticketUtils.getTickets();
    return tickets.filter(ticket => ticket.priority === priority);
  }
};