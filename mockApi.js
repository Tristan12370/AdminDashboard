// Mock API Layer - Realistic async data fetching with delays
// This demonstrates how to structure your API layer for easy migration to real backend

class MockAPI {
  constructor() {
    this.delay = 300; // Simulate network latency
    this.customers = this.generateCustomers();
    this.orders = this.generateOrders();
    this.products = this.generateProducts();
    this.messages = this.generateMessages();
    this.analyticsData = this.generateAnalyticsData();
    this.notifications = this.generateNotifications();
  }

  // Helper to simulate API delay
  async _delay() {
    return new Promise(resolve => setTimeout(resolve, this.delay));
  }

  // CUSTOMERS ENDPOINT
  async getCustomers(page = 1, limit = 10, search = '', sortBy = 'name', sortOrder = 'asc') {
    await this._delay();

    let filtered = this.customers;

    if (search) {
      const lower = search.toLowerCase();
      filtered = filtered.filter(c =>
        c.name.toLowerCase().includes(lower) ||
        c.email.toLowerCase().includes(lower)
      );
    }

    // Sort
    filtered.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];

      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    // Paginate
    const start = (page - 1) * limit;
    const end = start + limit;
    const data = filtered.slice(start, end);

    return {
      success: true,
      data,
      pagination: {
        page,
        limit,
        total: filtered.length,
        pages: Math.ceil(filtered.length / limit)
      }
    };
  }

  async getCustomerById(id) {
    await this._delay();
    const customer = this.customers.find(c => c.id === id);
    if (!customer) {
      return { success: false, error: 'Customer not found' };
    }
    return { success: true, data: customer };
  }

  async createCustomer(data) {
    await this._delay();
    const newCustomer = {
      id: Math.max(...this.customers.map(c => c.id)) + 1,
      ...data,
      createdAt: new Date(),
      lastOrder: null,
      totalSpent: 0,
      status: 'active'
    };
    this.customers.push(newCustomer);
    return { success: true, data: newCustomer };
  }

  async updateCustomer(id, data) {
    await this._delay();
    const index = this.customers.findIndex(c => c.id === id);
    if (index === -1) {
      return { success: false, error: 'Customer not found' };
    }
    this.customers[index] = { ...this.customers[index], ...data };
    return { success: true, data: this.customers[index] };
  }

  async deleteCustomer(id) {
    await this._delay();
    this.customers = this.customers.filter(c => c.id !== id);
    return { success: true };
  }

  // ORDERS ENDPOINT
  async getOrders(page = 1, limit = 10, status = null, search = '') {
    await this._delay();

    let filtered = this.orders;

    if (status) {
      filtered = filtered.filter(o => o.status === status);
    }

    if (search) {
      const lower = search.toLowerCase();
      filtered = filtered.filter(o =>
        o.id.toString().includes(lower) ||
        o.customer.toLowerCase().includes(lower)
      );
    }

    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

    const start = (page - 1) * limit;
    const end = start + limit;
    const data = filtered.slice(start, end);

    return {
      success: true,
      data,
      pagination: {
        page,
        limit,
        total: filtered.length,
        pages: Math.ceil(filtered.length / limit)
      }
    };
  }

  async getOrderById(id) {
    await this._delay();
    const order = this.orders.find(o => o.id === id);
    if (!order) {
      return { success: false, error: 'Order not found' };
    }
    return { success: true, data: order };
  }

  async updateOrderStatus(id, status) {
    await this._delay();
    const order = this.orders.find(o => o.id === id);
    if (!order) {
      return { success: false, error: 'Order not found' };
    }
    order.status = status;
    return { success: true, data: order };
  }

  // PRODUCTS ENDPOINT
  async getProducts(page = 1, limit = 12, category = null, search = '') {
    await this._delay();

    let filtered = this.products;

    if (category) {
      filtered = filtered.filter(p => p.category === category);
    }

    if (search) {
      const lower = search.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(lower) ||
        p.description.toLowerCase().includes(lower)
      );
    }

    const start = (page - 1) * limit;
    const end = start + limit;
    const data = filtered.slice(start, end);

    return {
      success: true,
      data,
      pagination: {
        page,
        limit,
        total: filtered.length,
        pages: Math.ceil(filtered.length / limit)
      }
    };
  }

  async createProduct(data) {
    await this._delay();
    const newProduct = {
      id: Math.max(...this.products.map(p => p.id)) + 1,
      ...data,
      createdAt: new Date(),
      sales: Math.floor(Math.random() * 500)
    };
    this.products.push(newProduct);
    return { success: true, data: newProduct };
  }

  async updateProduct(id, data) {
    await this._delay();
    const index = this.products.findIndex(p => p.id === id);
    if (index === -1) {
      return { success: false, error: 'Product not found' };
    }
    this.products[index] = { ...this.products[index], ...data };
    return { success: true, data: this.products[index] };
  }

  // REVENUE & ANALYTICS
  async getRevenue(period = '7days') {
    await this._delay();
    const data = this.analyticsData.revenue[period];
    return { success: true, data };
  }

  async getSalesData(period = '7days') {
    await this._delay();
    return { success: true, data: this.analyticsData.sales[period] };
  }

  async getTrafficData() {
    await this._delay();
    return { success: true, data: this.analyticsData.traffic };
  }

  async getConversionFunnel() {
    await this._delay();
    return { success: true, data: this.analyticsData.conversionFunnel };
  }

  async getTopProducts() {
    await this._delay();
    return { success: true, data: this.analyticsData.topProducts };
  }

  async getCustomerMetrics() {
    await this._delay();
    return { success: true, data: this.analyticsData.customerMetrics };
  }

  // MESSAGES
  async getMessages(page = 1, limit = 10) {
    await this._delay();
    const start = (page - 1) * limit;
    const end = start + limit;
    const data = this.messages.slice(start, end);

    return {
      success: true,
      data,
      pagination: {
        page,
        limit,
        total: this.messages.length,
        pages: Math.ceil(this.messages.length / limit)
      }
    };
  }

  async getMessageThread(messageId) {
    await this._delay();
    const message = this.messages.find(m => m.id === messageId);
    if (!message) {
      return { success: false, error: 'Message not found' };
    }
    return {
      success: true,
      data: {
        ...message,
        thread: this.generateMessageThread(message.id)
      }
    };
  }

  async sendMessage(data) {
    await this._delay();
    const newMessage = {
      id: Math.max(...this.messages.map(m => m.id)) + 1,
      ...data,
      timestamp: new Date(),
      read: false
    };
    this.messages.unshift(newMessage);
    return { success: true, data: newMessage };
  }

  // NOTIFICATIONS
  async getNotifications() {
    await this._delay();
    return {
      success: true,
      data: this.notifications,
      unreadCount: this.notifications.filter(n => !n.read).length
    };
  }

  async markNotificationAsRead(id) {
    await this._delay();
    const notif = this.notifications.find(n => n.id === id);
    if (notif) {
      notif.read = true;
    }
    return { success: true };
  }

  // CALENDAR EVENTS
  async getCalendarEvents(startDate, endDate) {
    await this._delay();
    const events = [
      { id: 1, title: 'Team Standup', start: this.getDateString(0, 10, 0), end: this.getDateString(0, 10, 30), color: 'blue' },
      { id: 2, title: 'Product Review', start: this.getDateString(1, 14, 0), end: this.getDateString(1, 15, 0), color: 'purple' },
      { id: 3, title: 'Client Call', start: this.getDateString(2, 11, 0), end: this.getDateString(2, 12, 0), color: 'green' },
      { id: 4, title: 'Sprint Planning', start: this.getDateString(3, 9, 0), end: this.getDateString(3, 11, 0), color: 'orange' },
      { id: 5, title: 'Design Workshop', start: this.getDateString(4, 13, 0), end: this.getDateString(4, 14, 30), color: 'pink' },
      { id: 6, title: 'Board Meeting', start: this.getDateString(7, 10, 0), end: this.getDateString(7, 11, 30), color: 'red' },
    ];
    return { success: true, data: events };
  }

  // DATA GENERATORS
  generateCustomers() {
    const customers = [];
    const firstNames = ['Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Henry', 'Iris', 'Jack', 'Kate', 'Leo', 'Maya', 'Noah', 'Olivia', 'Paul', 'Quinn', 'Rachel', 'Sam', 'Tina', 'Uma', 'Victor', 'Wendy', 'Xavier', 'Yara', 'Zoe'];
    const lastNames = ['Johnson', 'Smith', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin'];
    const companies = ['Acme Corp', 'TechVenture', 'Global Solutions', 'Digital Minds', 'Cloud Nine', 'Data Systems', 'Smart Analytics', 'Future Labs', 'Innovation Hub', 'Enterprise Plus'];

    for (let i = 1; i <= 50; i++) {
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      customers.push({
        id: i,
        name: `${firstName} ${lastName}`,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
        company: companies[Math.floor(Math.random() * companies.length)],
        phone: `+1 (${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
        status: ['active', 'inactive', 'pending'][Math.floor(Math.random() * 3)],
        totalSpent: Math.floor(Math.random() * 50000) + 1000,
        lastOrder: new Date(Date.now() - Math.floor(Math.random() * 90 * 24 * 60 * 60 * 1000)),
        joinDate: new Date(Date.now() - Math.floor(Math.random() * 365 * 24 * 60 * 60 * 1000)),
        tier: ['bronze', 'silver', 'gold', 'platinum'][Math.floor(Math.random() * 4)]
      });
    }
    return customers;
  }

  generateOrders() {
    const orders = [];
    const statuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
    const items = ['Laptop', 'Monitor', 'Keyboard', 'Mouse', 'Headphones', 'Webcam', 'Microphone', 'Desk Lamp', 'USB Hub', 'External SSD'];

    for (let i = 1001; i <= 1100; i++) {
      const itemCount = Math.floor(Math.random() * 5) + 1;
      const total = Math.floor(Math.random() * 5000) + 500;
      orders.push({
        id: i,
        customer: `Customer ${Math.floor(Math.random() * 50) + 1}`,
        items: itemCount,
        total,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        date: new Date(Date.now() - Math.floor(Math.random() * 60 * 24 * 60 * 60 * 1000)),
        paymentMethod: ['credit_card', 'paypal', 'bank_transfer'][Math.floor(Math.random() * 3)],
        shippingAddress: `${Math.floor(Math.random() * 999) + 1} Main St, City, ST 12345`,
        notes: ['Rush delivery', 'Gift wrap needed', 'Special instructions', 'Standard delivery', null][Math.floor(Math.random() * 5)]
      });
    }
    return orders.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  generateProducts() {
    const products = [];
    const categories = ['Electronics', 'Accessories', 'Furniture', 'Software', 'Services'];
    const names = ['Pro Keyboard', 'Wireless Mouse', 'Monitor Stand', 'Desk Organizer', 'Charging Cable', '4K Monitor', 'Laptop Stand', 'Desk Lamp', 'USB Hub', 'Mouse Pad', 'Keyboard Switches', 'Screen Protector', 'Cable Management', 'Desk Chair', 'Standing Desk'];

    for (let i = 1; i <= 50; i++) {
      const price = Math.floor(Math.random() * 500) + 20;
      products.push({
        id: i,
        name: names[i % names.length] + (Math.floor(i / names.length) > 0 ? ` v${Math.floor(i / names.length) + 1}` : ''),
        category: categories[Math.floor(Math.random() * categories.length)],
        price,
        cost: Math.floor(price * 0.4),
        stock: Math.floor(Math.random() * 500) + 10,
        description: 'High-quality product with premium features and excellent durability.',
        sales: Math.floor(Math.random() * 500) + 10,
        rating: (Math.random() * 2 + 3).toFixed(1),
        reviews: Math.floor(Math.random() * 200) + 5,
        image: `https://via.placeholder.com/300x300?text=${encodeURIComponent(names[i % names.length])}`,
        createdAt: new Date(Date.now() - Math.floor(Math.random() * 365 * 24 * 60 * 60 * 1000)),
        status: 'active'
      });
    }
    return products;
  }

  generateMessages() {
    const messages = [];
    const senders = ['john@client.com', 'sarah@vendor.com', 'alex@partner.com', 'emma@customer.com', 'mike@supplier.com'];
    const subjects = ['Project Update', 'Invoice #1234', 'Meeting Schedule', 'Feature Request', 'Support Ticket', 'Feedback', 'Proposal Review', 'Contract Terms'];

    for (let i = 1; i <= 30; i++) {
      messages.push({
        id: i,
        from: senders[Math.floor(Math.random() * senders.length)],
        subject: subjects[Math.floor(Math.random() * subjects.length)] + ` - #${Math.floor(Math.random() * 1000)}`,
        preview: 'This is the beginning of the message content...',
        timestamp: new Date(Date.now() - Math.floor(Math.random() * 30 * 24 * 60 * 60 * 1000)),
        read: Math.random() > 0.3,
        starred: Math.random() > 0.8,
        hasAttachment: Math.random() > 0.6
      });
    }
    return messages.sort((a, b) => b.timestamp - a.timestamp);
  }

  generateNotifications() {
    return [
      { id: 1, message: 'New customer registration: John Doe', type: 'success', read: false, timestamp: new Date(Date.now() - 5 * 60 * 1000) },
      { id: 2, message: 'Order #1045 shipped successfully', type: 'info', read: false, timestamp: new Date(Date.now() - 15 * 60 * 1000) },
      { id: 3, message: 'Low stock alert: Keyboard (5 units remaining)', type: 'warning', read: false, timestamp: new Date(Date.now() - 30 * 60 * 1000) },
      { id: 4, message: 'Payment failed for Order #1043', type: 'error', read: true, timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000) },
      { id: 5, message: 'New review: 5 stars for Pro Keyboard', type: 'success', read: true, timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) },
    ];
  }

  generateAnalyticsData() {
    return {
      revenue: {
        '7days': this.generateTimeSeriesData(7, 1000, 3000),
        '30days': this.generateTimeSeriesData(30, 1000, 3000),
        '90days': this.generateTimeSeriesData(90, 1000, 3000),
        '1year': this.generateTimeSeriesData(52, 15000, 50000)
      },
      sales: {
        '7days': this.generateCategoryData(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']),
        '30days': this.generateCategoryData(['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5']),
        '90days': this.generateCategoryData(['Jan', 'Feb', 'Mar'])
      },
      traffic: {
        labels: ['Direct', 'Google', 'Facebook', 'LinkedIn', 'Twitter', 'Other'],
        data: [2500, 3200, 1800, 900, 600, 400]
      },
      conversionFunnel: [
        { step: 'Visitors', count: 10000 },
        { step: 'Product Views', count: 6500 },
        { step: 'Add to Cart', count: 2100 },
        { step: 'Checkout', count: 980 },
        { step: 'Completed', count: 620 }
      ],
      topProducts: [
        { name: '4K Monitor', sales: 342, revenue: 51300 },
        { name: 'Pro Keyboard', sales: 298, revenue: 41860 },
        { name: 'Wireless Mouse', sales: 267, revenue: 8010 },
        { name: 'Desk Chair', sales: 189, revenue: 18900 },
        { name: 'Monitor Stand', sales: 156, revenue: 4680 }
      ],
      customerMetrics: {
        totalCustomers: 1245,
        newCustomers: 89,
        churnRate: 2.3,
        avgOrderValue: 342.50,
        repeatCustomerRate: 68
      }
    };
  }

  generateTimeSeriesData(days, min, max) {
    const data = [];
    for (let i = 0; i < days; i++) {
      const date = new Date(Date.now() - (days - i - 1) * 24 * 60 * 60 * 1000);
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        value: Math.floor(Math.random() * (max - min) + min)
      });
    }
    return data;
  }

  generateCategoryData(labels) {
    return {
      labels,
      data: labels.map(() => Math.floor(Math.random() * 5000) + 1000)
    };
  }

  generateMessageThread(messageId) {
    return [
      { id: 1, from: 'sarah@vendor.com', text: 'Hi, I wanted to check on the status of our project.', timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
      { id: 2, from: 'you@company.com', text: 'Hi Sarah! We\'re on track. Should have an update by Friday.', timestamp: new Date(Date.now() - 1.5 * 24 * 60 * 60 * 1000) },
      { id: 3, from: 'sarah@vendor.com', text: 'Perfect! Looking forward to it.', timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) }
    ];
  }

  getDateString(daysFromNow, hours, minutes) {
    const date = new Date();
    date.setDate(date.getDate() + daysFromNow);
    date.setHours(hours, minutes, 0, 0);
    return date.toISOString();
  }
}

// Export for use
const mockAPI = new MockAPI();
