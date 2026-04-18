import { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  createNoteRequested,
  selectNotesLoading,
  selectNotesError,
  clearError,
} from "@/features/notes/notesSlice";
import { CreateNoteRequest } from "@/types";
import { Button, Input, FormGroup } from "@/styles/components";
import { Modal, ModalContent } from "@/styles/layout";
import styled from "styled-components";
import { theme } from "@/styles/globals";

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.md};
`;

const CategoryBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  background-color: ${theme.colors.secondary};
  color: ${theme.colors.text};
  padding: 4px 10px;
  border-radius: 12px;
  font-weight: 500;
  font-size: 0.85rem;
  
  .material-symbols-outlined {
    font-size: 16px;
  }
`;


const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: ${theme.colors.textSecondary};
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;

  &:hover {
    background-color: ${theme.colors.border};
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.md};
  flex: 1;
`;



const TagsInput = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.xs};
  min-height: 32px;
`;

const Tag = styled.span`
  background-color: ${theme.colors.primary};
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 4px;
`;

const TagRemove = styled.button`
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  padding: 0;
  margin-left: 2px;
  display: inline-flex;
  align-items: center;

  .material-symbols-outlined {
    font-size: 14px;
  }
`;

const TagInput = styled.input`
  border: none;
  outline: none;
  flex: 1;
  min-width: 100px;
  background: transparent;
  color: ${theme.colors.text};

  &::placeholder {
    color: ${theme.colors.textSecondary};
    opacity: 0.5;
  }
`;

const TitleInput = styled.input`
  border: none;
  outline: none;
  background: transparent;
  font-size: 1.8rem;
  font-weight: 700;
  color: ${theme.colors.text};
  width: 100%;
  
  &::placeholder {
    color: ${theme.colors.textSecondary};
    opacity: 0.5;
  }
`;

const SpecialInput = styled.input`
  border: none;
  outline: none;
  background: transparent;
  font-size: 1.1rem;
  font-weight: 500;
  color: ${theme.colors.text};
  width: 100%;
  
  &::placeholder {
    color: ${theme.colors.textSecondary};
    opacity: 0.5;
  }
`;

const ContentArea = styled.textarea`
  border: none;
  outline: none;
  background: transparent;
  font-size: 1.1rem;
  color: ${theme.colors.text};
  width: 100%;
  min-height: 200px;
  resize: none;
  line-height: 1.6;
  font-family: inherit;
  margin-bottom: ${theme.spacing.md};
  
  &::placeholder {
    color: ${theme.colors.textSecondary};
    opacity: 0.5;
  }
`;

interface CreateNoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultType?: "message" | "link" | "location" | "date" | "ids";
}

const CreateNoteModal = ({ isOpen, onClose, defaultType = "message" }: CreateNoteModalProps) => {
  const dispatch = useAppDispatch();
  const loading = useAppSelector(selectNotesLoading);
  const error = useAppSelector(selectNotesError);

  const [formData, setFormData] = useState<CreateNoteRequest>({
    type: defaultType,
    title: "",
    tags: [],
    body: "",
  });

  const [tagInput, setTagInput] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData({
        type: defaultType,
        title: "",
        tags: [],
        body: "",
      });
      setTagInput("");
      setIsSubmitting(false);
    }
  }, [isOpen, defaultType]);

  useEffect(() => {
    if (isSubmitting && !loading && !error) {
      onClose();
      setIsSubmitting(false);
    } else if (isSubmitting && !loading && error) {
      setIsSubmitting(false);
    }
  }, [loading, error, isSubmitting, onClose]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) dispatch(clearError());
  };

  const handleTagInput = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const tag = tagInput.trim().toLowerCase();
      if (tag && !formData.tags?.includes(tag)) {
        setFormData((prev) => ({
          ...prev,
          tags: [...(prev.tags || []), tag],
        }));
      }
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags?.filter((tag) => tag !== tagToRemove) || [],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      return;
    }

    // Validate required fields by type
    if (formData.type === "link" && !formData.url?.trim()) {
      return;
    }

    if (formData.type === "date" && !formData.targetDate) {
      return;
    }

    if (formData.type === "ids" && !formData.referenceId?.trim()) {
      return;
    }

    setIsSubmitting(true);
    dispatch(createNoteRequested(formData));
  };

  if (!isOpen) return null;

  return (
    <Modal>
      <ModalContent>
        <ModalHeader>
          <CategoryBadge>
            {formData.type === 'message' && <><span className="material-symbols-outlined">sticky_note_2</span> Text</>}
            {formData.type === 'link' && <><span className="material-symbols-outlined">link</span> Link</>}
            {formData.type === 'location' && <><span className="material-symbols-outlined">location_on</span> Location</>}
            {formData.type === 'date' && <><span className="material-symbols-outlined">event</span> Date</>}
            {formData.type === 'ids' && <><span className="material-symbols-outlined">badge</span> ID</>}
          </CategoryBadge>
          <CloseButton onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </CloseButton>
        </ModalHeader>

        <Form onSubmit={handleSubmit}>
          <TitleInput
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            required
            placeholder="Note Title"
          />

          <TagsInput>
            {formData.tags?.map((tag, index) => (
              <Tag key={index}>
                {tag}
                <TagRemove type="button" onClick={() => removeTag(tag)}>
                  <span className="material-symbols-outlined">close</span>
                </TagRemove>
              </Tag>
            ))}
            <TagInput
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagInput}
              placeholder="Add tags (press Enter or comma)"
            />
          </TagsInput>

          {formData.type === "link" && (
            <SpecialInput
              type="url"
              id="url"
              name="url"
              value={formData.url || ""}
              onChange={handleInputChange}
              required
              placeholder="https://example.com"
            />
          )}

          {formData.type === "location" && (
            <SpecialInput
              type="text"
              id="address"
              name="address"
              value={formData.address || ""}
              onChange={handleInputChange}
              placeholder="https://maps.google.com/..."
            />
          )}

          {formData.type === "date" && (
            <SpecialInput
              type="date"
              id="targetDate"
              name="targetDate"
              value={formData.targetDate || ""}
              onChange={handleInputChange}
              required
            />
          )}

          {formData.type === "ids" && (
            <SpecialInput
              type="text"
              id="referenceId"
              name="referenceId"
              value={formData.referenceId || ""}
              onChange={handleInputChange}
              required
              placeholder="Enter ID"
            />
          )}

          {/* Common Body field for all note types */}
          <ContentArea
            id="body"
            name="body"
            value={formData.body || ""}
            onChange={handleInputChange}
            placeholder="Write your note..."
          />


          <div
            style={{
              display: "flex",
              gap: theme.spacing.md,
              justifyContent: "flex-end",
              marginTop: 'auto',
              paddingTop: theme.spacing.md,
            }}
          >

            <Button type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create"}
            </Button>
          </div>
        </Form>

        {error && (
          <div
            style={{
              marginTop: theme.spacing.md,
              color: theme.colors.error,
              fontSize: "0.9rem",
            }}
          >
            {error}
          </div>
        )}
      </ModalContent>
    </Modal>
  );
};

export default CreateNoteModal;
