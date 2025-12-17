import { test, expect } from '@playwright/test';

test.describe('Book Content Management', () => {
  test('should allow creating, editing, and deleting a book', async ({ page }) => {
    await page.goto('http://localhost:3000/create-chapter'); // Assuming this page can also create books indirectly

    // Simulate creating a book (will require API calls from frontend)
    // For now, we'll mock or assume a book exists and we are creating a chapter in it.

    // Create a new book via API (for test setup)
    const createBookResponse = await page.request.post('http://127.0.0.1:8000/books', {
      data: { title: 'Playwright Test Book', authors: ['PW Author'] },
    });
    expect(createBookResponse.ok()).toBeTruthy();
    const book = await createBookResponse.json();
    const bookId = book.id;

    // Create a new chapter
    await page.fill('#book-id', bookId);
    await page.fill('#chapter-title', 'Introduction to Robotics');
    await page.fill('#chapter-order', '1');
    await page.click('button:text("Create Chapter")');
    await expect(page.getByText(/Chapter "Introduction to Robotics" created successfully!/)).toBeVisible();

    // Navigate to a page to view chapters (if available)
    // await page.goto('http://localhost:3000/view-chapters'); // This page needs to be implemented
    // expect(page.getByText('Introduction to Robotics')).toBeVisible();

    // Simulate editing a book (will require a dedicated UI or direct API interaction)
    const updateBookResponse = await page.request.put(`http://127.0.0.1:8000/books/${bookId}`, {
        data: { title: 'Updated Playwright Book' },
    });
    expect(updateBookResponse.ok()).toBeTruthy();

    // Simulate deleting a book
    const deleteBookResponse = await page.request.delete(`http://127.0.0.1:8000/books/${bookId}`);
    expect(deleteBookResponse.status()).toBe(204);
  });

  // Add E2E tests for adding code examples and exporting
});
