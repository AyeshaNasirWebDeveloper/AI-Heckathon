import React, { useState, useEffect } from 'react';
import type { FC } from 'react';
import CodeBlockEditor from './CodeBlockEditor';
import * as bookApi from '../services/book_api'; // Import book API services

interface CodeExample {
  id?: string;
  section_id?: string; // Optional for creation, required for update/delete
  language: string;
  code: string;
  description?: string;
}

interface Section {
  id: string;
  chapter_id: string;
  title: string;
  order: number;
  content: string;
}

interface SectionEditorProps {
  section?: Section; // Optional, for creating or editing
  chapterId: string;
  onSave: (section: Omit<Section, 'id'> & { id?: string }) => void;
  onCancel: () => void;
}

const SectionEditor: FC<SectionEditorProps> = ({ section, chapterId, onSave, onCancel }) => {
  const [title, setTitle] = useState(section?.title || '');
  const [order, setOrder] = useState(section?.order.toString() || '');
  const [content, setContent] = useState(section?.content || '');
  const [codeExamples, setCodeExamples] = useState<CodeExample[]>([]);
  const [editingCodeExample, setEditingCodeExample] = useState<CodeExample | null>(null);
  const [showCodeEditor, setShowCodeEditor] = useState<boolean>(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (section?.id) {
      const fetchCodeExamples = async () => {
        try {
          const fetchedExamples = await bookApi.getCodeExamplesBySectionId(section.id);
          setCodeExamples(fetchedExamples);
        } catch (e: any) {
          console.error("Error fetching code examples:", e);
          setError("Failed to load code examples.");
        }
      };
      fetchCodeExamples();
    }
  }, [section?.id]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newSection = {
      ...(section && { id: section.id }),
      chapter_id: chapterId,
      title,
      order: parseInt(order, 10),
      content,
    };
    onSave(newSection);
  };

  const handleAddCodeExample = () => {
    setEditingCodeExample({ language: '', code: '', description: '' });
    setShowCodeEditor(true);
  };

  const handleEditCodeExample = (example: CodeExample) => {
    setEditingCodeExample(example);
    setShowCodeEditor(true);
  };

  const handleSaveCodeExample = async (language: string, code: string, description?: string) => {
    setMessage(null);
    setError(null);

    if (!section?.id) {
      setError("Cannot add code example to an unsaved section.");
      return;
    }

    try {
      if (editingCodeExample?.id) {
        // Update existing code example
        const updatedExample = await bookApi.updateCodeExample(
          section.id,
          editingCodeExample.id,
          { language, code, description }
        );
        setCodeExamples(codeExamples.map((ex) => (ex.id === updatedExample.id ? updatedExample : ex)));
        setMessage("Code example updated successfully!");
      } else {
        // Create new code example
        const newExample = await bookApi.createCodeExample(section.id, { language, code, description });
        setCodeExamples([...codeExamples, newExample]);
        setMessage("Code example added successfully!");
      }
      setShowCodeEditor(false);
      setEditingCodeExample(null);
    } catch (e: any) {
      setError(e.message);
    }
  };

  const handleDeleteCodeExample = async (exampleId: string) => {
    setMessage(null);
    setError(null);
    if (!section?.id || !exampleId) return;

    try {
      await bookApi.deleteCodeExample(section.id, exampleId);
      setCodeExamples(codeExamples.filter((ex) => ex.id !== exampleId));
      setMessage("Code example deleted successfully!");
    } catch (e: any) {
      setError(e.message);
    }
  };

  const handleCancelCodeEdit = () => {
    setShowCodeEditor(false);
    setEditingCodeExample(null);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="section-title">Title:</label>
        <input
          id="section-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div>
        <label htmlFor="section-order">Order:</label>
        <input
          id="section-order"
          type="number"
          value={order}
          onChange={(e) => setOrder(e.target.value)}
          required
        />
      </div>
      <div>
        <label htmlFor="section-content">Content (Markdown):</label>
        <textarea
          id="section-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={10}
          required
        ></textarea>
      </div>

      <h3>Code Examples</h3>
      {codeExamples.length === 0 ? (
        <p>No code examples for this section.</p>
      ) : (
        <ul>
          {codeExamples.map((example) => (
            <li key={example.id}>
              <strong>{example.language}</strong>: {example.description || example.code.substring(0, 50) + '...'}
              <button type="button" onClick={() => handleEditCodeExample(example)}>Edit</button>
              <button type="button" onClick={() => handleDeleteCodeExample(example.id!)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
      <button type="button" onClick={handleAddCodeExample}>Add Code Example</button>

      {showCodeEditor && (
        <CodeBlockEditor
          language={editingCodeExample?.language || ''}
          code={editingCodeExample?.code || ''}
          description={editingCodeExample?.description || ''}
          onSave={handleSaveCodeExample}
          onCancel={handleCancelCodeEdit}
        />
      )}

      <button type="submit">Save Section</button>
      <button type="button" onClick={onCancel}>Cancel</button>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
    </form>
  );
};

export default SectionEditor;
