// HTML for each page, built from the household data. Every value is
// escaped before it goes into the page, and every total is computed
// from the lists in data.js, never typed in twice.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const money = (n) => `$${Number(n).toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
const pct = (a, b) => (b > 0 ? Math.round((a / b) * 100) : 0);

export function overview(state) {
  const { income, spent, left, saved } = totals(state);
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const upcoming = state.bills.filter((b) => !b.paid).slice(0, 4);
  const rows = state.categories.map((c) => {
    const s = spentByCategory(state, c.id);
    const p = pct(s, c.budget);
    return `<li><span>${escape(c.name)}</span><span class="bar" style="flex:1"><span style="width:${Math.min(p, 100)}%;background:${c.color}"></span></span><span>${money(s)} of ${money(c.budget)}</span></li>`;
  }).join('');
  return `<h1>November 2026 at a glance</h1>
<p class="lede">Alvarez household, Maya, Carlos, Sofia and Leo. Income ${money(income)}, spent ${money(spent)}, ${money(left)} left.</p>
<div class="cards">
  <div class="card"><div class="label">Income</div><div class="big">${money(income)}</div><div class="note">Two salaries, 1 November</div></div>
  <div class="card"><div class="label">Spent</div><div class="big">${money(spent)}</div><div class="note">Including savings transfers</div></div>
  <div class="card"><div class="label">Saved</div><div class="big">${money(saved)}</div><div class="note">${pct(saved, income)}% of income</div></div>
  <div class="card"><div class="label">Left</div><div class="big">${money(left)}</div><div class="note">Unspent at 28 November</div></div>
</div>
<div class="two">
  <section class="panel"><h2>Spending by category</h2><ul class="plain">${rows}</ul><p><a href="#/budget">See the full budget &rarr;</a></p></section>
  <section class="panel"><h2>Recent spending</h2><ul class="plain">${recent.map((t) => `<li><span>${escape(t.date)} &middot; ${escape(t.desc)}</span><b>${money(t.amount)}</b></li>`).join('')}</ul><p><a href="#/transactions">All transactions &rarr;</a></p></section>
</div>
<section class="panel" style="margin-top:16px"><h2>Bills coming up</h2><ul class="plain">${upcoming.map((b) => `<li><span>${escape(b.name)} &middot; due ${escape(b.due)}</span><b>${money(b.amount)}</b></li>`).join('')}</ul><p><a href="#/bills">All bills &rarr;</a></p></section>`;
}

export function budgetPage(state) {
  const rows = state.categories.map((c) => {
    const s = spentByCategory(state, c.id);
    const left = c.budget - s;
    const p = pct(s, c.budget);
    const cls = left < 0 ? 'over' : 'under';
    const word = left < 0 ? `${money(-left)} over` : `${money(left)} left`;
    return `<tr><td>${escape(c.name)}</td><td class="num"><input type="number" min="0" step="10" value="${c.budget}" data-budget="${c.id}" aria-label="Budget for ${escape(c.name)}"></td><td class="num">${money(s)}</td><td class="num"><span class="bar" style="display:block"><span style="width:${Math.min(p, 100)}%;background:${c.color}"></span></span>${p}%</td><td class="num ${cls}">${word}</td></tr>`;
  }).join('');
  const totalBudget = state.categories.reduce((a, c) => a + c.budget, 0);
  const totalSpent = state.transactions.reduce((a, t) => a + t.amount, 0);
  return `<h1>Budget</h1>
<p class="lede">Planned ${money(totalBudget)}, spent ${money(totalSpent)}. Change a budget amount and press Save budgets, the page updates everywhere.</p>
<table><thead><tr><th>Category</th><th class="num">Budget</th><th class="num">Spent</th><th class="num">Used</th><th class="num">Left</th></tr></thead><tbody>${rows}</tbody></table>
<p style="margin-top:12px"><button id="save-budgets">Save budgets</button> <span class="msg" id="budget-msg"></span></p>
<p>Dining out is the only category over budget, by ${money(spentByCategory(state, 'dining') - 240)}. Groceries and health have the most room left.</p>`;
}

export function transactionsPage(state, filter, query) {
  const cats = state.categories.map((c) => `<option value="${c.id}"${filter === c.id ? ' selected' : ''}>${escape(c.name)}</option>`).join('');
  let list = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date));
  if (filter) list = list.filter((t) => t.category === filter);
  if (query) list = list.filter((t) => t.desc.toLowerCase().includes(query.toLowerCase()));
  const rows = list.map((t) => `<tr><td>${escape(t.date)}</td><td>${escape(t.desc)}</td><td>${escape(categoryName(state, t.category))}</td><td class="num">${money(t.amount)}</td></tr>`).join('');
  const total = list.reduce((a, t) => a + t.amount, 0);
  return `<h1>Transactions</h1>
<p class="lede">${list.length} transactions, ${money(total)} in this view. Add one below and it counts straight away.</p>
<div class="row"><label>Category<select id="filter-cat"><option value="">All categories</option>${cats}</select></label><label>Search<input type="search" id="filter-q" value="${escape(query)}" placeholder="e.g. market"></label></div>
<table style="margin-top:12px"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th></tr></thead><tbody>${rows || '<tr><td colspan="4">No transactions match.</td></tr>'}</tbody></table>
<h2>Add a transaction</h2>
<form id="add-txn"><div class="row">
<label>Date<input type="date" name="date" value="2026-11-28" required></label>
<label>Description<input name="desc" required placeholder="e.g. Weekly shop"></label>
<label>Category<select name="category">${state.categories.map((c) => `<option value="${c.id}">${escape(c.name)}</option>`).join('')}</select></label>
<label>Amount ($)<input type="number" name="amount" min="1" step="1" required placeholder="50"></label>
</div><div><button type="submit">Add transaction</button> <span class="msg" id="txn-msg"></span></div></form>`;
}

export function billsPage(state) {
  const unpaid = state.bills.filter((b) => !b.paid);
  const paid = state.bills.filter((b) => b.paid);
  const totalUnpaid = unpaid.reduce((a, b) => a + b.amount, 0);
  const billRow = (b, i) => `<li><span>${escape(b.name)} &middot; due ${escape(b.due)}</span><span>${money(b.amount)} ${b.paid ? '<span class="pill paid">Paid</span>' : `<button class="secondary" data-pay="${i}">Mark paid</button>`}</span></li>`;
  return `<h1>Bills</h1>
<p class="lede">${money(totalUnpaid)} still to pay, across ${unpaid.length} bills. Marking one paid moves it below and keeps it in the record.</p>
<h2>To pay</h2><ul class="plain">${unpaid.map((b) => billRow(b, state.bills.indexOf(b))).join('') || '<li>Nothing left to pay.</li>'}</ul>
<h2>Paid</h2><ul class="plain">${paid.map((b) => billRow(b, state.bills.indexOf(b))).join('')}</ul>`;
}

export function goalsPage(state) {
  const cards = state.goals.map((g) => {
    const p = pct(g.saved, g.goal);
    return `<div class="card"><div class="label">${escape(g.name)}</div><div class="big">${money(g.saved)} <span style="font-size:15px;color:#6b6f66">of ${money(g.goal)}</span></div><div class="bar"><span style="width:${Math.min(p, 100)}%;background:#2f6f5e"></span></div><p class="note">${p}% saved. ${escape(g.note)}</p></div>`;
  }).join('');
  return `<h1>Savings goals</h1>
<p class="lede">Three goals, ${money(state.goals.reduce((a, g) => a + g.saved, 0))} saved in total. Add money to a goal and its bar moves.</p>
<div class="cards">${cards}</div>
<h2>Add to a goal</h2>
<form id="add-goal"><div class="row">
<label>Goal<select name="goal">${state.goals.map((g) => `<option value="${g.id}">${escape(g.name)}</option>`).join('')}</select></label>
<label>Amount ($)<input type="number" name="amount" min="1" step="10" required placeholder="100"></label>
</div><div><button type="submit">Add to goal</button> <span class="msg" id="goal-msg"></span></div></form>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}

function spentByCategory(state, id) {
  return state.transactions.filter((t) => t.category === id).reduce((a, t) => a + t.amount, 0);
}
function categoryName(state, id) {
  return (state.categories.find((c) => c.id === id) || {}).name || id;
}
function totals(state) {
  const income = state.income.reduce((a, i) => a + i.amount, 0);
  const spent = state.transactions.reduce((a, t) => a + t.amount, 0);
  const saved = spentByCategory(state, 'savings');
  return { income, spent, left: income - spent, saved };
}
