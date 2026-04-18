import React from 'react';
import styled, { keyframes } from 'styled-components';
import { theme } from '@/styles/globals';
import { useAppSelector } from '@/app/hooks';
import { selectUser } from '@/features/auth/authSlice';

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

const Avatar = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.secondary});
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  font-weight: 700;
  margin: 0 auto ${theme.spacing.lg} auto;
`;

const InfoGroup = styled.div`
  margin-bottom: ${theme.spacing.lg};
`;

const Label = styled.div`
  font-size: 0.8rem;
  color: ${theme.colors.textSecondary};
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const Value = styled.div`
  font-size: 1.1rem;
  font-weight: 500;
  color: ${theme.colors.text};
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

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose }) => {
  const user = useAppSelector(selectUser);

  if (!isOpen) return null;

  return (
    <Overlay onClick={onClose}>
      <SheetContainer onClick={(e) => e.stopPropagation()}>
        <Handle />
        <SheetHeader>
          <h2 style={{ margin: 0, fontSize: '1.5rem' }}>Profile</h2>
          <CloseButton onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </CloseButton>
        </SheetHeader>

        <Avatar>
          {user?.firstName?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}
        </Avatar>

        <div style={{ textAlign: 'center', marginBottom: theme.spacing.xl }}>
          <h3 style={{ margin: '0 0 4px 0', fontSize: '1.3rem' }}>
            {user?.firstName} {user?.lastName}
          </h3>
          <p style={{ margin: 0, color: theme.colors.textSecondary }}>{user?.email}</p>
        </div>

        <InfoGroup>
          <Label>Account Type</Label>
          <Value>Standard User</Value>
        </InfoGroup>

        <InfoGroup>
          <Label>Member Since</Label>
          <Value>{new Date(user?.createdAt || Date.now()).toLocaleDateString(undefined, { year: 'numeric', month: 'long' })}</Value>
        </InfoGroup>

        <button 
          style={{ 
            width: '100%', 
            padding: '14px', 
            borderRadius: '12px', 
            border: `1px solid ${theme.colors.border}`,
            background: 'none',
            fontWeight: 600,
            cursor: 'pointer',
            marginTop: theme.spacing.lg
          }}
          onClick={onClose}
        >
          Close
        </button>
      </SheetContainer>
    </Overlay>
  );
};

export default ProfileModal;
