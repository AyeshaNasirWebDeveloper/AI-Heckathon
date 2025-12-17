# Data Model: AI Robotics Book Content

## Entities

### Book
- **Description**: Represents the entire AI Robotics Book.
- **Fields**:
    - `id`: Unique identifier (string)
    - `title`: Title of the book (string)
    - `authors`: List of authors (list of strings)
    - `metadata`: General book metadata (dictionary/JSON)
    - `chapters`: List of Chapter entities (relationship)

### Chapter
- **Description**: A major organizational unit within the book.
- **Fields**:
    - `id`: Unique identifier (string)
    - `book_id`: Foreign key to Book (string)
    - `title`: Title of the chapter (string)
    - `order`: Order of the chapter within the book (integer)
    - `sections`: List of Section entities (relationship)

### Section
- **Description**: A sub-unit within a chapter, containing text and code examples.
- **Fields**:
    - `id`: Unique identifier (string)
    - `chapter_id`: Foreign key to Chapter (string)
    - `title`: Title of the section (string)
    - `order`: Order of the section within the chapter (integer)
    - `content`: Markdown content of the section (string)
    - `code_examples`: List of Code Example entities (relationship)

### Code Example
- **Description**: A block of code embedded within a section.
- **Fields**:
    - `id`: Unique identifier (string)
    - `section_id`: Foreign key to Section (string)
    - `language`: Programming language of the code (string, e.g., 'python', 'javascript')
    - `code`: The actual code block (string)
    - `description`: Optional description of the code example (string)
