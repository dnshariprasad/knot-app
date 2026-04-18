import { useState } from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  forgotPasswordRequested,
  selectAuthLoading,
  selectAuthError,
} from "@/features/auth/authSlice";
import { Container, Card, Button, Input, FormGroup } from "@/styles/components";
import { PageContainer, MainContent } from "@/styles/layout";
import styled from "styled-components";
import { theme } from "@/styles/globals";

const ForgotPasswordForm = styled.form`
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

const ForgotPassword = () => {
  const dispatch = useAppDispatch();
  const loading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);

  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await dispatch(forgotPasswordRequested({ email }));
      setSubmitted(true);
    } catch (err) {
      // Error is handled by Redux
    }
  };

  if (submitted) {
    return (
    <PageContainer style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #eff6ff 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Container style={{ maxWidth: '440px', width: '100%' }}>
        <Card style={{ padding: '40px', borderRadius: '32px', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
          <Logo style={{ marginBottom: theme.spacing.xl }}>
            <span className="material-symbols-outlined">hub</span>
          </Logo>
          <div style={{ color: theme.colors.primary, marginBottom: theme.spacing.md }}>
            <span className="material-symbols-outlined" style={{ fontSize: '72px' }}>mark_email_read</span>
          </div>
          <Title>Check Your Email 📧</Title>
          <Subtitle style={{ maxWidth: '300px', margin: '0 auto 24px' }}>
            If an account with <strong>{email}</strong> exists, we've sent a
            password reset link.
          </Subtitle>
          <div style={{ padding: '16px', backgroundColor: theme.colors.background, borderRadius: '16px', marginBottom: '24px' }}>
            <p style={{ margin: 0, color: theme.colors.textSecondary, fontSize: '0.85rem' }}>
              The link will expire in 30 minutes for security.
            </p>
          </div>
          <Link to="/signin" style={{ fontWeight: 600, color: theme.colors.primary, display: 'block' }}>
            Back to Sign In
          </Link>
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
          <Title>Knot Recovery</Title>
          <Subtitle>
            Enter your email and we'll help you get back into Knot.
          </Subtitle>
          {error && (
            <div style={{ color: theme.colors.error, textAlign: 'center', marginBottom: theme.spacing.md }}>{error}</div>
          )}
          <ForgotPasswordForm onSubmit={handleSubmit}>
            <FormGroup style={{ marginBottom: theme.spacing.lg }}>
              <label htmlFor="email">Email</label>
              <Input
                type="email"
                id="email"
                name="email"
                value={email}
                onChange={handleChange}
                required
                placeholder="name@company.com"
                style={{ height: '48px', padding: '0 16px' }}
              />
            </FormGroup>

            <Button
              type="submit"
              disabled={loading}
              style={{ width: "100%", height: '48px', fontSize: '1rem', borderRadius: '14px' }}
            >
              {loading ? "Sending link..." : "Send Reset Link"}
            </Button>
          </ForgotPasswordForm>

          <LinkText style={{ marginTop: theme.spacing.xl }}>
            <Link to="/signin">Back to Sign In</Link>
          </LinkText>
        </Card>
      </Container>
    </PageContainer>
  );
};

export default ForgotPassword;
