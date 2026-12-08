import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  KeyRound,
  Landmark,
  Lock,
  LogIn,
  MessageSquareCode,
  Phone,
  ShieldCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import type { Language, RegisteredUser, Role, Village, WorkerProfile } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { EGRAMSWARAJ_DIRECTORY, PANCHAYAT_LEVELS } from '../data/egramswarajDirectory';

type AuthMethod = 'pin' | 'password';
type AuthStep = 'welcome' | 'role' | 'credentials' | 'president_approval';
type SignupCategory = 'people' | 'officials';

function generateSixDigitOtp(): string {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return String(100000 + (buf[0] % 900000));
}

interface LoginViewProps {
  language: Language;
  villages: Village[];
  workers: WorkerProfile[];
  registeredUsers: RegisteredUser[];
  onLogin: (user: RegisteredUser) => void;
  onRegister: (payload: {
    role: Role;
    fullName: string;
    identifier: string;
    pin: string;
    password?: string;
    villageId: string;
    villageName?: string;
    district?: string;
    block?: string;
    state?: string;
    panchayatLevel?: string;
    habitation?: string;
    tradeOrDesignation?: string;
    optedAsWorker?: boolean;
  }) => RegisteredUser;
  onApproveSecretary: (userId: string) => RegisteredUser | null;
  onResetCredentials?: (
    role: Role,
    identifier: string,
    newPin?: string,
    newPassword?: string
  ) => boolean;
  onLookupUser?: (role: Role, identifier: string) => Promise<RegisteredUser | null>;
}

export const LoginView: React.FC<LoginViewProps> = ({
  language,
  villages,
  workers,
  registeredUsers,
  onLogin,
  onRegister,
  onApproveSecretary,
  onResetCredentials,
  onLookupUser,
}) => {
  const t = TRANSLATIONS[language];
  const [step, setStep] = useState<AuthStep>('welcome');
  const [authMode, setAuthMode] = useState<'signin' | 'register'>('signin');
  const [selectedRole, setSelectedRole] = useState<Role>('villager');
  const [signupCategory, setSignupCategory] = useState<SignupCategory>('people');
  const [authMethod, setAuthMethod] = useState<AuthMethod>('pin');
  const [pendingUser, setPendingUser] = useState<RegisteredUser | null>(null);

  // Sign In state (Phone Number is the Unique ID across all 4 roles, no dropdowns)
  const [phoneInput, setPhoneInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);
  const [verifiedUserForOtp, setVerifiedUserForOtp] = useState<RegisteredUser | null>(null);
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotOtp, setForgotOtp] = useState('');
  const [forgotGeneratedOtp, setForgotGeneratedOtp] = useState<string | null>(null);
  const [forgotNewPin, setForgotNewPin] = useState('');
  const [forgotNewPassword, setForgotNewPassword] = useState('');
  const [recoverySuccessMsg, setRecoverySuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Registration state (eGramSwaraj cascading hierarchy)
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regState, setRegState] = useState(EGRAMSWARAJ_DIRECTORY[0].state);
  const [regPanchayatLevel, setRegPanchayatLevel] = useState<string>(PANCHAYAT_LEVELS[0]);
  const [regZilla, setRegZilla] = useState(EGRAMSWARAJ_DIRECTORY[0].zillas[0].name);
  const [regBlock, setRegBlock] = useState(EGRAMSWARAJ_DIRECTORY[0].zillas[0].blocks[0].name);
  const [regVillageName, setRegVillageName] = useState(
    EGRAMSWARAJ_DIRECTORY[0].zillas[0].blocks[0].villages[0].name
  );
  const [regVillageId, setRegVillageId] = useState(
    EGRAMSWARAJ_DIRECTORY[0].zillas[0].blocks[0].villages[0].id ?? 'v-somangalam'
  );
  const [regHabitation, setRegHabitation] = useState('');
  const [regTrade, setRegTrade] = useState('');
  const [regOptAsWorker, setRegOptAsWorker] = useState(false);
  const [regPin, setRegPin] = useState('');
  const [regConfirmPin, setRegConfirmPin] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const activeStateNode =
    EGRAMSWARAJ_DIRECTORY.find((s) => s.state === regState) ?? EGRAMSWARAJ_DIRECTORY[0];
  const activeZillaNode =
    activeStateNode.zillas.find((z) => z.name === regZilla) ?? activeStateNode.zillas[0];
  const activeBlockNode =
    activeZillaNode.blocks.find((b) => b.name === regBlock) ?? activeZillaNode.blocks[0];

  const makeVillageId = (state: string, district: string, block: string, villageName: string) =>
    `v-${state}-${district}-${block}-${villageName}`.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  const handleStateChange = (newState: string) => {
    setRegState(newState);
    const st = EGRAMSWARAJ_DIRECTORY.find((s) => s.state === newState);
    const z = st?.zillas[0];
    const b = z?.blocks[0];
    const v = b?.villages[0];
    if (z && b && v) {
      setRegZilla(z.name);
      setRegBlock(b.name);
      setRegVillageName(v.name);
      setRegVillageId(v.id ?? makeVillageId(newState, z.name, b.name, v.name));
    }
  };

  const handleZillaChange = (newZilla: string) => {
    setRegZilla(newZilla);
    const z = activeStateNode.zillas.find((item) => item.name === newZilla);
    const b = z?.blocks[0];
    const v = b?.villages[0];
    if (b && v) {
      setRegBlock(b.name);
      setRegVillageName(v.name);
      setRegVillageId(v.id ?? makeVillageId(regState, newZilla, b.name, v.name));
    }
  };

  const handleBlockChange = (newBlock: string) => {
    setRegBlock(newBlock);
    const b = activeZillaNode.blocks.find((item) => item.name === newBlock);
    const v = b?.villages[0];
    if (v) {
      setRegVillageName(v.name);
      setRegVillageId(v.id ?? makeVillageId(regState, regZilla, newBlock, v.name));
    }
  };

  const handleVillageChange = (villageName: string) => {
    setRegVillageName(villageName);
    const v = activeBlockNode.villages.find((item) => item.name === villageName);
    setRegVillageId(v?.id ?? makeVillageId(regState, regZilla, regBlock, villageName));
  };

  const signInRoleCards: Array<{
    key: Role;
    icon: React.ReactNode;
    title: string;
  }> = [
    { key: 'villager', icon: <Users size={26} />, title: t.villaWorkerCombinedTitle },
    { key: 'official', icon: <Building2 size={26} />, title: t.roles.official.title },
    { key: 'nodal', icon: <Landmark size={26} />, title: t.roles.nodal.title },
  ];

  const activeRoleTitle =
    signInRoleCards.find((r) => r.key === selectedRole)?.title ?? t.roles.villager.title;

  const normalizePhone = (raw: string) => raw.replace(/\s+/g, '').trim();

  const fillDemoForRole = (role: Role) => {
    const match = registeredUsers.find(
      (u) => u.role === role || (role === 'villager' && (u.role === 'worker' || u.optedAsWorker))
    );
    if (match) {
      setPhoneInput(match.identifier);
      setPinInput(match.pin);
      setPasswordInput(match.password ?? 'grama@123');
    } else {
      setPhoneInput('');
      setPinInput('');
      setPasswordInput('');
    }
    setGeneratedOtp(null);
    setOtpInput('');
    setVerifiedUserForOtp(null);
    setForgotMode(false);
    setRecoverySuccessMsg(null);
    setErrorMsg(null);
  };

  const handleChooseMode = (mode: 'signin' | 'register') => {
    setAuthMode(mode);
    setVerifiedUserForOtp(null);
    setGeneratedOtp(null);
    setOtpInput('');
    setForgotMode(false);
    setRecoverySuccessMsg(null);
    setErrorMsg(null);
    setStep('role');
  };

  const handlePickSignInRole = (role: Role) => {
    setSelectedRole(role);
    setVerifiedUserForOtp(null);
    setForgotMode(false);
    setRecoverySuccessMsg(null);
    setErrorMsg(null);
    fillDemoForRole(role);
    setStep('credentials');
  };

  const handlePickSignupCategory = (category: SignupCategory) => {
    setSignupCategory(category);
    setErrorMsg(null);
    if (category === 'people') {
      setSelectedRole('villager');
    } else {
      setSelectedRole('official');
    }
    setStep('credentials');
  };

  const issueOtpCode = () => {
    const code = generateSixDigitOtp();
    setGeneratedOtp(code);
    setOtpInput('');
  };

  const handleSendDemoOtp = () => {
    setErrorMsg(null);
    if (!normalizePhone(phoneInput)) {
      setErrorMsg(t.invalidLoginMsg);
      return;
    }
    issueOtpCode();
  };

  const handleSendForgotOtp = async () => {
    setErrorMsg(null);
    setRecoverySuccessMsg(null);
    const cleanPhone = normalizePhone(phoneInput);
    const user =
      (onLookupUser ? await onLookupUser(selectedRole, cleanPhone) : null) ??
      resolveUserByPhone(cleanPhone);
    if (!cleanPhone || !user) {
      setErrorMsg('No account found with that phone number for this role.');
      return;
    }
    const code = generateSixDigitOtp();
    setForgotGeneratedOtp(code);
    setForgotOtp('');
  };

  const handleResetForgotCredentials = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setRecoverySuccessMsg(null);

    if (!forgotGeneratedOtp || forgotOtp.trim() !== forgotGeneratedOtp) {
      setErrorMsg(t.invalidOtpMsg);
      return;
    }

    const cleanPin = forgotNewPin.trim();
    const cleanPass = forgotNewPassword.trim();
    if (!cleanPin && !cleanPass) {
      setErrorMsg('Enter a new PIN or a new Password.');
      return;
    }
    if (cleanPin && (cleanPin.length < 4 || cleanPin.length > 6 || !/^\d+$/.test(cleanPin))) {
      setErrorMsg('PIN must be 4 to 6 digits.');
      return;
    }
    if (cleanPass && cleanPass.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    const ok = onResetCredentials?.(
      selectedRole,
      normalizePhone(phoneInput),
      cleanPin || undefined,
      cleanPass || undefined
    );
    if (ok === false) {
      setErrorMsg('Could not find account to update.');
      return;
    }

    if (cleanPin) setPinInput(cleanPin);
    if (cleanPass) setPasswordInput(cleanPass);
    setForgotMode(false);
    setForgotGeneratedOtp(null);
    setForgotOtp('');
    setForgotNewPin('');
    setForgotNewPassword('');
    setRecoverySuccessMsg('PIN / Password reset successfully. Sign in with your new credentials.');
  };

  const resolveUserByPhone = (rawPhone: string): RegisteredUser | null => {
    const cleanPhone = normalizePhone(rawPhone).toLowerCase();
    const exactMatch = registeredUsers.find(
      (u) =>
        (u.role === selectedRole ||
          (selectedRole === 'villager' && u.role === 'worker')) &&
        normalizePhone(u.identifier).toLowerCase() === cleanPhone
    );
    if (exactMatch) return exactMatch;

    // Also match field workers from the workers list under the unified Villager & Worker login
    if (selectedRole === 'villager') {
      const worker = workers.find(
        (w) => normalizePhone(w.phone).toLowerCase() === cleanPhone
      );
      if (worker) {
        return {
          id: `demo-${worker.id}`,
          role: 'worker',
          fullName: worker.name,
          identifier: normalizePhone(worker.phone),
          pin: '1234',
          password: 'grama@123',
          villageId: worker.villageId,
          tradeOrDesignation: worker.trade,
          workerId: worker.id,
          createdAt: '2026-10-01',
        };
      }
    }
    return null;
  };

  const completeLogin = (user: RegisteredUser) => {
    if (user.role === 'official' && user.approvalStatus === 'pending_president') {
      setPendingUser(user);
      setStep('president_approval');
      return;
    }
    onLogin(user);
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Step 2: Mandatory OTP verification after PIN/Password succeeds
    if (verifiedUserForOtp) {
      if (!generatedOtp || otpInput.trim() !== generatedOtp) {
        setErrorMsg(t.invalidOtpMsg);
        return;
      }
      completeLogin(verifiedUserForOtp);
      return;
    }

    // Step 1: Verify Phone + PIN or Password first (checking Supabase for cross-device users), then trigger OTP
    const cleanPhone = normalizePhone(phoneInput);
    const user =
      (onLookupUser ? await onLookupUser(selectedRole, cleanPhone) : null) ??
      resolveUserByPhone(cleanPhone);

    if (!user) {
      setErrorMsg(t.invalidLoginMsg);
      return;
    }

    const pinValid = authMethod === 'pin' && pinInput.trim() === user.pin;
    const passwordValid =
      authMethod === 'password' && passwordInput === (user.password || 'grama@123');

    if (!pinValid && !passwordValid) {
      setErrorMsg(t.invalidLoginMsg);
      return;
    }

    setVerifiedUserForOtp(user);
    issueOtpCode();
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanPhone = normalizePhone(regPhone);
    const isPeople = signupCategory === 'people';
    if (
      !regName.trim() ||
      !cleanPhone ||
      regPin.trim().length < 4 ||
      (isPeople && (!regHabitation.trim() || !regPassword.trim()))
    ) {
      setErrorMsg(t.fillAllFieldsMsg);
      return;
    }

    if (regPin.trim() !== regConfirmPin.trim()) {
      setErrorMsg(t.pinMismatchMsg);
      return;
    }

    const remoteMatch = onLookupUser ? await onLookupUser(selectedRole, cleanPhone) : null;
    const exists =
      Boolean(remoteMatch) ||
      registeredUsers.some(
        (u) =>
          u.role === selectedRole &&
          normalizePhone(u.identifier).toLowerCase() === cleanPhone.toLowerCase()
      );

    if (exists) {
      setErrorMsg(t.duplicateIdMsg);
      return;
    }

    const createdUser = onRegister({
      role: selectedRole,
      fullName: regName.trim(),
      identifier: cleanPhone,
      pin: regPin.trim(),
      password: regPassword.trim() || 'grama@123',
      villageId: regVillageId,
      villageName: regVillageName,
      district: regZilla,
      block: regBlock,
      state: regState,
      panchayatLevel: regPanchayatLevel,
      habitation: regHabitation.trim() || undefined,
      tradeOrDesignation: regTrade.trim() || undefined,
      optedAsWorker: signupCategory === 'people' ? regOptAsWorker : false,
    });

    if (createdUser.role === 'official' && createdUser.approvalStatus === 'pending_president') {
      setPendingUser(createdUser);
      setStep('president_approval');
      return;
    }

    onLogin(createdUser);
  };

  /* PAGE 1: FORMAL MINIMAL MOBILE APP WELCOME SCREEN */
  if (step === 'welcome') {
    return (
      <div
        className="gk-animate-in"
        style={{
          minHeight: 'calc(100dvh - 110px)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '20px 4px 8px',
        }}
      >
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            gap: 20,
          }}
        >
          <div
            style={{
              width: '100%',
              borderRadius: 24,
              padding: '36px 22px 28px',
              background:
                'linear-gradient(180deg, rgba(255, 255, 255, 0.96) 0%, rgba(241, 239, 255, 0.92) 100%)',
              border: '1px solid var(--border)',
              boxShadow: '0 14px 36px rgba(87, 85, 254, 0.10)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 18,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <h2
                style={{
                  margin: 0,
                  fontSize: '1.48rem',
                  lineHeight: 1.25,
                  fontWeight: 700,
                  color: 'var(--ink)',
                  letterSpacing: '-0.01em',
                }}
              >
                Empowering Our Village, Together.
              </h2>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.92rem',
                  color: 'var(--ink-muted)',
                  maxWidth: 300,
                  marginInline: 'auto',
                }}
              >
                {t.appTagline}
              </p>
            </div>

            <div
              style={{
                width: '100%',
                height: 1,
                background:
                  'linear-gradient(90deg, transparent, var(--border), transparent)',
                margin: '2px 0',
              }}
            />

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button
                type="button"
                className="gk-btn gk-btn-primary"
                style={{
                  width: '100%',
                  minHeight: 52,
                  fontSize: '1rem',
                  borderRadius: 14,
                  boxShadow: '0 6px 16px rgba(87, 85, 254, 0.24)',
                }}
                onClick={() => handleChooseMode('signin')}
              >
                <LogIn size={19} />
                <span>{t.tabSignIn}</span>
              </button>

              <button
                type="button"
                className="gk-btn gk-btn-outline"
                style={{
                  width: '100%',
                  minHeight: 52,
                  fontSize: '1rem',
                  borderRadius: 14,
                  borderColor: 'var(--border-strong)',
                  backgroundColor: 'var(--white)',
                }}
                onClick={() => handleChooseMode('register')}
              >
                <UserPlus size={19} />
                <span>{t.tabNewRegistration}</span>
              </button>
            </div>
          </div>
        </div>

        <div
          style={{
            textAlign: 'center',
            fontSize: '0.76rem',
            color: 'var(--ink-muted)',
            paddingTop: 12,
            letterSpacing: '0.02em',
          }}
        >
          Grama Kural · Mobile Portal
        </div>
      </div>
    );
  }

  /* PAGE 2: ROLE SELECTION (3 CENTERED STACKED OPTIONS FOR SIGN IN, 2 SPLIT-HALF FOR SIGN UP) */
  if (step === 'role') {
    return (
      <div className="gk-animate-in" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            type="button"
            className="gk-btn gk-btn-outline gk-btn-sm"
            onClick={() => setStep('welcome')}
          >
            <ArrowLeft size={16} />
            <span>{t.backBtn}</span>
          </button>
          <span className="gk-badge gk-badge-sage">
            {authMode === 'signin' ? t.tabSignIn : t.tabNewRegistration}
          </span>
        </div>

        {authMode === 'signin' ? (
          <div
            style={{
              minHeight: 'calc(100dvh - 155px)',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <h2 style={{ margin: '2px 0 0', fontSize: '1.16rem' }}>{t.chooseRole}</h2>
            {signInRoleCards.map((card, idx) => (
              <button
                key={card.key}
                type="button"
                onClick={() => handlePickSignInRole(card.key)}
                className={`gk-card gk-role-tile gk-delay-${idx + 1}`}
                style={{
                  flex: 1,
                  width: '100%',
                  textAlign: 'center',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 12,
                  padding: '22px 18px',
                }}
              >
                <div
                  className="gk-role-icon"
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    backgroundColor: idx === 0 ? 'var(--sage-soft)' : 'var(--sand)',
                    color: 'var(--sage-darker)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {card.icon}
                </div>
                <span style={{ fontWeight: 700, fontSize: '1.08rem' }}>{card.title}</span>
                <span className="gk-role-arrow" aria-hidden="true">
                  <ArrowRight size={19} />
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div
            style={{
              minHeight: 'calc(100dvh - 155px)',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <h2 style={{ margin: '2px 0 0', fontSize: '1.16rem' }}>
              {t.signupCategoryHeading}
            </h2>

            {/* Upper Half: People's Login */}
            <button
              type="button"
              onClick={() => handlePickSignupCategory('people')}
              className="gk-card gk-role-tile gk-delay-1"
              style={{
                flex: 1,
                width: '100%',
                textAlign: 'center',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                padding: '24px 18px',
              }}
            >
              <div
                className="gk-role-icon"
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  backgroundColor: 'var(--sage-soft)',
                  color: 'var(--sage-darker)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Users size={28} />
              </div>
              <span style={{ fontWeight: 700, fontSize: '1.08rem' }}>
                {t.peoplesLoginTitle}
              </span>
              <span className="gk-role-arrow" aria-hidden="true">
                <ArrowRight size={19} />
              </span>
            </button>

            {/* Lower Half: Panchayat Officer's Registration */}
            <button
              type="button"
              onClick={() => handlePickSignupCategory('officials')}
              className="gk-card gk-role-tile gk-delay-2"
              style={{
                flex: 1,
                width: '100%',
                textAlign: 'center',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                padding: '24px 18px',
              }}
            >
              <div
                className="gk-role-icon"
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  backgroundColor: 'var(--sand)',
                  color: 'var(--sage-darker)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Building2 size={28} />
              </div>
              <span style={{ fontWeight: 700, fontSize: '1.08rem' }}>
                {t.officialsLoginTitle}
              </span>
              <span className="gk-role-arrow" aria-hidden="true">
                <ArrowRight size={19} />
              </span>
            </button>
          </div>
        )}
      </div>
    );
  }

  /* PAGE 4 (FOR VILLAGE SECRETARY SIGNUP): VILLAGE PRESIDENT ACCEPTANCE PHASE */
  if (step === 'president_approval' && pendingUser) {
    const villageName =
      villages.find((v) => v.id === pendingUser.villageId)?.name[language] ?? '';

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <button
          type="button"
          className="gk-btn gk-btn-outline gk-btn-sm"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => setStep('welcome')}
        >
          <ArrowLeft size={16} />
          <span>{t.backBtn}</span>
        </button>

        <div className="gk-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                backgroundColor: 'var(--warning-soft)',
                color: 'var(--warning)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Clock size={22} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{t.pendingPresidentTitle}</h3>
              <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
                {pendingUser.fullName} · {villageName}
              </span>
            </div>
          </div>

          <p style={{ margin: 0, fontSize: '0.93rem', color: 'var(--ink-secondary)' }}>
            {t.pendingPresidentDesc}
          </p>

          <button
            type="button"
            className="gk-btn gk-btn-primary"
            style={{ width: '100%' }}
            onClick={() => {
              const approved = onApproveSecretary(pendingUser.id);
              if (approved) {
                onLogin(approved);
              }
            }}
          >
            <CheckCircle2 size={18} />
            <span>{t.simulatePresidentApproveBtn}</span>
          </button>
        </div>
      </div>
    );
  }

  /* PAGE 3: CREDENTIALS PAGE (SIGN IN OR SIGN UP FORM) */
  return (
    <div className="gk-animate-in" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button
          type="button"
          className="gk-btn gk-btn-outline gk-btn-sm"
          onClick={() => {
            setErrorMsg(null);
            setVerifiedUserForOtp(null);
            setGeneratedOtp(null);
            setOtpInput('');
            setStep('role');
          }}
        >
          <ArrowLeft size={16} />
          <span>{t.backBtn}</span>
        </button>
        <span className="gk-badge gk-badge-sage">
          {authMode === 'signin'
            ? activeRoleTitle
            : signupCategory === 'people'
            ? t.peoplesLoginTitle
            : t.officialsLoginTitle}
        </span>
      </div>

      {authMode === 'signin' ? (
        forgotMode ? (
          <form className="gk-card gk-animate-in" onSubmit={handleResetForgotCredentials}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <KeyRound size={18} color="var(--sage-darker)" />
              <h3 style={{ margin: 0, fontSize: '1.08rem' }}>Forgot PIN / Password</h3>
            </div>

            <div className="gk-field">
              <label className="gk-label" htmlFor="forgot-phone">
                {t.phoneNumberLabel}
              </label>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <input
                  id="forgot-phone"
                  type="tel"
                  inputMode="numeric"
                  className="gk-input"
                  style={{ flex: '1 1 160px' }}
                  placeholder="10-digit phone number"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                />
                <button
                  type="button"
                  className="gk-btn gk-btn-secondary"
                  onClick={handleSendForgotOtp}
                >
                  {forgotGeneratedOtp ? t.resendOtpBtn : t.sendOtpBtn}
                </button>
              </div>
              {forgotGeneratedOtp && (
                <div className="gk-alert gk-alert-sage" style={{ marginTop: 10, padding: 10 }}>
                  <MessageSquareCode size={18} color="var(--sage-darker)" />
                  <span style={{ fontSize: '0.9rem' }}>
                    {t.demoOtpBanner} <strong>{forgotGeneratedOtp}</strong>
                  </span>
                </div>
              )}
            </div>

            <div className="gk-field">
              <label className="gk-label" htmlFor="forgot-otp">
                {t.enterOtpLabel}
              </label>
              <input
                id="forgot-otp"
                type="text"
                inputMode="numeric"
                maxLength={6}
                className="gk-input"
                placeholder="6-digit OTP"
                value={forgotOtp}
                onChange={(e) => setForgotOtp(e.target.value)}
              />
            </div>

            <div className="gk-grid-2">
              <div className="gk-field">
                <label className="gk-label" htmlFor="forgot-new-pin">
                  New PIN (4–6 digits)
                </label>
                <input
                  id="forgot-new-pin"
                  type="password"
                  inputMode="numeric"
                  maxLength={6}
                  className="gk-input"
                  placeholder="Optional"
                  value={forgotNewPin}
                  onChange={(e) => setForgotNewPin(e.target.value)}
                />
              </div>
              <div className="gk-field">
                <label className="gk-label" htmlFor="forgot-new-pass">
                  New Password
                </label>
                <input
                  id="forgot-new-pass"
                  type="password"
                  className="gk-input"
                  placeholder="Min 6 chars"
                  value={forgotNewPassword}
                  onChange={(e) => setForgotNewPassword(e.target.value)}
                />
              </div>
            </div>

            {errorMsg && (
              <div className="gk-alert gk-alert-danger" style={{ marginBottom: 14, padding: 12 }}>
                <AlertCircle size={18} color="var(--danger)" />
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{errorMsg}</span>
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button type="submit" className="gk-btn gk-btn-primary" style={{ width: '100%' }}>
                <span>Reset PIN & Password</span>
                <ArrowRight size={18} />
              </button>
              <button
                type="button"
                className="gk-btn gk-btn-outline gk-btn-sm"
                style={{ width: '100%' }}
                onClick={() => {
                  setForgotMode(false);
                  setErrorMsg(null);
                }}
              >
                <ArrowLeft size={16} />
                <span>{t.backBtn}</span>
              </button>
            </div>
          </form>
        ) : (
        <form className="gk-card" onSubmit={handleSignIn}>
          {recoverySuccessMsg && (
            <div className="gk-alert gk-alert-sage" style={{ marginBottom: 14, padding: 12 }}>
              <CheckCircle2 size={18} color="var(--sage-darker)" />
              <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{recoverySuccessMsg}</span>
            </div>
          )}
          {!verifiedUserForOtp ? (
            <>
              {/* Auth Method Selector: PIN | Password (OTP is mandatory next step) */}
              <div style={{ marginBottom: 16 }}>
                <div className="gk-label" style={{ marginBottom: 8 }}>
                  {t.authMethodLabel}
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: 6,
                    padding: 4,
                    backgroundColor: 'var(--sand)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <button
                    type="button"
                    className="gk-btn gk-btn-sm"
                    style={{
                      border: 'none',
                      backgroundColor: authMethod === 'pin' ? 'var(--sage)' : 'transparent',
                      color: authMethod === 'pin' ? '#fff' : 'var(--ink-secondary)',
                    }}
                    onClick={() => {
                      setAuthMethod('pin');
                      setErrorMsg(null);
                    }}
                  >
                    <KeyRound size={15} />
                    <span>{t.methodPin}</span>
                  </button>

                  <button
                    type="button"
                    className="gk-btn gk-btn-sm"
                    style={{
                      border: 'none',
                      backgroundColor: authMethod === 'password' ? 'var(--sage)' : 'transparent',
                      color: authMethod === 'password' ? '#fff' : 'var(--ink-secondary)',
                    }}
                    onClick={() => {
                      setAuthMethod('password');
                      setErrorMsg(null);
                    }}
                  >
                    <Lock size={15} />
                    <span>{t.methodPassword}</span>
                  </button>
                </div>
              </div>

              {/* Unique ID: Phone Number (No Dropdowns) */}
              <div className="gk-field">
                <label className="gk-label" htmlFor="signin-phone">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Phone size={14} />
                    {t.phoneNumberLabel}
                  </span>
                </label>
                <input
                  id="signin-phone"
                  type="tel"
                  inputMode="numeric"
                  className="gk-input"
                  placeholder="10-digit phone number"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                />
              </div>

              {authMethod === 'pin' && (
                <div className="gk-field">
                  <label className="gk-label" htmlFor="signin-pin">
                    {t.enterPin}
                  </label>
                  <input
                    id="signin-pin"
                    type="password"
                    inputMode="numeric"
                    maxLength={6}
                    className="gk-input"
                    value={pinInput}
                    onChange={(e) => setPinInput(e.target.value)}
                  />
                </div>
              )}

              {authMethod === 'password' && (
                <div className="gk-field">
                  <label className="gk-label" htmlFor="signin-password">
                    {t.enterPasswordLabel}
                  </label>
                  <input
                    id="signin-password"
                    type="password"
                    className="gk-input"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                  />
                </div>
              )}

              {errorMsg && (
                <div className="gk-alert gk-alert-danger" style={{ marginBottom: 14, padding: 12 }}>
                  <AlertCircle size={18} color="var(--danger)" />
                  <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{errorMsg}</span>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button type="submit" className="gk-btn gk-btn-primary" style={{ width: '100%' }}>
                  <span>{t.signInBtn}</span>
                  <ArrowRight size={18} />
                </button>

                <button
                  type="button"
                  className="gk-btn gk-btn-outline gk-btn-sm"
                  style={{ width: '100%' }}
                  onClick={() => fillDemoForRole(selectedRole)}
                >
                  {t.demoFillBtn}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setForgotMode(true);
                    setErrorMsg(null);
                    setRecoverySuccessMsg(null);
                  }}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    color: 'var(--sage-darker)',
                    fontWeight: 600,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                    padding: '4px 0',
                    textDecoration: 'underline',
                  }}
                >
                  Forgot PIN / Password?
                </button>
              </div>
            </>
          ) : (
            <div className="gk-animate-in">
              <div className="gk-alert gk-alert-sage" style={{ marginBottom: 14, padding: 12 }}>
                <CheckCircle2 size={18} color="var(--sage-darker)" />
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                  {authMethod === 'pin' ? t.methodPin : t.methodPassword} verified for{' '}
                  {verifiedUserForOtp.identifier}
                </span>
              </div>

              <div className="gk-field">
                <label className="gk-label" htmlFor="signin-otp">
                  {t.enterOtpLabel}
                </label>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <input
                    id="signin-otp"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    className="gk-input"
                    style={{ flex: '1 1 160px' }}
                    placeholder="6-digit OTP"
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value)}
                    autoFocus
                  />
                  <button
                    type="button"
                    className="gk-btn gk-btn-secondary"
                    onClick={handleSendDemoOtp}
                  >
                    {t.resendOtpBtn}
                  </button>
                </div>
                {generatedOtp && (
                  <div className="gk-alert gk-alert-sage" style={{ marginTop: 10, padding: 10 }}>
                    <MessageSquareCode size={18} color="var(--sage-darker)" />
                    <span style={{ fontSize: '0.9rem' }}>
                      {t.demoOtpBanner} <strong>{generatedOtp}</strong>
                    </span>
                  </div>
                )}
              </div>

              {errorMsg && (
                <div className="gk-alert gk-alert-danger" style={{ marginBottom: 14, padding: 12 }}>
                  <AlertCircle size={18} color="var(--danger)" />
                  <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{errorMsg}</span>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button type="submit" className="gk-btn gk-btn-primary" style={{ width: '100%' }}>
                  <span>{t.signInBtn}</span>
                  <ArrowRight size={18} />
                </button>

                <button
                  type="button"
                  className="gk-btn gk-btn-outline gk-btn-sm"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setVerifiedUserForOtp(null);
                    setGeneratedOtp(null);
                    setOtpInput('');
                    setErrorMsg(null);
                  }}
                >
                  <ArrowLeft size={16} />
                  <span>{t.backBtn}</span>
                </button>
              </div>
            </div>
          )}
        </form>
        )
      ) : (
        <form className="gk-card" onSubmit={handleRegister}>
          {/* Panchayat Officer's Registration (No Nodal Officer signup) */}

          <div className="gk-field">
            <label className="gk-label" htmlFor="reg-name">
              {t.fullNameLabel} *
            </label>
            <input
              id="reg-name"
              type="text"
              required
              className="gk-input"
              placeholder="e.g., S. Muthulakshmi"
              value={regName}
              onChange={(e) => setRegName(e.target.value)}
            />
          </div>

          <div className="gk-field">
            <label className="gk-label" htmlFor="reg-phone">
              {t.phoneNumberLabel} *
            </label>
            <input
              id="reg-phone"
              type="tel"
              inputMode="numeric"
              required
              className="gk-input"
              placeholder="10-digit phone number"
              value={regPhone}
              onChange={(e) => setRegPhone(e.target.value)}
            />
          </div>

          {selectedRole !== 'nodal' && (
            <>
              <div className="gk-field">
                <label className="gk-label" htmlFor="reg-state">
                  {t.stateLabel}
                </label>
                <select
                  id="reg-state"
                  required
                  className="gk-select"
                  value={regState}
                  onChange={(e) => handleStateChange(e.target.value)}
                >
                  {EGRAMSWARAJ_DIRECTORY.map((st) => (
                    <option key={st.state} value={st.state}>
                      {st.state}
                    </option>
                  ))}
                </select>
              </div>

              <div className="gk-field">
                <label className="gk-label" htmlFor="reg-level">
                  {t.panchayatLevelLabel}
                </label>
                <select
                  id="reg-level"
                  required
                  className="gk-select"
                  value={regPanchayatLevel}
                  onChange={(e) => setRegPanchayatLevel(e.target.value)}
                >
                  {PANCHAYAT_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>

              <div className="gk-field">
                <label className="gk-label" htmlFor="reg-zilla">
                  {t.zillaParishadLabel}
                </label>
                <select
                  id="reg-zilla"
                  required
                  className="gk-select"
                  value={regZilla}
                  onChange={(e) => handleZillaChange(e.target.value)}
                >
                  {activeStateNode.zillas.map((z) => (
                    <option key={z.name} value={z.name}>
                      {z.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="gk-field">
                <label className="gk-label" htmlFor="reg-block">
                  {t.blockPanchayatLabel}
                </label>
                <select
                  id="reg-block"
                  required
                  className="gk-select"
                  value={regBlock}
                  onChange={(e) => handleBlockChange(e.target.value)}
                >
                  {activeZillaNode.blocks.map((b) => (
                    <option key={b.name} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="gk-field">
                <label className="gk-label" htmlFor="reg-village">
                  {t.villagePanchayatLabel}
                </label>
                <select
                  id="reg-village"
                  required
                  className="gk-select"
                  value={regVillageName}
                  onChange={(e) => handleVillageChange(e.target.value)}
                >
                  {activeBlockNode.villages.map((v) => (
                    <option key={v.name} value={v.name}>
                      {v.name}
                    </option>
                  ))}
                </select>
              </div>

              {signupCategory === 'people' && (
                <>
                  <div className="gk-field">
                    <label className="gk-label" htmlFor="reg-habitation">
                      {t.habitationLabel} *
                    </label>
                    <input
                      id="reg-habitation"
                      type="text"
                      required
                      className="gk-input"
                      placeholder="e.g., Perumal Koil Street"
                      value={regHabitation}
                      onChange={(e) => setRegHabitation(e.target.value)}
                    />
                  </div>

                  {/* Opt-in as Village Field Worker */}
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10,
                      padding: 12,
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: regOptAsWorker ? 'var(--sage-soft)' : 'var(--muted)',
                      border: `1px solid ${regOptAsWorker ? 'var(--sage)' : 'var(--border)'}`,
                      marginBottom: 14,
                      cursor: 'pointer',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={regOptAsWorker}
                      onChange={(e) => setRegOptAsWorker(e.target.checked)}
                      style={{ width: 20, height: 20, marginTop: 2, accentColor: 'var(--sage)' }}
                    />
                    <span>{t.optAsWorkerLabel}</span>
                  </label>
                </>
              )}
            </>
          )}

          {(regOptAsWorker || signupCategory === 'officials') && (
            <div className="gk-field">
              <label className="gk-label" htmlFor="reg-trade">
                {t.tradeOrRoleLabel} {regOptAsWorker ? '*' : ''}
              </label>
              <input
                id="reg-trade"
                type="text"
                required={regOptAsWorker}
                className="gk-input"
                placeholder={
                  signupCategory === 'people'
                    ? 'e.g., Mason / Plumber'
                    : 'e.g., Panchayat Officer'
                }
                value={regTrade}
                onChange={(e) => setRegTrade(e.target.value)}
              />
            </div>
          )}

          <div className="gk-field">
            <label className="gk-label" htmlFor="reg-pin">
              {t.createPinLabel} *
            </label>
            <input
              id="reg-pin"
              type="password"
              inputMode="numeric"
              maxLength={6}
              required
              className="gk-input"
              placeholder="4-6 digits"
              value={regPin}
              onChange={(e) => setRegPin(e.target.value)}
            />
          </div>

          <div className="gk-field">
            <label className="gk-label" htmlFor="reg-confirm-pin">
              {t.confirmPinLabel} *
            </label>
            <input
              id="reg-confirm-pin"
              type="password"
              inputMode="numeric"
              maxLength={6}
              required
              className="gk-input"
              placeholder="Re-enter PIN"
              value={regConfirmPin}
              onChange={(e) => setRegConfirmPin(e.target.value)}
            />
          </div>

          <div className="gk-field">
            <label className="gk-label" htmlFor="reg-password">
              {t.createPasswordLabel} {signupCategory === 'people' ? '*' : ''}
            </label>
            <input
              id="reg-password"
              type="password"
              required={signupCategory === 'people'}
              className="gk-input"
              placeholder={signupCategory === 'people' ? 'Create password' : 'Default: grama@123'}
              value={regPassword}
              onChange={(e) => setRegPassword(e.target.value)}
            />
          </div>

          {selectedRole === 'official' && (
            <div className="gk-alert gk-alert-warning" style={{ marginBottom: 14, padding: 10 }}>
              <ShieldCheck size={18} color="var(--warning)" />
              <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                {t.pendingPresidentDesc}
              </span>
            </div>
          )}

          {selectedRole !== 'nodal' && (
            <div className="gk-alert gk-alert-sage" style={{ marginBottom: 14, padding: 10 }}>
              <span style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                {t.villageLockedHint}
              </span>
            </div>
          )}

          {errorMsg && (
            <div className="gk-alert gk-alert-danger" style={{ marginBottom: 14, padding: 12 }}>
              <AlertCircle size={18} color="var(--danger)" />
              <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{errorMsg}</span>
            </div>
          )}

          <button type="submit" className="gk-btn gk-btn-primary" style={{ width: '100%' }}>
            <UserPlus size={18} />
            <span>{t.registerAndEnterBtn}</span>
          </button>
        </form>
      )}
    </div>
  );
};
