const express = require('express');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Serve static files from "public" folder
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
  res.send('Hello, I am Aditi!');
});

app.post('/data', (req, res) => {
  res.json({ received: req.body });
});

app.put('/data/:id', (req, res) => {
  res.send(`Updating item with ID ${req.params.id}`);
});

app.delete('/data/:id', (req, res) => {
  res.send(`Deleting item with ID ${req.params.id}`);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
