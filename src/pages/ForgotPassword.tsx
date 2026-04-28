import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Loader2, ArrowLeft, CheckCircle, Users } from 'lucide-react';

export function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // API call simulation to send recovery code
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Here you would integrate with your authentication service
      // await authService.requestPasswordReset(email);

      setIsSent(true);
    } catch {
      setError('Error sending code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToLogin = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-dark to-brand-slate flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-brand-white rounded-2xl shadow-elevation-2 overflow-hidden">
          <div className="bg-brand-dark py-6 sm:py-8 px-6 sm:px-8 flex flex-col items-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br from-brand-slate to-brand-steel flex items-center justify-center mb-4">
              <Users className="w-8 h-8 sm:w-10 sm:h-10 text-brand-white" />
            </div>
            <h1 className="font-display font-bold text-lg sm:text-xl text-brand-white">ReactJS Atomic Design</h1>
            <p className="text-brand-white/70 mt-1 text-sm sm:text-base text-center">
              Customer management system
            </p>
          </div>
          <div className="p-6 sm:p-8">
            {isSent ? (
              <div className="text-center space-y-6">
                <div className="flex justify-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-status-success/10 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-7 h-7 sm:w-8 sm:h-8 text-status-success" />
                  </div>
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-text-primary mb-2">
                    Code sent!
                  </h2>
                  <p className="text-sm text-text-secondary">
                    Check your email <strong>{email}</strong> to receive the password recovery code.
                  </p>
                </div>
                <button
                  onClick={handleBackToLogin}
                  className="w-full h-11 bg-brand-dark hover:bg-brand-darker text-brand-white font-semibold rounded-lg transition-all duration-200 ease-out-expo flex items-center justify-center shadow-elevation-2 hover:shadow-elevation-3 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to login
                </button>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <button
                    onClick={handleBackToLogin}
                    className="flex items-center text-sm text-text-muted hover:text-text-primary transition-all duration-150 group"
                  >
                    <ArrowLeft className="w-4 h-4 mr-1 transition-transform duration-200 group-hover:-translate-x-0.5" />
                    Back to login
                  </button>
                </div>

                <div className="mb-6">
                  <h2 className="text-lg sm:text-xl font-semibold text-text-primary mb-2">
                    Recover password
                  </h2>
                  <p className="text-sm text-text-secondary">
                    Enter your registered email to receive a recovery code.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {error && (
                    <div className="bg-status-danger/10 text-status-danger text-sm p-3 rounded-lg">
                      {error}
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1.5">
                      Email
                    </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full h-11 pl-11 pr-4 bg-white border border-brand-slate rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-slate/30 focus:border-brand-slate transition-all duration-150"
                      required
                    />
                  </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-11 bg-brand-dark hover:bg-brand-darker text-brand-white font-semibold rounded-lg transition-all duration-200 ease-out-expo flex items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed shadow-elevation-2 hover:shadow-elevation-3 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] group"
                  >
                    {isLoading ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        <span>Send code</span>
                        <svg
                          className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              </>
            )}

            <div className="mt-8 pt-6 border-t border-brand-slate/50 flex items-center justify-between">
              <span className="text-xs text-text-muted">
                © 2026 ReactJS Atomic Design
              </span>
              <span className="text-xs px-2 py-1 bg-brand-sky/30 text-text-secondary rounded-md font-medium">
                v1.0.0
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
