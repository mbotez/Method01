import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Award, CheckCircle2, Loader2 } from 'lucide-react';

interface AdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdvisorModal: React.FC<AdvisorModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [credentials, setCredentials] = useState('');
  const [socialUrl, setSocialUrl] = useState('');
  const [bio, setBio] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please provide your name and email.');
      return;
    }
    setLoading(true);
    setError(null);

    try {
      // Simulate submission or save to backend / feedback
      await new Promise(resolve => setTimeout(resolve, 800));
      setSubmitted(true);
    } catch (err: any) {
      setError(err?.message || 'Failed to submit application.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-black/10 relative space-y-6 max-h-[90vh] overflow-y-auto"
        >
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center text-gray-500 hover:text-black transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-black/5 flex items-center justify-center mx-auto text-venus-accent">
              <Award className="w-6 h-6" />
            </div>
            <h2 className="text-xl font-black uppercase tracking-tight text-black">
              Apply as Skincare Advisor
            </h2>
            <p className="text-xs text-black/60">
              Join our expert network to curate routines, review formulations, and guide the community.
            </p>
          </div>

          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-black uppercase tracking-tight text-black">
                Application Submitted!
              </h3>
              <p className="text-xs text-black/60 leading-relaxed">
                Thank you for applying. Our review committee will evaluate your credentials and reach out via email shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="w-full bg-black text-white py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-black/40 block mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Dr. Jane Doe"
                  className="w-full bg-black/5 border border-black/10 rounded-xl px-4 py-3 text-xs font-medium outline-none focus:border-black transition-colors"
                />
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-black/40 block mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-black/5 border border-black/10 rounded-xl px-4 py-3 text-xs font-medium outline-none focus:border-black transition-colors"
                />
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-black/40 block mb-1.5">
                  Professional Credentials / Experience
                </label>
                <input
                  type="text"
                  required
                  value={credentials}
                  onChange={(e) => setCredentials(e.target.value)}
                  placeholder="e.g. Esthetician, Dermatologist, Formulation Chemist"
                  className="w-full bg-black/5 border border-black/10 rounded-xl px-4 py-3 text-xs font-medium outline-none focus:border-black transition-colors"
                />
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-black/40 block mb-1.5">
                  TikTok / Instagram / Portfolio URL
                </label>
                <input
                  type="url"
                  value={socialUrl}
                  onChange={(e) => setSocialUrl(e.target.value)}
                  placeholder="https://instagram.com/yourhandle"
                  className="w-full bg-black/5 border border-black/10 rounded-xl px-4 py-3 text-xs font-medium outline-none focus:border-black transition-colors"
                />
              </div>

              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-black/40 block mb-1.5">
                  Short Bio & Philosophy
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell us about your skincare approach..."
                  className="w-full bg-black/5 border border-black/10 rounded-xl px-4 py-3 text-xs font-medium outline-none focus:border-black transition-colors resize-none"
                />
              </div>

              {error && (
                <p className="text-venus-accent text-xs font-bold text-center">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white py-3.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-neutral-800 transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2 shadow-md"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting Application...</span>
                  </>
                ) : (
                  <span>Submit Application</span>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
