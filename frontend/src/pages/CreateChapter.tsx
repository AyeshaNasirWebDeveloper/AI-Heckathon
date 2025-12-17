import React, { useState } from 'react';
import Layout from '@theme/Layout';

interface Book {
  id: string;
  title: string;
}

interface ChapterCreate {
  title: string;
  order: number;
}

function CreateChapter() {
  const [bookId, setBookId] = useState<string>(''); // Assuming we'll select a book or get it from context
  const [title, setTitle] = useState<string>('');
  const [order, setOrder] = useState<string>('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);

    if (!bookId) {
      setError("Please specify a Book ID.");
      return;
    }

    const newChapter: ChapterCreate = {
      title,
      order: parseInt(order, 10),
    };

    try {
      // This will be replaced with actual API call later (T028)
      const response = await fetch(`/api/books/${bookId}/chapters`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newChapter),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const createdChapter = await response.json();
      setMessage(`Chapter "${createdChapter.title}" created successfully! (ID: ${createdChapter.id})`);
      setTitle('');
      setOrder('');
    } catch (e: any) {
      setError(e.message);
    }
  };

  return (
    <Layout
      title="Create Chapter"
      description="Create a new chapter for the AI Robotics Book">
      <main>
        <h1>Create New Chapter</h1>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="book-id">Book ID:</label>
            <input
              id="book-id"
              type="text"
              value={bookId}
              onChange={(e) => setBookId(e.target.value)}
              placeholder="e.g., 1"
              required
            />
          </div>
          <div>
            <label htmlFor="chapter-title">Chapter Title:</label>
            <input
              id="chapter-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="chapter-order">Order:</label>
            <input
              id="chapter-order"
              type="number"
              value={order}
              onChange={(e) => setOrder(e.target.value)}
              required
            />
          </div>
          <button type="submit">Create Chapter</button>
        </form>
        {message && <p style={{ color: 'green' }}>{message}</p>}
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      </main>
    </Layout>
  );
}

export default CreateChapter;
