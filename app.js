(() => {
  'use strict';

  const STORAGE_KEY = 'gather-grain-demo-v1';
  const ROLES = { customer: 'Customer', manager: 'Manager', admin: 'Admin' };
  const statusLabels = { pending: 'Awaiting review', confirmed: 'Confirmed', completed: 'Completed', cancelled: 'Declined' };
  const demoBookings = [
    { id: 'demo-1', name: 'Jamie Rivera', email: 'jamie@example.com', service: 'Wedding & celebration', date: dateOffset(18), guests: '80', notes: 'Vegetarian options, please.', status: 'pending', rating: null },
    { id: 'demo-2', name: 'Taylor Chen', email: 'taylor@example.com', service: 'Work & gathering', date: dateOffset(7), guests: '24', notes: 'Team lunch.', status: 'confirmed', rating: null },
    { id: 'demo-3', name: 'Morgan Lee', email: 'morgan@example.com', service: 'Private dining', date: dateOffset(-12), guests: '8', notes: 'Anniversary dinner.', status: 'completed', rating: { stars: 5, comment: 'Wonderful food and kind service!' } }
  ];
  function dateOffset(days) { const date = new Date(); date.setDate(date.getDate() + days); return date.toISOString().slice(0, 10); }

  let state = loadState();
  let selectedRating = 0;
  let toastTimer;
  const roleDialog = document.getElementById('role-dialog');
  const workspace = document.getElementById('workspace');
  const workspaceContent = document.getElementById('workspace-content');
  const bookingForm = document.getElementById('booking-form');
  const dateInput = bookingForm.elements.date;
  dateInput.min = dateOffset(0);

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && Array.isArray(saved.bookings) && ROLES[saved.role]) return saved;
    } catch (error) { console.warn('Could not read the saved demo data.', error); }
    return { role: 'customer', bookings: demoBookings };
  }
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (error) { console.warn('Could not save demo data in this browser.', error); toast('Your browser could not save this change.'); }
  }
  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  }
  function formatDate(value) {
    if (!value) return 'Date to be arranged';
    const date = new Date(`${value}T12:00:00`);
    return new Intl.DateTimeFormat(undefined, { year: 'numeric', month: 'short', day: 'numeric' }).format(date);
  }
  function toast(message) {
    const el = document.getElementById('toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }
  function setRole(role) {
    if (!ROLES[role]) return;
    state.role = role;
    saveState();
    document.getElementById('role-label').textContent = `${ROLES[role]} view`;
    roleDialog.close();
    renderWorkspace();
    toast(`${ROLES[role]} view selected`);
    if (role !== 'customer') workspace.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function renderWorkspace() {
    const role = state.role;
    workspace.hidden = role === 'customer' && state.bookings.length === 0;
    if (role === 'customer' && state.bookings.length === 0) return;
    workspaceContent.innerHTML = '';
    const title = document.getElementById('workspace-title');
    const eyebrow = document.getElementById('workspace-eyebrow');
    const description = document.getElementById('workspace-description');
    if (role === 'customer') {
      eyebrow.textContent = 'YOUR GATHER & GRAIN'; title.textContent = 'Your bookings'; description.textContent = 'See the latest updates from our team.';
      const bookings = state.bookings.filter(item => !item.demo || item.name === 'Morgan Lee');
      workspaceContent.innerHTML = bookings.length ? `<div class="booking-list">${bookings.map(item => bookingCard(item, role)).join('')}</div>` : emptyState('No bookings just yet', 'Send us a booking request above and it will appear here.');
    } else if (role === 'manager') {
      eyebrow.textContent = 'TEAM WORKSPACE'; title.textContent = 'Booking requests'; description.textContent = 'Confirm a request or mark a finished event as complete.';
      const bookings = [...state.bookings].sort((a, b) => (a.date || '').localeCompare(b.date || ''));
      workspaceContent.innerHTML = bookings.length ? `<div class="booking-list">${bookings.map(item => bookingCard(item, role)).join('')}</div>` : emptyState('Nothing on the schedule', 'Customer booking requests will appear here.');
    } else {
      eyebrow.textContent = 'ADMIN WORKSPACE'; title.textContent = 'Business overview'; description.textContent = 'A sample snapshot of bookings and customer feedback.';
      const pending = state.bookings.filter(item => item.status === 'pending').length;
      const confirmed = state.bookings.filter(item => item.status === 'confirmed').length;
      const completed = state.bookings.filter(item => item.status === 'completed').length;
      const ratings = state.bookings.filter(item => item.rating);
      const average = ratings.length ? (ratings.reduce((sum, item) => sum + Number(item.rating.stars), 0) / ratings.length).toFixed(1) : '—';
      workspaceContent.innerHTML = `<div class="admin-stats"><div class="stat-card"><span>Total bookings</span><strong>${state.bookings.length}</strong></div><div class="stat-card"><span>Awaiting review</span><strong>${pending}</strong></div><div class="stat-card"><span>Confirmed</span><strong>${confirmed}</strong></div><div class="stat-card"><span>Average rating</span><strong>${average}${average === '—' ? '' : ' / 5'}</strong></div></div><div class="booking-list">${state.bookings.map(item => bookingCard(item, role)).join('')}</div><div class="rating-panel"><h3>Customer feedback</h3>${ratings.length ? ratings.map(item => `<div class="rating-row"><span><strong>${escapeHtml(item.name)}</strong> · ${escapeHtml(item.service)}<br><span class="stars" aria-label="${item.rating.stars} out of 5 stars">${'★'.repeat(item.rating.stars)}${'☆'.repeat(5 - item.rating.stars)}</span> ${escapeHtml(item.rating.comment || 'No written comment.')}</span><span>${formatDate(item.date)}</span></div>`).join('') : '<p class="empty-state">No customer ratings yet. Ratings appear after a service is completed.</p>'}</div>`;
    }
  }
  function emptyState(title, message) { return `<div class="empty-state"><strong>${escapeHtml(title)}</strong>${escapeHtml(message)}</div>`; }
  function bookingCard(item, role) {
    const status = statusLabels[item.status] || statusLabels.pending;
    const isCustomer = role === 'customer';
    let action = '';
    if (role === 'manager') {
      if (item.status === 'pending') action = `<button class="small-button primary" data-action="confirm" data-id="${escapeHtml(item.id)}">Confirm booking</button><button class="small-button" data-action="decline" data-id="${escapeHtml(item.id)}">Decline</button>`;
      else if (item.status === 'confirmed') action = `<button class="small-button primary" data-action="complete" data-id="${escapeHtml(item.id)}">Mark completed</button>`;
      else if (item.status === 'completed') action = '<span class="status status-completed">Service complete</span>';
    }
    let rating = '';
    if (isCustomer && item.status === 'completed') {
      rating = item.rating ? `<div class="customer-rating"><strong class="stars">${'★'.repeat(item.rating.stars)}${'☆'.repeat(5 - item.rating.stars)}</strong><span> Your rating</span>${item.rating.comment ? `<p>${escapeHtml(item.rating.comment)}</p>` : ''}</div>` : `<div class="customer-rating"><label>How was your service?</label><div class="rating-input" role="group" aria-label="Choose a rating from 1 to 5">${[1,2,3,4,5].map(star => `<button type="button" data-action="star" data-id="${escapeHtml(item.id)}" data-stars="${star}" aria-label="${star} star${star > 1 ? 's' : ''}" aria-pressed="${selectedRating === star}">★</button>`).join('')}</div><form class="rating-form" data-rating-form="${escapeHtml(item.id)}"><input name="comment" maxlength="200" placeholder="Leave a short comment (optional)"><button class="small-button primary" type="submit">Send rating</button></form></div>`;
    }
    return `<article class="booking-card"><div><h3>${escapeHtml(item.service)}</h3><p>${escapeHtml(item.name)}${item.guests ? ` · ${escapeHtml(item.guests)} guests` : ''}</p><p>${formatDate(item.date)}</p></div><div class="booking-meta"><span class="status status-${escapeHtml(item.status)}">${escapeHtml(status)}</span><p>${isCustomer ? (item.status === 'confirmed' ? 'Our team has confirmed your booking.' : item.status === 'pending' ? 'Our manager is reviewing your request.' : item.status === 'completed' ? 'Thank you for choosing us!' : 'This request was declined.') : `Contact: ${escapeHtml(item.email)}`}</p>${!isCustomer && item.notes ? `<p>Note: ${escapeHtml(item.notes)}</p>` : ''}</div><div class="card-actions">${action}</div>${rating ? `<div style="grid-column:1/-1">${rating}</div>` : ''}</article>`;
  }

  document.getElementById('role-button').addEventListener('click', () => roleDialog.showModal());
  document.querySelectorAll('[data-role]').forEach(button => button.addEventListener('click', () => setRole(button.dataset.role)));
  document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => {
    document.querySelectorAll('.nav-link').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
  }));
  document.querySelectorAll('.service-book').forEach(link => link.addEventListener('click', () => {
    const select = bookingForm.elements.service;
    const match = [...select.options].find(option => option.textContent.trim().startsWith(link.dataset.service.split(' ')[0]));
    if (match) select.value = match.value;
  }));
  bookingForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;
    const form = new FormData(bookingForm);
    const booking = { id: `booking-${Date.now()}`, name: form.get('name').trim(), email: form.get('email').trim(), service: form.get('service'), date: form.get('date'), guests: form.get('guests'), notes: form.get('notes').trim(), status: 'pending', rating: null };
    state.bookings.unshift(booking);
    saveState();
    bookingForm.reset();
    document.getElementById('form-message').textContent = 'Thanks! Your request is in. You can follow its status in your bookings below.';
    renderWorkspace();
    workspace.scrollIntoView({ behavior: 'smooth', block: 'start' });
    toast('Booking request sent');
  });
  workspaceContent.addEventListener('click', event => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const item = state.bookings.find(booking => booking.id === button.dataset.id);
    if (!item) return;
    if (button.dataset.action === 'star') {
      selectedRating = Number(button.dataset.stars);
      workspaceContent.querySelectorAll(`[data-id="${CSS.escape(item.id)}"][data-action="star"]`).forEach(star => {
        const active = Number(star.dataset.stars) <= selectedRating;
        star.classList.toggle('selected', active);
        star.setAttribute('aria-pressed', String(Number(star.dataset.stars) === selectedRating));
      });
      return;
    }
    if (button.dataset.action === 'confirm') item.status = 'confirmed';
    if (button.dataset.action === 'decline') item.status = 'cancelled';
    if (button.dataset.action === 'complete') item.status = 'completed';
    saveState(); renderWorkspace();
    toast(`Booking ${statusLabels[item.status].toLowerCase()}`);
  });
  workspaceContent.addEventListener('submit', event => {
    const form = event.target.closest('[data-rating-form]');
    if (!form) return;
    event.preventDefault();
    if (!selectedRating) { toast('Choose a star rating first'); return; }
    const item = state.bookings.find(booking => booking.id === form.dataset.ratingForm);
    if (!item || item.status !== 'completed') return;
    item.rating = { stars: selectedRating, comment: new FormData(form).get('comment').trim() };
    selectedRating = 0;
    saveState(); renderWorkspace(); toast('Thank you for your feedback!');
  });

  document.getElementById('role-label').textContent = `${ROLES[state.role]} view`;
  renderWorkspace();
})();
