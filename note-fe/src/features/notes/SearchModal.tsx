import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { theme } from "@/styles/globals";
import { noteService } from "@/services/noteService";
import { Note } from "@/types";

interface SearchModalProps {
  onClose: () => void;
  onSelectNote: (note: Note) => void;
  baseFilters?: any;
  placeholder?: string;
}

const BottomSheetWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease-out;

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`;

const BottomSheetContent = styled.div`
  background-color: ${theme.colors.surface};
  width: 100%;
  max-width: 800px;
  height: 90vh;
  border-radius: 24px 24px 0 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.15);
  animation: slideUp 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.1);

  @keyframes slideUp {
    from { transform: translateY(100%); }
    to { transform: translateY(0); }
  }
`;

const SearchHeader = styled.div`
  display: flex;
  align-items: center;
  padding: ${theme.spacing.md};
  border-bottom: 1px solid ${theme.colors.border};
  gap: ${theme.spacing.sm};

  .material-symbols-outlined {
    color: ${theme.colors.textSecondary};
    font-size: 24px;
  }
`;

const SearchInput = styled.input`
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-size: 1.1rem;
  color: ${theme.colors.text};

  &::placeholder {
    color: ${theme.colors.textSecondary};
  }
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: ${theme.colors.textSecondary};
  padding: 4px;
  display: flex;
  align-items: center;

  &:hover {
    color: ${theme.colors.danger};
  }
`;

const TabsContainer = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-bottom: 1px solid ${theme.colors.border};
  background-color: ${theme.colors.background};
  overflow-x: auto;
  
  &::-webkit-scrollbar {
    display: none;
  }
  -ms-overflow-style: none;
  scrollbar-width: none;
`;

const Tab = styled.button<{ active?: boolean }>`
  background: none;
  border: none;
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  font-weight: 600;
  font-size: 0.9rem;
  color: ${(props) => (props.active ? theme.colors.primary : theme.colors.textSecondary)};
  border-bottom: 2px solid ${(props) => (props.active ? theme.colors.primary : "transparent")};
  cursor: pointer;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 4px;

  &:hover {
    color: ${theme.colors.primary};
  }
`;

const ResultsContainer = styled.div`
  overflow-y: auto;
  padding: ${theme.spacing.md};
  flex: 1;
`;

const ResultItem = styled.div`
  padding: ${theme.spacing.md};
  border-radius: ${theme.borderRadius};
  cursor: pointer;
  transition: all 0.2s ease;
  margin-bottom: ${theme.spacing.sm};
  border: 1px solid transparent;

  &:hover {
    background-color: ${theme.colors.background};
    border-color: ${theme.colors.border};
  }
`;

const ResultTitle = styled.h4`
  margin: 0 0 ${theme.spacing.xs} 0;
  color: ${theme.colors.text};
`;

const ResultPreview = styled.p`
  margin: 0;
  font-size: 0.85rem;
  color: ${theme.colors.textSecondary};
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const NoResults = styled.div`
  text-align: center;
  padding: ${theme.spacing.xl};
  color: ${theme.colors.textSecondary};
`;

const SearchModal: React.FC<SearchModalProps> = ({ onClose, onSelectNote, baseFilters = {}, placeholder = "Search notes, tags, locations..." }) => {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<string>("all");
  const [results, setResults] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      try {
        const filters: any = { ...baseFilters };
        if (activeTab !== "all") {
          filters.type = activeTab;
        }
        if (query.trim()) filters.search = query.trim();
        
        const response = await noteService.getNotes(filters);
        setResults(response.data);
      } catch (error) {
        console.error("Error fetching search results:", error);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      fetchResults();
    }, 300);

    return () => clearTimeout(timer);
  }, [query, activeTab]);

  return (
    <BottomSheetWrapper onClick={onClose}>
      <BottomSheetContent onClick={(e) => e.stopPropagation()}>
        <SearchHeader>
          <span className="material-symbols-outlined">search</span>
          <SearchInput
            autoFocus
            type="text"
            placeholder={placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <CloseButton onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </CloseButton>
        </SearchHeader>

        <TabsContainer>
          <Tab active={activeTab === "all"} onClick={() => setActiveTab("all")}>
            All
          </Tab>
          <Tab active={activeTab === "message"} onClick={() => setActiveTab("message")}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>sticky_note_2</span> Text
          </Tab>
          <Tab active={activeTab === "link"} onClick={() => setActiveTab("link")}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>link</span> Link
          </Tab>
          <Tab active={activeTab === "location"} onClick={() => setActiveTab("location")}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>location_on</span> Location
          </Tab>
          <Tab active={activeTab === "date"} onClick={() => setActiveTab("date")}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>event</span> Date
          </Tab>
          <Tab active={activeTab === "ids"} onClick={() => setActiveTab("ids")}>
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>badge</span> IDs
          </Tab>
        </TabsContainer>

        <ResultsContainer>
          {loading ? (
            <NoResults>Searching...</NoResults>
          ) : results.length > 0 ? (
            results.map((note) => (
              <ResultItem key={note._id} onClick={() => {
                onSelectNote(note);
                onClose();
              }}>
                <ResultTitle>{note.title}</ResultTitle>
                <ResultPreview>
                  {note.type === "link" ? note.url : note.type === "location" ? note.address : note.type === "ids" ? note.referenceId : note.body}
                </ResultPreview>
              </ResultItem>
            ))
          ) : (
            <NoResults>No notes found for "{query}"</NoResults>
          )}
        </ResultsContainer>
      </BottomSheetContent>
    </BottomSheetWrapper>
  );
};

export default SearchModal;
