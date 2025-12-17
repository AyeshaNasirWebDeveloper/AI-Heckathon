from typing import List, Optional
from backend.src.models.code_example import CodeExample, CodeExampleCreate, CodeExampleUpdate
from backend.src.services.section_service import SectionService

class CodeExampleService:
    def __init__(self):
        self.code_examples: List[CodeExample] = []
        self.next_id = 1
        self.section_service = SectionService() # Dependency, for validation

    def create_code_example(self, section_id: str, code_example_data: CodeExampleCreate) -> CodeExample:
        # Optional: Add validation that section_id exists using self.section_service
        section = self.section_service.get_section_by_id(section_id)
        if not section:
            raise ValueError(f"Section with ID {section_id} not found.")

        code_example = CodeExample(id=str(self.next_id), section_id=section_id, **code_example_data.dict())
        self.code_examples.append(code_example)
        self.next_id += 1
        return code_example

    def get_code_examples_by_section_id(self, section_id: str) -> List[CodeExample]:
        return [example for example in self.code_examples if example.section_id == section_id]

    def get_code_example_by_id(self, example_id: str) -> Optional[CodeExample]:
        for example in self.code_examples:
            if example.id == example_id:
                return example
        return None

    def update_code_example(self, example_id: str, code_example_data: CodeExampleUpdate) -> Optional[CodeExample]:
        for i, example in enumerate(self.code_examples):
            if example.id == example_id:
                updated_data = code_example_data.dict(exclude_unset=True)
                updated_example = example.copy(update=updated_data)
                self.code_examples[i] = updated_example
                return updated_example
        return None

    def delete_code_example(self, example_id: str) -> bool:
        initial_len = len(self.code_examples)
        self.code_examples = [example for example in self.code_examples if example.id != example_id]
        return len(self.code_examples) < initial_len
