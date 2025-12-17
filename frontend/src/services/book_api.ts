import { Book, BookCreate, BookUpdate } from '../../backend/src/models/book';
import { Chapter, ChapterCreate, ChapterUpdate } from '../../backend/src/models/chapter';
import { Section, SectionCreate, SectionUpdate } from '../../backend/src/models/section';

const API_BASE_URL = 'http://127.0.0.1:8000'; // Assuming FastAPI runs on 8000

async function callApi<T>(url: string, method: string, data?: any): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${url}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
    body: data ? JSON.stringify(data) : undefined,
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.detail || `API error: ${response.statusText}`);
  }

  if (response.status === 204) {
    return {} as T; // No content for delete
  }

  return response.json();
}

// Book API calls
export const createBook = (book: BookCreate) => callApi<Book>('/books', 'POST', book);
export const getAllBooks = () => callApi<Book[]>('/books', 'GET');
export const getBookById = (bookId: string) => callApi<Book>(`/books/${bookId}`, 'GET');
export const updateBook = (bookId: string, book: BookUpdate) =>
  callApi<Book>(`/books/${bookId}`, 'PUT', book);
export const deleteBook = (bookId: string) => callApi<{}>(`/books/${bookId}`, 'DELETE');

// Chapter API calls
export const createChapter = (bookId: string, chapter: ChapterCreate) =>
  callApi<Chapter>(`/books/${bookId}/chapters`, 'POST', chapter);
export const getChaptersByBookId = (bookId: string) =>
  callApi<Chapter[]>(`/books/${bookId}/chapters`, 'GET');
export const getChapterById = (bookId: string, chapterId: string) =>
  callApi<Chapter>(`/books/${bookId}/chapters/${chapterId}`, 'GET');
export const updateChapter = (bookId: string, chapterId: string, chapter: ChapterUpdate) =>
  callApi<Chapter>(`/books/${bookId}/chapters/${chapterId}`, 'PUT', chapter);
export const deleteChapter = (bookId: string, chapterId: string) =>
  callApi<{}>(`/books/${bookId}/chapters/${chapterId}`, 'DELETE');

// Section API calls
export const createSection = (chapterId: string, section: SectionCreate) =>
  callApi<Section>(`/chapters/${chapterId}/sections`, 'POST', section);
export const getSectionsByChapterId = (chapterId: string) =>
  callApi<Section[]>(`/chapters/${chapterId}/sections`, 'GET');
export const getSectionById = (chapterId: string, sectionId: string) =>
  callApi<Section>(`/chapters/${chapterId}/sections/${sectionId}`, 'GET');
export const updateSection = (chapterId: string, sectionId: string, section: SectionUpdate) =>
  callApi<Section>(`/chapters/${chapterId}/sections/${sectionId}`, 'PUT', section);
export const deleteSection = (chapterId: string, sectionId: string) =>
  callApi<{}>(`/chapters/${chapterId}/sections/${sectionId}`, 'DELETE');
