import React, { useState, useEffect } from 'react';
import Layout from '@theme/Layout';
import ExportOptions from '@site/src/components/ExportOptions';
import * as bookApi from '@site/src/services/book_api';

interface Book {
  id: string;
  title: string;
}

function BookSettings() {
  const [bookId, setBookId] = useState<string>(''); // Assuming we get bookId from context or URL
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [exportMessage, setExportMessage] = useState<string | null>(null);

  useEffect(() => {
    // In a real app, bookId would come from URL params or context
    setBookId("1"); // Example book ID
  }, []);

  useEffect(() => {
    if (bookId) {
      const fetchBook = async () => {
        setLoading(true);
        setError(null);
        try {
          const fetchedBook = await bookApi.getBookById(bookId);
          setBook(fetchedBook);
        } catch (e: any) {
          setError(e.message);
        } finally {
          setLoading(false);
        }
      };
      fetchBook();
    }
  }, [bookId]);

  const handleExport = async (id: string, format: 'pdf' | 'html' | 'epub') => {
    setExportMessage(null);
    setError(null);
    try {
      const result = await bookApi.callApi<any>(`/export/book/${id}`, 'POST', { format });
      setExportMessage(result.message);
      // In a real app, you might trigger a download or show a link to the exported file
      console.log("Export preview:", result.content_preview);
    } catch (e: any) {
      setError(e.message);
    }
  };

  if (loading) return <Layout><main><div>Loading book settings...</div></main></Layout>;
  if (error) return <Layout><main><div>Error: {error}</div></main></Layout>;
  if (!book) return <Layout><main><div>Book not found.</div></main></Layout>;

  return (
    <Layout
      title={`Book Settings: ${book.title}`}
      description={`Manage settings and export options for ${book.title}`}>
      <main>
        <h1>Book Settings: {book.title}</h1>
        <ExportOptions bookId={book.id} onExport={handleExport} />
        {exportMessage && <p style={{ color: 'green' }}>{exportMessage}</p>}
        {error && <p style={{ color: 'red' }}>Export Error: {error}</p>}
      </main>
    </Layout>
  );
}

export default BookSettings;
