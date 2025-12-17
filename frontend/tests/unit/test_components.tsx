import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ChapterList from '../../src/components/ChapterList';
import SectionEditor from '../../src/components/SectionEditor';
import CodeBlockEditor from '../../src/components/CodeBlockEditor';

// Mock API calls for ChapterList
jest.mock('../../src/services/book_api', () => ({
  getCodeExamplesBySectionId: jest.fn(() => Promise.resolve([])), // Mock for SectionEditor
}));

describe('ChapterList', () => {
  it('renders loading state initially', () => {
    render(<ChapterList bookId="1" />);
    expect(screen.getByText(/Loading chapters.../i)).toBeInTheDocument();
  });

  it('renders no chapters message when empty', async () => {
    // Mock a successful but empty response for fetch
    jest.spyOn(global, 'fetch').mockImplementationOnce(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      } as Response)
    );
    render(<ChapterList bookId="1" />);
    expect(await screen.findByText(/No chapters found for this book./i)).toBeInTheDocument();
  });

  // Add more tests for rendering chapters, error states, etc.
});

describe('SectionEditor', () => {
  it('renders with initial data', () => {
    const mockSection = {
      id: '1',
      chapter_id: 'chap1',
      title: 'Intro',
      order: 1,
      content: 'Some content',
    };
    render(
      <SectionEditor
        section={mockSection}
        chapterId="chap1"
        onSave={() => {}}
        onCancel={() => {}}
      />
    );
    expect(screen.getByLabelText(/Title:/i)).toHaveValue('Intro');
    expect(screen.getByLabelText(/Order:/i)).toHaveValue(1);
    expect(screen.getByLabelText(/Content \(Markdown\):/i)).toHaveValue('Some content');
  });

  // Add more tests for form submission, state changes, etc.
});

describe('CodeBlockEditor', () => {
    it('renders with initial data', () => {
      render(
        <CodeBlockEditor
          language="python"
          code="print('hello')"
          onSave={() => {}}
          onCancel={() => {}}
        />
      );
      expect(screen.getByLabelText(/Language:/i)).toHaveValue('python');
      expect(screen.getByLabelText(/Code:/i)).toHaveValue("print('hello')");
    });

    // Add more tests for form submission, state changes, etc.
  });
