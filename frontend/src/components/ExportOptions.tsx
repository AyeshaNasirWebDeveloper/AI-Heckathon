import React, { useState } from 'react';
import type { FC } from 'react';

interface ExportOptionsProps {
  bookId: string;
  onExport: (bookId: string, format: 'pdf' | 'html' | 'epub') => void;
}

const ExportOptions: FC<ExportOptionsProps> = ({ bookId, onExport }) => {
  const [selectedFormat, setSelectedFormat] = useState<'pdf' | 'html' | 'epub'>('pdf');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleExport = async () => {
    setMessage(null);
    setError(null);
    try {
      onExport(bookId, selectedFormat);
      setMessage(`Export initiated for book ID ${bookId} in ${selectedFormat} format.`);
    } catch (e: any) {
      setError(e.message);
    }
  };

  return (
    <div>
      <h3>Export Book</h3>
      <div>
        <label htmlFor="export-format">Select Format:</label>
        <select
          id="export-format"
          value={selectedFormat}
          onChange={(e) => setSelectedFormat(e.target.value as 'pdf' | 'html' | 'epub')}
        >
          <option value="pdf">PDF</option>
          <option value="html">HTML</option>
          <option value="epub">EPUB</option>
        </select>
      </div>
      <button type="button" onClick={handleExport}>Export</button>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
    </div>
  );
};

export default ExportOptions;
