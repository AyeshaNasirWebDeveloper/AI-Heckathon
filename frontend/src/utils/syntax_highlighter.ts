import Prism from 'prismjs';
import 'prismjs/components/prism-python'; // Example: import Python syntax highlighting
import 'prismjs/components/prism-javascript'; // Example: import JavaScript syntax highlighting
import 'prismjs/themes/prism-dark.css'; // Or any other theme

export const highlightCode = (code: string, language: string) => {
  if (Prism.languages[language]) {
    return Prism.highlight(code, Prism.languages[language], language);
  }
  return code; // Return original code if language not supported
};
