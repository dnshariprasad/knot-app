import { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  updateNoteRequested,
  deleteNoteRequested,
  togglePinRequested,
  archiveNoteRequested,
  selectNotesLoading,
  selectNotesError,
  clearError,
} from "@/features/notes/notesSlice";
import { UpdateNoteRequest, Note } from "@/types";
import { Button, Input, FormGroup } from "@/styles/components";
import { Modal, ModalContent } from "@/styles/layout";
import styled from "styled-components";
import { theme } from "@/styles/globals";

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.lg};
  padding-bottom: ${theme.spacing.md};
  border-bottom: 1px solid ${theme.colors.border};
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};
`;

const ActionButton = styled.button<{ variant?: "primary" | "danger" | "secondary" }>`
  background: none;
  border: none;
  padding: 4px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  width: 36px;
  height: 36px;
  color: ${theme.colors.textSecondary};

  &:hover {
    background-color: ${(props) => {
      switch (props.variant) {
        case "danger": return "rgba(239, 68, 68, 0.1)";
        case "primary": return "rgba(99, 102, 241, 0.1)";
        default: return "rgba(100, 116, 139, 0.1)";
      }
    }};
    color: ${(props) => {
      switch (props.variant) {
        case "danger": return theme.colors.danger;
        case "primary": return theme.colors.primary;
        default: return theme.colors.text;
      }
    }};
  }
`;

const MenuContainer = styled.div`
  position: relative;
`;

const MenuDropdown = styled.div<{ show: boolean }>`
  position: absolute;
  top: 100%;
  right: 0;
  background-color: ${theme.colors.surface};
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.12);
  display: ${props => props.show ? 'block' : 'none'};
  z-index: 20;
  min-width: 160px;
  padding: 4px;
  border: 1px solid ${theme.colors.border};
  margin-top: 8px;
  animation: fadeIn 0.2s ease-out;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const MenuItem = styled.button<{ variant?: 'danger' | 'primary' }>`
  width: 100%;
  padding: 10px 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  background: none;
  border: none;
  cursor: pointer;
  color: ${props => {
    if (props.variant === 'danger') return theme.colors.danger;
    if (props.variant === 'primary') return theme.colors.primary;
    return theme.colors.text;
  }};
  font-size: 0.9rem;
  font-weight: 500;
  border-radius: 8px;
  transition: all 0.2s ease;
  text-align: left;

  &:hover {
    background-color: ${theme.colors.background};
  }

  .material-symbols-outlined {
    font-size: 20px;
  }
`;

const CategoryBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  color: ${theme.colors.text};
  background-color: ${theme.colors.secondary};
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

interface EditNoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  note: Note | null;
  initialIsEditing?: boolean;
}

const EditNoteModal = ({ isOpen, onClose, note, initialIsEditing = false }: EditNoteModalProps) => {
  const dispatch = useAppDispatch();
  const loading = useAppSelector(selectNotesLoading);
  const error = useAppSelector(selectNotesError);

  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState<UpdateNoteRequest>({
    title: "",
    tags: [],
  });

  const [tagInput, setTagInput] = useState("");

  useEffect(() => {
    if (note && isOpen) {
      setFormData({
        title: note.title,
        tags: note.tags || [],
        body: note.body || "",
        ...(note.type === "link" && {
          url: note.url,
        }),
        ...(note.type === "location" && {
          coordinates: note.coordinates,
          address: note.address,
        }),
        ...(note.type === "date" && {
          targetDate: note.targetDate ? new Date(note.targetDate).toISOString().split('T')[0] : "",
        }),
        ...(note.type === "ids" && {
          referenceId: note.referenceId,
        }),
      });
      setTagInput("");
      setIsEditing(initialIsEditing);
    }
  }, [note, isOpen, initialIsEditing]);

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

    if (!note || !formData.title.trim()) {
      return;
    }

    if (note.type === "link" && !formData.url?.trim()) {
      return;
    }

    if (note.type === "ids" && !formData.referenceId?.trim()) {
      return;
    }

    try {
      await dispatch(updateNoteRequested({ id: note._id, data: formData }));
      onClose();
    } catch (err) {
      // Error is handled by Redux
    }
  };

  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    if (!showMenu) return;
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.modal-menu-trigger')) setShowMenu(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showMenu]);

  const handleTogglePin = () => {
    dispatch(togglePinRequested(note!._id));
    setShowMenu(false);
  };

  const handleToggleArchive = () => {
    dispatch(archiveNoteRequested(note!._id));
    setShowMenu(false);
    onClose();
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${note!.title}"?`)) {
      dispatch(deleteNoteRequested(note!._id));
      setShowMenu(false);
      onClose();
    }
  };

  const handleShare = async () => {
    if (!note) return;
    let shareText = `📌 ${note.title}\n\n`;
    switch (note.type) {
      case 'link': shareText += `🔗 Link: ${note.url}\n`; break;
      case 'location': shareText += `📍 Location: ${note.address}\n`; break;
      case 'date': shareText += `📅 Date: ${new Date(note.targetDate!).toLocaleDateString()}\n`; break;
      case 'ids': shareText += `🆔 ID: ${note.referenceId}\n`; break;
    }
    if (note.body) shareText += `\n📝 ${note.body}`;
    shareText += `\n\nShared via Knot`;

    if (navigator.share) {
      try {
        await navigator.share({ title: note.title, text: shareText, url: note.type === 'link' ? note.url : undefined });
      } catch (err) {
        if ((err as Error).name !== 'AbortError') console.error("Error sharing:", err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareText);
        alert("Note content copied to clipboard!");
      } catch (err) {
        console.error("Clipboard error:", err);
      }
    }
  };

  if (!isOpen || !note) return null;

  return (
    <Modal>
      <ModalContent>
        <ModalHeader>
          <CategoryBadge>
            {note.type === 'message' && <><span className="material-symbols-outlined">sticky_note_2</span> Text</>}
            {note.type === 'link' && <><span className="material-symbols-outlined">link</span> Link</>}
            {note.type === 'location' && <><span className="material-symbols-outlined">location_on</span> Location</>}
            {note.type === 'date' && <><span className="material-symbols-outlined">event</span> Date</>}
            {note.type === 'ids' && <><span className="material-symbols-outlined">badge</span> ID</>}
          </CategoryBadge>
          <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing.sm }}>
            {!isEditing && (
              <Actions>
                <ActionButton onClick={() => setIsEditing(true)} title="Edit note">
                  <span className="material-symbols-outlined">edit</span>
                </ActionButton>
                <ActionButton onClick={handleShare} title="Share note">
                  <span className="material-symbols-outlined">share</span>
                </ActionButton>
                
                <MenuContainer className="modal-menu-trigger">
                  <ActionButton onClick={() => setShowMenu(!showMenu)} title="More actions">
                    <span className="material-symbols-outlined">more_vert</span>
                  </ActionButton>
                  <MenuDropdown show={showMenu}>
                    <MenuItem onClick={handleTogglePin} variant={note.isPinned ? "primary" : undefined}>
                      <span className="material-symbols-outlined" style={{ fontVariationSettings: note.isPinned ? "'FILL' 1" : "'FILL' 0" }}>push_pin</span>
                      {note.isPinned ? "Unpin" : "Pin"}
                    </MenuItem>
                    <MenuItem onClick={handleToggleArchive}>
                      <span className="material-symbols-outlined">{note.isArchived ? "unarchive" : "archive"}</span>
                      {note.isArchived ? "Unarchive" : "Archive"}
                    </MenuItem>
                    <div style={{ height: '1px', backgroundColor: theme.colors.border, margin: '4px 0' }} />
                    <MenuItem onClick={handleDelete} variant="danger">
                      <span className="material-symbols-outlined">delete</span>
                      Delete
                    </MenuItem>
                  </MenuDropdown>
                </MenuContainer>
              </Actions>
            )}
            <CloseButton onClick={onClose}>
              <span className="material-symbols-outlined">close</span>
            </CloseButton>
          </div>
        </ModalHeader>

        <Form onSubmit={handleSubmit}>
          <TitleInput
            type="text"
            id="title"
            name="title"
            value={formData.title || ""}
            onChange={handleInputChange}
            required
            placeholder="Note Title"
            readOnly={!isEditing}
            style={{ cursor: isEditing ? 'text' : 'default' }}
          />

          <TagsInput>
            {formData.tags?.map((tag, index) => (
              <Tag key={index}>
                {tag}
                {isEditing && (
                  <TagRemove type="button" onClick={() => removeTag(tag)}>
                    <span className="material-symbols-outlined">close</span>
                  </TagRemove>
                )}
              </Tag>
            ))}
            {isEditing && (
              <TagInput
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagInput}
                placeholder="Add tags..."
              />
            )}
          </TagsInput>

          {note.type === "link" && (
            <SpecialInput
              type="url"
              id="url"
              name="url"
              value={formData.url || ""}
              onChange={handleInputChange}
              required
              placeholder="https://example.com"
              readOnly={!isEditing}
              style={{ cursor: isEditing ? 'text' : 'default' }}
            />
          )}

          {note.type === "location" && (
            <SpecialInput
              type="text"
              id="address"
              name="address"
              value={formData.address || ""}
              onChange={handleInputChange}
              placeholder="Address or Location"
              readOnly={!isEditing}
              style={{ cursor: isEditing ? 'text' : 'default' }}
            />
          )}

          {note.type === "date" && (
            <SpecialInput
              type="date"
              id="targetDate"
              name="targetDate"
              value={formData.targetDate || ""}
              onChange={handleInputChange}
              required
              readOnly={!isEditing}
              style={{ cursor: isEditing ? 'text' : 'default' }}
            />
          )}

          {note.type === "ids" && (
            <SpecialInput
              type="text"
              id="referenceId"
              name="referenceId"
              value={formData.referenceId || ""}
              onChange={handleInputChange}
              required
              placeholder="Enter ID"
              readOnly={!isEditing}
              style={{ cursor: isEditing ? 'text' : 'default' }}
            />
          )}

          {/* Common Body field for all note types */}
          <ContentArea
            id="body"
            name="body"
            value={formData.body || ""}
            onChange={handleInputChange}
            placeholder="Write your note..."
            readOnly={!isEditing}
            style={{ cursor: isEditing ? 'text' : 'default' }}
          />

          {isEditing && (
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
                {loading ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          )}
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

export default EditNoteModal;
