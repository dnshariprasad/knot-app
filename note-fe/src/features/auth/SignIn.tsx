import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  signInRequested,
  clearError,
  selectAuthLoading,
  selectAuthError,
  selectIsAuthenticated,
} from "@/features/auth/authSlice";
import { SignInRequest } from "@/types";
import { Container, Card, Button, Input, FormGroup } from "@/styles/components";
import { PageContainer, MainContent } from "@/styles/layout";
import styled from "styled-components";
import { theme } from "@/styles/globals";

const SignInForm = styled.form`
  max-width: 400px;
  margin: 0 auto;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 72px;
  background: linear-gradient(135deg, ${theme.colors.primary}, #818cf8);
  color: white;
  border-radius: 20px;
  margin: 0 auto ${theme.spacing.lg};
  box-shadow: 0 10px 20px -5px rgba(99, 102, 241, 0.4);

  .material-symbols-outlined {
    font-size: 36px;
  }
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: ${theme.spacing.xs};
  color: ${theme.colors.text};
  font-size: 1.8rem;
  font-weight: 700;
`;

const Subtitle = styled.p`
  text-align: center;
  color: ${theme.colors.textSecondary};
  margin-bottom: ${theme.spacing.xl};
  font-size: 1rem;
`;

const LinkText = styled.p`
  text-align: center;
  margin-top: ${theme.spacing.md};
  color: ${theme.colors.textSecondary};

  a {
    color: ${theme.colors.primary};
    font-weight: 600;
  }
`;

const ErrorMessage = ({ children }: { children: React.ReactNode }) => (
  <div
    style={{
      color: "red",
      textAlign: "center",
      marginBottom: "16px",
      fontSize: "0.9rem",
    }}
  >
    {children}
  </div>
);

const ForgotPasswordLink = styled(Link)`
  display: block;
  text-align: right;
  margin-top: ${theme.spacing.sm};
  font-size: 0.9rem;
  color: ${theme.colors.primary};
`;

const SignIn = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const loading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  useEffect(() => {
    if (isAuthenticated && !loading && !error) {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate, loading, error]);

  const [formData, setFormData] = useState<SignInRequest>({
    email: "",
    password: "",
  });

  const [localError, setLocalError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) dispatch(clearError());
    if (localError) setLocalError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validation
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!formData.email || !emailRegex.test(formData.email)) {
      setLocalError("Please enter a valid email address");
      return;
    }
    if (!formData.password.trim()) {
      setLocalError("Password is required");
      return;
    }

    try {
      dispatch(signInRequested(formData));
    } catch (err) {
      // Error is handled by Redux
    }
  };

  return (
    <PageContainer style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #eff6ff 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Container style={{ maxWidth: '440px', width: '100%' }}>
        <Card style={{ padding: '40px', borderRadius: '32px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
          <Logo>
            <span className="material-symbols-outlined">hub</span>
          </Logo>
          <Title>Knot</Title>
          <Subtitle>Your world, tied together.</Subtitle>
          {(error || localError) && (
            <ErrorMessage>{error || localError}</ErrorMessage>
          )}
          <SignInForm onSubmit={handleSubmit}>
            <FormGroup>
              <label htmlFor="email">Email</label>
              <Input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
                placeholder="name@company.com"
                style={{ height: '48px', padding: '0 16px' }}
              />
            </FormGroup>

            <FormGroup style={{ marginBottom: theme.spacing.lg }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing.sm }}>
                <label htmlFor="password" style={{ marginBottom: 0 }}>Password</label>
                <ForgotPasswordLink to="/forgot-password" style={{ marginTop: 0 }}>
                  Forgot?
                </ForgotPasswordLink>
              </div>
              <Input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                autoComplete="current-password"
                placeholder="••••••••"
                style={{ height: '48px', padding: '0 16px' }}
              />
            </FormGroup>

            <Button
              type="submit"
              disabled={loading}
              style={{ width: "100%", height: '48px', fontSize: '1rem', borderRadius: '14px' }}
            >
              {loading ? "Signing In..." : "Sign In"}
            </Button>
          </SignInForm>

          <LinkText style={{ marginTop: theme.spacing.xl }}>
            Don't have an account? <Link to="/signup">Sign Up</Link>
          </LinkText>
        </Card>
      </Container>
    </PageContainer>
  );
};

export default SignIn;
