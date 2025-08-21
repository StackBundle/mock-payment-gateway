const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express(); // ✅ This defines `app`

const PORT = process.env.PORT || 5000;
const DATA_FILE = path.join(__dirname, 'db.json');

app.use(cors());
app.use(express.json());

// Simulated /api/pay route (bank debit logic)
app.post('/api/pay', (req, res) => {
  const { accountName, accountNumber, bankName, amount } = req.body;

  if (!accountName || !accountNumber || !bankName || !amount) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  const transaction = {
    id: Date.now(),
    accountName,
    accountNumber: '****' + accountNumber.slice(-4),
    bankName,
    amount,
    status: Math.random() < 0.8 ? 'approved' : 'declined',
    date: new Date().toISOString(),
  };

  let transactions = [];
  if (fs.existsSync(DATA_FILE)) {
    transactions = JSON.parse(fs.readFileSync(DATA_FILE));
  }

  transactions.push(transaction);
  fs.writeFileSync(DATA_FILE, JSON.stringify(transactions, null, 2));

  res.json({
    success: transaction.status === 'approved',
    message: transaction.status === 'approved'
      ? 'Bank account debit successful.'
      : 'Bank account debit failed.',
    transaction,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});


app.post('/api/pay', (req, res) => {
  const { accountName, accountNumber, bankName, amount } = req.body;

  if (!accountName || !accountNumber || !bankName || !amount) {
    return res.status(400).json({ success: false, message: 'All fields are required.' });
  }

  const transaction = {
    id: Date.now(),
    accountName,
    accountNumber: '****' + accountNumber.slice(-4), // mask for security
    bankName,
    amount,
    status: Math.random() < 0.8 ? 'approved' : 'declined', // simulate success 80% of the time
    date: new Date().toISOString(),
  };

  transactions.push(transaction);
  fs.writeFileSync(DATA_FILE, JSON.stringify(transactions, null, 2));

  res.json({
    success: transaction.status === 'approved',
    message: transaction.status === 'approved'
      ? 'Bank account debit successful.'
      : 'Bank account debit failed.',
    transaction,
  });
});
