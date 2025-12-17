import React, { useState, useEffect } from 'react';
import type { FC } from 'react';

interface Chapter {
  id: string;
  title: string;
  order: number;
}

interface ChapterListProps {
  bookId: string;
}

const ChapterList: FC<ChapterListProps> = ({ bookId }) => {
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchChapters = async () => {
      try {
        // This will be replaced with actual API call later (T028)
        const response = await fetch(`/api/books/${bookId}/chapters`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: Chapter[] = await response.json();
        setChapters(data.sort((a, b) => a.order - b.order));
      } catch (e: any) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchChapters();
  }, [bookId]);

  if (loading) return <div>Loading chapters...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Chapters</h2>
      {chapters.length === 0 ? (
        <p>No chapters found for this book.</p>
      ) : (
        <ul>
          {chapters.map((chapter) => (
            <li key={chapter.id}>
              {chapter.order}. {chapter.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ChapterList;
