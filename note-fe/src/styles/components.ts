import styled from "styled-components";
import { theme } from "./globals";

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${theme.spacing.md};

  @media (max-width: 576px) {
    padding: 0 ${theme.spacing.sm};
  }
`;

export const Button = styled.button<{
  variant?: "primary" | "secondary" | "danger";
}>`
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  border-radius: ${theme.borderRadius};
  border: none;
  cursor: pointer;
  font-weight: 600;
  transition: ${theme.transition};
  background-color: ${(props) => {
    switch (props.variant) {
      case "secondary":
        return theme.colors.secondary;
      case "danger":
        return theme.colors.danger;
      default:
        return theme.colors.primary;
    }
  }};
  color: ${(props) => {
    switch (props.variant) {
      case "secondary":
        return theme.colors.text;
      default:
        return "white";
    }
  }};

  &:hover {
    opacity: 0.9;
    transform: translateY(-2px);
    box-shadow: ${theme.boxShadow};
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const Input = styled.input`
  width: 100%;
  padding: ${theme.spacing.sm};
  border: 1px solid ${theme.colors.border};
  border-radius: ${theme.borderRadius};
  font-size: 1rem;
  transition: ${theme.transition};
  background-color: ${theme.colors.surface};

  &:focus {
    outline: none;
    border-color: ${theme.colors.primary};
    box-shadow: 0 0 0 3px rgba(220, 155, 155, 0.15);
  }
`;

export const Card = styled.div`
  background-color: ${theme.colors.surface};
  border-radius: ${theme.borderRadius};
  padding: ${theme.spacing.md};
  box-shadow: ${theme.boxShadow};
  transition: ${theme.transition};

  @media (max-width: 576px) {
    padding: ${theme.spacing.sm};
  }

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
`;

export const FormGroup = styled.div`
  margin-bottom: ${theme.spacing.md};

  label {
    display: block;
    margin-bottom: ${theme.spacing.sm};
    font-weight: 600;
    color: ${theme.colors.text};
  }

  small {
    display: block;
    margin-top: ${theme.spacing.xs};
    color: ${theme.colors.textSecondary};
  }

  &.error {
    small {
      color: ${theme.colors.error};
    }
  }
`;

export const Toast = styled.div<{ type?: "success" | "error" | "info" }>`
  position: fixed;
  top: ${theme.spacing.lg};
  right: ${theme.spacing.lg};
  padding: ${theme.spacing.md};
  border-radius: ${theme.borderRadius};
  color: white;
  font-weight: 600;
  box-shadow: ${theme.boxShadow};
  z-index: 1000;
  max-width: 400px;

  background-color: ${(props) => {
    switch (props.type) {
      case "success":
        return theme.colors.success;
      case "error":
        return theme.colors.error;
      default:
        return theme.colors.primary;
    }
  }};
`;
