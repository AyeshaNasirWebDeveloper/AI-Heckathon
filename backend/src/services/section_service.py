from typing import List, Optional
from backend.src.models.section import Section, SectionCreate, SectionUpdate

class SectionService:
    def __init__(self):
        self.sections: List[Section] = []
        self.next_id = 1

    def create_section(self, chapter_id: str, section_data: SectionCreate) -> Section:
        section = Section(id=str(self.next_id), chapter_id=chapter_id, **section_data.dict())
        self.sections.append(section)
        self.next_id += 1
        return section

    def get_sections_by_chapter_id(self, chapter_id: str) -> List[Section]:
        return [section for section in self.sections if section.chapter_id == chapter_id]

    def get_section_by_id(self, section_id: str) -> Optional[Section]:
        for section in self.sections:
            if section.id == section_id:
                return section
        return None

    def update_section(self, section_id: str, section_data: SectionUpdate) -> Optional[Section]:
        for i, section in enumerate(self.sections):
            if section.id == section_id:
                updated_data = section_data.dict(exclude_unset=True)
                updated_section = section.copy(update=updated_data)
                self.sections[i] = updated_section
                return updated_section
        return None

    def delete_section(self, section_id: str) -> bool:
        initial_len = len(self.sections)
        self.sections = [section for section in self.sections if section.id != section_id]
        return len(self.sections) < initial_len
