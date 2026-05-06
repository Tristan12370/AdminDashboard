// Reusable UI Components

class Modal {
  constructor(id, title, content) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.el = null;
    this.render();
  }

  render() {
    const modal = document.getElementById(this.id);
    if (modal) {
      this.el = modal;
    } else {
      this.el = document.createElement('div');
      this.el.id = this.id;
      this.el.className = 'modal fixed inset-0 bg-black/50 hidden items-center justify-center z-50';
      this.el.innerHTML = `
        <div class="bg-white dark:bg-slate-800 rounded-lg shadow-xl max-w-md w-full mx-4">
          <div class="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700">
            <h2 class="text-lg font-semibold text-slate-900 dark:text-white">${this.title}</h2>
            <button class="text-slate-500 hover:text-slate-700 dark:hover:text-slate-300">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          <div class="p-6">
            ${typeof this.content === 'string' ? this.content : ''}
          </div>
          <div class="flex gap-3 p-6 border-t border-slate-200 dark:border-slate-700">
            <button class="flex-1 px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">Cancel</button>
            <button class="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">Save</button>
          </div>
        </div>
      `;
      document.body.appendChild(this.el);
    }

    this.attachEventListeners();
  }

  attachEventListeners() {
    const closeBtn = this.el.querySelector('button:first-of-type');
    const cancelBtn = this.el.querySelector('button:nth-of-type(3)');
    const backdrop = this.el;

    closeBtn.addEventListener('click', () => this.close());
    cancelBtn.addEventListener('click', () => this.close());
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) this.close();
    });
  }

  open() {
    this.el.classList.remove('hidden');
    this.el.classList.add('flex');
  }

  close() {
    this.el.classList.add('hidden');
    this.el.classList.remove('flex');
    stateManager.closeModal(this.id);
  }
}

// Toast notifications
class Toast {
  static show(message, type = 'info', duration = 3000) {
    const toastId = stateManager.addToast(message, type, duration);
    this.render(toastId, message, type);
  }

  static render(id, message, type) {
    const container = document.getElementById('toast-container') || this.createContainer();

    const colors = {
      success: 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800',
      error: 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800',
      warning: 'bg-amber-50 border-amber-200 dark:bg-amber-900/20 dark:border-amber-800',
      info: 'bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800'
    };

    const textColors = {
      success: 'text-green-800 dark:text-green-200',
      error: 'text-red-800 dark:text-red-200',
      warning: 'text-amber-800 dark:text-amber-200',
      info: 'text-blue-800 dark:text-blue-200'
    };

    const iconSvgs = {
      success: '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>',
      error: '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/></svg>',
      warning: '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>',
      info: '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/></svg>'
    };

    const toast = document.createElement('div');
    toast.id = `toast-${id}`;
    toast.className = `animate-slideIn ${colors[type]} border rounded-lg p-4 mb-3 flex items-start gap-3`;
    toast.innerHTML = `
      <div class="${textColors[type]}">${iconSvgs[type]}</div>
      <p class="${textColors[type]} text-sm font-medium flex-1">${message}</p>
      <button class="${textColors[type]} hover:opacity-75">
        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
        </svg>
      </button>
    `;

    container.insertBefore(toast, container.firstChild);

    toast.querySelector('button').addEventListener('click', () => {
      toast.remove();
      stateManager.removeToast(id);
    });
  }

  static createContainer() {
    const container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed top-4 right-4 z-40 max-w-sm';
    document.body.appendChild(container);
    return container;
  }
}

// Dropdown menu
class Dropdown {
  constructor(triggerId, menuId) {
    this.trigger = document.getElementById(triggerId);
    this.menu = document.getElementById(menuId);

    if (this.trigger && this.menu) {
      this.init();
    }
  }

  init() {
    this.trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggle();
    });

    document.addEventListener('click', () => this.close());
    this.menu.addEventListener('click', (e) => e.stopPropagation());
  }

  toggle() {
    this.menu.classList.toggle('hidden');
  }

  close() {
    this.menu.classList.add('hidden');
  }

  open() {
    this.menu.classList.remove('hidden');
  }
}

// Skeleton loader
class Skeleton {
  static create(rows = 5, cols = 4) {
    const skeleton = document.createElement('div');
    skeleton.className = 'space-y-4';

    for (let i = 0; i < rows; i++) {
      const row = document.createElement('div');
      row.className = 'flex gap-4';

      for (let j = 0; j < cols; j++) {
        const col = document.createElement('div');
        col.className = 'flex-1 h-4 bg-slate-200 dark:bg-slate-700 rounded animate-pulse';
        row.appendChild(col);
      }

      skeleton.appendChild(row);
    }

    return skeleton;
  }

  static replace(containerId, skeleton) {
    const container = document.getElementById(containerId);
    if (container) {
      container.innerHTML = '';
      container.appendChild(skeleton);
    }
  }

  static clear(containerId) {
    const container = document.getElementById(containerId);
    if (container) {
      container.innerHTML = '';
    }
  }
}

// Tooltip
class Tooltip {
  constructor(element, text) {
    this.element = element;
    this.text = text;
    this.init();
  }

  init() {
    this.element.addEventListener('mouseenter', () => this.show());
    this.element.addEventListener('mouseleave', () => this.hide());
  }

  show() {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-xs rounded whitespace-nowrap z-40';
    tooltip.textContent = this.text;

    this.element.appendChild(tooltip);

    const arrow = document.createElement('div');
    arrow.className = 'absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-slate-900';
    this.element.appendChild(arrow);
  }

  hide() {
    const tooltip = this.element.querySelector('.tooltip');
    const arrow = this.element.querySelector('[border-t-slate-900]');
    if (tooltip) tooltip.remove();
    if (arrow) arrow.remove();
  }
}

// Pagination
class Pagination {
  constructor(containerId, totalPages, currentPage, onPageChange) {
    this.container = document.getElementById(containerId);
    this.totalPages = totalPages;
    this.currentPage = currentPage;
    this.onPageChange = onPageChange;
    this.render();
  }

  render() {
    if (!this.container) return;

    const buttons = [];
    const maxButtons = 5;

    let start = Math.max(1, this.currentPage - Math.floor(maxButtons / 2));
    let end = Math.min(this.totalPages, start + maxButtons - 1);

    if (end - start < maxButtons - 1) {
      start = Math.max(1, end - maxButtons + 1);
    }

    this.container.innerHTML = `
      <div class="flex items-center justify-between">
        <button class="px-3 py-1 text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 rounded hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50" ${this.currentPage === 1 ? 'disabled' : ''}>Previous</button>
        <div class="flex gap-1">
          ${start > 1 ? `<button class="px-3 py-1 text-sm font-medium text-slate-600 dark:text-slate-300">1</button>` : ''}
          ${start > 2 ? `<span class="px-2 py-1 text-slate-600 dark:text-slate-300">...</span>` : ''}
    `;

    for (let i = start; i <= end; i++) {
      const isActive = i === this.currentPage;
      this.container.innerHTML += `
        <button class="px-3 py-1 text-sm font-medium rounded ${isActive ? 'bg-blue-600 text-white' : 'text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'}">${i}</button>
      `;
    }

    this.container.innerHTML += `
          ${end < this.totalPages - 1 ? `<span class="px-2 py-1 text-slate-600 dark:text-slate-300">...</span>` : ''}
          ${end < this.totalPages ? `<button class="px-3 py-1 text-sm font-medium text-slate-600 dark:text-slate-300">${this.totalPages}</button>` : ''}
        </div>
        <button class="px-3 py-1 text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 rounded hover:bg-slate-200 dark:hover:bg-slate-600 disabled:opacity-50" ${this.currentPage === this.totalPages ? 'disabled' : ''}>Next</button>
      </div>
    `;

    this.attachEventListeners();
  }

  attachEventListeners() {
    const buttons = this.container.querySelectorAll('button');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const text = btn.textContent;
        if (text === 'Previous' && this.currentPage > 1) {
          this.onPageChange(this.currentPage - 1);
        } else if (text === 'Next' && this.currentPage < this.totalPages) {
          this.onPageChange(this.currentPage + 1);
        } else if (!isNaN(text)) {
          this.onPageChange(parseInt(text));
        }
      });
    });
  }
}

// Command palette (Cmd+K search)
class CommandPalette {
  constructor() {
    this.el = null;
    this.commands = [];
    this.selectedIndex = 0;
    this.init();
  }

  init() {
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        this.toggle();
      }

      if (stateManager.getState('commandPaletteOpen')) {
        if (e.key === 'Escape') {
          this.close();
        } else if (e.key === 'ArrowDown') {
          e.preventDefault();
          this.selectNext();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          this.selectPrev();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          this.executeSelected();
        }
      }
    });
  }

  register(commands) {
    this.commands = commands;
  }

  toggle() {
    if (stateManager.getState('commandPaletteOpen')) {
      this.close();
    } else {
      this.open();
    }
  }

  open() {
    stateManager.setState('commandPaletteOpen', true);
    this.render();
  }

  close() {
    stateManager.setState('commandPaletteOpen', false);
    if (this.el) {
      this.el.remove();
      this.el = null;
    }
  }

  render() {
    this.el = document.createElement('div');
    this.el.className = 'fixed inset-0 z-50 flex items-start justify-center pt-20';
    this.el.innerHTML = `
      <div class="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg">
        <div class="border-b border-slate-200 dark:border-slate-700 p-4">
          <input type="text" placeholder="Search commands, pages..." class="w-full bg-transparent outline-none text-slate-900 dark:text-white" />
        </div>
        <div class="max-h-96 overflow-y-auto" id="command-results"></div>
      </div>
    `;

    const backdrop = document.createElement('div');
    backdrop.className = 'fixed inset-0 bg-black/40 z-40';
    backdrop.addEventListener('click', () => this.close());

    document.body.insertBefore(backdrop, this.el);
    document.body.appendChild(this.el);

    const input = this.el.querySelector('input');
    const resultsContainer = this.el.querySelector('#command-results');

    input.focus();
    this.renderResults(resultsContainer);

    input.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      this.selectedIndex = 0;
      this.renderResults(resultsContainer, query);
    });
  }

  renderResults(container, query = '') {
    const filtered = query
      ? this.commands.filter(cmd => cmd.name.toLowerCase().includes(query) || cmd.category.toLowerCase().includes(query))
      : this.commands;

    container.innerHTML = filtered.map((cmd, idx) => `
      <div class="px-4 py-3 cursor-pointer ${idx === this.selectedIndex ? 'bg-blue-50 dark:bg-blue-900/30' : 'hover:bg-slate-50 dark:hover:bg-slate-700'} border-b border-slate-100 dark:border-slate-700 last:border-b-0" data-index="${idx}">
        <div class="font-medium text-slate-900 dark:text-white">${cmd.name}</div>
        <div class="text-sm text-slate-500 dark:text-slate-400">${cmd.category}</div>
      </div>
    `).join('');

    container.querySelectorAll('[data-index]').forEach(el => {
      el.addEventListener('click', () => {
        this.selectedIndex = parseInt(el.dataset.index);
        this.executeSelected();
      });
    });
  }

  selectNext() {
    this.selectedIndex = Math.min(this.selectedIndex + 1, this.commands.length - 1);
    this.updateSelection();
  }

  selectPrev() {
    this.selectedIndex = Math.max(this.selectedIndex - 1, 0);
    this.updateSelection();
  }

  updateSelection() {
    const items = this.el.querySelectorAll('[data-index]');
    items.forEach((item, idx) => {
      if (idx === this.selectedIndex) {
        item.classList.add('bg-blue-50', 'dark:bg-blue-900/30');
      } else {
        item.classList.remove('bg-blue-50', 'dark:bg-blue-900/30');
      }
    });
  }

  executeSelected() {
    const cmd = this.commands[this.selectedIndex];
    if (cmd && cmd.action) {
      cmd.action();
      this.close();
    }
  }
}

// Global command palette instance
const commandPalette = new CommandPalette();
