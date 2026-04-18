import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  resetPasswordRequested,
  clearError,
  selectAuthLoading,
  selectAuthError,
} from "@/features/auth/authSlice";
import { ResetPasswordRequest } from "@/types";
import { Container, Card, Button, Input, FormGroup } from "@/styles/components";
import { PageContainer, MainContent } from "@/styles/layout";
import styled from "styled-components";
import { theme } from "@/styles/globals";

const ResetPasswordForm = styled.form`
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

const Message = styled.p`
  text-align: center;
  margin-bottom: ${theme.spacing.md};
  color: ${theme.colors.textSecondary};
  line-height: 1.6;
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

const ResetPassword = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const loading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);

  const [formData, setFormData] = useState<ResetPasswordRequest>({
    token: "",
    email: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const token = urlParams.get("token");
    const email = urlParams.get("email");

    if (token && email) {
      setFormData((prev) => ({ ...prev, token, email }));
    }
  }, [location.search]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) dispatch(clearError());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      return;
    }

    try {
      await dispatch(resetPasswordRequested(formData));
      setSubmitted(true);
      setTimeout(() => {
        navigate("/signin");
      }, 3000);
    } catch (err) {
      // Error is handled by Redux
    }
  };

  if (submitted) {
    return (
    <PageContainer style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #eff6ff 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Container style={{ maxWidth: '440px', width: '100%' }}>
        <Card style={{ padding: '48px', borderRadius: '32px', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
          <Logo style={{ marginBottom: theme.spacing.xl }}>
            <span className="material-symbols-outlined">hub</span>
          </Logo>
          <div style={{ color: theme.colors.primary, marginBottom: theme.spacing.md }}>
            <span className="material-symbols-outlined" style={{ fontSize: '72px' }}>check_circle</span>
          </div>
          <Title style={{ fontSize: '2.2rem' }}>Success! 🎉</Title>
          <Subtitle style={{ fontSize: '1.1rem', maxWidth: '300px', margin: '0 auto 32px' }}>
            Your password has been reset. You're ready to secure your Knot.
          </Subtitle>
          <Button 
            onClick={() => navigate('/signin')}
            style={{ width: '100%', height: '56px', borderRadius: '16px', fontSize: '1.1rem', fontWeight: 700 }}
          >
            Sign In Now
          </Button>
        </Card>
      </Container>
    </PageContainer>
    );
  }

  if (!formData.token || !formData.email) {
    return (
    <PageContainer style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #eff6ff 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Container style={{ maxWidth: '440px', width: '100%' }}>
        <Card style={{ padding: '48px', borderRadius: '32px', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
          <div style={{ color: theme.colors.error, marginBottom: theme.spacing.lg }}>
            <span className="material-symbols-outlined" style={{ fontSize: '72px' }}>error</span>
          </div>
          <Title>Invalid Link</Title>
          <Subtitle style={{ maxWidth: '300px', margin: '0 auto 24px' }}>
            The link is invalid or has expired. Let's request a new one.
          </Subtitle>
          <Button onClick={() => navigate('/forgot-password')} style={{ width: '100%', height: '56px', borderRadius: '16px', fontWeight: 700 }}>
            Request Reset Link
          </Button>
        </Card>
      </Container>
    </PageContainer>
    );
  }

  return (
    <PageContainer style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #eff6ff 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Container style={{ maxWidth: '440px', width: '100%' }}>
        <Card style={{ padding: '40px', borderRadius: '32px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
          <Logo>
            <span className="material-symbols-outlined">hub</span>
          </Logo>
          <Title>Secure Knot</Title>
          <Subtitle>Create a new secure password for your Knot account.</Subtitle>
          {error && (
            <div style={{ color: theme.colors.error, textAlign: 'center', marginBottom: theme.spacing.md }}>{error}</div>
          )}
          <ResetPasswordForm onSubmit={handleSubmit}>
            <FormGroup>
              <label htmlFor="newPassword">New Password</label>
              <Input
                type="password"
                id="newPassword"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
                required
                minLength={8}
                placeholder="••••••••"
                style={{ height: '48px', padding: '0 16px' }}
              />
              <small style={{ color: theme.colors.textSecondary, fontSize: '0.8rem', display: 'block', marginTop: '4px' }}>
                At least 8 characters with uppercase, lowercase, and number
              </small>
            </FormGroup>

            <FormGroup
              className={
                formData.newPassword !== formData.confirmPassword
                  ? "error"
                  : ""
              }
              style={{ marginBottom: theme.spacing.xl }}
            >
              <label htmlFor="confirmPassword">Confirm New Password</label>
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
              {formData.newPassword !== formData.confirmPassword && (
                <small style={{ color: theme.colors.error, display: 'block', marginTop: '4px' }}>Passwords do not match</small>
              )}
            </FormGroup>

            <Button
              type="submit"
              disabled={loading}
              style={{ width: "100%", height: '48px', fontSize: '1rem', borderRadius: '14px' }}
            >
              {loading ? "Resetting Password..." : "Reset Password"}
            </Button>
          </ResetPasswordForm>

          <LinkText style={{ marginTop: theme.spacing.xl }}>
            <Link to="/signin">Back to Sign In</Link>
          </LinkText>
        </Card>
      </Container>
    </PageContainer>
  );
};

export default ResetPassword;
