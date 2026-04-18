import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  signUpRequested,
  clearError,
  selectAuthLoading,
  selectAuthError,
} from "@/features/auth/authSlice";
import { SignUpRequest } from "@/types";
import { Container, Card, Button, Input, FormGroup } from "@/styles/components";
import { PageContainer, MainContent } from "@/styles/layout";
import styled from "styled-components";
import { theme } from "@/styles/globals";

const SignUpForm = styled.form`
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

const SignUp = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const loading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);

  const [formData, setFormData] = useState<SignUpRequest>({
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
  });

  const [localError, setLocalError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Watch for successful signup (loading goes from true to false with no error after submit)
  useEffect(() => {
    if (submitted && !loading && !error) {
      const timeout = setTimeout(() => {
        navigate("/signin");
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [submitted, loading, error, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) dispatch(clearError());
    if (localError) setLocalError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validation
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!formData.email || !emailRegex.test(formData.email)) {
      setLocalError("Please enter a valid email address");
      return;
    }
    if (!formData.firstName.trim() || formData.firstName.trim().length < 2) {
      setLocalError("First name must be at least 2 characters long");
      return;
    }
    if (!formData.password.trim()) {
      setLocalError("Password is required");
      return;
    }
    if (!formData.confirmPassword.trim()) {
      setLocalError("Please confirm your password");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setLocalError("Passwords do not match");
      return;
    }

    setSubmitted(true);
    dispatch(signUpRequested(formData));
  };

  if (submitted && !loading && !error) {
    return (
    <PageContainer style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #eff6ff 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Container style={{ maxWidth: '480px', width: '100%' }}>
        <Card style={{ padding: '48px', borderRadius: '32px', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
          <Logo style={{ marginBottom: theme.spacing.xl }}>
            <span className="material-symbols-outlined">hub</span>
          </Logo>
          <div style={{ color: theme.colors.primary, marginBottom: theme.spacing.md }}>
            <span className="material-symbols-outlined" style={{ fontSize: '72px', color: theme.colors.primary }}>check_circle</span>
          </div>
          <Title style={{ fontSize: '2.2rem' }}>You're all set! 🎉</Title>
          <Subtitle style={{ fontSize: '1.1rem', maxWidth: '300px', margin: '0 auto 32px' }}>
            Welcome to Knot. Your account has been created successfully.
          </Subtitle>
          <div style={{ padding: '24px', backgroundColor: theme.colors.background, borderRadius: '20px', marginBottom: '32px' }}>
            <p style={{ margin: 0, fontSize: '0.9rem', color: theme.colors.textSecondary }}>
              Redirecting to the login screen in a few seconds...
            </p>
          </div>
          <Button 
            onClick={() => navigate('/signin')}
            style={{ width: '100%', height: '56px', borderRadius: '16px', fontSize: '1.1rem', fontWeight: 700 }}
          >
            Start Knotting
          </Button>
        </Card>
      </Container>
    </PageContainer>
    );
  }

  return (
    <PageContainer style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #eff6ff 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', padding: '40px 0' }}>
      <Container style={{ maxWidth: '480px', width: '100%' }}>
        <Card style={{ padding: theme.spacing.xl, borderRadius: '24px' }}>
          <Logo>
            <span className="material-symbols-outlined">hub</span>
          </Logo>
          <Title>Join Knot</Title>
          <Subtitle>Connect your thoughts, links, and life.</Subtitle>
          {(error || localError) && (
            <ErrorMessage>{error || localError}</ErrorMessage>
          )}
          <SignUpForm onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: theme.spacing.md }}>
              <FormGroup>
                <label htmlFor="firstName">First Name</label>
                <Input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  placeholder="John"
                  style={{ height: '48px', padding: '0 16px' }}
                />
              </FormGroup>

              <FormGroup>
                <label htmlFor="lastName">Last Name</label>
                <Input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Doe"
                  style={{ height: '48px', padding: '0 16px' }}
                />
              </FormGroup>
            </div>

            <FormGroup>
              <label htmlFor="email">Email</label>
              <Input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="john@example.com"
                style={{ height: '48px', padding: '0 16px' }}
              />
            </FormGroup>

            <FormGroup>
              <label htmlFor="password">Password</label>
              <Input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="••••••••"
                style={{ height: '48px', padding: '0 16px' }}
              />
            </FormGroup>

            <FormGroup
              className={
                formData.password !== formData.confirmPassword ? "error" : ""
              }
              style={{ marginBottom: theme.spacing.xl }}
            >
              <label htmlFor="confirmPassword">Confirm Password</label>
              <Input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                placeholder="••••••••"
                style={{ height: '48px', padding: '0 16px' }}
              />
              {formData.password !== formData.confirmPassword && (
                <small style={{ color: theme.colors.error, display: 'block', marginTop: '4px' }}>Passwords do not match</small>
              )}
            </FormGroup>

            <Button
              type="submit"
              disabled={loading}
              style={{ width: "100%", height: '48px', fontSize: '1rem', borderRadius: '14px' }}
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </Button>
          </SignUpForm>

          <LinkText style={{ marginTop: theme.spacing.xl }}>
            Already have an account? <Link to="/signin">Sign In</Link>
          </LinkText>
        </Card>
      </Container>
    </PageContainer>
  );
};

export default SignUp;
