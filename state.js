// Simple Event-Based State Manager
// Allows components to subscribe to state changes without complex framework

class StateManager {
  constructor() {
    this.state = {
      darkMode: localStorage.getItem('darkMode') === 'true' || false,
      sidebarOpen: true,
      toasts: [],
      modals: {},
      commandPaletteOpen: false,
      searchQuery: '',
      currentUser: {
        name: 'Alex Johnson',
        email: 'alex@company.com',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
        role: 'Admin'
      }
    };

    this.listeners = {};
    this.toastId = 0;
  }

  // Subscribe to state changes
  subscribe(key, callback) {
    if (!this.listeners[key]) {
      this.listeners[key] = [];
    }
    this.listeners[key].push(callback);

    // Return unsubscribe function
    return () => {
      this.listeners[key] = this.listeners[key].filter(cb => cb !== callback);
    };
  }

  // Notify all listeners of a state change
  notify(key) {
    if (this.listeners[key]) {
      this.listeners[key].forEach(callback => {
        callback(this.state[key]);
      });
    }
  }

  // Update state
  setState(key, value) {
    this.state[key] = value;
    this.notify(key);

    // Persist dark mode preference
    if (key === 'darkMode') {
      localStorage.setItem('darkMode', value);
    }
  }

  // Get current state
  getState(key) {
    return this.state[key];
  }

  // Toggle dark mode
  toggleDarkMode() {
    const newValue = !this.state.darkMode;
    this.setState('darkMode', newValue);
    this.applyDarkMode(newValue);
  }

  applyDarkMode(isDark) {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  // Toggle sidebar
  toggleSidebar() {
    this.setState('sidebarOpen', !this.state.sidebarOpen);
  }

  // Modal management
  openModal(modalId) {
    this.state.modals[modalId] = true;
    this.notify('modals');
  }

  closeModal(modalId) {
    this.state.modals[modalId] = false;
    this.notify('modals');
  }

  // Toast notifications
  addToast(message, type = 'info', duration = 3000) {
    const id = this.toastId++;
    const toast = {
      id,
      message,
      type
    };

    this.state.toasts.push(toast);
    this.notify('toasts');

    if (duration > 0) {
      setTimeout(() => this.removeToast(id), duration);
    }

    return id;
  }

  removeToast(id) {
    this.state.toasts = this.state.toasts.filter(t => t.id !== id);
    this.notify('toasts');
  }

  // Search/Command palette
  setSearchQuery(query) {
    this.setState('searchQuery', query);
  }

  toggleCommandPalette() {
    this.setState('commandPaletteOpen', !this.state.commandPaletteOpen);
  }

  closeCommandPalette() {
    this.setState('commandPaletteOpen', false);
  }

  // Initialize dark mode on page load
  init() {
    this.applyDarkMode(this.state.darkMode);
  }
}

// Create global instance
const stateManager = new StateManager();
