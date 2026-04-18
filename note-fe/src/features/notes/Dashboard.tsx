import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  fetchNotesRequested,
  selectNotes,
  selectNotesLoading,
  selectNotesError,
  selectNotesPagination,
} from "@/features/notes/notesSlice";
import { selectUser, logout } from "@/features/auth/authSlice";
import { PageContainer, MainContent, Header } from "@/styles/layout";
import { Container, Button } from "@/styles/components";
import { Note } from "@/types";
import CreateNoteModal from "./CreateNoteModal";
import CategoryPicker from '@/features/notes/CategoryPicker';
import EditNoteModal from "./EditNoteModal";
import NoteCard from "./NoteCard";
import SearchModal from "./SearchModal";
import ProfileModal from "./ProfileModal";
import ChangePasswordModal from "./ChangePasswordModal";
import styled from "styled-components";
import { theme } from "@/styles/globals";

const DashboardMain = styled(MainContent)`
  padding-left: 0;
  padding-right: 0;
  padding-top: ${theme.spacing.sm};
`;

const DashboardHeader = styled(Header)`
  padding-left: 0;
  padding-right: 0;
  background-color: white;
  border-bottom: 1px solid ${theme.colors.border};
  box-shadow: none;
`;

const HeaderContainer = styled(Container)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.md};
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const HeaderAction = styled.button<{ variant?: 'danger' }>`
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${theme.colors.textSecondary};
  transition: all 0.2s ease;
  padding: 8px;
  border-radius: 10px;

  &:hover {
    background-color: ${theme.colors.background};
    color: ${props => props.variant === 'danger' ? theme.colors.danger : theme.colors.primary};
  }

  .material-symbols-outlined {
    font-size: 24px;
  }
`;

const DropdownContainer = styled.div`
  position: relative;
`;

const DropdownMenu = styled.div<{ show: boolean }>`
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 8px;
  background-color: white;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
  border: 1px solid ${theme.colors.border};
  min-width: 180px;
  display: ${props => props.show ? 'block' : 'none'};
  z-index: 1000;
  overflow: hidden;
  animation: slideDown 0.2s ease-out;

  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const DropdownItem = styled.button<{ variant?: 'danger' }>`
  width: 100%;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  background: none;
  border: none;
  cursor: pointer;
  color: ${props => props.variant === 'danger' ? theme.colors.danger : theme.colors.text};
  font-size: 0.9rem;
  font-weight: 500;
  transition: background 0.2s ease;
  text-align: left;

  &:hover {
    background-color: ${theme.colors.background};
  }

  .material-symbols-outlined {
    font-size: 20px;
    opacity: 0.8;
  }
`;




const NotesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${theme.spacing.md};
  align-items: start;
  margin-top: ${theme.spacing.lg};

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: ${theme.spacing.xl} 0;
  color: ${theme.colors.textSecondary};
  margin: ${theme.spacing.xl} 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  .material-symbols-outlined {
    font-size: 48px;
    margin-bottom: ${theme.spacing.md};
    color: ${theme.colors.border};
  }

  h3 {
    color: ${theme.colors.text};
    margin-bottom: ${theme.spacing.xs};
    font-size: 1.2rem;
  }

  p {
    max-width: 300px;
    margin: 0 auto ${theme.spacing.md};
    line-height: 1.5;
    font-size: 0.95rem;
  }
`;


const TabsContainer = styled.div`
  display: flex;
  gap: 6px;
  margin-bottom: ${theme.spacing.xl};
  overflow-x: auto;
  padding: 6px;
  background-color: #f1f5f9;
  border-radius: 20px;
  width: fit-content;
  max-width: 100%;
  box-shadow: inset 0 2px 4px rgba(0,0,0,0.02);
  
  &::-webkit-scrollbar {
    display: none;
  }
  -ms-overflow-style: none;
  scrollbar-width: none;

  @media (max-width: 768px) {
    width: 100%;
    border-radius: 12px;
  }
`;

const Tab = styled.button<{ active?: boolean }>`
  background: ${(props) => (props.active ? theme.colors.surface : "transparent")};
  border: none;
  padding: 10px 22px;
  font-weight: 600;
  font-size: 0.95rem;
  color: ${(props) => (props.active ? theme.colors.primary : theme.colors.textSecondary)};
  border-radius: 14px;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: ${(props) => (props.active ? "0 4px 12px rgba(99, 102, 241, 0.12)" : "none")};

  &:hover {
    color: ${theme.colors.primary};
    background: ${(props) => (props.active ? theme.colors.surface : "rgba(255, 255, 255, 0.5)")};
    transform: ${(props) => (props.active ? "none" : "translateY(-1px)")};
  }

  &:active {
    transform: translateY(0);
  }

  .material-symbols-outlined {
    font-size: 20px;
    font-variation-settings: 'FILL' ${props => props.active ? 1 : 0};
  }
`;

const Dashboard = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectUser);
  const notes = useAppSelector(selectNotes);
  const loading = useAppSelector(selectNotesLoading);
  const error = useAppSelector(selectNotesError);
  const pagination = useAppSelector(selectNotesPagination);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [initialEditMode, setInitialEditMode] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showPinnedModal, setShowPinnedModal] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("all");
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'message' | 'link' | 'location' | 'date' | 'ids'>('message');

  const [showMenu, setShowMenu] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [showArchivedModal, setShowArchivedModal] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (showMenu && !target.closest('.dropdown-trigger')) {
        setShowMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showMenu]);

  const getCategoryName = (type: string) => {
    switch (type) {
      case 'message': return 'Text';
      case 'link': return 'Link';
      case 'location': return 'Location';
      case 'date': return 'Date';
      case 'ids': return 'ID';
      default: return type;
    }
  };

  useEffect(() => {
    dispatch(fetchNotesRequested(activeTab === "all" ? { isArchived: false } : { type: activeTab, isArchived: false }));
  }, [dispatch, activeTab]);

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleCreateNote = () => {
    setShowCategoryPicker(true);
  };

  const openCreateWithCategory = (type: 'message' | 'link' | 'location' | 'date' | 'ids') => {
    setSelectedCategory(type);
    setShowCategoryPicker(false);
    setShowCreateModal(true);
  };

  const handleEditNote = (note: Note, editMode: boolean = false) => {
    setEditingNote(note);
    setInitialEditMode(editMode);
    setShowEditModal(true);
  };

  const handleCloseModals = () => {
    setShowCreateModal(false);
    setShowEditModal(false);
    setEditingNote(null);
  };

  return (
    <PageContainer>
      <DashboardHeader>
        <HeaderContainer>
          <LogoContainer>
            <span className="material-symbols-outlined" style={{ fontSize: '28px', color: theme.colors.primary }}>hub</span>
            <h1 style={{ margin: 0, fontSize: '1.5rem', color: theme.colors.primary, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: '40px' }}>Knot</h1>
          </LogoContainer>
          <UserInfo>
            <HeaderAction onClick={handleCreateNote} title="Create New Note">
              <span className="material-symbols-outlined">add</span>
            </HeaderAction>
            <HeaderAction onClick={() => setShowSearchModal(true)} title="Search">
              <span className="material-symbols-outlined">search</span>
            </HeaderAction>
            <HeaderAction onClick={() => setShowPinnedModal(true)} title="Pinned Notes">
              <span className="material-symbols-outlined">push_pin</span>
            </HeaderAction>
            
            <DropdownContainer className="dropdown-trigger">
              <HeaderAction onClick={() => setShowMenu(!showMenu)} title="Account Settings">
                <span className="material-symbols-outlined">more_vert</span>
              </HeaderAction>
              <DropdownMenu show={showMenu}>
                <DropdownItem onClick={() => { setShowMenu(false); setShowProfile(true); }}>
                  <span className="material-symbols-outlined">person</span>
                  Profile
                </DropdownItem>
                <DropdownItem onClick={() => { setShowMenu(false); setShowChangePassword(true); }}>
                  <span className="material-symbols-outlined">lock</span>
                  Change Password
                </DropdownItem>
                <DropdownItem onClick={() => { setShowMenu(false); setShowArchivedModal(true); }}>
                  <span className="material-symbols-outlined">archive</span>
                  Archived Notes
                </DropdownItem>
                <div style={{ height: '1px', backgroundColor: theme.colors.border, margin: '4px 0' }} />
                <DropdownItem onClick={handleLogout} variant="danger">
                  <span className="material-symbols-outlined">logout</span>
                  Logout
                </DropdownItem>
              </DropdownMenu>
            </DropdownContainer>
          </UserInfo>
        </HeaderContainer>
      </DashboardHeader>

      <DashboardMain>
        <Container>
          <TabsContainer>
            <Tab active={activeTab === "all"} onClick={() => setActiveTab("all")}>
              All
            </Tab>
            <Tab active={activeTab === "message"} onClick={() => setActiveTab("message")}>
              <span className="material-symbols-outlined">sticky_note_2</span> Text
            </Tab>
            <Tab active={activeTab === "link"} onClick={() => setActiveTab("link")}>
              <span className="material-symbols-outlined">link</span> Link
            </Tab>
            <Tab active={activeTab === "location"} onClick={() => setActiveTab("location")}>
              <span className="material-symbols-outlined">location_on</span> Location
            </Tab>
            <Tab active={activeTab === "date"} onClick={() => setActiveTab("date")}>
              <span className="material-symbols-outlined">event</span> Date
            </Tab>
            <Tab active={activeTab === "ids"} onClick={() => setActiveTab("ids")}>
              <span className="material-symbols-outlined">badge</span> IDs
            </Tab>
          </TabsContainer>

          {error && (
            <div style={{ 
              padding: theme.spacing.md, 
              backgroundColor: 'rgba(239, 68, 68, 0.1)', 
              color: theme.colors.danger, 
              borderRadius: '12px',
              marginBottom: theme.spacing.lg,
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <span className="material-symbols-outlined">error</span>
              <span>{error}</span>
            </div>
          )}

          {loading && (
            <div style={{ textAlign: "center", padding: theme.spacing.xl }}>
              Loading notes...
            </div>
          )}

          {!loading && notes.length === 0 && (
            <EmptyState>
              <span className="material-symbols-outlined">note_stack</span>
              <h3>
                {activeTab === 'all' ? 'No notes yet' : `No ${getCategoryName(activeTab)}s found`}
              </h3>
              <p>
                {activeTab === 'all' 
                  ? 'Start capturing your thoughts and important information.' 
                  : `You haven't created any ${getCategoryName(activeTab)} notes yet.`}
              </p>
            </EmptyState>
          )}

          {!loading && notes.length > 0 && (
            <NotesGrid>
              {notes.map((note) => (
                <NoteCard key={note._id} note={note} onEdit={handleEditNote} />
              ))}
            </NotesGrid>
          )}

          {pagination.pages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: theme.spacing.md, marginTop: theme.spacing.xl, paddingBottom: theme.spacing.xl }}>
              <Button 
                onClick={() => dispatch(fetchNotesRequested(activeTab === "all" ? { page: pagination.current - 1 } : { type: activeTab, page: pagination.current - 1 }))}
                disabled={pagination.current <= 1}
                style={{ padding: '8px 16px', fontSize: '0.9rem' }}
              >
                Previous
              </Button>
              <span style={{ fontSize: '0.9rem', fontWeight: 500, color: theme.colors.textSecondary }}>
                Page {pagination.current} of {pagination.pages}
              </span>
              <Button 
                onClick={() => dispatch(fetchNotesRequested(activeTab === "all" ? { page: pagination.current + 1 } : { type: activeTab, page: pagination.current + 1 }))}
                disabled={pagination.current >= pagination.pages}
                style={{ padding: '8px 16px', fontSize: '0.9rem' }}
              >
                Next
              </Button>
            </div>
          )}
        </Container>
      </DashboardMain>

      {showCategoryPicker && (
        <CategoryPicker
          onSelect={openCreateWithCategory}
          onClose={() => setShowCategoryPicker(false)}
        />
      )}

      <CreateNoteModal
        isOpen={showCreateModal}
        onClose={handleCloseModals}
        defaultType={selectedCategory}
      />
      <EditNoteModal
        isOpen={showEditModal}
        onClose={handleCloseModals}
        note={editingNote}
        initialIsEditing={initialEditMode}
      />
      {showSearchModal && (
        <SearchModal
          onClose={() => setShowSearchModal(false)}
          onSelectNote={handleEditNote}
        />
      )}
      {showPinnedModal && (
        <SearchModal
          baseFilters={{ isPinned: true }}
          placeholder="Search your pinned notes..."
          onClose={() => setShowPinnedModal(false)}
          onSelectNote={handleEditNote}
        />
      )}
      <ChangePasswordModal
        isOpen={showChangePassword}
        onClose={() => setShowChangePassword(false)}
      />

      <ProfileModal
        isOpen={showProfile}
        onClose={() => setShowProfile(false)}
      />

      {showArchivedModal && (
        <SearchModal
          baseFilters={{ isArchived: true }}
          placeholder="Search your archived notes..."
          onClose={() => setShowArchivedModal(false)}
          onSelectNote={handleEditNote}
        />
      )}
    </PageContainer>
  );
};

export default Dashboard;
