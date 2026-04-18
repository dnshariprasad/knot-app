import { useEffect, useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAppDispatch } from "@/app/hooks";
import { verifyEmailRequested } from "@/features/auth/authSlice";
import { Container, Card, Button } from "@/styles/components";
import { PageContainer, MainContent } from "@/styles/layout";
import styled from "styled-components";
import { theme } from "@/styles/globals";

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

const SuccessIcon = styled.div`
  text-align: center;
  font-size: 4rem;
  margin-bottom: ${theme.spacing.md};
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

const VerifyEmail = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const [verificationStatus, setVerificationStatus] = useState<
    "loading" | "success" | "error"
  >("loading");

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const token = urlParams.get("token");
    const emailParam = urlParams.get("email");

    if (!token || !emailParam) {
      setVerificationStatus("error");
      return;
    }

    const verifyEmail = async () => {
      try {
        await dispatch(verifyEmailRequested({ token, email: emailParam }));
        setVerificationStatus("success");
        setTimeout(() => {
          navigate("/signin");
        }, 3000);
      } catch (err) {
        setVerificationStatus("error");
      }
    };

    verifyEmail();
  }, [location.search, dispatch, navigate]);

  const handleResendVerification = () => {
    // In a real app, you'd dispatch an action to resend verification email
    // For now, just redirect to sign up
    navigate("/signup");
  };

  if (verificationStatus === "loading") {
    return (
    <PageContainer style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #eff6ff 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Container style={{ maxWidth: '440px', width: '100%' }}>
        <Card style={{ padding: '40px', borderRadius: '32px', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
          <Logo>
            <span className="material-symbols-outlined">hub</span>
          </Logo>
          <Title>Securing Account</Title>
          <Subtitle>Verifying your Knot credentials...</Subtitle>
          <div style={{ display: 'flex', justifyContent: 'center', padding: theme.spacing.lg }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                border: "4px solid #f3f3f3",
                borderTop: "4px solid #6366f1",
                borderRadius: "50%",
                animation: "spin 1s linear infinite",
              }}
            />
          </div>
          <style>{`
            @keyframes spin {
              0% { transform: rotate(0deg); }
              100% { transform: rotate(360deg); }
            }
          `}</style>
        </Card>
      </Container>
    </PageContainer>
    );
  }

  if (verificationStatus === "success") {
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
          <Title style={{ fontSize: '2.2rem' }}>All Verified! 🎉</Title>
          <Subtitle style={{ fontSize: '1.1rem', maxWidth: '300px', margin: '0 auto 32px' }}>
            Your Knot account is now active. Redirecting you home...
          </Subtitle>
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
    <PageContainer style={{ background: 'linear-gradient(180deg, #f8fafc 0%, #eff6ff 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Container style={{ maxWidth: '440px', width: '100%' }}>
        <Card style={{ padding: '48px', borderRadius: '32px', textAlign: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
          <div style={{ color: theme.colors.error, marginBottom: theme.spacing.lg }}>
            <span className="material-symbols-outlined" style={{ fontSize: '72px' }}>error</span>
          </div>
          <Title>Verification Failed</Title>
          <Subtitle style={{ maxWidth: '300px', margin: '0 auto 24px' }}>
            The link is invalid or has expired. Let's try that again.
          </Subtitle>
          <Button onClick={handleResendVerification} style={{ width: '100%', height: '56px', borderRadius: '16px', fontWeight: 700 }}>
            Back to Sign Up
          </Button>
          <p style={{ marginTop: theme.spacing.lg }}>
            <Link to="/signin" style={{ fontWeight: 600 }}>Back to Sign In</Link>
          </p>
        </Card>
      </Container>
    </PageContainer>
  );
};

export default VerifyEmail;
