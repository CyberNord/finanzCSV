import { dummyTransactions } from '../tests/dummyTransactions.js';

import { calculateSummary, formatCurrency, formatPercentage } from './finance.js';

const navigationItems = document.querySelectorAll('.nav-item');
const pages = document.querySelectorAll('.page');
const pageTitle = document.getElementById('page-title');

function showPage(pageId) {
    const targetPage = document.getElementById(pageId);

    if (!targetPage) {
        console.error('Page not found:', pageId);
        return;
    }

    pages.forEach((page) => {
        page.classList.toggle('active', page.id === pageId);
    });

    navigationItems.forEach((item) => {
        const isActive = item.dataset.page === pageId;

        item.classList.toggle('active', isActive);

        if (isActive) {
            item.setAttribute('aria-current', 'page');
            pageTitle.textContent = item.textContent.trim();
        } else {
            item.removeAttribute('aria-current');
        }
    });
}

function renderDashboard(transactions) {
    const summary = calculateSummary(transactions);

    document.getElementById('total-income').textContent = formatCurrency(summary.income);

    document.getElementById('total-expenses').textContent = formatCurrency(summary.expenses);

    document.getElementById('total-balance').textContent = formatCurrency(summary.balance);

    document.getElementById('savings-rate').textContent = formatPercentage(summary.savingsRate);
}

navigationItems.forEach((item) => {
    item.addEventListener('click', () => {
        showPage(item.dataset.page);
    });
});

showPage('dashboard');

console.info('finanzCSV initialized.');
renderDashboard(dummyTransactions);
