import styled from "styled-components";
import { theme } from "./globals";
import { flexCenter } from "./mixins";

export const PageContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

export const MainContent = styled.main`
  flex: 1;
  padding: ${theme.spacing.sm};
`;

export const Header = styled.header`
  background-color: ${theme.colors.secondary};
  color: ${theme.colors.text};
  padding: ${theme.spacing.md};
  box-shadow: ${theme.boxShadow};

  display: flex;
  justify-content: space-between;
  align-items: center;

  h1 {
    font-size: 1.5rem;
    margin: 0;
  }
`;

export const Sidebar = styled.aside`
  width: 250px;
  background-color: ${theme.colors.surface};
  padding: ${theme.spacing.md};
  border-right: 1px solid ${theme.colors.border};

  @media (max-width: 768px) {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid ${theme.colors.border};
  }
`;

export const Toast = styled.div<{ type?: "success" | "error" | "info" }>`
  position: fixed;
  bottom: ${theme.spacing.md};
  right: ${theme.spacing.md};
  padding: ${theme.spacing.md};
  border-radius: ${theme.borderRadius};
  background-color: ${(props) => {
    switch (props.type) {
      case "error":
        return theme.colors.error;
      case "success":
        return theme.colors.success;
      default:
        return theme.colors.primary;
    }
  }};
  color: white;
  box-shadow: ${theme.boxShadow};
  max-width: 400px;
  animation: slideIn 0.3s ease-out;

  @keyframes slideIn {
    from {
      transform: translateX(400px);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
`;

export const Modal = styled.div`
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
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

export const ModalContent = styled.div`
  background-color: ${theme.colors.surface};
  border-radius: 24px 24px 0 0;
  padding: ${theme.spacing.lg};
  max-width: 600px;
  width: 100%;
  height: 90vh;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.15);
  animation: slideUp 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.1);

  @media (max-width: 576px) {
    padding: ${theme.spacing.md};
  }

  @keyframes slideUp {
    from {
      transform: translateY(100%);
    }
    to {
      transform: translateY(0);
    }
  }
`;
