import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Eye, EyeSlash } from '@phosphor-icons/react/dist/ssr';
import { useMutation } from '@tanstack/react-query';
import { login, signup } from '../../api/auth.api';
import { useToast } from '../../components/toast';
import { tokenStore } from '../../api/tokenStore';
import { useNavigate } from 'react-router';

type Mode = 'login' | 'signup';
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function validateFormData(data: {
  userName: string;
  email: string;
  password: string;
  confirmPassword: string;
  mode: Mode;
}): { valid: boolean; msg: string | null } {
  if (!EMAIL_REGEX.test(data.email)) {
    return {
      valid: false,
      msg: 'Email is not valid!',
    };
  }

  if (data.password.length < 8) {
    return {
      valid: false,
      msg: 'Password must be atleast 8 characters!',
    };
  }

  if (data.mode == 'signup' && data.userName.length < 3) {
    return {
      valid: false,
      msg: 'User name must be atleast 3 characters!',
    };
  }

  if (data.mode == 'signup' && data.confirmPassword != data.password) {
    return {
      valid: false,
      msg: 'Passwords dont match!',
    };
  }

  return { valid: true, msg: null };
}

const defaultData = {
  userName: '',
  email: '',
  password: '',
  confirmPassword: '',
};

export default function Auth() {
  const [data, setData] = useState(defaultData);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [mode, setMode] = useState<Mode>('login');
  const { toast } = useToast();
  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      tokenStore.set(data.accessToken);
      toast({ type: 'info', msg: 'login success' });
      navigate("/");
    },
    onError: (e) => {
      toast({ type: 'danger', msg: e.message });
    },
  });

  const signUpMutation = useMutation({
    mutationFn: signup,
    onSuccess: () => {
      toast({
        type: 'info',
        msg: 'Signup successful! Please login to continue',
      });
    },
    onError: (e) => {
      toast({ type: 'danger', msg: e.message });
    },
  });

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const { valid, msg } = validateFormData({ ...data, mode });
    if (!valid) {
      toast({ type: 'warning', msg: msg ?? '' });
      return;
    }

    if (mode == 'login') {
      loginMutation.mutate({ email: data.email, password: data.password });
    } else {
      signUpMutation.mutate({
        email: data.email,
        password: data.password,
        userName: data.userName,
      });
    }
    setData(defaultData);
  }

  return (
    <main className="grid min-h-dvh grid-cols-[minmax(280px,0.85fr)_minmax(420px,1.15fr)] bg-surface text-foreground max-[760px]:grid-cols-1">
      <aside className="relative flex min-h-dvh flex-col overflow-hidden border-r border-border bg-rail p-10 max-[760px]:hidden">
        <Link
          to="/"
          className="flex w-fit items-center gap-3 text-lg font-semibold tracking-tight"
        >
          <BrandMark />
          sttacked
          <span className="-ml-2 self-start font-mono text-[10px] text-muted">
            ®
          </span>
        </Link>

        <div className="absolute top-1/2 right-10 left-10 z-10 max-w-md -translate-y-1/2">
          <h1 className="text-5xl leading-[1.08] font-medium tracking-[-0.06em]">
            Conversations, Messages, Thoughts
          </h1>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
            in this quiet place.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="absolute right-[-90px] bottom-[18%] grid rotate-[-15deg] grid-cols-3 gap-3 opacity-70"
        >
          {Array.from({ length: 9 }, (_, index) => (
            <span
              key={index}
              className={`block size-20 border border-border ${index === 4 ? 'bg-accent' : index === 1 ? 'bg-secondary' : 'bg-transparent'}`}
            />
          ))}
        </div>
      </aside>

      <section className="flex min-h-dvh flex-col">
        <header className="flex items-center justify-between border-b border-border px-8 py-6 min-[761px]:invisible min-[761px]:border-0 min-[761px]:py-0">
          <Link
            to="/"
            className="flex items-center gap-3 text-lg font-semibold tracking-tight"
          >
            <BrandMark /> sttacked
          </Link>
          <span className="font-mono text-[10px] tracking-widest text-muted">
            01 / 02
          </span>
        </header>

        <div className="flex flex-1 items-center justify-center px-8 py-12 max-[760px]:items-start max-[520px]:px-5 max-[520px]:py-8">
          <div className="w-full max-w-[440px]">
            <p className="mb-3 font-mono text-xs tracking-[0.18em] text-accent uppercase">
              {mode === 'login' ? 'Welcome back' : 'Make yourself at home'}
            </p>
            <h2 className="text-4xl font-medium tracking-[-0.05em]">
              {mode === 'login' ? 'Sign in.' : 'Create account.'}
            </h2>
            {/*<p className="mt-3 text-sm leading-relaxed text-muted">
              {mode === 'login'
                ? 'Pick up right where your conversations left off.'
                : 'Start a space for the conversations that matter.'}
            </p>*/}

            <div
              className="mt-9 grid grid-cols-2 border border-border"
              role="tablist"
              aria-label="Account access"
            >
              {(['login', 'signup'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={mode === tab}
                  onClick={() => {
                    setShowPassword(false);
                    setShowConfirmPassword(false);
                    setMode(tab);
                  }}
                  className={`min-h-12 cursor-pointer border-border font-mono text-xs font-medium tracking-widest uppercase transition-colors ${tab === 'signup' ? 'border-l' : ''} ${mode === tab ? 'bg-selected text-accent' : 'text-muted hover:bg-hover hover:text-foreground'}`}
                >
                  {tab === 'login' ? 'Log in' : 'Sign up'}
                </button>
              ))}
            </div>

            <form className="mt-7" onSubmit={handleSubmit}>
              {mode === 'signup' && (
                <label className="mb-6 block">
                  <span className="mb-2 block font-mono text-xs tracking-[0.14em] text-muted uppercase">
                    User Name
                  </span>
                  <input
                    onChange={(e) => {
                      setData({ ...data, userName: e.target.value });
                    }}
                    value={data.userName}
                    autoComplete="name"
                    required
                    minLength={3}
                    type="text"
                    placeholder="A unique username"
                    className="h-12 w-full border border-border bg-panel px-4 text-sm text-foreground outline-none placeholder:text-muted"
                  />
                </label>
              )}
              <label className="mb-6 block">
                <span className="mb-2 block font-mono text-xs tracking-[0.14em] text-muted uppercase">
                  Email address
                </span>
                <input
                  onChange={(e) => setData({ ...data, email: e.target.value })}
                  autoComplete="email"
                  required
                  value={data.email}
                  type="email"
                  placeholder="you@example.com"
                  className="h-12 w-full border border-border bg-panel px-4 text-sm text-foreground outline-none placeholder:text-muted"
                />
              </label>
              <label className="block">
                <span className="mb-2 block font-mono text-xs tracking-[0.14em] text-muted uppercase">
                  Password
                </span>
                <div className="relative">
                  <input
                    onChange={(e) =>
                      setData({ ...data, password: e.target.value })
                    }
                    autoComplete={
                      mode === 'login' ? 'current-password' : 'new-password'
                    }
                    value={data.password}
                    required
                    minLength={8}
                    type={showPassword ? 'text' : 'password'}
                    placeholder="At least 8 characters"
                    className="h-12 w-full border border-border bg-panel px-4 pr-12 text-sm text-foreground outline-none placeholder:text-muted"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setShowPassword(!showPassword);
                    }}
                    aria-label={
                      showPassword ? 'Hide password' : 'Show password'
                    }
                    className="absolute inset-y-0 right-0 flex w-12 cursor-pointer items-center justify-center text-muted hover:text-foreground"
                  >
                    {showPassword ? (
                      <EyeSlash size={18} aria-hidden="true" />
                    ) : (
                      <Eye size={18} aria-hidden="true" />
                    )}
                  </button>
                </div>
              </label>

              {mode === 'signup' && (
                <label className="mt-6 block">
                  <span className="mb-2 block font-mono text-xs tracking-[0.14em] text-muted uppercase">
                    Confirm password
                  </span>
                  <div className="relative">
                    <input
                      onChange={(e) =>
                        setData({ ...data, confirmPassword: e.target.value })
                      }
                      autoComplete="new-password"
                      value={data.confirmPassword}
                      required
                      minLength={8}
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Re-enter your password"
                      className="h-12 w-full border border-border bg-panel px-4 pr-12 text-sm text-foreground outline-none placeholder:text-muted"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        setShowConfirmPassword(!showConfirmPassword);
                      }}
                      aria-label={
                        showConfirmPassword
                          ? 'Hide confirm password'
                          : 'Show confirm password'
                      }
                      className="absolute inset-y-0 right-0 flex w-12 cursor-pointer items-center justify-center text-muted hover:text-foreground"
                    >
                      {showConfirmPassword ? (
                        <EyeSlash size={18} aria-hidden="true" />
                      ) : (
                        <Eye size={18} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </label>
              )}

              {mode === 'login' && (
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    className="cursor-pointer text-xs text-muted underline decoration-border underline-offset-4 hover:text-accent"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              <button
                disabled={
                  mode == 'login'
                    ? loginMutation.isPending
                    : signUpMutation.isPending
                }
                type="submit"
                className="mt-7 flex h-12 w-full cursor-pointer items-center justify-between bg-accent px-4 font-mono text-xs tracking-widest text-on-accent uppercase transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span>
                  {mode === 'login'
                    ? 'Log in to your space'
                    : 'Create your account'}
                </span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-muted">
              {mode === 'login'
                ? 'New to sttacked?'
                : 'Already have an account?'}{' '}
              <button
                type="button"
                onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                className="cursor-pointer font-medium text-accent underline decoration-border underline-offset-4 hover:text-accent-hover"
              >
                {mode === 'login' ? 'Create an account' : 'Log in'}
              </button>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function BrandMark() {
  return (
    <span aria-hidden="true" className="flex flex-col gap-[3px]">
      <span className="h-[4px] w-[18px] -skew-y-[15deg] bg-secondary" />
      <span className="h-[4px] w-[18px] -skew-y-[15deg] bg-tertiary" />
      <span className="h-[4px] w-[18px] -skew-y-[15deg] bg-accent" />
    </span>
  );
}
