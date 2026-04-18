import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { theme } from '@/styles/globals';
import { Button } from '@/styles/components';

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

const FormGroup = styled.div`
  margin-bottom: ${theme.spacing.lg};
`;

const Label = styled.label`
  display: block;
  font-size: 0.9rem;
  font-weight: 500;
  color: ${theme.colors.text};
  margin-bottom: 8px;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px solid ${theme.colors.border};
  font-size: 1rem;
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }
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

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement password change logic
    alert('Password change functionality will be implemented in the next step.');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <Overlay onClick={onClose}>
      <SheetContainer onClick={(e) => e.stopPropagation()}>
        <Handle />
        <SheetHeader>
          <h2 style={{ margin: 0, fontSize: '1.5rem' }}>Change Password</h2>
          <CloseButton onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </CloseButton>
        </SheetHeader>

        <form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Current Password</Label>
            <Input 
              type="password" 
              required 
              value={formData.currentPassword}
              onChange={e => setFormData({...formData, currentPassword: e.target.value})}
              placeholder="Enter current password"
            />
          </FormGroup>

          <FormGroup>
            <Label>New Password</Label>
            <Input 
              type="password" 
              required 
              value={formData.newPassword}
              onChange={e => setFormData({...formData, newPassword: e.target.value})}
              placeholder="Min. 8 characters"
            />
          </FormGroup>

          <FormGroup>
            <Label>Confirm New Password</Label>
            <Input 
              type="password" 
              required 
              value={formData.confirmPassword}
              onChange={e => setFormData({...formData, confirmPassword: e.target.value})}
              placeholder="Repeat new password"
            />
          </FormGroup>

          <Button type="submit" style={{ width: '100%', padding: '14px', marginTop: theme.spacing.md }}>
            Update Password
          </Button>
        </form>
      </SheetContainer>
    </Overlay>
  );
};

export default ChangePasswordModal;
