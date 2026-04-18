import { useState, useEffect } from "react";
import { useAppDispatch } from "@/app/hooks";
import {
  deleteNoteRequested,
  togglePinRequested,
  archiveNoteRequested,
} from "@/features/notes/notesSlice";
import { Note } from "@/types";
import styled from "styled-components";
import { theme } from "@/styles/globals";

const Card = styled.div<{ pinned?: boolean; archived?: boolean }>`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius};
  padding: ${theme.spacing.md};
  box-shadow: ${theme.boxShadow};
  transition: ${theme.transition};
  position: relative;
  opacity: ${(props) => (props.archived ? 0.7 : 1)};
  display: flex;
  flex-direction: column;
  height: 100%;

  ${(props) =>
    props.pinned &&
    `
    border-left: 4px solid ${theme.colors.primary};
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  `}

  &:hover {
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: ${theme.spacing.sm};
`;

const Title = styled.h3`
  margin: 0;
  color: ${theme.colors.text};
  font-size: 1.1rem;
  font-weight: 600;
  flex: 1;
  margin-right: ${theme.spacing.sm};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const CategoryTag = styled.span`
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  padding: 2px 6px;
  border-radius: 4px;
  background-color: ${theme.colors.secondary};
  color: ${theme.colors.primary};
  letter-spacing: 0.02em;
  white-space: nowrap;
`;

const Actions = styled.div`
  display: flex;
  gap: ${theme.spacing.xs};
  opacity: 0;
  transition: opacity 0.2s ease;
  margin-left: ${theme.spacing.xs};

  ${Card}:hover & {
    opacity: 1;
  }

  @media (max-width: 768px) {
    opacity: 1;
  }
`;

const ActionButton = styled.button<{
  variant?: "primary" | "danger" | "secondary";
}>`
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
        case "danger":
          return "rgba(239, 68, 68, 0.1)";
        case "primary":
          return "rgba(99, 102, 241, 0.1)";
        default:
          return "rgba(100, 116, 139, 0.1)";
      }
    }};
    color: ${(props) => {
      switch (props.variant) {
        case "danger":
          return theme.colors.danger;
        case "primary":
          return theme.colors.primary;
        default:
          return theme.colors.text;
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

const Content = styled.div`
  margin-bottom: ${theme.spacing.sm};
`;

const Message = styled.p`
  margin: 0;
  color: ${theme.colors.text};
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const LinkContainer = styled.div`
  margin-bottom: ${theme.spacing.sm};
`;

const Link = styled.a`
  color: ${theme.colors.primary};
  text-decoration: none;
  font-weight: 500;
  word-break: break-all;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;

  &:hover {
    text-decoration: underline;
  }
`;

const Description = styled.p`
  margin: 4px 0 0 0;
  color: ${theme.colors.textSecondary};
  font-size: 0.9rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const LocationContainer = styled.div`
  margin-bottom: ${theme.spacing.sm};
`;

const Coordinates = styled.div`
  font-family: monospace;
  font-size: 0.9rem;
  color: ${theme.colors.textSecondary};
  margin-bottom: 4px;
`;

const Address = styled.p`
  margin: 0;
  color: ${theme.colors.text};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${theme.spacing.xs};
  flex: 1;
`;

const Tag = styled.span`
  background-color: ${theme.colors.secondary};
  color: ${theme.colors.text};
  padding: 2px 6px;
  border-radius: 10px;
  font-size: 0.8rem;
  font-weight: 500;
`;

const Meta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  font-size: 0.8rem;
  color: ${theme.colors.textSecondary};
  margin-top: auto;
  gap: ${theme.spacing.sm};
`;

const DateText = styled.span`
  font-size: 0.7rem;
  white-space: nowrap;
`;

const ConfirmDialog = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.2s ease-out;

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
`;

const ConfirmContent = styled.div`
  background: ${theme.colors.surface};
  padding: ${theme.spacing.xl};
  border-radius: 20px;
  max-width: 360px;
  width: 90%;
  text-align: center;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  animation: scaleUp 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);

  @keyframes scaleUp {
    from { transform: scale(0.9); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
  }

  h3 {
    margin: 16px 0 8px 0;
    color: ${theme.colors.text};
    font-size: 1.4rem;
  }

  p {
    margin: 0 0 24px 0;
    color: ${theme.colors.textSecondary};
    font-size: 0.95rem;
    line-height: 1.5;
  }
`;

const IconWrapper = styled.div`
  width: 60px;
  height: 60px;
  background-color: rgba(239, 68, 68, 0.1);
  color: ${theme.colors.danger};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;

  .material-symbols-outlined {
    font-size: 30px;
  }
`;

const ConfirmButtons = styled.div`
  display: flex;
  gap: ${theme.spacing.sm};
  justify-content: center;
  
  button {
    flex: 1;
    padding: 10px;
    border-radius: 12px;
  }
`;

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note, editMode: boolean) => void;
}

const NoteCard = ({ note, onEdit }: NoteCardProps) => {
  const dispatch = useAppDispatch();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    if (!showMenu) return;
    
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('.note-menu-trigger')) {
        setShowMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showMenu]);

  const handleDelete = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    dispatch(deleteNoteRequested(note._id));
    setShowDeleteConfirm(false);
  };

  const handleTogglePin = () => {
    dispatch(togglePinRequested(note._id));
  };

  const handleToggleArchive = () => {
    dispatch(archiveNoteRequested(note._id));
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    
    // Construct share text based on note type
    let shareText = `📌 ${note.title}\n\n`;
    
    switch (note.type) {
      case 'link':
        shareText += `🔗 Link: ${note.url}\n`;
        break;
      case 'location':
        shareText += `📍 Location: ${note.address}\n`;
        break;
      case 'date':
        shareText += `📅 Date: ${new Date(note.targetDate!).toLocaleDateString()}\n`;
        break;
      case 'ids':
        shareText += `🆔 ID: ${note.referenceId}\n`;
        break;
    }

    if (note.body) {
      shareText += `\n📝 ${note.body}`;
    }

    shareText += `\n\nShared via Knot`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: note.title,
          text: shareText,
          url: note.type === 'link' ? note.url : undefined
        });
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          console.error("Error sharing:", err);
        }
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

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return (
      date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) +
      " " +
      date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    );
  };


  const getCategoryLabel = (type: string) => {
    switch (type) {
      case 'message': return 'Text';
      case 'link': return 'Link';
      case 'location': return 'Location';
      case 'date': return 'Date';
      case 'ids': return 'ID';
      default: return type;
    }
  };

  const renderContent = () => {
    switch (note.type) {
      case "message":
        return <Message>{note.body}</Message>;

      case "link":
        return (
          <LinkContainer>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '18px', color: theme.colors.primary }}>link</span>
              <Link href={note.url} target="_blank" rel="noopener noreferrer">
                {note.url}
              </Link>
            </div>
            {note.body && <Description>{note.body}</Description>}
          </LinkContainer>
        );

      case "location":
        return (
          <LocationContainer>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: theme.colors.primary, marginBottom: '4px' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>location_on</span>
              <Coordinates>
                {note.coordinates.latitude.toFixed(4)}, {note.coordinates.longitude.toFixed(4)}
              </Coordinates>
            </div>
            {note.address && <Address>{note.address}</Address>}
            {note.body && <Description>{note.body}</Description>}
          </LocationContainer>
        );

      case "date":
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: theme.colors.primary, fontWeight: 600 }}>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>event</span>
              <span style={{ fontSize: '0.9rem' }}>
                {note.targetDate && !isNaN(new Date(note.targetDate).getTime()) 
                  ? new Date(note.targetDate).toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' }) 
                  : "No Date Set"}
              </span>
            </div>
            {note.body && <Description>{note.body}</Description>}
          </div>
        );

      case "ids":
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: theme.colors.primary, fontWeight: 700 }}>
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>badge</span>
              <span style={{ fontSize: '1rem', letterSpacing: '0.02em' }}>{note.referenceId}</span>
            </div>
            {note.body && <Description>{note.body}</Description>}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <Card 
        pinned={note.isPinned} 
        archived={note.isArchived}
        onClick={() => onEdit(note, false)}
        style={{ cursor: 'pointer' }}
      >
        <CardHeader>
          <Title title={note.title}>{note.title}</Title>
          <Actions>
            <ActionButton 
              onClick={(e) => { e.stopPropagation(); onEdit(note, true); }} 
              title="Edit note"
            >
              <span className="material-symbols-outlined">edit</span>
            </ActionButton>
            <ActionButton
              onClick={handleShare}
              title="Share note"
            >
              <span className="material-symbols-outlined">share</span>
            </ActionButton>

            <MenuContainer className="note-menu-trigger">
              <ActionButton
                onClick={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
                title="More actions"
              >
                <span className="material-symbols-outlined">more_vert</span>
              </ActionButton>
              <MenuDropdown show={showMenu}>
                <MenuItem
                  onClick={(e) => { e.stopPropagation(); setShowMenu(false); handleTogglePin(); }}
                  variant={note.isPinned ? "primary" : undefined}
                >
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: note.isPinned ? "'FILL' 1" : "'FILL' 0" }}>push_pin</span>
                  {note.isPinned ? "Unpin" : "Pin"}
                </MenuItem>
                <MenuItem
                  onClick={(e) => { e.stopPropagation(); setShowMenu(false); handleToggleArchive(); }}
                >
                  <span className="material-symbols-outlined">{note.isArchived ? "unarchive" : "archive"}</span>
                  {note.isArchived ? "Unarchive" : "Archive"}
                </MenuItem>
                <div style={{ height: '1px', backgroundColor: theme.colors.border, margin: '4px 0' }} />
                <MenuItem
                  onClick={(e) => { e.stopPropagation(); setShowMenu(false); handleDelete(); }}
                  variant="danger"
                >
                  <span className="material-symbols-outlined">delete</span>
                  Delete
                </MenuItem>
              </MenuDropdown>
            </MenuContainer>
          </Actions>
        </CardHeader>

        <Content>{renderContent()}</Content>

        <Meta>
          <Tags>
            <CategoryTag>{getCategoryLabel(note.type)}</CategoryTag>
            {note.tags?.map((tag, index) => (
              <Tag key={index}>{tag}</Tag>
            ))}
          </Tags>
          <DateText>{formatDate(note.createdAt)}</DateText>
        </Meta>
      </Card>

      {showDeleteConfirm && (
        <ConfirmDialog onClick={() => setShowDeleteConfirm(false)}>
          <ConfirmContent onClick={(e) => e.stopPropagation()}>
            <IconWrapper>
              <span className="material-symbols-outlined">delete_forever</span>
            </IconWrapper>
            <h3>Delete Note</h3>
            <p>
              Are you sure you want to delete "{note.title}"? This action cannot
              be undone.
            </p>
            <ConfirmButtons>
              <ActionButton
                onClick={() => setShowDeleteConfirm(false)}
                variant="secondary"
              >
                Cancel
              </ActionButton>
              <ActionButton onClick={confirmDelete} variant="danger">
                Delete
              </ActionButton>
            </ConfirmButtons>
          </ConfirmContent>
        </ConfirmDialog>
      )}
    </>
  );
};

export default NoteCard;
