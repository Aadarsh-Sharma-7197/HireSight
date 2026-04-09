import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Mail, Calendar, Hash, ShieldCheck, User } from 'lucide-react';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

export default function ProfilePage() {
  const { user } = useAuth();
  
  if (!user) return null;

  const joinDate = user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  }) : 'Recently joined';

  const initial = user.name?.charAt(0).toUpperCase() || 'U';

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header section */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ease: [0.16, 1, 0.3, 1] }}
        className="mb-10"
      >
        <h1 className="text-2xl font-bold text-text font-[family-name:var(--font-display)] tracking-tight">
          Your Profile
        </h1>
        <p className="text-text-light mt-1.5">
          Manage your account details and view access parameters.
        </p>
      </motion.div>

      {/* Profile Overview Card */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <Card padding="none" className="overflow-hidden border border-border">
          {/* Cover gradient */}
          <div className="h-32 bg-surface-secondary border-b border-border relative overflow-hidden">
             <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
          </div>
          
          <div className="px-8 pb-10">
            {/* Avatar overlay */}
            <div className="relative -mt-16 flex items-end justify-between mb-8">
              <div className="w-32 h-32 rounded-2xl bg-surface border-[4px] border-surface shadow-[var(--shadow-md)] flex items-center justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-surface-tertiary flex items-center justify-center">
                    <span className="text-5xl font-bold text-text font-[family-name:var(--font-display)]">{initial}</span>
                  </div>
              </div>
              <div className="mb-2">
                 <Badge variant="neutral" className="bg-surface-secondary text-text-light border-border">
                   <ShieldCheck className="w-3.5 h-3.5 mr-1.5 text-text-lighter" />
                   Verified Student
                 </Badge>
              </div>
            </div>

            {/* Main Info */}
            <div className="space-y-1 mb-10">
              <h2 className="text-3xl font-bold font-[family-name:var(--font-display)] tracking-tight text-text">
                {user.name}
              </h2>
              <div className="flex items-center gap-2 text-text-light">
                 <Mail className="w-4 h-4 text-text-lighter" />
                 <span>{user.email}</span>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
               {/* Readonly details boxes */}
               <div className="p-5 rounded-lg border border-border-light bg-surface-secondary/50 flex gap-4">
                  <div className="w-10 h-10 rounded-md bg-surface border border-border flex items-center justify-center shrink-0">
                    <Hash className="w-5 h-5 text-text-lighter" />
                  </div>
                  <div>
                    <p className="label-caps text-text-lighter" style={{ fontSize: '0.65rem' }}>Account ID</p>
                    <p className="text-sm font-medium font-[family-name:var(--font-mono)] text-text truncate mt-0.5">
                      {user.id || user._id || 'user_id_pending'}
                    </p>
                  </div>
               </div>

               <div className="p-5 rounded-lg border border-border-light bg-surface-secondary/50 flex gap-4">
                  <div className="w-10 h-10 rounded-md bg-surface border border-border flex items-center justify-center shrink-0">
                    <Calendar className="w-5 h-5 text-text-lighter" />
                  </div>
                  <div>
                    <p className="label-caps text-text-lighter" style={{ fontSize: '0.65rem' }}>Member Since</p>
                    <p className="text-sm font-medium text-text mt-0.5">
                      {joinDate}
                    </p>
                  </div>
               </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
