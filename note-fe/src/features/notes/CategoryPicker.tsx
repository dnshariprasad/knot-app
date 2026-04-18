import React from "react";
import styled, { keyframes } from "styled-components";
import { theme } from "@/styles/globals";

const slideUp = keyframes`
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  z-index: 2000;
  animation: ${fadeIn} 0.3s ease-out;
`;

const SheetContainer = styled.div`
  background-color: white;
  width: 100%;
  max-width: 500px;
  border-top-left-radius: 24px;
  border-top-right-radius: 24px;
  padding: ${theme.spacing.xl};
  animation: ${slideUp} 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 -10px 25px rgba(0,0,0,0.1);
  height: 90vh;
  overflow-y: auto;
`;

const SheetHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.xl};
`;

const Handle = styled.div`
  width: 40px;
  height: 4px;
  background-color: ${theme.colors.border};
  border-radius: 2px;
  margin: 0 auto ${theme.spacing.md} auto;
`;

const CategoryList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.sm};
`;

const CategoryItem = styled.button`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
  padding: ${theme.spacing.md};
  background-color: transparent;
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius};
  cursor: pointer;
  color: ${theme.colors.text};
  font-size: 1.1rem;
  font-weight: 500;
  transition: all 0.2s ease;

  &:hover {
    background-color: ${theme.colors.primary}15;
    border-color: ${theme.colors.primary};
    color: ${theme.colors.primary};
  }

  .material-symbols-outlined {
    font-size: 24px;
    color: ${theme.colors.primary};
  }
`;

const Title = styled.h2`
  margin-top: 0;
  margin-bottom: ${theme.spacing.lg};
  color: ${theme.colors.text};
  font-size: 1.5rem;
  text-align: center;
`;

const CloseButton = styled.button`
  background: ${theme.colors.background};
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${theme.colors.textSecondary};
  transition: all 0.2s ease;

  &:hover {
    background: ${theme.colors.border};
    color: ${theme.colors.text};
  }
`;

interface CategoryPickerProps {
  onSelect: (type: "message" | "link" | "location" | "date" | "ids") => void;
  onClose: () => void;
}

const CategoryPicker: React.FC<CategoryPickerProps> = ({ onSelect, onClose }) => {
  return (
    <Overlay onClick={onClose}>
      <SheetContainer onClick={(e) => e.stopPropagation()}>
        <Handle />
        <SheetHeader>
          <Title style={{ marginBottom: 0 }}>Create New</Title>
          <CloseButton onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </CloseButton>
        </SheetHeader>
        
        <CategoryList>
          <CategoryItem onClick={() => onSelect("message")}>
            <span className="material-symbols-outlined">sticky_note_2</span>
            Text
          </CategoryItem>
          <CategoryItem onClick={() => onSelect("link")}>
            <span className="material-symbols-outlined">link</span>
            Link
          </CategoryItem>
          <CategoryItem onClick={() => onSelect("location")}>
            <span className="material-symbols-outlined">location_on</span>
            Location
          </CategoryItem>
          <CategoryItem onClick={() => onSelect("date")}>
            <span className="material-symbols-outlined">event</span>
            Date
          </CategoryItem>
          <CategoryItem onClick={() => onSelect("ids")}>
            <span className="material-symbols-outlined">badge</span>
            ID
          </CategoryItem>
        </CategoryList>
      </SheetContainer>
    </Overlay>
  );
};

export default CategoryPicker;

