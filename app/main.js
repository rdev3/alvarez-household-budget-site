// Alvarez Budget: hash routes, state saved in this browser, and every
// control on the site doing what it says.
//
//   #/                overview, November 2026 at a glance
//   #/budget          budget against spent, editable
//   #/transactions    every transaction, filter, search, add one
//   #/bills           bills to pay, mark paid
//   #/goals           savings goals, add money
//
// window.__shotReady is false while a page renders and true once it is
// on screen, so a screenshot script knows when to capture.

import { HOUSEHOLD, INCOME, CATEGORIES, TRANSACTIONS, BILLS, GOALS } from './data.js';
import { overview, budgetPage, transactionsPage, billsPage, goalsPage, missing } from './views.js';

const KEY = 'alvarez-budget-v1';
const app = document.getElementById('app');

function freshState() {
  return {
    income: INCOME.map((i) => ({ ...i })),
    categories: CATEGORIES.map((c) => ({ ...c })),
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    bills: BILLS.map((b) => ({ ...b })),
    goals: GOALS.map((g) => ({ ...g })),
  };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && Array.isArray(saved.transactions) && Array.isArray(saved.categories)) return saved;
  } catch (e) { /* a bad saved copy is ignored, the seed data is used */ }
  return freshState();
}

function saveState(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode */ }
}

let state = loadState();
let filterCat = '';
let filterQuery = '';

function markActive() {
  const path = location.hash.split('?')[0];
  document.querySelectorAll('.top nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === path || (path === '#/' && a.getAttribute('href') === '#/'));
  });
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const path = hash.split('?')[0];
  let html;
  if (path === '#/' || path === '#') html = overview(state);
  else if (path === '#/budget') html = budgetPage(state);
  else if (path === '#/transactions') html = transactionsPage(state, filterCat, filterQuery);
  else if (path === '#/bills') html = billsPage(state);
  else if (path === '#/goals') html = goalsPage(state);
  else html = missing();
  document.title = `${HOUSEHOLD.name}, ${HOUSEHOLD.month}`;
  app.innerHTML = html;
  markActive();
  wire();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wire() {
  const saveBtn = document.getElementById('save-budgets');
  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      document.querySelectorAll('[data-budget]').forEach((input) => {
        const cat = state.categories.find((c) => c.id === input.dataset.budget);
        if (cat) cat.budget = Math.max(0, Math.round(Number(input.value) || 0));
      });
      saveState(state);
      document.getElementById('budget-msg').textContent = 'Budgets saved.';
      render();
    });
  }
  const filter = document.getElementById('filter-cat');
  if (filter) {
    filter.addEventListener('change', () => { filterCat = filter.value; render(); });
    document.getElementById('filter-q').addEventListener('input', (e) => { filterQuery = e.target.value; render(); const q = document.getElementById('filter-q'); q.focus(); q.setSelectionRange(q.value.length, q.value.length); });
  }
  const txnForm = document.getElementById('add-txn');
  if (txnForm) {
    txnForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = new FormData(txnForm);
      state.transactions.push({
        date: String(form.get('date')),
        desc: String(form.get('desc')).trim(),
        category: String(form.get('category')),
        amount: Math.max(1, Math.round(Number(form.get('amount')) || 0)),
      });
      saveState(state);
      filterCat = '';
      filterQuery = '';
      render();
      document.getElementById('txn-msg').textContent = 'Transaction added.';
    });
  }
  document.querySelectorAll('[data-pay]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.bills[Number(btn.dataset.pay)].paid = true;
      saveState(state);
      render();
    });
  });
  const goalForm = document.getElementById('add-goal');
  if (goalForm) {
    goalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = new FormData(goalForm);
      const goal = state.goals.find((g) => g.id === String(form.get('goal')));
      if (goal) goal.saved += Math.max(1, Math.round(Number(form.get('amount')) || 0));
      saveState(state);
      render();
      document.getElementById('goal-msg').textContent = 'Added to your goal.';
    });
  }
}

window.addEventListener('hashchange', render);
render();
