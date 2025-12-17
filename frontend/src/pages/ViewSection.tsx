import React, { useState, useEffect } from 'react';
import Layout from '@theme/Layout';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'; // Or any other style

import * as bookApi from '@site/src/services/book_api';

interface CodeExample {
  id: string;
  section_id: string;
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

function ViewSection() {
  const [chapterId, setChapterId] = useState<string>('');
  const [sectionId, setSectionId] = useState<string>('');
  const [section, setSection] = useState<Section | null>(null);
  const [codeExamples, setCodeExamples] = useState<CodeExample[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // In a real app, these would come from URL params or context
    setChapterId("1"); // Example chapter ID
    setSectionId("1"); // Example section ID
  }, []);

  useEffect(() => {
    if (chapterId && sectionId) {
      const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
          const fetchedSection = await bookApi.getSectionById(chapterId, sectionId);
          setSection(fetchedSection);
          const fetchedCodeExamples = await bookApi.getCodeExamplesBySectionId(sectionId);
          setCodeExamples(fetchedCodeExamples);
        } catch (e: any) {
          setError(e.message);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }
  }, [chapterId, sectionId]);

  if (loading) return <Layout><main><div>Loading section...</div></main></Layout>;
  if (error) return <Layout><main><div>Error: {error}</div></main></Layout>;
  if (!section) return <Layout><main><div>Section not found.</div></main></Layout>;

  return (
    <Layout
      title={`View Section: ${section.title}`}
      description={`View content for section ${section.title}`}>
      <main>
        <h1>{section.title}</h1>
        <p>Order: {section.order}</p>

        <ReactMarkdown children={section.content} />

        <h2>Code Examples</h2>
        {codeExamples.length === 0 ? (
          <p>No code examples for this section.</p>
        ) : (
          codeExamples.map((example) => (
            <div key={example.id} style={{ marginBottom: '20px' }}>
              {example.description && <p><strong>{example.description}</strong></p>}
              <SyntaxHighlighter language={example.language} style={vscDarkPlus}>
                {example.code}
              </SyntaxHighlighter>
            </div>
          ))
        )}
      </main>
    </Layout>
  );
}

export default ViewSection;
