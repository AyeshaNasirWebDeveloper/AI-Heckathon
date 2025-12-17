import React, { useState, useEffect } from 'react';
import Layout from '@theme/Layout';
import SectionEditor from '@site/src/components/SectionEditor';

interface Section {
  id: string;
  chapter_id: string;
  title: string;
  order: number;
  content: string;
}

function EditSection() {
  const [chapterId, setChapterId] = useState<string>(''); // Assuming we get chapterId from context or URL
  const [sectionId, setSectionId] = useState<string>(''); // Assuming we get sectionId from context or URL
  const [section, setSection] = useState<Section | undefined>(undefined);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  // For simplicity, let's assume chapterId and sectionId are set manually for now
  useEffect(() => {
    // In a real app, these would come from URL params or context
    setChapterId("1"); // Example chapter ID
    setSectionId("1"); // Example section ID
  }, []);

  useEffect(() => {
    if (chapterId && sectionId) {
      const fetchSection = async () => {
        setLoading(true);
        setError(null);
        try {
          // This will be replaced with actual API call later (T028)
          const response = await fetch(`/api/chapters/${chapterId}/sections/${sectionId}`);
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          const data: Section = await response.json();
          setSection(data);
        } catch (e: any) {
          setError(e.message);
        } finally {
          setLoading(false);
        }
      };
      fetchSection();
    }
  }, [chapterId, sectionId]);

  const handleSave = async (updatedSection: Omit<Section, 'id'> & { id?: string }) => {
    setMessage(null);
    setError(null);

    try {
      const url = updatedSection.id
        ? `/api/chapters/${chapterId}/sections/${updatedSection.id}`
        : `/api/chapters/${chapterId}/sections`;
      const method = updatedSection.id ? 'PUT' : 'POST';

      // This will be replaced with actual API call later (T028)
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedSection),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setMessage(`Section "${result.title}" saved successfully!`);
      setSection(result);
    } catch (e: any) {
      setError(e.message);
    }
  };

  const handleCancel = () => {
    // In a real app, navigate back or close editor
    setMessage("Edit cancelled.");
  };

  if (loading) return <Layout><main><div>Loading section...</div></main></Layout>;
  if (error) return <Layout><main><div>Error: {error}</div></main></Layout>;

  return (
    <Layout
      title={section ? `Edit Section: ${section.title}` : `Create New Section`}
      description="Edit or create a section for a chapter">
      <main>
        <h1>{section ? `Edit Section: ${section.title}` : `Create New Section (Chapter ID: ${chapterId})`}</h1>
        <SectionEditor
          section={section}
          chapterId={chapterId}
          onSave={handleSave}
          onCancel={handleCancel}
        />
        {message && <p style={{ color: 'green' }}>{message}</p>}
      </main>
    </Layout>
  );
}

export default EditSection;
