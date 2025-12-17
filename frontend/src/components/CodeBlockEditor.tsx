import React, { useState } from 'react';
import type { FC } from 'react';

interface CodeBlockEditorProps {
  language: string;
  code: string;
  description?: string;
  onSave: (language: string, code: string, description?: string) => void;
  onCancel: () => void;
}

const CodeBlockEditor: FC<CodeBlockEditorProps> = ({ language, code, description, onSave, onCancel }) => {
  const [currentLanguage, setCurrentLanguage] = useState(language);
  const [currentCode, setCurrentCode] = useState(code);
  const [currentDescription, setCurrentDescription] = useState(description || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(currentLanguage, currentCode, currentDescription);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="code-language">Language:</label>
        <input
          id="code-language"
          type="text"
          value={currentLanguage}
          onChange={(e) => setCurrentLanguage(e.target.value)}
          required
        />
      </div>
      <div>
        <label htmlFor="code-editor">Code:</label>
        <textarea
          id="code-editor"
          value={currentCode}
          onChange={(e) => setCurrentCode(e.target.value)}
          rows={10}
          required
        ></textarea>
      </div>
      <div>
        <label htmlFor="code-description">Description (Optional):</label>
        <textarea
          id="code-description"
          value={currentDescription}
          onChange={(e) => setCurrentDescription(e.target.value)}
          rows={3}
        ></textarea>
      </div>
      <button type="submit">Save Code Example</button>
      <button type="button" onClick={onCancel}>Cancel</button>
    </form>
  );
};

export default CodeBlockEditor;
