import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // Mock Data
  let books = [
    { id: '1', title: 'Advanced Physics', author: 'Dr. Smith', isbn: '978-0123456789', isAvailable: true, category: 'Science', copies: 5, available: 3 },
    { id: '2', title: 'Modern Calculus', author: 'Prof. Jones', isbn: '978-9876543210', isAvailable: false, category: 'Mathematics', dueDate: '2026-03-25', copies: 3, available: 0 },
    { id: '3', title: 'World History: Vol 1', author: 'Sarah Miller', isbn: '978-1122334455', isAvailable: true, category: 'History', copies: 4, available: 4 },
    { id: '4', title: 'Introduction to Computer Science', author: 'Alan Turing', isbn: '978-5544332211', isAvailable: true, category: 'Technology', copies: 6, available: 6 },
    { id: '5', title: 'English Literature Guide', author: 'Jane Austen', isbn: '978-6677889900', isAvailable: true, category: 'Literature', copies: 2, available: 2 },
  ];

  let borrowRecords = [
    { id: 'r1', bookId: '2', studentName: 'John Doe', borrowDate: '2026-03-10', dueDate: '2026-03-25', status: 'borrowed', returnDate: undefined as string | undefined }
  ];

  let digitalResources = [
    { id: '1', title: 'Quantum Physics Lecture Notes', type: 'PDF', size: '2.4 MB', access: 'Public' },
    { id: '2', title: 'History of Art Video Series', type: 'Video', size: '1.2 GB', access: 'Restricted' },
    { id: '3', title: 'Advanced Mathematics Workbook', type: 'PDF', size: '5.1 MB', access: 'Public' }
  ];

  // Mock Java Backend API Endpoints
  app.post('/api/auth/login', (req, res) => {
    const { username, role } = req.body;
    // In a real app, we would check password here
    // For 2FA, we return that it's required
    res.json({ 
      requires2FA: true,
      tempToken: 'temp-session-token',
      message: 'Please enter the 6-digit code sent to your registered device'
    });
  });

  app.post('/api/auth/verify-2fa', (req, res) => {
    const { code, tempToken, username, role } = req.body;
    
    // Mock verification: any 6-digit code works for demo, but let's "require" 123456
    if (code === '123456') {
      res.json({ 
        token: 'mock-jwt-token', 
        user: { 
          id: '1', 
          fullName: username === 'admin' ? 'System Administrator' : 'John Doe', 
          email: `${username}@school.edu`, 
          role: role || 'student' 
        } 
      });
    } else {
      res.status(400).json({ error: 'Invalid 2FA code. Please try again.' });
    }
  });

  app.get('/api/library/books', (req, res) => {
    res.json(books);
  });

  app.post('/api/library/books', (req, res) => {
    const newBook = { ...req.body, id: Math.random().toString(36).substr(2, 9), available: req.body.copies || 1, isAvailable: true };
    books.push(newBook);
    res.status(201).json(newBook);
  });

  app.put('/api/library/books/:id', (req, res) => {
    const { id } = req.params;
    const index = books.findIndex(b => b.id === id);
    if (index !== -1) {
      books[index] = { ...req.body, id };
      res.json(books[index]);
    } else {
      res.status(404).json({ error: 'Book not found' });
    }
  });

  app.delete('/api/library/books/:id', (req, res) => {
    const { id } = req.params;
    books = books.filter(b => b.id !== id);
    res.status(204).send();
  });

  app.get('/api/library/resources', (req, res) => {
    res.json(digitalResources);
  });

  app.post('/api/library/resources', (req, res) => {
    const newResource = { ...req.body, id: Math.random().toString(36).substr(2, 9) };
    digitalResources.push(newResource);
    res.status(201).json(newResource);
  });

  app.put('/api/library/resources/:id', (req, res) => {
    const { id } = req.params;
    const index = digitalResources.findIndex(r => r.id === id);
    if (index !== -1) {
      digitalResources[index] = { ...req.body, id };
      res.json(digitalResources[index]);
    } else {
      res.status(404).json({ error: 'Resource not found' });
    }
  });

  app.delete('/api/library/resources/:id', (req, res) => {
    const { id } = req.params;
    digitalResources = digitalResources.filter(r => r.id !== id);
    res.status(204).send();
  });

  app.post('/api/library/borrow/:bookId', (req, res) => {
    const { bookId } = req.params;
    const { studentName } = req.body;
    const book = books.find(b => b.id === bookId);
    if (book && book.available > 0) {
      book.available -= 1;
      if (book.available === 0) book.isAvailable = false;
      const record = {
        id: `r${Date.now()}`,
        bookId,
        studentName: studentName || 'Anonymous Student',
        borrowDate: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        status: 'borrowed',
        returnDate: undefined as string | undefined
      };
      borrowRecords.push(record);
      res.json({ success: true, book, record });
    } else {
      res.status(400).json({ success: false, error: 'Book not available' });
    }
  });

  app.post('/api/library/return/:bookId', (req, res) => {
    const { bookId } = req.params;
    const book = books.find(b => b.id === bookId);
    if (book) {
      book.available += 1;
      book.isAvailable = true;
      const record = borrowRecords.find(r => r.bookId === bookId && r.status === 'borrowed');
      if (record) {
        record.status = 'returned';
        record.returnDate = new Date().toISOString().split('T')[0];
      }
      res.json({ success: true, book });
    } else {
      res.status(404).json({ success: false, error: 'Book not found' });
    }
  });

  app.get('/api/library/records', (req, res) => {
    const records = borrowRecords.map(record => {
      const book = books.find(b => b.id === record.bookId);
      return {
        ...record,
        bookTitle: book ? book.title : 'Unknown Book'
      };
    });
    res.json(records);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('Java Source Code available in /src/java');
  });
}

startServer();
