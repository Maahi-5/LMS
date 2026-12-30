import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  GraduationCap, 
  Users, 
  Bell, 
  ShieldCheck, 
  LineChart, 
  Clock, 
  CreditCard,
  ChevronRight,
  Menu,
  X,
  Library,
  Laptop,
  Lock,
  ArrowRight,
  CheckCircle2,
  User,
  Mail,
  ArrowLeft,
  Home,
  LayoutDashboard,
  ClipboardList,
  Megaphone,
  HelpCircle,
  FileText,
  Calendar,
  LogOut,
  Search,
  Settings,
  TrendingUp,
  BarChart3,
  Book,
  ArrowRightLeft,
  RotateCcw,
  Music,
  Globe,
  FileVideo,
  DollarSign,
  AlertCircle,
  Award,
  Atom,
  Calculator,
  FlaskConical,
  Upload,
  Trash2,
  MoreVertical,
  Download,
  Image,
  Plus,
  Edit2,
  Zap,
  MessageSquare,
} from 'lucide-react';

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number, key?: React.Key }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

const ContactTeacherModal = ({ isOpen, onClose, message, setMessage }: { isOpen: boolean, onClose: () => void, message: string, setMessage: (m: string) => void }) => {
  const [sent, setSent] = useState(false);
  const [teacher, setTeacher] = useState('Dr. Sarah Smith (Mathematics)');
  const [error, setError] = useState('');

  React.useEffect(() => {
    if (isOpen) {
      setSent(false);
      setError('');
    }
  }, [isOpen]);

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} onClick={(e) => e.stopPropagation()} className="bg-white w-full max-w-md rounded-[40px] shadow-2xl overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold text-slate-900">Contact Teacher</h3>
            <p className="text-xs text-slate-500 font-medium">Send a message to your child's teacher</p>
          </div>
          <button type="button" onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>
        {sent ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <p className="text-base font-bold text-slate-900">Message Sent</p>
              <p className="text-xs text-slate-500 mt-1">Your message has been delivered to <strong>{teacher}</strong>.</p>
            </div>
            <button type="button" onClick={onClose} className="w-full py-3.5 rounded-2xl bg-violet-600 text-white font-bold hover:bg-violet-700 transition-all">
              Done
            </button>
          </div>
        ) : (
          <div className="p-8 space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Select Teacher</label>
              <select
                value={teacher}
                onChange={(e) => setTeacher(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
              >
                <option>Dr. Sarah Smith (Mathematics)</option>
                <option>Prof. Michael Chen (Physics)</option>
                <option>Ms. Emily Davis (English)</option>
                <option>Dr. Vishta Patel (Chemistry)</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Message</label>
              <textarea 
                value={message}
                onChange={(e) => { setMessage(e.target.value); setError(''); }}
                placeholder="Type your message here..." 
                rows={4} 
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
              ></textarea>
              {error && <p className="text-xs text-rose-600 font-medium mt-1.5 ml-1">{error}</p>}
            </div>
            <button 
              type="button"
              onClick={() => {
                if (!message.trim()) {
                  setError('Please enter a message before sending.');
                  return;
                }
                setMessage('');
                setSent(true);
              }}
              className="w-full py-4 rounded-2xl bg-violet-600 text-white font-bold shadow-xl shadow-violet-200 hover:bg-violet-700 transition-all flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              Send Message
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

const FeePaymentModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [feeMethod, setFeeMethod] = useState<'card' | 'paypal'>('card');
  const [feePaid, setFeePaid] = useState(false);

  React.useEffect(() => {
    if (isOpen) setFeePaid(false);
  }, [isOpen]);

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-md rounded-[40px] shadow-2xl overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold text-slate-900">School Fee Payment</h3>
            <p className="text-xs text-slate-500 font-medium">Outstanding Balance: {feePaid ? '$0.00' : '$1,250.00'}</p>
          </div>
          <button type="button" onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>
        <div className="p-8 space-y-6">
          {feePaid ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-slate-900">Payment Successful</h4>
              <p className="text-xs text-slate-500">Your payment of $1,250.00 via {feeMethod === 'card' ? 'Card' : 'PayPal'} has been processed. A receipt has been sent to your email.</p>
              <button type="button" onClick={onClose} className="w-full py-3.5 rounded-2xl bg-violet-600 text-white font-bold hover:bg-violet-700 transition-all">
                Done
              </button>
            </div>
          ) : (
            <>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tuition Fee</span>
                  <span className="text-sm font-bold text-slate-900">$1,000.00</span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Library Fee</span>
                  <span className="text-sm font-bold text-slate-900">$150.00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Sports Fee</span>
                  <span className="text-sm font-bold text-slate-900">$100.00</span>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Payment Method</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFeeMethod('card')}
                    className={`p-3 rounded-xl border-2 flex items-center gap-2 transition-all ${feeMethod === 'card' ? 'border-violet-600 bg-violet-50' : 'border-slate-200 hover:bg-slate-50'}`}
                  >
                    <CreditCard className={`w-4 h-4 ${feeMethod === 'card' ? 'text-violet-600' : 'text-slate-400'}`} />
                    <span className={`text-xs font-bold ${feeMethod === 'card' ? 'text-violet-900' : 'text-slate-700'}`}>Card</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFeeMethod('paypal')}
                    className={`p-3 rounded-xl border-2 flex items-center gap-2 transition-all ${feeMethod === 'paypal' ? 'border-violet-600 bg-violet-50' : 'border-slate-200 hover:bg-slate-50'}`}
                  >
                    <Globe className={`w-4 h-4 ${feeMethod === 'paypal' ? 'text-violet-600' : 'text-slate-400'}`} />
                    <span className={`text-xs font-bold ${feeMethod === 'paypal' ? 'text-violet-900' : 'text-slate-700'}`}>PayPal</span>
                  </button>
                </div>
              </div>
              <button 
                type="button"
                onClick={() => setFeePaid(true)}
                className="w-full py-4 rounded-2xl bg-emerald-600 text-white font-bold shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-5 h-5" />
                Pay $1,250.00 with {feeMethod === 'card' ? 'Card' : 'PayPal'}
              </button>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};

const PaymentModal = ({ 
  isOpen, 
  onClose, 
  course, 
  selectedMethod, 
  setSelectedMethod 
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  course: { name: string, cost: string } | null,
  selectedMethod: string,
  setSelectedMethod: (method: any) => void
}) => {
  const [paid, setPaid] = useState(false);

  React.useEffect(() => {
    if (isOpen) setPaid(false);
  }, [isOpen]);

  if (!isOpen || !course) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-md rounded-[40px] shadow-2xl overflow-hidden"
      >
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold text-slate-900">Secure Payment</h3>
            <p className="text-xs text-slate-500 font-medium">{course.name} • {course.cost}</p>
          </div>
          <button type="button" onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {paid ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-slate-900">Payment Successful!</h4>
              <p className="text-xs text-slate-500 mt-1">Your enrollment in <strong>{course.name}</strong> is confirmed.</p>
            </div>
            <button type="button" onClick={onClose} className="w-full py-3.5 rounded-2xl bg-violet-600 text-white font-bold hover:bg-violet-700 transition-all">
              Done
            </button>
          </div>
        ) : (
        <div className="p-8">
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
            {[
              { id: 'card', label: 'Card', icon: <CreditCard className="w-4 h-4" /> },
              { id: 'paypal', label: 'PayPal', icon: <Globe className="w-4 h-4" /> },
              { id: 'apple', label: 'Apple Pay', icon: <Laptop className="w-4 h-4" /> },
              { id: 'credits', label: 'Credits', icon: <Award className="w-4 h-4" /> },
            ].map((method) => (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  selectedMethod === method.id 
                    ? 'bg-violet-600 text-white shadow-lg shadow-violet-200' 
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                }`}
              >
                {method.icon}
                {method.label}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {selectedMethod === 'card' && (
              <>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Cardholder Name</label>
                  <input type="text" placeholder="John Doe" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Card Number</label>
                  <div className="relative">
                    <input type="text" placeholder="0000 0000 0000 0000" maxLength={19} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm" />
                    <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Expiry Date</label>
                    <input type="text" placeholder="MM/YY" maxLength={5} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">CVV</label>
                    <input type="password" placeholder="***" maxLength={3} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm" />
                  </div>
                </div>
              </>
            )}

            {selectedMethod === 'paypal' && (
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">PayPal Email</label>
                <div className="relative">
                  <input type="email" placeholder="your-email@example.com" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm" />
                  <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                </div>
                <p className="text-[10px] text-slate-400 mt-2 ml-1 italic">You will be redirected to PayPal to complete the transaction.</p>
              </div>
            )}

            {selectedMethod === 'apple' && (
              <div className="text-center py-4">
                <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Laptop className="w-8 h-8 text-white" />
                </div>
                <p className="text-sm font-bold text-slate-900 mb-1">Apple Pay</p>
                <p className="text-xs text-slate-500">Confirm payment with Touch ID or Face ID on your device.</p>
              </div>
            )}

            {selectedMethod === 'credits' && (
              <div className="bg-violet-50 p-6 rounded-3xl border border-violet-100 text-center">
                <p className="text-sm font-bold text-violet-900 mb-1">Available Credits: 120</p>
                <p className="text-xs text-violet-600">This certification will cost 50 credits.</p>
              </div>
            )}
          </div>

          <button 
            type="button"
            onClick={() => setPaid(true)}
            className="w-full mt-8 py-4 rounded-2xl bg-violet-600 text-white font-bold shadow-xl shadow-violet-200 hover:bg-violet-700 transition-all flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-5 h-5" />
            Complete Payment {course.cost}
          </button>
          
          <p className="text-[10px] text-slate-400 text-center mt-4">
            Your payment is secured with 256-bit SSL encryption.
          </p>
        </div>
        )}
      </motion.div>
    </div>
  );
};

const UserModal = ({ isOpen, onClose, onSave, user }: { isOpen: boolean, onClose: () => void, onSave: (u: any) => void, user?: any }) => {
  const [formData, setFormData] = useState(user || { name: '', email: '', role: 'student', status: 'active' });

  React.useEffect(() => {
    setFormData(user || { name: '', email: '', role: 'student', status: 'active' });
  }, [user]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-md rounded-[40px] shadow-2xl overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold text-slate-900">{user ? 'Edit User' : 'Add New User'}</h3>
            <p className="text-xs text-slate-500 font-medium">Configure user account details</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>
        <div className="p-8 space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Full Name</label>
            <input 
              type="text" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm" 
              placeholder="Enter full name"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Email Address</label>
            <input 
              type="email" 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm" 
              placeholder="user@school.edu"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Role</label>
              <select 
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="librarian">Librarian</option>
                <option value="administrator">Admin</option>
                <option value="parent">Parent</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Status</label>
              <select 
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>
          </div>
          <button 
            onClick={() => onSave(formData)}
            className="w-full py-4 rounded-2xl bg-violet-600 text-white font-bold shadow-xl shadow-violet-200 hover:bg-violet-700 transition-all flex items-center justify-center gap-2 mt-4"
          >
            {user ? <CheckCircle2 className="w-5 h-5" /> : <Upload className="w-5 h-5" />}
            {user ? 'Update User' : 'Create User'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const CourseModal = ({ isOpen, onClose, onSave, course }: { isOpen: boolean, onClose: () => void, onSave: (c: any) => void, course?: any }) => {
  const [formData, setFormData] = useState(course || { name: '', code: '', teacher: '', students: 0, status: 'active' });

  React.useEffect(() => {
    setFormData(course || { name: '', code: '', teacher: '', students: 0, status: 'active' });
  }, [course]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-md rounded-[40px] shadow-2xl overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold text-slate-900">{course ? 'Edit Course' : 'Add New Course'}</h3>
            <p className="text-xs text-slate-500 font-medium">Configure course details and assignments</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>
        <div className="p-8 space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Course Name</label>
            <input 
              type="text" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm" 
              placeholder="e.g. Advanced Physics"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Course Code</label>
            <input 
              type="text" 
              value={formData.code}
              onChange={(e) => setFormData({...formData, code: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm" 
              placeholder="e.g. PHYS-12"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Assigned Teacher</label>
            <input 
              type="text" 
              value={formData.teacher}
              onChange={(e) => setFormData({...formData, teacher: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm" 
              placeholder="Enter teacher name"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Students Enrolled</label>
              <input 
                type="number" 
                value={formData.students}
                onChange={(e) => setFormData({...formData, students: parseInt(e.target.value) || 0})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Status</label>
              <select 
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>
          <button 
            onClick={() => onSave(formData)}
            className="w-full py-4 rounded-2xl bg-violet-600 text-white font-bold shadow-xl shadow-violet-200 hover:bg-violet-700 transition-all flex items-center justify-center gap-2 mt-4"
          >
            {course ? <CheckCircle2 className="w-5 h-5" /> : <BookOpen className="w-5 h-5" />}
            {course ? 'Update Course' : 'Create Course'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const BookModal = ({ isOpen, onClose, onSave, book }: { isOpen: boolean, onClose: () => void, onSave: (b: any) => void, book?: any }) => {
  const [formData, setFormData] = useState(book || { title: '', author: '', isbn: '', category: '', copies: 1, available: 1, status: 'available' });

  React.useEffect(() => {
    setFormData(book || { title: '', author: '', isbn: '', category: '', copies: 1, available: 1, status: 'available' });
  }, [book]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-md rounded-[40px] shadow-2xl overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold text-slate-900">{book ? 'Edit Book' : 'Add New Book'}</h3>
            <p className="text-xs text-slate-500 font-medium">Manage library inventory and book details</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>
        <div className="p-8 space-y-4">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Book Title</label>
            <input 
              type="text" 
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm" 
              placeholder="e.g. The Great Gatsby"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Author</label>
            <input 
              type="text" 
              value={formData.author}
              onChange={(e) => setFormData({...formData, author: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm" 
              placeholder="e.g. F. Scott Fitzgerald"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">ISBN</label>
              <input 
                type="text" 
                value={formData.isbn}
                onChange={(e) => setFormData({...formData, isbn: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm" 
                placeholder="e.g. 978-0..."
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Category</label>
              <input 
                type="text" 
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm" 
                placeholder="e.g. Fiction"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Total Copies</label>
              <input 
                type="number" 
                value={formData.copies}
                onChange={(e) => setFormData({...formData, copies: parseInt(e.target.value) || 0})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Available</label>
              <input 
                type="number" 
                value={formData.available}
                onChange={(e) => setFormData({...formData, available: parseInt(e.target.value) || 0})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
              />
            </div>
          </div>
          <button 
            onClick={() => onSave(formData)}
            className="w-full py-4 rounded-2xl bg-violet-600 text-white font-bold shadow-xl shadow-violet-200 hover:bg-violet-700 transition-all flex items-center justify-center gap-2 mt-4"
          >
            {book ? <CheckCircle2 className="w-5 h-5" /> : <Library className="w-5 h-5" />}
            {book ? 'Update Book' : 'Add Book'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const formatFileSize = (bytes: number): string => {
  if (!bytes || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / Math.pow(1024, i);
  return `${value >= 10 || i === 0 ? value.toFixed(0) : value.toFixed(1)} ${units[i]}`;
};

const detectResourceType = (file: File): string => {
  const name = file.name.toLowerCase();
  const mime = file.type.toLowerCase();
  if (mime === 'application/pdf' || name.endsWith('.pdf')) return 'PDF';
  if (mime.startsWith('video/') || /\.(mp4|mov|avi|mkv|webm)$/.test(name)) return 'Video';
  if (mime.startsWith('audio/') || /\.(mp3|wav|ogg|m4a|flac)$/.test(name)) return 'Audio';
  if (/\.(epub|mobi|azw3)$/.test(name)) return 'E-Book';
  return 'PDF';
};

const getTeacherFileCategory = (file: File): 'pdf' | 'video' | 'image' | 'doc' => {
  const name = file.name.toLowerCase();
  const mime = file.type.toLowerCase();
  if (mime === 'application/pdf' || name.endsWith('.pdf')) return 'pdf';
  if (mime.startsWith('video/') || /\.(mp4|mov|avi|mkv|webm)$/.test(name)) return 'video';
  if (mime.startsWith('image/') || /\.(jpg|jpeg|png|gif|webp|svg|bmp)$/.test(name)) return 'image';
  return 'doc';
};

const triggerFileDownload = (url: string, fileName: string) => {
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

interface FileDropzoneProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
  multiple?: boolean;
  compact?: boolean;
  label?: string;
  helperText?: string;
}

const FileDropzone = ({
  files,
  onFilesChange,
  multiple = false,
  compact = false,
  label = 'Click or drag file to upload',
  helperText = 'Upload any file type from your computer',
}: FileDropzoneProps) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const dragCounter = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  const openPicker = () => {
    if (inputRef.current) {
      inputRef.current.value = '';
      inputRef.current.click();
    }
  };

  const handleSelected = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const incoming = Array.from(fileList);
    if (multiple) {
      const existingKeys = new Set(files.map((f) => `${f.name}-${f.size}-${f.lastModified}`));
      const uniqueNew = incoming.filter((f) => !existingKeys.has(`${f.name}-${f.size}-${f.lastModified}`));
      onFilesChange([...files, ...uniqueNew]);
    } else {
      onFilesChange([incoming[0]]);
    }
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current += 1;
    if (e.dataTransfer?.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer) {
      e.dataTransfer.dropEffect = 'copy';
    }
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current = Math.max(0, dragCounter.current - 1);
    if (dragCounter.current === 0) {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current = 0;
    setIsDragging(false);
    handleSelected(e.dataTransfer?.files ?? null);
  };

  const removeFile = (index: number) => {
    onFilesChange(files.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-3">
      <div
        role="button"
        tabIndex={0}
        onClick={openPicker}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openPicker();
          }
        }}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed text-center transition-all cursor-pointer group select-none ${
          compact ? 'rounded-2xl p-6' : 'rounded-[32px] p-10'
        } ${
          isDragging
            ? 'border-violet-600 bg-violet-50/80 ring-4 ring-violet-100'
            : files.length > 0
              ? 'border-emerald-300 bg-emerald-50/40 hover:border-violet-400'
              : 'border-slate-200 bg-slate-50/50 hover:border-violet-400 hover:bg-violet-50/30'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple={multiple}
          onChange={(e) => handleSelected(e.target.files)}
          className="hidden"
          tabIndex={-1}
        />
        {compact ? (
          <Upload
            className={`w-8 h-8 mx-auto mb-2 transition-colors ${
              isDragging ? 'text-violet-600 scale-110' : 'text-slate-400 group-hover:text-violet-600'
            }`}
          />
        ) : (
          <div
            className={`w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4 transition-transform ${
              isDragging ? 'scale-110 ring-2 ring-violet-400' : 'group-hover:scale-105'
            }`}
          >
            <Upload className="w-8 h-8 text-violet-600" />
          </div>
        )}
        <p className={`${compact ? 'text-xs' : 'text-sm'} font-bold text-slate-800 group-hover:text-violet-700`}>
          {isDragging ? 'Drop your file here' : files.length > 0 ? (multiple ? 'Add more files or drop here' : 'Click or drag to replace file') : label}
        </p>
        <p className={`${compact ? 'text-[10px]' : 'text-xs'} text-slate-500 mt-1`}>{helperText}</p>
      </div>

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((file, idx) => (
            <div
              key={`${file.name}-${file.size}-${file.lastModified}`}
              className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-white border border-emerald-200 shadow-sm"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div className="min-w-0 text-left">
                  <p className="text-xs font-bold text-slate-900 truncate" title={file.name}>{file.name}</p>
                  <p className="text-[10px] text-slate-500 font-medium truncate">
                    {formatFileSize(file.size)}{file.type ? ` • ${file.type}` : ''}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile(idx);
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0"
                title="Remove file"
                aria-label={`Remove ${file.name}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const DigitalResourceModal = ({ isOpen, onClose, onSave, resource }: { isOpen: boolean, onClose: () => void, onSave: (r: any, file?: File | null) => void, resource?: any }) => {
  const [formData, setFormData] = useState(resource || { title: '', type: 'PDF', size: '', access: 'Public' });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState('');

  React.useEffect(() => {
    setFormData(resource || { title: '', type: 'PDF', size: '', access: 'Public' });
    setSelectedFile(null);
    setError('');
  }, [resource, isOpen]);

  if (!isOpen) return null;

  const handleFileChange = (files: File[]) => {
    const file = files[0] || null;
    setSelectedFile(file);
    setError('');
    if (file) {
      const baseName = file.name.replace(/\.[^/.]+$/, '');
      setFormData((prev: any) => ({
        ...prev,
        title: prev.title?.trim() ? prev.title : baseName,
        size: formatFileSize(file.size),
        type: detectResourceType(file),
        fileName: file.name,
        mimeType: file.type || 'application/octet-stream',
      }));
    } else if (!resource) {
      setFormData((prev: any) => ({ ...prev, size: '', fileName: undefined, mimeType: undefined }));
    }
  };

  const handleSubmit = () => {
    if (!resource && !selectedFile && !formData.title?.trim()) {
      setError('Please select a file or enter a resource title.');
      return;
    }
    if (!formData.title?.trim()) {
      setError('Please enter a resource title.');
      return;
    }
    const payload = {
      ...formData,
      title: formData.title.trim(),
      size: selectedFile ? formatFileSize(selectedFile.size) : (formData.size || '—'),
      fileName: selectedFile ? selectedFile.name : formData.fileName,
      mimeType: selectedFile ? (selectedFile.type || 'application/octet-stream') : formData.mimeType,
    };
    onSave(payload, selectedFile);
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white w-full max-w-md max-h-[90vh] flex flex-col rounded-[40px] shadow-2xl overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center shrink-0">
          <div>
            <h3 className="text-xl font-bold text-slate-900">{resource ? 'Edit Resource' : 'Upload Resource'}</h3>
            <p className="text-xs text-slate-500 font-medium">Add or modify digital learning materials</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>
        <div className="p-8 space-y-4 overflow-y-auto">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Resource Title</label>
            <input 
              type="text" 
              value={formData.title}
              onChange={(e) => {
                setFormData({...formData, title: e.target.value});
                if (error) setError('');
              }}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm" 
              placeholder="e.g. Quantum Physics Notes"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Type</label>
              <select 
                value={formData.type}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
              >
                <option value="PDF">PDF Document</option>
                <option value="Video">Video Lecture</option>
                <option value="E-Book">E-Book</option>
                <option value="Audio">Audio Book</option>
                <option value="Link">Web Resource</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Access Level</label>
              <select 
                value={formData.access}
                onChange={(e) => setFormData({...formData, access: e.target.value})}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
              >
                <option value="Public">Public Access</option>
                <option value="Restricted">Restricted (Grade 12 Only)</option>
                <option value="Private">Private (Teachers Only)</option>
              </select>
            </div>
          </div>
          <FileDropzone
            files={selectedFile ? [selectedFile] : []}
            onFilesChange={handleFileChange}
            compact
            label={resource ? 'Click or drag a file to replace (optional)' : 'Click or drag file to upload'}
            helperText="Any file type from your computer"
          />
          {error && (
            <div className="flex items-center gap-2 text-xs font-medium text-rose-600 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
          <button 
            type="button"
            onClick={handleSubmit}
            className="w-full py-4 rounded-2xl bg-violet-600 text-white font-bold shadow-xl shadow-violet-200 hover:bg-violet-700 transition-all flex items-center justify-center gap-2 mt-4"
          >
            {resource ? <CheckCircle2 className="w-5 h-5" /> : <Upload className="w-5 h-5" />}
            {resource ? 'Update Resource' : 'Upload Now'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const downloadCsv = (filename: string, headers: string[], rows: (string | number)[][]) => {
  const escapeCell = (cell: string | number) => `"${String(cell).replace(/"/g, '""')}"`;
  const csv = [headers.map(escapeCell).join(','), ...rows.map((r) => r.map(escapeCell).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  triggerFileDownload(url, filename);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

interface UserProfileData {
  name: string;
  email: string;
  phone: string;
  role: 'student' | 'teacher' | 'parent' | 'librarian' | 'administrator';
  idNumber: string;
  department: string;
  advisor?: string;
  emergencyContact?: string;
  twoFactorEnabled: boolean;
}

const ProfileModal = ({
  isOpen,
  onClose,
  profile,
  onSave,
  onOpenSettings,
  onLogout,
  stats,
}: {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfileData;
  onSave: (updated: UserProfileData) => void;
  onOpenSettings: () => void;
  onLogout: () => void;
  stats: Array<{ label: string; value: string }>;
}) => {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile);
  const [savedNotice, setSavedNotice] = useState(false);

  React.useEffect(() => {
    setDraft(profile);
    setEditing(false);
    setSavedNotice(false);
  }, [profile, isOpen]);

  if (!isOpen) return null;

  const initials = profile.name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || profile.role[0].toUpperCase();

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-lg max-h-[90vh] flex flex-col rounded-[36px] shadow-2xl overflow-hidden"
      >
        <div className="bg-gradient-to-br from-violet-600 to-indigo-700 p-7 text-white relative shrink-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="absolute top-5 right-5 p-2 rounded-full bg-white/15 hover:bg-white/25 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-4 min-w-0 pr-8">
            <div className="w-16 h-16 rounded-2xl bg-white/20 border-2 border-white/40 flex items-center justify-center text-2xl font-extrabold shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <h3 className="text-xl font-bold truncate">{profile.name}</h3>
              <p className="text-xs text-violet-100 capitalize font-medium truncate">{profile.role} • {profile.idNumber}</p>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] font-bold uppercase tracking-wider">{profile.department}</span>
                {profile.twoFactorEnabled && (
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-400/25 text-emerald-100 text-[10px] font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> 2FA On
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="p-7 space-y-6 overflow-y-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {stats.map((s, i) => (
              <div key={i} className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                <p className="text-lg font-extrabold text-violet-700 truncate">{s.value}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider truncate">{s.label}</p>
              </div>
            ))}
          </div>

          {savedNotice && (
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Profile updated successfully.
            </div>
          )}

          {editing ? (
            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Full Name</label>
                <input
                  type="text"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Email</label>
                <input
                  type="email"
                  value={draft.email}
                  onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Phone</label>
                <input
                  type="tel"
                  value={draft.phone}
                  onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>
              {draft.emergencyContact !== undefined && (
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Emergency Contact</label>
                  <input
                    type="text"
                    value={draft.emergencyContact}
                    onChange={(e) => setDraft({ ...draft, emergencyContact: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
              )}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onSave(draft);
                    setEditing(false);
                    setSavedNotice(true);
                  }}
                  className="flex-1 py-3 rounded-xl bg-violet-600 text-white text-sm font-bold hover:bg-violet-700 transition-all"
                >
                  Save Profile
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDraft(profile);
                    setEditing(false);
                  }}
                  className="px-5 py-3 rounded-xl bg-slate-100 text-slate-600 text-sm font-bold hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3 bg-slate-50 rounded-2xl p-4 border border-slate-100 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-slate-500 font-medium">Email</span>
                <span className="font-bold text-slate-900 truncate">{profile.email}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500 font-medium">Phone</span>
                <span className="font-bold text-slate-900 truncate">{profile.phone}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500 font-medium">ID Number</span>
                <span className="font-bold text-slate-900 truncate">{profile.idNumber}</span>
              </div>
              {profile.advisor && (
                <div className="flex justify-between gap-4">
                  <span className="text-slate-500 font-medium">Advisor</span>
                  <span className="font-bold text-slate-900 truncate">{profile.advisor}</span>
                </div>
              )}
              {profile.emergencyContact && (
                <div className="flex justify-between gap-4">
                  <span className="text-slate-500 font-medium">Emergency Contact</span>
                  <span className="font-bold text-slate-900 truncate">{profile.emergencyContact}</span>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                setSavedNotice(false);
                setEditing(true);
              }}
              className="py-2.5 px-3 rounded-xl bg-violet-50 text-violet-700 text-xs font-bold hover:bg-violet-100 transition-all flex items-center justify-center gap-1.5"
            >
              <Edit2 className="w-3.5 h-3.5" /> Edit Info
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSettings();
              }}
              className="py-2.5 px-3 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-1.5"
            >
              <Settings className="w-3.5 h-3.5" /> Settings
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onLogout();
              }}
              className="py-2.5 px-3 rounded-xl bg-rose-50 text-rose-600 text-xs font-bold hover:bg-rose-100 transition-all flex items-center justify-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

interface SearchItem {
  id: string;
  label: string;
  subtitle: string;
  category: string;
  onSelect: () => void;
}

const GlobalSearchModal = ({
  isOpen,
  onClose,
  items,
}: {
  isOpen: boolean;
  onClose: () => void;
  items: SearchItem[];
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const matches = q
    ? items.filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
    : items.slice(0, 10);

  return (
    <div className="fixed inset-0 z-[120] flex items-start justify-center pt-20 p-4 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-xl rounded-[28px] shadow-2xl overflow-hidden border border-slate-100"
      >
        <div className="p-4 border-b border-slate-100 flex items-center gap-3">
          <Search className="w-5 h-5 text-violet-600 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
            }}
            placeholder="Search pages, courses, books, resources, students..."
            className="flex-1 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400" aria-label="Close search">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="max-h-96 overflow-y-auto p-3 space-y-1">
          {matches.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-400">
              No results found for "{query}".
            </div>
          ) : (
            matches.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  item.onSelect();
                  onClose();
                }}
                className="w-full flex items-center justify-between gap-3 p-3 rounded-2xl hover:bg-violet-50 text-left transition-colors group"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 group-hover:text-violet-700 truncate">{item.label}</p>
                  <p className="text-xs text-slate-500 truncate">{item.subtitle}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-slate-100 group-hover:bg-violet-100 text-[10px] font-bold text-slate-500 group-hover:text-violet-700 uppercase tracking-wider shrink-0">
                  {item.category}
                </span>
              </button>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
};

interface AccountSettingsState {
  emailNotifications: boolean;
  pushNotifications: boolean;
  twoFactorEnabled: boolean;
  compactMode: boolean;
  language: string;
}

const AccountSettingsModal = ({
  isOpen,
  onClose,
  settings,
  onSave,
  onOpenSystemSettings,
}: {
  isOpen: boolean;
  onClose: () => void;
  settings: AccountSettingsState;
  onSave: (next: AccountSettingsState) => void;
  onOpenSystemSettings?: () => void;
}) => {
  const [draft, setDraft] = useState(settings);
  const [saved, setSaved] = useState(false);

  React.useEffect(() => {
    setDraft(settings);
    setSaved(false);
  }, [settings, isOpen]);

  if (!isOpen) return null;

  const Toggle = ({ checked, onChange, label, desc }: { checked: boolean; onChange: () => void; label: string; desc: string }) => (
    <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
      <div className="min-w-0">
        <p className="text-sm font-bold text-slate-900 truncate">{label}</p>
        <p className="text-[11px] text-slate-500">{desc}</p>
      </div>
      <button
        type="button"
        onClick={onChange}
        aria-pressed={checked}
        className={`w-11 h-6 rounded-full transition-colors relative shrink-0 ${checked ? 'bg-violet-600' : 'bg-slate-300'}`}
      >
        <span className={`block w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
      </button>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-md max-h-[90vh] flex flex-col rounded-[36px] shadow-2xl overflow-hidden"
      >
        <div className="p-7 border-b border-slate-100 flex justify-between items-center shrink-0">
          <div>
            <h3 className="text-xl font-bold text-slate-900">Account Settings</h3>
            <p className="text-xs text-slate-500 font-medium">Manage preferences, alerts & security</p>
          </div>
          <button type="button" onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full" aria-label="Close settings">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>
        <div className="p-7 space-y-3 overflow-y-auto">
          <Toggle
            checked={draft.emailNotifications}
            onChange={() => setDraft({ ...draft, emailNotifications: !draft.emailNotifications })}
            label="Email Notifications"
            desc="Receive updates for assignments, due dates, and grades"
          />
          <Toggle
            checked={draft.pushNotifications}
            onChange={() => setDraft({ ...draft, pushNotifications: !draft.pushNotifications })}
            label="In-App Alerts"
            desc="Show real-time alerts and library reminders"
          />
          <Toggle
            checked={draft.twoFactorEnabled}
            onChange={() => setDraft({ ...draft, twoFactorEnabled: !draft.twoFactorEnabled })}
            label="Two-Factor Authentication"
            desc="Require a 6-digit verification code on sign in"
          />
          <Toggle
            checked={draft.compactMode}
            onChange={() => setDraft({ ...draft, compactMode: !draft.compactMode })}
            label="Compact Layout"
            desc="Reduce card padding to show more information"
          />
          <div className="pt-2">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Preferred Language</label>
            <select
              value={draft.language}
              onChange={(e) => setDraft({ ...draft, language: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 bg-white"
            >
              <option>English (US)</option>
              <option>English (UK)</option>
              <option>French</option>
              <option>Spanish</option>
            </select>
          </div>
          {saved && (
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Settings saved successfully.
            </div>
          )}
          <div className="flex flex-col gap-2 pt-3">
            <button
              type="button"
              onClick={() => {
                onSave(draft);
                setSaved(true);
              }}
              className="w-full py-3.5 rounded-2xl bg-violet-600 text-white font-bold shadow-lg shadow-violet-200 hover:bg-violet-700 transition-all"
            >
              Save Settings
            </button>
            {onOpenSystemSettings && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSystemSettings();
                }}
                className="w-full py-3 rounded-2xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200 transition-all"
              >
                Open Global System Settings
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const InfoModal = ({
  modal,
  onClose,
}: {
  modal: { title: string; subtitle?: string; content: React.ReactNode } | null;
  onClose: () => void;
}) => {
  if (!modal) return null;
  return (
    <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-lg max-h-[85vh] flex flex-col rounded-[36px] shadow-2xl overflow-hidden"
      >
        <div className="p-7 border-b border-slate-100 flex justify-between items-start gap-4 shrink-0">
          <div className="min-w-0">
            <h3 className="text-xl font-bold text-slate-900 truncate">{modal.title}</h3>
            {modal.subtitle && <p className="text-xs text-slate-500 font-medium mt-0.5 truncate">{modal.subtitle}</p>}
          </div>
          <button type="button" onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full shrink-0" aria-label="Close modal">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>
        <div className="p-7 overflow-y-auto text-sm text-slate-600 leading-relaxed space-y-4">
          {modal.content}
        </div>
        <div className="px-7 pb-7 pt-2 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 rounded-2xl bg-violet-600 text-white font-bold hover:bg-violet-700 transition-all"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [view, setView] = useState<'home' | 'login' | 'register' | 'student_dashboard' | 'teacher_dashboard' | 'parent_dashboard' | 'administrator_dashboard' | 'librarian_dashboard'>('home');
  const [activeTab, setActiveTab] = useState('home');
  const [loginRole, setLoginRole] = useState<'student' | 'teacher' | 'parent' | 'librarian' | 'administrator'>('student');
  const [is2FAPending, setIs2FAPending] = useState(false);
  const [twoFACode, setTwoFACode] = useState('');
  const [tempToken, setTempToken] = useState('');
  const [twoFAError, setTwoFAError] = useState('');
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginError, setLoginError] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regRole, setRegRole] = useState('');
  const [regError, setRegError] = useState('');
  const [performanceGradeFilter, setPerformanceGradeFilter] = useState('All Grades');
  const [performanceSearchQuery, setPerformanceSearchQuery] = useState('');
  const [users, setUsers] = useState([
    { id: '1', name: 'Dr. Sarah Smith', email: 'sarah.smith@school.edu', role: 'teacher', status: 'active' },
    { id: '2', name: 'John Doe', email: 'john.doe@school.edu', role: 'student', status: 'active' },
    { id: '3', name: 'Alice Johnson', email: 'alice.j@school.edu', role: 'student', status: 'active' },
    { id: '4', name: 'Michael Chen', email: 'm.chen@school.edu', role: 'teacher', status: 'inactive' },
    { id: '5', name: 'Emily Davis', email: 'e.davis@school.edu', role: 'librarian', status: 'active' },
  ]);
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [userFormData, setUserFormData] = useState({ name: '', email: '', role: 'student', status: 'active' });
  const [courses, setUsersCourses] = useState([
    { id: '1', name: 'Advanced Physics', code: 'PHYS-12', teacher: 'Dr. Sarah Smith', students: 45, status: 'active' },
    { id: '2', name: 'Modern Calculus', code: 'MATH-12', teacher: 'Prof. Michael Chen', students: 38, status: 'active' },
    { id: '3', name: 'English Literature', code: 'ENG-11', teacher: 'Ms. Emily Davis', students: 32, status: 'active' },
    { id: '4', name: 'World History', code: 'HIST-10', teacher: 'Mr. Robert Wilson', students: 28, status: 'inactive' },
  ]);
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState<any>(null);
  const [books, setBooks] = useState<any[]>([]);
  const [borrowRecords, setBorrowRecords] = useState<any[]>([]);
  const [issueStudentName, setIssueStudentName] = useState('');
  const [issueBookId, setIssueBookId] = useState('');
  const [returnBookId, setReturnBookId] = useState('');
  const [digitalResources, setDigitalResources] = useState<any[]>([]);
  const [uploadedResourceFiles, setUploadedResourceFiles] = useState<Record<string, { url: string; fileName: string }>>({});
  const [resourceFeedback, setResourceFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [teacherUploadCourse, setTeacherUploadCourse] = useState('Grade 12 Modern Calculus');
  const [teacherUploadType, setTeacherUploadType] = useState('Lecture Notes (PDF)');
  const [teacherUploadTitle, setTeacherUploadTitle] = useState('');
  const [teacherUploadDescription, setTeacherUploadDescription] = useState('');
  const [teacherUploadFiles, setTeacherUploadFiles] = useState<File[]>([]);
  const [teacherUploadNotify, setTeacherUploadNotify] = useState(false);
  const [teacherUploadSchedule, setTeacherUploadSchedule] = useState(false);
  const [teacherUploadFeedback, setTeacherUploadFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [teacherRecentUploads, setTeacherRecentUploads] = useState<Array<{ id: string; name: string; title?: string; course?: string; type: 'pdf' | 'video' | 'image' | 'doc'; size: string; date: string; url?: string }>>([
    { id: 'u1', name: 'Calculus_Week4.pdf', type: 'pdf', size: '2.4 MB', date: '2 hours ago' },
    { id: 'u2', name: 'Physics_Lab_Intro.mp4', type: 'video', size: '45.8 MB', date: 'Yesterday' },
    { id: 'u3', name: 'Biology_Syllabus.pdf', type: 'pdf', size: '1.1 MB', date: '2 days ago' },
    { id: 'u4', name: 'Algebra_Quiz_1.docx', type: 'doc', size: '850 KB', date: '3 days ago' },
  ]);

  // Fetch data from backend
  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const [booksRes, recordsRes, resourcesRes] = await Promise.all([
          fetch('/api/library/books'),
          fetch('/api/library/records'),
          fetch('/api/library/resources')
        ]);
        if (booksRes.ok) setBooks(await booksRes.json());
        if (recordsRes.ok) setBorrowRecords(await recordsRes.json());
        if (resourcesRes.ok) setDigitalResources(await resourcesRes.json());
      } catch (error) {
        console.error('Error fetching library data:', error);
      }
    };
    fetchData();
  }, []);
  const [showBookModal, setShowBookModal] = useState(false);
  const [editingBook, setEditingBook] = useState<any>(null);
  const [showResourceModal, setShowResourceModal] = useState(false);
  const [editingResource, setEditingResource] = useState<any>(null);
  const [systemSettings, setSystemSettings] = useState({
    schoolName: 'Smartspace Academy',
    academicYear: '2025-2026',
    allowRegistration: true,
    maintenanceMode: false,
    notificationEmail: 'admin@smartspace.edu',
    maxBorrowLimit: 5,
    gracePeriodDays: 7
  });

  const studentsData = [
    { name: 'Alice Johnson', grade: '12', attendance: '98%', score: 94, status: 'Excellent', color: 'text-emerald-600 bg-emerald-50' },
    { name: 'Bob Smith', grade: '11', attendance: '92%', score: 88, status: 'Good', color: 'text-blue-600 bg-blue-50' },
    { name: 'Charlie Davis', grade: '12', attendance: '85%', score: 72, status: 'Average', color: 'text-orange-600 bg-orange-50' },
    { name: 'Diana Prince', grade: '10', attendance: '95%', score: 91, status: 'Excellent', color: 'text-emerald-600 bg-emerald-50' },
    { name: 'Ethan Hunt', grade: '9', attendance: '78%', score: 64, status: 'At Risk', color: 'text-rose-600 bg-rose-50' },
    { name: 'Fiona Gallagher', grade: '12', attendance: '96%', score: 95, status: 'Excellent', color: 'text-emerald-600 bg-emerald-50' },
    { name: 'George Miller', grade: '11', attendance: '88%', score: 82, status: 'Good', color: 'text-blue-600 bg-blue-50' },
    { name: 'Hannah Abbott', grade: '10', attendance: '91%', score: 85, status: 'Good', color: 'text-blue-600 bg-blue-50' },
    { name: 'Ian Wright', grade: '9', attendance: '82%', score: 70, status: 'Average', color: 'text-orange-600 bg-orange-50' },
    { name: 'Jack Reacher', grade: '12', attendance: '94%', score: 89, status: 'Good', color: 'text-blue-600 bg-blue-50' },
    { name: 'Kelly Clarkson', grade: '11', attendance: '97%', score: 92, status: 'Excellent', color: 'text-emerald-600 bg-emerald-50' },
    { name: 'Liam Neeson', grade: '10', attendance: '80%', score: 68, status: 'At Risk', color: 'text-rose-600 bg-rose-50' },
    { name: 'Mia Wallace', grade: '9', attendance: '93%', score: 87, status: 'Good', color: 'text-blue-600 bg-blue-50' },
    { name: 'Noah Centineo', grade: '12', attendance: '89%', score: 78, status: 'Average', color: 'text-orange-600 bg-orange-50' },
    { name: 'Olivia Rodrigo', grade: '11', attendance: '99%', score: 97, status: 'Excellent', color: 'text-emerald-600 bg-emerald-50' },
    { name: 'Peter Parker', grade: '10', attendance: '94%', score: 90, status: 'Excellent', color: 'text-emerald-600 bg-emerald-50' },
    { name: 'Quinn Fabray', grade: '9', attendance: '85%', score: 75, status: 'Average', color: 'text-orange-600 bg-orange-50' },
    { name: 'Riley Reid', grade: '12', attendance: '92%', score: 84, status: 'Good', color: 'text-blue-600 bg-blue-50' },
    { name: 'Sam Winchester', grade: '11', attendance: '87%', score: 79, status: 'Average', color: 'text-orange-600 bg-orange-50' },
    { name: 'Tina Fey', grade: '10', attendance: '96%', score: 93, status: 'Excellent', color: 'text-emerald-600 bg-emerald-50' },
  ];

  const filteredStudents = studentsData.filter(student => {
    const matchesGrade = performanceGradeFilter === 'All Grades' || `Grade ${student.grade}` === performanceGradeFilter;
    const matchesSearch = student.name.toLowerCase().includes(performanceSearchQuery.toLowerCase());
    return matchesGrade && matchesSearch;
  });

  const performanceStats = {
    average: filteredStudents.length > 0 
      ? (filteredStudents.reduce((acc, curr) => acc + curr.score, 0) / filteredStudents.length).toFixed(1)
      : '0.0',
    topPerformers: filteredStudents.filter(s => s.score >= 90).length,
    atRisk: filteredStudents.filter(s => s.score < 70).length
  };
  const [calendarView, setCalendarView] = useState<'month' | 'week'>('week');
  const [studentCourseView, setStudentCourseView] = useState<'list' | 'lms' | 'non-lms'>('list');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentCourse, setPaymentCourse] = useState<{ name: string, cost: string } | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'card' | 'paypal' | 'apple' | 'scholarship' | 'credits'>('card');
  const [showContactModal, setShowContactModal] = useState(false);
  const [showFeeModal, setShowFeeModal] = useState(false);
  const [parentMessage, setParentMessage] = useState('');
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [infoModal, setInfoModal] = useState<{ title: string; subtitle?: string; content: React.ReactNode } | null>(null);
  const [accountSettings, setAccountSettings] = useState<AccountSettingsState>({
    emailNotifications: true,
    pushNotifications: true,
    twoFactorEnabled: true,
    compactMode: false,
    language: 'English (US)',
  });
  const [profiles, setProfiles] = useState<Record<UserProfileData['role'], UserProfileData>>({
    student: {
      name: 'John Doe',
      email: 'john.doe@school.edu',
      phone: '(555) 234-5678',
      role: 'student',
      idNumber: 'STU-2026-0412',
      department: 'Grade 11 • Section A',
      advisor: 'Dr. Sarah Smith',
      emergencyContact: 'Margaret Doe — (555) 234-0001',
      twoFactorEnabled: true,
    },
    teacher: {
      name: 'Dr. Sarah Smith',
      email: 'sarah.smith@school.edu',
      phone: '(555) 345-6789',
      role: 'teacher',
      idNumber: 'FAC-1042',
      department: 'Mathematics & Physics',
      advisor: 'Room 304 • Office Hours 2–4 PM',
      twoFactorEnabled: true,
    },
    parent: {
      name: 'Margaret Doe',
      email: 'margaret.doe@gmail.com',
      phone: '(555) 234-0001',
      role: 'parent',
      idNumber: 'PAR-0891',
      department: 'Guardian of John Doe',
      advisor: 'Grade 10 • Section A',
      twoFactorEnabled: true,
    },
    administrator: {
      name: 'System Administrator',
      email: 'admin@smartspace.edu',
      phone: '(555) 100-0001',
      role: 'administrator',
      idNumber: 'ADM-0001',
      department: 'Full Platform Access',
      twoFactorEnabled: true,
    },
    librarian: {
      name: 'Emily Davis',
      email: 'e.davis@school.edu',
      phone: '(555) 456-7890',
      role: 'librarian',
      idNumber: 'LIB-2008',
      department: 'Main Library Desk',
      twoFactorEnabled: true,
    },
  });
  const [studentLibraryCategory, setStudentLibraryCategory] = useState('All Resources');
  const [studentLibrarySearch, setStudentLibrarySearch] = useState('');
  const [studentBorrowSearch, setStudentBorrowSearch] = useState('');
  const [studentFeedback, setStudentFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [claimedCertificates, setClaimedCertificates] = useState<string[]>(['Digital Literacy Fundamentals']);
  const [readNotifications, setReadNotifications] = useState(false);
  const [calendarMonthOffset, setCalendarMonthOffset] = useState(0);
  const [calendarWeekOffset, setCalendarWeekOffset] = useState(0);
  const [helpIssueType, setHelpIssueType] = useState('Technical Problem');
  const [helpMessage, setHelpMessage] = useState('');
  const [helpFeedback, setHelpFeedback] = useState<string | null>(null);
  const [teacherCourses, setTeacherCourses] = useState([
    { name: 'Modern Calculus', grade: 'Grade 12', students: 32, performance: 88, syllabus: '85% Complete', materials: 24, nextAssessment: 'Final Exam - Mar 28', color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
    { name: 'Advanced Physics', grade: 'Grade 11', students: 28, performance: 76, syllabus: '70% Complete', materials: 18, nextAssessment: 'Lab Report - Mar 24', color: 'bg-blue-50 text-blue-600 border-blue-100' },
    { name: 'Biology Foundations', grade: 'Grade 10', students: 35, performance: 82, syllabus: '90% Complete', materials: 32, nextAssessment: 'Unit Quiz - Mar 25', color: 'bg-orange-50 text-orange-600 border-orange-100' },
    { name: 'Introduction to Algebra', grade: 'Grade 9', students: 42, performance: 79, syllabus: '65% Complete', materials: 15, nextAssessment: 'Mid-term - Mar 30', color: 'bg-violet-50 text-violet-600 border-violet-100' },
  ]);
  const [teacherEvents, setTeacherEvents] = useState([
    { title: 'Faculty Meeting', time: '09:00 AM', date: 'Mar 24', color: 'bg-rose-500' },
    { title: 'Physics Lab Prep', time: '11:30 AM', date: 'Mar 24', color: 'bg-blue-500' },
    { title: 'Parent Meeting', time: '02:00 PM', date: 'Mar 25', color: 'bg-emerald-500' },
    { title: 'Grading Deadline', time: '11:59 PM', date: 'Mar 27', color: 'bg-orange-500' },
  ]);
  const [teacherAnnouncements, setTeacherAnnouncements] = useState([
    { id: 'ta1', title: 'Final Exam Schedule Released', content: 'The final exam schedule for the Spring 2026 semester is now available. Please check the calendar for your specific dates.', date: 'Mar 21, 2026', target: 'All Students', priority: 'High' },
    { id: 'ta2', title: 'Parent-Teacher Conference', content: 'Reminder: The parent-teacher conferences will be held next Friday. Please ensure all progress reports are updated.', date: 'Mar 19, 2026', target: 'Parents & Teachers', priority: 'Medium' },
    { id: 'ta3', title: 'New Lab Equipment Arrival', content: 'We are excited to announce that new physics lab equipment has arrived. Training sessions for teachers will be held on Monday.', date: 'Mar 15, 2026', target: 'Science Faculty', priority: 'Low' },
  ]);
  const [teacherAnnTitle, setTeacherAnnTitle] = useState('');
  const [teacherAnnTarget, setTeacherAnnTarget] = useState('All Students');
  const [teacherAnnContent, setTeacherAnnContent] = useState('');
  const [teacherAnnFeedback, setTeacherAnnFeedback] = useState<string | null>(null);
  const teacherAnnTitleRef = useRef<HTMLInputElement | null>(null);
  const [libraryAnnouncements, setLibraryAnnouncements] = useState([
    { title: 'Stock Update', text: 'New arrivals in the Computer Science section. 15 new titles added.', tone: 'violet' as const },
    { title: 'Holiday Notice', text: 'Library will be closed this Friday for inventory audit.', tone: 'amber' as const },
  ]);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);
  const [showAddTeacherCourseModal, setShowAddTeacherCourseModal] = useState(false);
  const [newTeacherCourse, setNewTeacherCourse] = useState({ name: '', grade: 'Grade 11', nextAssessment: 'Unit Test - Apr 10' });
  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [newEventForm, setNewEventForm] = useState({ title: '', date: 'Mar 29', time: '10:00 AM' });
  const [showLibAnnModal, setShowLibAnnModal] = useState(false);
  const [newLibAnn, setNewLibAnn] = useState({ title: '', text: '' });
  const [editingTeacherAnn, setEditingTeacherAnn] = useState<{ id: string; title: string; target: string; content: string; date: string; priority: string } | null>(null);
  const [appToast, setAppToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{ title: string; message: string; confirmLabel?: string; onConfirm: () => void } | null>(null);
  const [showBroadcastModal, setShowBroadcastModal] = useState(false);
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [borrowRecordSearch, setBorrowRecordSearch] = useState('');
  const [borrowRecordFilter, setBorrowRecordFilter] = useState<'all' | 'borrowed' | 'returned'>('all');
  const [showLibrarianModal, setShowLibrarianModal] = useState(false);
  const [librarianInquiry, setLibrarianInquiry] = useState({ topic: 'Book Request', bookTitle: '', message: '', sent: false, error: '' });
  const [showCreateAssignmentModal, setShowCreateAssignmentModal] = useState(false);
  const [assignmentForm, setAssignmentForm] = useState({ title: '', course: 'Modern Calculus', dueDate: '2026-04-05', points: '100', instructions: '', error: '' });
  const [teacherAssignments, setTeacherAssignments] = useState<Array<{ id: string; title: string; course: string; dueDate: string; points: string; instructions: string; createdAt: string }>>([
    { id: 'asg-1', title: 'Calculus Problem Set 4', course: 'Modern Calculus', dueDate: '2026-03-28', points: '100', instructions: 'Complete problems 1–12 from Chapter 6.', createdAt: 'Mar 20, 2026' },
    { id: 'asg-2', title: 'Optics Lab Report', course: 'Advanced Physics', dueDate: '2026-03-24', points: '50', instructions: 'Upload refraction table and conclusion PDF.', createdAt: 'Mar 18, 2026' },
  ]);
  const [showMaintenanceModal, setShowMaintenanceModal] = useState(false);
  const [maintenanceForm, setMaintenanceForm] = useState({ date: '2026-04-01', time: '00:00', duration: '45 minutes', mode: 'Scheduled Backup & Restart', notifyUsers: true, notes: '' });
  const [scheduledMaintenance, setScheduledMaintenance] = useState<{ date: string; time: string; duration: string; mode: string } | null>(null);
  const [broadcastError, setBroadcastError] = useState('');

  const navigateTab = (tabId: string) => {
    setActiveTab(tabId);
    requestAnimationFrame(() => {
      document.querySelector('main.overflow-y-auto')?.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setAppToast({ message, type });
    setTimeout(() => {
      setAppToast((prev) => (prev?.message === message ? null : prev));
    }, 3500);
  };

  const scrollToSection = (sectionId: string) => {
    if (view !== 'home') {
      setView('home');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    if (view !== 'home') {
      setView('home');
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeRole: UserProfileData['role'] =
    view === 'teacher_dashboard' ? 'teacher' :
    view === 'parent_dashboard' ? 'parent' :
    view === 'administrator_dashboard' ? 'administrator' :
    view === 'librarian_dashboard' ? 'librarian' : 'student';

  const currentProfile = profiles[activeRole];

  const getRoleStats = (role: UserProfileData['role']) => {
    if (role === 'student') return [
      { label: 'GPA', value: '3.85' },
      { label: 'Rank', value: '12/145' },
      { label: 'Attendance', value: '96%' },
      { label: 'Credits', value: '42/60' },
    ];
    if (role === 'teacher') return [
      { label: 'Courses', value: String(teacherCourses.length) },
      { label: 'Students', value: '156' },
      { label: 'Uploads', value: String(teacherRecentUploads.length) },
      { label: 'Posts', value: String(teacherAnnouncements.length) },
    ];
    if (role === 'parent') return [
      { label: 'Attendance', value: '98%' },
      { label: 'Rank', value: '#4' },
      { label: 'Avg Grade', value: '89%' },
      { label: 'Balance', value: '$1,250' },
    ];
    if (role === 'librarian') return [
      { label: 'Books', value: String(books.length) },
      { label: 'Issued', value: String(borrowRecords.filter((r) => r.status === 'borrowed').length) },
      { label: 'Resources', value: String(digitalResources.length) },
      { label: 'Records', value: String(borrowRecords.length) },
    ];
    return [
      { label: 'Users', value: String(users.length) },
      { label: 'Courses', value: String(courses.length) },
      { label: 'Books', value: String(books.length) },
      { label: 'Health', value: '99.9%' },
    ];
  };

  const getSearchItems = (): SearchItem[] => {
    const tabMap: Record<UserProfileData['role'], Array<{ id: string; label: string }>> = {
      student: [
        { id: 'home', label: 'Home' },
        { id: 'announcements', label: 'Announcements' },
        { id: 'courses', label: 'Courses' },
        { id: 'grades', label: 'Grades' },
        { id: 'certifications', label: 'Certifications' },
        { id: 'library', label: 'Library' },
        { id: 'borrow_details', label: 'Borrow Details' },
        { id: 'calendar', label: 'Calendar' },
        { id: 'notifications', label: 'Notifications' },
        { id: 'help', label: 'Help & Support' },
      ],
      teacher: [
        { id: 'dashboard', label: 'Dashboard' },
        { id: 'manage_courses', label: 'Manage Courses' },
        { id: 'calendar', label: 'Calendar' },
        { id: 'upload_content', label: 'Upload Content' },
        { id: 'student_performance', label: 'Student Performance' },
        { id: 'announcements', label: 'Announcements' },
      ],
      parent: [
        { id: 'dashboard', label: 'Dashboard' },
        { id: 'child_progress', label: 'Child Progress' },
        { id: 'attendance', label: 'Attendance' },
        { id: 'notifications', label: 'Notifications' },
      ],
      administrator: [
        { id: 'dashboard', label: 'Dashboard' },
        { id: 'user_management', label: 'User Management' },
        { id: 'course_management', label: 'Course Management' },
        { id: 'system_settings', label: 'System Settings' },
      ],
      librarian: [
        { id: 'dashboard', label: 'Dashboard' },
        { id: 'manage_books', label: 'Manage Books' },
        { id: 'issue_return', label: 'Issue / Return' },
        { id: 'digital_library', label: 'Digital Library' },
        { id: 'borrow_records', label: 'Borrow Records' },
      ],
    };

    const items: SearchItem[] = tabMap[activeRole].map((tab) => ({
      id: `tab-${tab.id}`,
      label: tab.label,
      subtitle: `Navigate to ${tab.label}`,
      category: 'Page',
      onSelect: () => setActiveTab(tab.id),
    }));

    books.forEach((b) => {
      items.push({
        id: `book-${b.id}`,
        label: b.title,
        subtitle: `by ${b.author} • ${b.category}`,
        category: 'Book',
        onSelect: () => setActiveTab(activeRole === 'librarian' ? 'manage_books' : 'library'),
      });
    });

    digitalResources.forEach((r) => {
      items.push({
        id: `res-${r.id}`,
        label: r.title,
        subtitle: `${r.type} • ${r.size} • ${r.access}`,
        category: 'Resource',
        onSelect: () => setActiveTab(activeRole === 'librarian' ? 'digital_library' : activeRole === 'teacher' ? 'upload_content' : 'library'),
      });
    });

    if (activeRole === 'teacher' || activeRole === 'administrator') {
      studentsData.forEach((s, idx) => {
        items.push({
          id: `stu-${idx}`,
          label: s.name,
          subtitle: `Grade ${s.grade} • Score ${s.score}% • ${s.status}`,
          category: 'Student',
          onSelect: () => {
            setPerformanceSearchQuery(s.name);
            setActiveTab(activeRole === 'teacher' ? 'student_performance' : 'user_management');
          },
        });
      });
    }

    if (activeRole === 'administrator') {
      courses.forEach((c) => {
        items.push({
          id: `crs-${c.id}`,
          label: c.name,
          subtitle: `${c.code} • ${c.teacher}`,
          category: 'Course',
          onSelect: () => setActiveTab('course_management'),
        });
      });
    }

    items.push({
      id: 'quick-profile',
      label: `${currentProfile.name} (Profile)`,
      subtitle: `View your ${activeRole} profile information`,
      category: 'Account',
      onSelect: () => setShowProfileModal(true),
    });

    return items;
  };

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const calendarDate = new Date(2026, 2 + calendarMonthOffset, 1);
  const calendarMonthLabel = `${monthNames[calendarDate.getMonth()]} ${calendarDate.getFullYear()}`;
  const calendarWeekStartDay = 21 + calendarWeekOffset * 7;
  const calendarWeekLabel = `${calendarMonthLabel} • Week ${Math.max(1, ((3 + calendarWeekOffset - 1) % 4 + 4) % 4 + 1)}`;

  const showStudentToast = (message: string, type: 'success' | 'error' = 'success') => {
    setStudentFeedback({ type, message });
    setTimeout(() => {
      setStudentFeedback((prev) => (prev?.message === message ? null : prev));
    }, 4500);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-violet-100 selection:text-violet-900">
      {/* Navigation */}
      {view === 'home' || view === 'login' || view === 'register' ? (
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Go to Smartspace LMS Home"
              className="flex items-center gap-2 cursor-pointer hover:opacity-90 transition-opacity"
            >
              <div className="bg-violet-600 p-2 rounded-lg">
                <Library className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900">Smartspace LMS</span>
            </button>
            
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={scrollToTop} className="text-sm font-medium text-slate-600 hover:text-violet-600 transition-colors">Home</button>
              <button onClick={() => scrollToSection('features')} className="text-sm font-medium text-slate-600 hover:text-violet-600 transition-colors">Features</button>
              <button onClick={() => scrollToSection('roles')} className="text-sm font-medium text-slate-600 hover:text-violet-600 transition-colors">User Roles</button>
              <button 
                onClick={() => setView('login')}
                className="bg-violet-600 hover:bg-violet-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors shadow-sm shadow-violet-600/20"
              >
                Portal Login
              </button>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-600">
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-4 shadow-lg">
            <button onClick={() => { scrollToTop(); setIsMobileMenuOpen(false); }} className="block w-full text-left text-base font-medium text-slate-600 py-2">Home</button>
            <button onClick={() => { scrollToSection('features'); setIsMobileMenuOpen(false); }} className="block w-full text-left text-base font-medium text-slate-600 py-2">Features</button>
            <button onClick={() => { scrollToSection('roles'); setIsMobileMenuOpen(false); }} className="block w-full text-left text-base font-medium text-slate-600 py-2">User Roles</button>
            <button 
              onClick={() => { setView('login'); setIsMobileMenuOpen(false); }}
              className="w-full bg-violet-600 text-white px-5 py-3 rounded-xl text-base font-medium mt-4"
            >
              Portal Login
            </button>
          </div>
        )}
      </nav>
      ) : null}

      {view === 'home' && (
        <main>
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-5"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-violet-50/50 to-slate-50"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-100 text-violet-700 text-sm font-semibold mb-8"
            >
              <span className="flex h-2 w-2 rounded-full bg-violet-600"></span>
              Designed for Grade 9 to 12 Students
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.1]"
            >
              A Single Digital Platform for <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-violet-400">Learning & Resources</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-slate-600 mb-10 leading-relaxed"
            >
              Develop an LMS-integrated Library Management System that combines learning content and library services into one seamless experience.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button onClick={() => scrollToSection('features')} className="bg-violet-600 hover:bg-violet-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-all shadow-lg shadow-violet-600/30 flex items-center justify-center gap-2 group">
                Explore Features
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button onClick={() => scrollToSection('security')} className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-8 py-4 rounded-full text-lg font-medium transition-all shadow-sm flex items-center justify-center gap-2">
                View Architecture
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem vs Solution */}
      <section className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Bridging the Gap</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">Moving from isolated systems to a unified educational ecosystem.</p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
            <FadeIn delay={0.1}>
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 text-center h-full flex flex-col justify-center">
                <div className="w-16 h-16 bg-slate-200 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Library className="w-8 h-8 text-slate-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Traditional Library</h3>
                <p className="text-slate-600">Isolated physical and digital resources, disconnected from coursework.</p>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="flex justify-center py-8 md:py-0">
                <div className="bg-violet-100 p-4 rounded-full">
                  <ArrowRight className="w-8 h-8 text-violet-600 md:rotate-0 rotate-90" />
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="bg-violet-600 p-8 rounded-3xl border border-violet-500 text-center h-full flex flex-col justify-center shadow-xl shadow-violet-600/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm">
                  <Laptop className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Integrated LMS + Library</h3>
                <p className="text-violet-100">Seamlessly combining learning content, assignments, and library resources.</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section id="features" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mb-16 md:flex md:justify-between md:items-end">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Core System Features</h2>
                <p className="text-lg text-slate-600">Everything needed to support modern education for Grade 9-12 students.</p>
              </div>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <BookOpen className="w-6 h-6 text-violet-600" />,
                title: "Digital Library",
                desc: "Extensive collection of e-books and audiobooks accessible anytime, anywhere."
              },
              {
                icon: <Clock className="w-6 h-6 text-orange-500" />,
                title: "Smart Borrowing",
                desc: "30-day borrowing period with a one-week grace period. Automated late fee application for physical and digital resources."
              },
              {
                icon: <Laptop className="w-6 h-6 text-violet-600" />,
                title: "LMS-Based Courses",
                desc: "Fully integrated LMS supporting both fully online and LMS-assisted courses with flexible learning structures."
              },
              {
                icon: <LineChart className="w-6 h-6 text-emerald-600" />,
                title: "Progress Tracking",
                desc: "Monitor student learning progress, support academic decision-making, and identify struggling students early."
              },
              {
                icon: <Bell className="w-6 h-6 text-rose-500" />,
                title: "Notifications & Alerts",
                desc: "Automated email alerts for due date reminders, late returns, and important course updates."
              },
              {
                icon: <CreditCard className="w-6 h-6 text-purple-600" />,
                title: "Certifications & Payments",
                desc: "Basic library access remains free. Paid certifications and premium courses available for selected programs."
              }
            ].map((feature, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="bg-white p-8 rounded-3xl border border-slate-200 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-900/5 transition-all group h-full">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* User Roles */}
      <section id="roles" className="py-24 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Primary Users</h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">Role-based access control ensures everyone has exactly the tools they need.</p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-5 gap-4">
            {[
              { role: "Students", desc: "Grade 9 to 12", icon: <GraduationCap className="w-8 h-8" />, color: "bg-violet-50 text-violet-700 border-violet-200 hover:border-violet-400 cursor-pointer transition-all", view: 'student_dashboard' as const },
              { role: "Librarians", desc: "Resource Management", icon: <Library className="w-8 h-8" />, color: "bg-emerald-50 text-emerald-700 border-emerald-200 hover:border-emerald-400 cursor-pointer transition-all", view: 'librarian_dashboard' as const },
              { role: "Teachers", desc: "Academic Support", icon: <BookOpen className="w-8 h-8" />, color: "bg-orange-50 text-orange-700 border-orange-200 hover:border-orange-400 cursor-pointer transition-all", view: 'teacher_dashboard' as const },
              { role: "Parents", desc: "Progress Monitoring", icon: <Users className="w-8 h-8" />, color: "bg-purple-50 text-purple-700 border-purple-200 hover:border-purple-400 cursor-pointer transition-all", view: 'parent_dashboard' as const },
              { role: "Administrators", desc: "Overall Control", icon: <ShieldCheck className="w-8 h-8" />, color: "bg-slate-100 text-slate-700 border-slate-300 hover:border-slate-400 cursor-pointer transition-all", view: 'administrator_dashboard' as const }
            ].map((user, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div 
                  onClick={() => {
                    if (user.view) {
                      setView(user.view);
                      setActiveTab(user.view === 'student_dashboard' ? 'home' : 'dashboard');
                    }
                  }}
                  className={`p-6 rounded-3xl border text-center h-full flex flex-col items-center justify-center ${user.color}`}
                >
                  <div className="mb-4 opacity-80">{user.icon}</div>
                  <h3 className="text-lg font-bold mb-1">{user.role}</h3>
                  <p className="text-sm opacity-80 font-medium">{user.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Security & Access */}
      <section id="security" className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-violet-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-violet-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-violet-200 text-sm font-semibold mb-6 border border-white/10">
                  <Lock className="w-4 h-4" />
                  Enterprise-Grade Security
                </div>
                <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">Protecting Student Data is Our Priority</h2>
                <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                  Strict access controls and registration restrictions ensure a safe digital environment for all users. No guest access is permitted.
                </p>
                
                <ul className="space-y-4">
                  {[
                    "Role-based access control with restricted sensitive data access",
                    "Secure login with username, password, and 2FA for sensitive accounts",
                    "Students must use school-approved email addresses",
                    "Staff must use institutional e-mail IDs",
                    "Parents login using personal e-mails linked to student accounts (view-only)"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-violet-400 shrink-0 mt-0.5" />
                      <span className="text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700 p-8 rounded-3xl shadow-2xl">
                <h3 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
                  <LineChart className="w-6 h-6 text-violet-400" />
                  Reports & Analytics
                </h3>
                <div className="space-y-6">
                  <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                    <h4 className="font-semibold text-violet-300 mb-2">Student Usage Reports</h4>
                    <p className="text-sm text-slate-400">Track engagement metrics across library resources and LMS modules.</p>
                  </div>
                  <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                    <h4 className="font-semibold text-emerald-300 mb-2">Course Completion Reports</h4>
                    <p className="text-sm text-slate-400">Monitor academic progress, grading, and certification status.</p>
                  </div>
                  <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                    <h4 className="font-semibold text-orange-300 mb-2">Library Resource Tracking</h4>
                    <p className="text-sm text-slate-400">Analyze borrowing trends, popular materials, and overdue statistics.</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Scope & Future */}
      <section className="py-20 bg-violet-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl font-bold mb-6">Built for High School, Ready for the Future</h2>
            <p className="text-xl text-violet-100 mb-8">
              Currently supporting Grade 9 to 12. The system architecture allows for future expansion to university or college-level courses with no major redesign required.
            </p>
            <button
              type="button"
              onClick={() =>
                setInfoModal({
                  title: 'System Requirements Approved',
                  subtitle: 'Smartspace LMS Specification • Grade 9–12',
                  content: (
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800">
                        <CheckCircle2 className="w-6 h-6 shrink-0" />
                        <p className="font-semibold">All core LMS modules and two-factor authentication requirements are approved and ready for use.</p>
                      </div>
                      <p>Use the Portal Login button to enter the Student, Teacher, Parent, Librarian, or Administrator workspace.</p>
                    </div>
                  ),
                })
              }
              className="bg-white text-violet-600 hover:bg-violet-50 px-8 py-4 rounded-full text-lg font-bold transition-colors shadow-lg"
            >
              Approve System Requirements
            </button>
          </FadeIn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <button
                  type="button"
                  onClick={scrollToTop}
                  aria-label="Back to top of Smartspace LMS"
                  className="flex items-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <div className="bg-violet-600 p-2 rounded-lg">
                    <Library className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-bold text-white">Smartspace LMS</span>
                </button>
                <span className="ml-2 px-2 py-0.5 bg-emerald-600/20 text-emerald-400 text-[10px] font-bold rounded border border-emerald-600/30 uppercase tracking-wider">Java Backend Ready</span>
              </div>
              <p className="text-sm leading-relaxed max-w-md mb-6">
                Course: COSC3506-W01<br/>
                Business: Professor (Academic Institution)
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-6">Project Team (Group 1)</h4>
              <ul className="space-y-3 text-sm">
                <li>Lovepreet Singh - 5146263</li>
                <li>Diya Patel - 5147482</li>
                <li>Amanat Kaur - 5146385</li>
                <li>Hariom Chauhan - 5146609</li>
                <li>Chirag Patel - 5146775</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-6 opacity-0 hidden md:block">Team Cont.</h4>
              <ul className="space-y-3 text-sm">
                <li>Yashvi Patel - 5147080</li>
                <li>Puneet Kaur - 5146798</li>
                <li>Himanshu Saini - 5145075</li>
                <li>Maahi Patel - 5146936</li>
                <li>Gurleen Kaur - 5146976</li>
                <li>Ojasvi Sangwan - 5146132</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {new Date().getFullYear()} Smartspace LMS Project Team. All rights reserved.</p>
            <div className="flex gap-6">
              <button
                type="button"
                onClick={() =>
                  setInfoModal({
                    title: 'Privacy Policy',
                    subtitle: 'Smartspace LMS Data Protection',
                    content: (
                      <>
                        <p>Smartspace LMS collects only essential academic, account, and library circulation records required to operate your school portal.</p>
                        <p>Authentication is protected with Two-Factor Authentication (2FA). Uploaded files stay local to your active session and are never shared externally.</p>
                      </>
                    ),
                  })
                }
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() =>
                  setInfoModal({
                    title: 'Terms of Service',
                    subtitle: 'Acceptable Use Guidelines',
                    content: (
                      <>
                        <p>By accessing Smartspace LMS, students, parents, teachers, librarians, and administrators agree to use course content and library materials strictly for academic purposes.</p>
                        <p>Users are responsible for keeping their login credentials and 2FA verification codes confidential.</p>
                      </>
                    ),
                  })
                }
                className="hover:text-white transition-colors"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </footer>
      </main>
      )}

      {view === 'login' && (
        <div className="min-h-[calc(100vh-80px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-5"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-violet-50/50 to-slate-50"></div>
          
          <FadeIn>
            <div className="max-w-md w-full space-y-8 bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white relative z-10">
              <div className="text-center">
                <div className="bg-violet-600 p-3 rounded-2xl inline-flex mb-4 shadow-lg shadow-violet-600/20">
                  <Library className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Welcome back</h2>
                <p className="mt-2 text-sm text-slate-600">Sign in to your Smartspace LMS account</p>
              </div>
                <form className="mt-8 space-y-6" onSubmit={async (e) => {
                  e.preventDefault();
                  
                  if (!is2FAPending) {
                    const isValid = loginRole === 'parent' 
                      ? loginIdentifier.endsWith('@gmail.com')
                      : loginIdentifier.endsWith('@school.edu');

                    if (!isValid) {
                      setLoginError(loginRole === 'parent' 
                        ? 'Parents must use a @gmail.com address' 
                        : 'Staff and students must use a @school.edu address');
                      return;
                    }
                    setLoginError('');

                    try {
                      const response = await fetch('/api/auth/login', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ username: loginIdentifier, role: loginRole })
                      });
                      const data = await response.json();
                      if (data.requires2FA) {
                        setIs2FAPending(true);
                        setTempToken(data.tempToken);
                      }
                    } catch (err) {
                      console.error('Login failed', err);
                    }
                  } else {
                    // Handle 2FA verification
                    try {
                      const response = await fetch('/api/auth/verify-2fa', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ 
                          code: twoFACode, 
                          tempToken, 
                          username: loginIdentifier, 
                          role: loginRole 
                        })
                      });
                      const data = await response.json();
                      if (response.ok) {
                        const dashboardMap: Record<string, typeof view> = {
                          student: 'student_dashboard',
                          teacher: 'teacher_dashboard',
                          parent: 'parent_dashboard',
                          librarian: 'librarian_dashboard',
                          administrator: 'administrator_dashboard'
                        };
                        const nextView = dashboardMap[loginRole];
                        if (data?.user) {
                          setProfiles((prev) => ({
                            ...prev,
                            [loginRole]: {
                              ...prev[loginRole],
                              name: loginIdentifier.includes('@')
                                ? prev[loginRole].name
                                : (loginIdentifier || data.user.fullName),
                              email: data.user.email || prev[loginRole].email,
                            },
                          }));
                        }
                        setView(nextView);
                        setActiveTab(loginRole === 'student' ? 'home' : 'dashboard');
                        setIs2FAPending(false);
                        setTwoFACode('');
                      } else {
                        setTwoFAError(data.error || 'Invalid 2FA code');
                      }
                    } catch (err) {
                      console.error('2FA verification failed', err);
                      setTwoFAError('Connection error. Please try again.');
                    }
                  }
                }}>
                  {!is2FAPending ? (
                    <div className="space-y-5">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Select Portal</label>
                        <div className="grid grid-cols-3 gap-3">
                          {[
                            { id: 'student', label: 'Student' },
                            { id: 'teacher', label: 'Teacher' },
                            { id: 'parent', label: 'Parent' },
                            { id: 'librarian', label: 'Librarian' },
                            { id: 'administrator', label: 'Administrator' }
                          ].map((role) => (
                            <button
                              key={role.id}
                              type="button"
                              onClick={() => {
                                setLoginRole(role.id as any);
                                setLoginError('');
                              }}
                              className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                                loginRole === role.id 
                                  ? 'bg-violet-50 border-violet-600 text-violet-600' 
                                  : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                              }`}
                            >
                              {role.label}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Username or Email</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <User className="h-5 w-5 text-slate-400" />
                          </div>
                          <input 
                            type="text" 
                            required 
                            value={loginIdentifier}
                            onChange={(e) => {
                              setLoginIdentifier(e.target.value);
                              setLoginError('');
                            }}
                            className={`appearance-none block w-full pl-11 pr-3 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent sm:text-sm transition-all ${
                              loginError ? 'border-rose-500 bg-rose-50' : 'border-slate-200 bg-slate-50 focus:bg-white'
                            }`} 
                            placeholder={loginRole === 'parent' ? "yourname@gmail.com" : "yourname@school.edu"} 
                          />
                        </div>
                        {loginError && (
                          <p className="mt-1 text-xs text-rose-600 font-medium">{loginError}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Lock className="h-5 w-5 text-slate-400" />
                          </div>
                          <input type="password" required className="appearance-none block w-full pl-11 pr-3 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent sm:text-sm transition-all bg-slate-50 focus:bg-white" placeholder="••••••••" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      <div className="text-center mb-6">
                        <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 mb-4">
                          <ShieldCheck className="w-8 h-8 text-amber-600 mx-auto mb-2" />
                          <p className="text-sm font-bold text-amber-900">Two-Factor Authentication</p>
                          <p className="text-xs text-amber-700 mt-1">For security, please enter the 6-digit code sent to your device.</p>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Verification Code</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <ShieldCheck className="h-5 w-5 text-slate-400" />
                          </div>
                          <input 
                            type="text" 
                            required 
                            maxLength={6}
                            value={twoFACode}
                            onChange={(e) => {
                              setTwoFACode(e.target.value.replace(/\D/g, ''));
                              setTwoFAError('');
                            }}
                            className={`appearance-none block w-full pl-11 pr-3 py-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent text-center text-2xl tracking-[0.5em] font-bold transition-all ${
                              twoFAError ? 'border-rose-500 bg-rose-50' : 'border-slate-200 bg-slate-50 focus:bg-white'
                            }`} 
                            placeholder="000000" 
                          />
                        </div>
                        {twoFAError && (
                          <p className="mt-2 text-xs text-rose-600 font-medium text-center">{twoFAError}</p>
                        )}
                        <p className="mt-4 text-[10px] text-slate-400 text-center uppercase tracking-widest font-bold">Demo Code: 123456</p>
                      </div>
                      <button 
                        type="button"
                        onClick={() => setIs2FAPending(false)}
                        className="w-full text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors"
                      >
                        Back to Login
                      </button>
                    </div>
                  )}

                  {!is2FAPending && (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-violet-600 focus:ring-violet-500 border-slate-300 rounded" />
                        <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-700">Remember me</label>
                      </div>
                      <div className="text-sm">
                        <button
                          type="button"
                          onClick={() => {
                            setForgotEmail(loginIdentifier);
                            setForgotSent(false);
                            setShowForgotModal(true);
                          }}
                          className="font-medium text-violet-600 hover:text-violet-500 transition-colors"
                        >
                          Forgot password?
                        </button>
                      </div>
                    </div>
                  )}

                  <div>
                    <button type="submit" className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-violet-600/20 text-sm font-bold text-white bg-violet-600 hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 transition-all active:scale-[0.98]">
                      {is2FAPending ? 'Verify & Sign In' : 'Sign in to Portal'}
                    </button>
                  </div>
              </form>
              
              <div className="text-center pt-4 border-t border-slate-100">
                <p className="text-sm text-slate-600">
                  Don't have an account?{' '}
                  <button onClick={() => setView('register')} className="font-bold text-violet-600 hover:text-violet-700 transition-colors">Register new user</button>
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      )}

      {view === 'register' && (
        <div className="min-h-[calc(100vh-80px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-5"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-violet-50/50 to-slate-50"></div>
          
          <FadeIn>
            <div className="max-w-md w-full space-y-6 bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white relative z-10 my-8">
              <div className="text-center">
                <div className="bg-violet-600 p-3 rounded-2xl inline-flex mb-4 shadow-lg shadow-violet-600/20">
                  <GraduationCap className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Create Account</h2>
                <p className="mt-2 text-sm text-slate-600">Join the Smartspace LMS platform</p>
              </div>
              <form className="mt-6 space-y-5" onSubmit={(e) => {
                e.preventDefault();
                if (!regRole) {
                  setRegError('Please select a role');
                  return;
                }
                const isValid = regRole === 'parent' 
                  ? regEmail.endsWith('@gmail.com')
                  : regEmail.endsWith('@school.edu');

                if (!isValid) {
                  setRegError(regRole === 'parent' 
                    ? 'Parents must use a @gmail.com address' 
                    : 'Staff and students must use a @school.edu address');
                  return;
                }
                setRegError('');
                setView('login');
              }}>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <User className="h-5 w-5 text-slate-400" />
                      </div>
                      <input type="text" required className="appearance-none block w-full pl-11 pr-3 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent sm:text-sm transition-all bg-slate-50 focus:bg-white" placeholder="John Doe" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-slate-400" />
                      </div>
                      <input 
                        type="email" 
                        required 
                        value={regEmail}
                        onChange={(e) => {
                          setRegEmail(e.target.value);
                          setRegError('');
                        }}
                        className={`appearance-none block w-full pl-11 pr-3 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent sm:text-sm transition-all ${
                          regError ? 'border-rose-500 bg-rose-50' : 'border-slate-200 bg-slate-50 focus:bg-white'
                        }`} 
                        placeholder={regRole === 'parent' ? "yourname@gmail.com" : "yourname@school.edu"} 
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Users className="h-5 w-5 text-slate-400" />
                      </div>
                      <select 
                        required 
                        value={regRole}
                        onChange={(e) => {
                          setRegRole(e.target.value);
                          setRegError('');
                        }}
                        className={`appearance-none block w-full pl-11 pr-10 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent sm:text-sm transition-all text-slate-700 ${
                          regError ? 'border-rose-500 bg-rose-50' : 'border-slate-200 bg-slate-50 focus:bg-white'
                        }`}
                      >
                        <option value="" disabled>Select your role</option>
                        <option value="student">Student (Grade 9-12)</option>
                        <option value="teacher">Teacher</option>
                        <option value="librarian">Librarian</option>
                        <option value="parent">Parent</option>
                        <option value="administrator">Administrator</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                        <ChevronRight className="h-4 w-4 text-slate-400 rotate-90" />
                      </div>
                    </div>
                    {regError && (
                      <p className="mt-1 text-xs text-rose-600 font-medium">{regError}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-slate-400" />
                      </div>
                      <input type="password" required className="appearance-none block w-full pl-11 pr-3 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent sm:text-sm transition-all bg-slate-50 focus:bg-white" placeholder="••••••••" />
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button type="submit" className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-violet-600/20 text-sm font-bold text-white bg-violet-600 hover:bg-violet-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-500 transition-all active:scale-[0.98]">
                    Register Account
                  </button>
                </div>
              </form>
              
              <div className="text-center pt-4 border-t border-slate-100">
                <p className="text-sm text-slate-600">
                  Already have an account?{' '}
                  <button onClick={() => setView('login')} className="font-bold text-violet-600 hover:text-violet-700 transition-colors">Sign in</button>
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      )}

      {view === 'student_dashboard' && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex h-screen bg-slate-50 overflow-hidden"
        >
          {/* Sidebar */}
          <aside className="w-20 md:w-64 bg-white border-r border-slate-200 flex flex-col transition-all duration-300">
            <button
              type="button"
              onClick={() => navigateTab('home')}
              title="Go to Student Home"
              aria-label="Go to Student Home"
              className="w-full p-6 flex items-center gap-3 border-b border-slate-100 hover:bg-violet-50/70 transition-colors text-left group"
            >
              <div className="bg-violet-600 p-2 rounded-lg shrink-0 group-hover:scale-105 transition-transform">
                <Library className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 hidden md:block group-hover:text-violet-700 transition-colors">Smartspace</span>
            </button>
            
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {[
                { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
                { id: 'announcements', label: 'Announcements', icon: <Megaphone className="w-5 h-5" /> },
                { id: 'courses', label: 'Courses', icon: <BookOpen className="w-5 h-5" /> },
                { id: 'grades', label: 'Grades', icon: <FileText className="w-5 h-5" /> },
                { id: 'certifications', label: 'Certifications', icon: <Award className="w-5 h-5" /> },
                { id: 'library', label: 'Library', icon: <Library className="w-5 h-5" /> },
                { id: 'borrow_details', label: 'Borrow Details', icon: <ArrowRightLeft className="w-5 h-5" /> },
                { id: 'calendar', label: 'Calendar', icon: <Calendar className="w-5 h-5" /> },
                { id: 'notifications', label: 'Notifications', icon: <Bell className="w-5 h-5" /> },
                { id: 'help', label: 'Help', icon: <HelpCircle className="w-5 h-5" /> },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                    activeTab === item.id 
                      ? 'bg-violet-50 text-violet-600' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span className="shrink-0">{item.icon}</span>
                  <span className="font-medium hidden md:block">{item.label}</span>
                </button>
              ))}
            </nav>

            <div className="p-4 border-t border-slate-100">
              <button 
                onClick={() => setView('home')}
                className="w-full flex items-center gap-3 p-3 rounded-xl text-rose-600 hover:bg-rose-50 transition-all"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium hidden md:block">Logout</span>
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto p-8">
            <header className="flex justify-between items-center mb-10">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 capitalize">{activeTab.replace('_', ' ')}</h1>
                <p className="text-slate-500">Welcome back, Student!</p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setShowSearchModal(true)}
                  title="Search LMS"
                  aria-label="Search LMS"
                  className="p-2 text-slate-400 hover:text-violet-600 hover:bg-violet-50 rounded-xl transition-colors"
                >
                  <Search className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowSettingsModal(true)}
                  title="Account Settings"
                  aria-label="Account Settings"
                  className="p-2 text-slate-400 hover:text-violet-600 hover:bg-violet-50 rounded-xl transition-colors"
                >
                  <Settings className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowProfileModal(true)}
                  title="View Student Profile"
                  aria-label="View Student Profile"
                  className="w-10 h-10 rounded-full bg-violet-100 border border-violet-200 flex items-center justify-center text-violet-700 font-bold hover:bg-violet-600 hover:text-white hover:border-violet-600 transition-all shadow-sm"
                >
                  S
                </button>
              </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm min-h-[400px]">
                {activeTab === 'grades' ? (
                  <div className="space-y-8">
                    <div className="flex justify-between items-center">
                      <h2 className="text-2xl font-bold text-slate-900">Academic Performance</h2>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            downloadCsv(
                              'student_grade_report.csv',
                              ['Course Name', 'Credits', 'Score (%)', 'Grade', 'Status'],
                              [
                                ['Advanced Physics', 4, 92, 'A', 'Passed'],
                                ['Modern Calculus', 4, 88, 'A-', 'Passed'],
                                ['English Literature', 3, 95, 'A+', 'Passed'],
                                ['World History Vol 1', 3, 84, 'B+', 'Passed'],
                                ['Organic Chemistry', 4, 78, 'B', 'In Progress'],
                              ]
                            );
                            showStudentToast('Grade report downloaded as student_grade_report.csv.');
                          }}
                          className="px-4 py-2 rounded-xl bg-violet-600 text-white text-sm font-bold shadow-lg shadow-violet-200 hover:bg-violet-700 transition-all"
                        >
                          Download Report
                        </button>
                      </div>
                    </div>

                    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
                      {[
                        { label: 'Current GPA', value: '3.85', sub: '+0.12 from last term', icon: <TrendingUp className="w-4 h-4" />, color: 'bg-violet-100 text-violet-600' },
                        { label: 'Class Rank', value: '12/145', sub: 'Top 10% of class', icon: <BarChart3 className="w-4 h-4" />, color: 'bg-emerald-100 text-emerald-600' },
                        { label: 'Credits Earned', value: '42/60', sub: '70% of graduation req.', icon: <CheckCircle2 className="w-4 h-4" />, color: 'bg-orange-100 text-orange-600' },
                        { label: 'Attendance', value: '96%', sub: 'Excellent consistency', icon: <Clock className="w-4 h-4" />, color: 'bg-blue-100 text-blue-600' },
                      ].map((stat, i) => (
                        <div key={i} className="min-w-[240px] p-6 rounded-3xl bg-white border border-slate-100 shadow-sm snap-start">
                          <div className="flex items-center gap-3 mb-2">
                            <div className={`p-2 rounded-lg ${stat.color}`}>
                              {stat.icon}
                            </div>
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.label}</span>
                          </div>
                          <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                          <p className={`text-[10px] font-bold mt-1 ${stat.sub.includes('+') ? 'text-emerald-600' : 'text-slate-400'}`}>{stat.sub}</p>
                        </div>
                      ))}
                    </div>

                    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
                      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                        <h3 className="font-bold text-slate-900">Detailed Grade Report</h3>
                        <div className="flex gap-2">
                          <select className="text-xs font-bold text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 outline-none">
                            <option>Term 2 (Current)</option>
                            <option>Term 1</option>
                          </select>
                        </div>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-50/50">
                              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Course Name</th>
                              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Credits</th>
                              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Score</th>
                              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Grade</th>
                              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {[
                              { name: 'Advanced Physics', credits: 4, score: 92, grade: 'A', status: 'Passed' },
                              { name: 'Modern Calculus', credits: 4, score: 88, grade: 'A-', status: 'Passed' },
                              { name: 'English Literature', credits: 3, score: 95, grade: 'A+', status: 'Passed' },
                              { name: 'World History Vol 1', credits: 3, score: 84, grade: 'B+', status: 'Passed' },
                              { name: 'Organic Chemistry', credits: 4, score: 78, grade: 'B', status: 'In Progress' },
                            ].map((item, i) => (
                              <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4">
                                  <span className="text-sm font-bold text-slate-900">{item.name}</span>
                                </td>
                                <td className="px-6 py-4">
                                  <span className="text-sm text-slate-600">{item.credits}</span>
                                </td>
                                <td className="px-6 py-4">
                                  <div className="flex items-center gap-2">
                                    <div className="w-16 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                      <div className={`h-full ${item.score >= 90 ? 'bg-emerald-500' : item.score >= 80 ? 'bg-violet-500' : 'bg-orange-500'}`} style={{ width: `${item.score}%` }}></div>
                                    </div>
                                    <span className="text-sm font-bold text-slate-700">{item.score}%</span>
                                  </div>
                                </td>
                                <td className="px-6 py-4">
                                  <span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${item.grade.startsWith('A') ? 'bg-emerald-100 text-emerald-700' : 'bg-violet-100 text-violet-700'}`}>
                                    {item.grade}
                                  </span>
                                </td>
                                <td className="px-6 py-4">
                                  <span className={`text-xs font-medium ${item.status === 'Passed' ? 'text-emerald-600' : 'text-orange-600'}`}>
                                    {item.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ) : activeTab === 'certifications' ? (
                  <div className="space-y-8">
                    <div className="flex justify-between items-center">
                      <h2 className="text-2xl font-bold text-slate-900">Course Certifications</h2>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setInfoModal({
                              title: 'My Certificates',
                              subtitle: `${claimedCertificates.length} earned credential${claimedCertificates.length === 1 ? '' : 's'}`,
                              content: (
                                <div className="space-y-3">
                                  {claimedCertificates.length === 0 ? (
                                    <p className="text-slate-400">You have not claimed any certificates yet.</p>
                                  ) : (
                                    claimedCertificates.map((certName, idx) => (
                                      <div key={idx} className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
                                        <div className="flex items-center gap-3 min-w-0">
                                          <Award className="w-5 h-5 text-emerald-600 shrink-0" />
                                          <div className="min-w-0">
                                            <p className="text-sm font-bold text-slate-900 truncate">{certName}</p>
                                            <p className="text-[11px] text-emerald-700">Verified • Issued to {profiles.student.name}</p>
                                          </div>
                                        </div>
                                        <button
                                          type="button"
                                          onClick={() => downloadCsv(`${certName.toLowerCase().replace(/\s+/g, '_')}_certificate.csv`, ['Certificate', 'Student', 'Status'], [[certName, profiles.student.name, 'Verified']])}
                                          className="p-2 rounded-lg bg-white text-emerald-700 hover:bg-emerald-100 shrink-0"
                                          title="Download Certificate"
                                        >
                                          <Download className="w-4 h-4" />
                                        </button>
                                      </div>
                                    ))
                                  )}
                                </div>
                              ),
                            })
                          }
                          className="px-4 py-2 rounded-xl bg-violet-600 text-white text-sm font-bold shadow-lg shadow-violet-200 hover:bg-violet-700 transition-all"
                        >
                          My Certificates ({claimedCertificates.length})
                        </button>
                      </div>
                    </div>

                    <div className="bg-violet-600 p-8 rounded-3xl text-white relative overflow-hidden">
                      <div className="relative z-10">
                        <h3 className="text-xl font-bold mb-2">Professional Certification Program</h3>
                        <p className="text-violet-100 text-sm max-w-md mb-6">Gain industry-recognized credentials for your completed courses. Enhance your portfolio and stand out to employers.</p>
                        <div className="flex gap-4">
                          <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                            <CheckCircle2 className="w-4 h-4" />
                            <span className="text-xs font-bold">Verified Skills</span>
                          </div>
                          <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-sm">
                            <Award className="w-4 h-4" />
                            <span className="text-xs font-bold">Official Badge</span>
                          </div>
                        </div>
                      </div>
                      <Award className="absolute -right-8 -bottom-8 w-48 h-48 text-white/10 rotate-12" />
                    </div>

                    <div className="space-y-6">
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Available Certifications</h3>
                      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
                        {[
                          { name: 'Advanced Physics Specialist', course: 'Advanced Physics', cost: '$49.00', status: 'Available', color: 'bg-blue-100 text-blue-600', icon: <Atom className="w-6 h-6" /> },
                          { name: 'Calculus Mastery', course: 'Modern Calculus', cost: 'Free', status: 'Available', color: 'bg-emerald-100 text-emerald-600', icon: <Calculator className="w-6 h-6" /> },
                          { name: 'Organic Chemistry Expert', course: 'Organic Chemistry', cost: '$59.00', status: 'In Progress', color: 'bg-orange-100 text-orange-600', icon: <FlaskConical className="w-6 h-6" /> },
                          { name: 'Literature Analysis Pro', course: 'English Literature', cost: 'Free', status: 'Available', color: 'bg-violet-100 text-violet-600', icon: <BookOpen className="w-6 h-6" /> },
                        ].map((cert, i) => (
                          <div key={i} className="min-w-[280px] p-6 rounded-3xl bg-white border border-slate-100 shadow-sm snap-start hover:border-violet-200 transition-all flex flex-col">
                            <div className="flex items-center gap-4 mb-4">
                              <div className={`p-3 rounded-2xl ${cert.color}`}>
                                {cert.icon}
                              </div>
                              <div>
                                <h4 className="font-bold text-slate-900 leading-tight">{cert.name}</h4>
                                <p className="text-xs text-slate-500">{cert.course}</p>
                              </div>
                            </div>
                            <div className="mt-auto pt-4 border-t border-slate-50 flex justify-between items-center">
                              <div>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Certification Cost</p>
                                <p className={`text-sm font-bold ${cert.cost === 'Free' ? 'text-emerald-600' : 'text-slate-900'}`}>{cert.cost}</p>
                              </div>
                              <button 
                                onClick={() => {
                                  if (cert.status === 'In Progress') {
                                    setInfoModal({
                                      title: cert.name,
                                      subtitle: 'Certification In Progress',
                                      content: <p>Complete the remaining coursework for <strong>{cert.course}</strong> to unlock this certification.</p>,
                                    });
                                  } else if (cert.cost === 'Free') {
                                    if (!claimedCertificates.includes(cert.name)) {
                                      setClaimedCertificates((prev) => [...prev, cert.name]);
                                    }
                                    showStudentToast(`Certificate "${cert.name}" claimed! View it in My Certificates.`);
                                  } else {
                                    setPaymentCourse({ name: cert.name, cost: cert.cost });
                                    setShowPaymentModal(true);
                                  }
                                }}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${cert.status === 'In Progress' ? 'bg-slate-100 text-slate-500 hover:bg-slate-200' : claimedCertificates.includes(cert.name) ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-violet-600 text-white shadow-md shadow-violet-100 hover:bg-violet-700'}`}>
                                {cert.status === 'In Progress' ? 'In Progress' : claimedCertificates.includes(cert.name) ? 'Claimed' : cert.cost === 'Free' ? 'Claim Now' : 'Enroll Now'}
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                      <h4 className="text-sm font-bold text-slate-900 mb-4">Payment Methods Supported</h4>
                      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                        {['Credit/Debit Card', 'PayPal', 'University Credits', 'Scholarship Voucher', 'Apple Pay'].map((method, i) => (
                          <div key={i} className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-600 whitespace-nowrap">
                            {method}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : activeTab === 'library' ? (
                  <div className="space-y-8">
                    <div className="flex justify-between items-center">
                      <h2 className="text-2xl font-bold text-slate-900">Digital Library</h2>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveTab('borrow_details')}
                          title="View Borrow Details"
                          aria-label="View Borrow Details"
                          className="p-2 rounded-xl bg-white border border-slate-200 text-slate-400 hover:text-violet-600 hover:border-violet-200 transition-all"
                        >
                          <ClipboardList className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {studentFeedback && (
                      <div className={`flex items-center justify-between gap-2 text-xs font-semibold rounded-2xl px-4 py-3 border ${
                        studentFeedback.type === 'success'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-rose-50 text-rose-700 border-rose-200'
                      }`}>
                        <span>{studentFeedback.message}</span>
                        <button type="button" onClick={() => setStudentFeedback(null)} className="p-1 hover:opacity-70">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-slate-400" />
                      </div>
                      <input 
                        type="text"
                        value={studentLibrarySearch}
                        onChange={(e) => setStudentLibrarySearch(e.target.value)}
                        className="appearance-none block w-full pl-11 pr-3 py-4 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent sm:text-sm transition-all bg-white shadow-sm" 
                        placeholder="Search for books, audiobooks, e-books, research papers..." 
                      />
                    </div>

                    <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                      {['All Resources', 'Physical Books', 'E-Books', 'Audiobooks', 'Research Papers'].map((cat, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setStudentLibraryCategory(cat)}
                          className={`px-6 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${studentLibraryCategory === cat ? 'bg-violet-600 text-white shadow-md shadow-violet-200' : 'bg-white text-slate-500 border border-slate-200 hover:border-violet-200'}`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
                      {[
                        { title: 'The Art of Physics', author: 'Dr. Richard Feynman', type: 'Book', category: 'Physical Books', icon: <Book className="w-5 h-5" />, color: 'bg-blue-500' },
                        { title: 'Calculus Mastery', author: 'Sarah Jenkins', type: 'E-Book', category: 'E-Books', icon: <Globe className="w-5 h-5" />, color: 'bg-emerald-500' },
                        { title: 'History of Civilizations', author: 'Prof. Marcus Aurelius', type: 'Audiobook', category: 'Audiobooks', icon: <Music className="w-5 h-5" />, color: 'bg-orange-500' },
                        { title: 'Quantum Mechanics', author: 'Niels Bohr', type: 'Book', category: 'Physical Books', icon: <Book className="w-5 h-5" />, color: 'bg-violet-500' },
                        { title: 'Modern Literature', author: 'Virginia Woolf', type: 'E-Book', category: 'E-Books', icon: <Globe className="w-5 h-5" />, color: 'bg-rose-500' },
                        { title: 'Data Structures', author: 'Donald Knuth', type: 'Research Paper', category: 'Research Papers', icon: <FileVideo className="w-5 h-5" />, color: 'bg-indigo-500' },
                      ]
                        .filter((item) => studentLibraryCategory === 'All Resources' || item.category === studentLibraryCategory)
                        .filter((item) => {
                          const q = studentLibrarySearch.trim().toLowerCase();
                          return !q || item.title.toLowerCase().includes(q) || item.author.toLowerCase().includes(q) || item.type.toLowerCase().includes(q);
                        })
                        .map((item, i) => (
                        <div key={i} className="min-w-[280px] bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all group snap-start">
                          <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                            {React.cloneElement(item.icon as React.ReactElement, { className: 'w-7 h-7 text-white' })}
                          </div>
                          <div className="mb-6">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.type}</span>
                            <h3 className="text-lg font-bold text-slate-900 mt-1 line-clamp-1">{item.title}</h3>
                            <p className="text-sm text-slate-500 font-medium truncate">{item.author}</p>
                          </div>
                          <button
                            type="button"
                            onClick={async () => {
                              const matchedBook = books.find((b) => b.title.toLowerCase() === item.title.toLowerCase() && b.available > 0);
                              if (matchedBook) {
                                try {
                                  const res = await fetch(`/api/library/borrow/${matchedBook.id}`, {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({ studentName: profiles.student.name }),
                                  });
                                  if (res.ok) {
                                    const [booksRes, recordsRes] = await Promise.all([fetch('/api/library/books'), fetch('/api/library/records')]);
                                    if (booksRes.ok) setBooks(await booksRes.json());
                                    if (recordsRes.ok) setBorrowRecords(await recordsRes.json());
                                    showStudentToast(`Successfully borrowed "${item.title}". View it in Borrow Details.`);
                                    return;
                                  }
                                } catch (err) {
                                  console.error('Borrow failed', err);
                                }
                              }
                              const newRec = {
                                id: `local-${Date.now()}`,
                                bookId: `lib-${i}`,
                                bookTitle: item.title,
                                studentName: profiles.student.name,
                                borrowDate: new Date().toISOString().split('T')[0],
                                dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                                status: 'borrowed',
                              };
                              setBorrowRecords((prev) => [newRec, ...prev]);
                              showStudentToast(`Borrowed "${item.title}"! Check Borrow Details for due date.`);
                            }}
                            className="w-full py-3 rounded-xl bg-slate-50 text-slate-900 text-sm font-bold hover:bg-violet-600 hover:text-white transition-all"
                          >
                            Borrow Now
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : activeTab === 'borrow_details' ? (
                  <div className="space-y-8">
                    <div className="flex justify-between items-center">
                      <h2 className="text-2xl font-bold text-slate-900">Borrow & Return History</h2>
                      <div className="flex gap-2">
                        <div className="px-4 py-2 rounded-xl bg-orange-50 border border-orange-100 flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-orange-600" />
                          <span className="text-xs font-bold text-orange-700">1 Item Overdue</span>
                        </div>
                      </div>
                    </div>

                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-slate-400" />
                      </div>
                      <input 
                        type="text"
                        value={studentBorrowSearch}
                        onChange={(e) => setStudentBorrowSearch(e.target.value)}
                        className="appearance-none block w-full pl-11 pr-3 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent sm:text-sm transition-all bg-slate-50 focus:bg-white" 
                        placeholder="Search for books in your history..." 
                      />
                    </div>
                    
                    <div className="space-y-4">
                      <h3 className="font-bold text-slate-900 flex items-center gap-2">
                        <ArrowRightLeft className="w-5 h-5 text-violet-600" />
                        Active Borrows
                      </h3>
                      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
                        {borrowRecords
                          .filter(r => r.status === 'borrowed')
                          .filter(r => {
                            const q = studentBorrowSearch.trim().toLowerCase();
                            return !q || (r.bookTitle || '').toLowerCase().includes(q) || (r.studentName || '').toLowerCase().includes(q);
                          })
                          .map((item, i) => {
                          const isOverdue = new Date(item.dueDate) < new Date();
                          return (
                            <div key={i} className={`min-w-[350px] p-6 rounded-[32px] border snap-start ${isOverdue ? 'bg-rose-50 border-rose-100' : 'bg-white border-slate-100 shadow-sm'}`}>
                              <div className="flex flex-col justify-between h-full gap-4">
                                <div className="flex gap-4">
                                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isOverdue ? 'bg-rose-100 text-rose-600' : 'bg-violet-100 text-violet-600'}`}>
                                    <Book className="w-6 h-6" />
                                  </div>
                                  <div>
                                    <h4 className="font-bold text-slate-900">{item.bookTitle}</h4>
                                    <p className="text-xs text-slate-500 font-medium">Borrowed on {item.borrowDate}</p>
                                  </div>
                                </div>
                                <div className="flex justify-between items-end">
                                  <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Due Date</p>
                                    <p className={`text-sm font-bold ${isOverdue ? 'text-rose-600' : 'text-slate-900'}`}>{item.dueDate}</p>
                                  </div>
                                  {isOverdue && (
                                    <div className="px-3 py-1 bg-rose-100 rounded-xl border border-rose-200">
                                      <p className="text-[10px] font-bold text-rose-600 uppercase tracking-widest leading-none mb-1">Fine</p>
                                      <p className="text-xs font-bold text-rose-700 flex items-center gap-1">
                                        <DollarSign className="w-3 h-3" />
                                        15.00
                                      </p>
                                    </div>
                                  )}
                                </div>
                                <button 
                                  onClick={async () => {
                                    try {
                                      const response = await fetch(`/api/library/return/${item.bookId}`, {
                                        method: 'POST'
                                      });
                                      if (response.ok) {
                                        showStudentToast('Book returned successfully!');
                                        // Refresh data
                                        const [booksRes, recordsRes] = await Promise.all([
                                          fetch('/api/library/books'),
                                          fetch('/api/library/records')
                                        ]);
                                        if (booksRes.ok) setBooks(await booksRes.json());
                                        if (recordsRes.ok) setBorrowRecords(await recordsRes.json());
                                      }
                                    } catch (err) {
                                      console.error('Return failed', err);
                                    }
                                  }}
                                  className={`w-full py-3 rounded-xl text-xs font-bold transition-all ${isOverdue ? 'bg-rose-600 text-white shadow-lg shadow-rose-200' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                                >
                                  Return Now
                                </button>
                                <div className="pt-3 border-t border-slate-100/50">
                                  <p className="text-[9px] text-slate-400 font-medium leading-tight">
                                    * 30 days + 1 week grace. $5.00/day fine applies.
                                  </p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-6">
                      <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                        <RotateCcw className="w-5 h-5 text-emerald-600" />
                        Recent Returns
                      </h3>
                      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
                        {borrowRecords.filter(r => r.status === 'returned').map((item, i) => (
                          <div key={i} className="min-w-[280px] flex items-center justify-between p-5 rounded-[28px] border border-slate-100 bg-white shadow-sm snap-start">
                            <div className="flex items-center gap-4">
                              <div className="bg-emerald-100 p-2.5 rounded-xl text-emerald-600">
                                <CheckCircle2 className="w-5 h-5" />
                              </div>
                              <div>
                                <h4 className="text-sm font-bold text-slate-900">{item.bookTitle}</h4>
                                <p className="text-[10px] text-slate-400 font-medium">Returned on {item.returnDate || 'N/A'}</p>
                              </div>
                            </div>
                            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg uppercase">On Time</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-6">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-slate-900">Upcoming Schedule</h3>
                        <button 
                          onClick={() => setActiveTab('calendar')}
                          className="text-xs font-bold text-violet-600 hover:text-violet-700"
                        >
                          Full Calendar
                        </button>
                      </div>
                      <div className="flex justify-between items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                          <div key={i} className="flex flex-col items-center gap-2 min-w-[48px]">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{day}</span>
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold transition-all ${i === 5 ? 'bg-violet-600 text-white shadow-lg shadow-violet-200' : 'bg-slate-50 text-slate-600 border border-slate-100'}`}>
                              {21 + i > 31 ? (21 + i) - 31 : 21 + i}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : activeTab === 'calendar' ? (
                  <div className="space-y-8">
                    <div className="flex justify-between items-center">
                      <h2 className="text-2xl font-bold text-slate-900">Academic Calendar</h2>
                      <div className="flex gap-2 bg-slate-100 p-1 rounded-2xl">
                        <button 
                          onClick={() => setCalendarView('month')}
                          className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${calendarView === 'month' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                          Month
                        </button>
                        <button 
                          onClick={() => setCalendarView('week')}
                          className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${calendarView === 'week' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                          Week
                        </button>
                      </div>
                    </div>

                    {calendarView === 'week' ? (
                      <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100">
                        <div className="flex justify-between items-center mb-6">
                          <h3 className="font-bold text-slate-900">{calendarWeekLabel}</h3>
                          <div className="flex gap-2">
                            <button type="button" onClick={() => setCalendarWeekOffset((o) => o - 1)} aria-label="Previous week" className="p-2 rounded-lg hover:bg-slate-200 text-slate-500"><ArrowLeft className="w-4 h-4" /></button>
                            <button type="button" onClick={() => setCalendarWeekOffset((o) => o + 1)} aria-label="Next week" className="p-2 rounded-lg hover:bg-slate-200 text-slate-500"><ArrowRight className="w-4 h-4" /></button>
                          </div>
                        </div>
                        <div className="grid grid-cols-7 gap-4">
                          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                            <div key={day} className="text-center">
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 block">{day}</span>
                              <div className={`aspect-square rounded-2xl flex flex-col items-center justify-center transition-all ${calendarWeekOffset === 0 && i === 5 ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/30' : 'bg-white text-slate-900 border border-slate-100 hover:border-violet-200'}`}>
                                <span className="text-lg font-bold">{new Date(2026, 2, calendarWeekStartDay + i).getDate()}</span>
                                {calendarWeekOffset === 0 && i === 5 && <div className="w-1 h-1 bg-white rounded-full mt-1"></div>}
                                {i === 1 && <div className="w-1 h-1 bg-violet-400 rounded-full mt-1"></div>}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                          <div className="flex items-center gap-4">
                            <h3 className="font-bold text-slate-900">{calendarMonthLabel}</h3>
                            <button 
                              type="button"
                              onClick={() => setCalendarMonthOffset(0)}
                              className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-[10px] font-bold text-slate-600 hover:bg-slate-50 transition-all"
                            >
                              Today
                            </button>
                          </div>
                          <div className="flex gap-2">
                            <button type="button" onClick={() => setCalendarMonthOffset((o) => o - 1)} aria-label="Previous month" className="p-2 rounded-xl hover:bg-white border border-transparent hover:border-slate-200 transition-all text-slate-500"><ArrowLeft className="w-4 h-4" /></button>
                            <button type="button" onClick={() => setCalendarMonthOffset((o) => o + 1)} aria-label="Next month" className="p-2 rounded-xl hover:bg-white border border-transparent hover:border-slate-200 transition-all text-slate-500"><ArrowRight className="w-4 h-4" /></button>
                          </div>
                        </div>
                        <div className="grid grid-cols-7 border-b border-slate-100">
                          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                            <div key={day} className="py-3 text-center border-r border-slate-100 last:border-r-0">
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{day}</span>
                            </div>
                          ))}
                        </div>
                        <div className="grid grid-cols-7">
                          {Array.from({ length: 35 }).map((_, i) => {
                            const day = i - 6; // March 2026 starts on Sunday (day 1)
                            const isCurrentMonth = day >= 1 && day <= 31;
                            const isToday = day === 21;
                            const hasEvent = [10, 15, 24, 27].includes(day);
                            
                            const displayDay = day < 1 ? 28 + day : day > 31 ? day - 31 : day;
                            const dayEvents = isCurrentMonth
                              ? [
                                  ...(day === 10 ? [{ title: 'Chemistry Lab Check-in', time: '10:00 AM', color: 'bg-blue-500' }] : []),
                                  ...(day === 15 ? [{ title: 'Literature Essay Draft Due', time: '11:59 PM', color: 'bg-amber-500' }] : []),
                                  ...(day === 24 ? [{ title: 'Physics Mid-term', time: '09:00 AM', color: 'bg-violet-600' }] : []),
                                  ...(day === 25 ? [{ title: 'Math Due', time: '11:59 PM', color: 'bg-emerald-500' }] : []),
                                  ...(day === 27 ? [{ title: 'Library Workshop', time: '02:00 PM', color: 'bg-violet-600' }] : []),
                                ]
                              : [];

                            return (
                              <button
                                key={i}
                                type="button"
                                onClick={() =>
                                  setInfoModal({
                                    title: isCurrentMonth ? `${calendarMonthLabel.split(' ')[0]} ${displayDay}, ${calendarMonthLabel.split(' ')[1] || '2026'}` : `Day ${displayDay}`,
                                    subtitle: dayEvents.length > 0 ? `${dayEvents.length} scheduled event(s)` : 'No scheduled events',
                                    content:
                                      dayEvents.length > 0 ? (
                                        <div className="space-y-2.5">
                                          {dayEvents.map((ev, idx) => (
                                            <div key={idx} className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                                              <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${ev.color}`} />
                                              <div className="min-w-0">
                                                <p className="text-sm font-bold text-slate-900 truncate">{ev.title}</p>
                                                <p className="text-xs text-slate-500">{ev.time}</p>
                                              </div>
                                            </div>
                                          ))}
                                        </div>
                                      ) : (
                                        <p className="text-sm text-slate-500">Your schedule is clear on this day. Use the Week view or Courses tab to review upcoming deadlines.</p>
                                      ),
                                  })
                                }
                                className={`min-h-[100px] p-2 border-r border-b border-slate-100 last:border-r-0 transition-all hover:bg-violet-50/40 group text-left flex flex-col justify-start ${!isCurrentMonth ? 'bg-slate-50/30' : ''}`}
                              >
                                <div className="flex justify-between items-start mb-1 w-full">
                                  <span className={`text-xs font-bold transition-all group-hover:scale-110 ${!isCurrentMonth ? 'text-slate-300' : isToday ? 'text-violet-600 bg-violet-50 w-7 h-7 rounded-full flex items-center justify-center shadow-sm border border-violet-100' : 'text-slate-600'}`}>
                                    {displayDay}
                                  </span>
                                  {hasEvent && isCurrentMonth && <div className="w-2 h-2 rounded-full bg-violet-500 shadow-sm shadow-violet-200"></div>}
                                </div>
                                <div className="space-y-1 w-full">
                                  {isCurrentMonth && day === 24 && (
                                    <div className="p-1.5 rounded-lg bg-violet-600 text-white shadow-md shadow-violet-200 transform transition-transform group-hover:scale-[1.02]">
                                      <p className="text-[9px] font-bold truncate">Physics Mid-term</p>
                                    </div>
                                  )}
                                  {isCurrentMonth && day === 25 && (
                                    <div className="p-1.5 rounded-lg bg-emerald-500 text-white shadow-md shadow-emerald-200 transform transition-transform group-hover:scale-[1.02]">
                                      <p className="text-[9px] font-bold truncate">Math Due</p>
                                    </div>
                                  )}
                                  {isCurrentMonth && day === 27 && (
                                    <div className="p-1.5 rounded-lg bg-violet-600 text-white shadow-md shadow-violet-200 transform transition-transform group-hover:scale-[1.02]">
                                      <p className="text-[9px] font-bold truncate">Library Workshop</p>
                                    </div>
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-6 p-6 bg-slate-50 rounded-3xl border border-slate-100">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-violet-600 shadow-sm shadow-violet-200"></div>
                        <span className="text-xs font-bold text-slate-600">Exams & Tests</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-sm shadow-emerald-200"></div>
                        <span className="text-xs font-bold text-slate-600">Deadlines</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-violet-600 shadow-sm shadow-violet-200"></div>
                        <span className="text-xs font-bold text-slate-600">Workshops</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                        <span className="text-xs font-bold text-slate-600">Other Events</span>
                      </div>
                    </div>

                    <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide snap-x">
                      <div className="min-w-[350px] p-8 rounded-[40px] bg-white border border-slate-200 shadow-sm snap-start">
                        <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                          <div className="w-2.5 h-2.5 bg-violet-600 rounded-full"></div>
                          Upcoming Events
                        </h3>
                        <div className="space-y-4">
                          <div className="flex gap-4 p-5 rounded-3xl bg-slate-50 border border-slate-100">
                            <div className="shrink-0 w-14 h-14 bg-white rounded-2xl flex flex-col items-center justify-center border border-slate-100 shadow-sm">
                              <span className="text-[10px] font-bold text-violet-600 uppercase">Mar</span>
                              <span className="text-xl font-bold text-slate-900 leading-none">24</span>
                            </div>
                            <div>
                              <h4 className="text-sm font-bold text-slate-900 truncate">Physics Mid-term Exam</h4>
                              <p className="text-xs text-slate-500 truncate">09:00 AM - 11:00 AM • Room 402</p>
                            </div>
                          </div>
                          <div className="flex gap-4 p-5 rounded-3xl bg-slate-50 border border-slate-100">
                            <div className="shrink-0 w-14 h-14 bg-white rounded-2xl flex flex-col items-center justify-center border border-slate-100 shadow-sm">
                              <span className="text-[10px] font-bold text-violet-600 uppercase">Mar</span>
                              <span className="text-xl font-bold text-slate-900 leading-none">27</span>
                            </div>
                            <div>
                              <h4 className="text-sm font-bold text-slate-900 truncate">Library Workshop</h4>
                              <p className="text-xs text-slate-500 truncate">02:00 PM - 03:30 PM • Digital Lab</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="min-w-[350px] p-8 rounded-[40px] bg-white border border-slate-200 shadow-sm snap-start">
                        <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                          <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full"></div>
                          Deadlines
                        </h3>
                        <div className="space-y-4">
                          <div className="flex gap-4 p-5 rounded-3xl bg-slate-50 border border-slate-100">
                            <div className="shrink-0 w-14 h-14 bg-white rounded-2xl flex flex-col items-center justify-center border border-slate-100 shadow-sm">
                              <span className="text-[10px] font-bold text-emerald-600 uppercase">Mar</span>
                              <span className="text-xl font-bold text-slate-900 leading-none">25</span>
                            </div>
                            <div>
                              <h4 className="text-sm font-bold text-slate-900 truncate">Math Assignment Due</h4>
                              <p className="text-xs text-slate-500 truncate">Submit via LMS Portal</p>
                            </div>
                          </div>
                          <div className="flex gap-4 p-5 rounded-3xl bg-slate-50 border border-slate-100">
                            <div className="shrink-0 w-14 h-14 bg-white rounded-2xl flex flex-col items-center justify-center border border-slate-100 shadow-sm">
                              <span className="text-[10px] font-bold text-rose-500 uppercase">Apr</span>
                              <span className="text-xl font-bold text-slate-900 leading-none">02</span>
                            </div>
                            <div>
                              <h4 className="text-sm font-bold text-slate-900 truncate">Book Return Deadline</h4>
                              <p className="text-xs text-slate-500 truncate">Advanced Physics (Physical Copy)</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : activeTab === 'home' ? (
                  <div className="space-y-8">
                    <div className="flex justify-between items-center">
                      <h2 className="text-2xl font-bold text-slate-900">Student Hub</h2>
                      <div className="text-sm font-medium text-slate-500">Grade 11 • Section A</div>
                    </div>

                    <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide snap-x">
                      <button 
                        onClick={() => setActiveTab('announcements')}
                        className="min-w-[280px] p-6 rounded-[32px] bg-violet-50 border border-violet-100 text-left hover:shadow-lg hover:shadow-violet-200/50 transition-all group snap-start"
                      >
                        <div className="w-12 h-12 bg-violet-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                          <Megaphone className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-1">Announcements</h3>
                        <p className="text-xs text-slate-600">Latest updates from school and teachers</p>
                      </button>

                      <button 
                        onClick={() => { setActiveTab('courses'); setStudentCourseView('list'); }}
                        className="min-w-[280px] p-6 rounded-[32px] bg-emerald-50 border border-emerald-100 text-left hover:shadow-lg hover:shadow-emerald-200/50 transition-all group snap-start"
                      >
                        <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                          <BookOpen className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-1">My Courses</h3>
                        <p className="text-xs text-slate-600">Access LMS and non-LMS learning materials</p>
                      </button>

                      <button 
                        onClick={() => setActiveTab('help')}
                        className="min-w-[280px] p-6 rounded-[32px] bg-orange-50 border border-orange-100 text-left hover:shadow-lg hover:shadow-orange-200/50 transition-all group snap-start"
                      >
                        <div className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                          <HelpCircle className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-1">Help & Support</h3>
                        <p className="text-xs text-slate-600">Get assistance with the platform</p>
                      </button>

                      <button 
                        onClick={() => setActiveTab('notifications')}
                        className="min-w-[280px] p-6 rounded-[32px] bg-blue-50 border border-blue-100 text-left hover:shadow-lg hover:shadow-blue-200/50 transition-all group snap-start"
                      >
                        <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                          <Bell className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-1">Notifications</h3>
                        <p className="text-xs text-slate-600">View your alerts and course updates</p>
                      </button>
                    </div>

                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                      <h3 className="font-bold text-slate-900 mb-4">Quick Stats</h3>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div className="text-center">
                          <p className="text-2xl font-bold text-violet-600">92%</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Attendance</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold text-emerald-600">A-</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Avg Grade</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold text-orange-600">4</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Pending Tasks</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold text-blue-600">12</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Books Read</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : activeTab === 'announcements' ? (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <h2 className="text-2xl font-bold text-slate-900">Announcements</h2>
                      <div className="flex gap-2">
                        <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-700 text-[10px] font-bold uppercase">School Wide</span>
                        <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase">Course Specific</span>
                      </div>
                    </div>

                    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
                      {[
                        { title: 'Spring Break Schedule', date: 'Mar 20, 2026', content: 'The school will be closed for spring break from April 5th to April 12th.', type: 'school', author: 'Administration' },
                        { title: 'Physics Lab Rescheduled', date: 'Mar 19, 2026', content: 'The Physics lab session for Grade 11 has been moved to Thursday at 2 PM.', type: 'course', author: 'Prof. Thompson' },
                        { title: 'New Library Resources', date: 'Mar 18, 2026', content: 'We have added 50 new e-books to the Digital Library section. Check them out!', type: 'school', author: 'Librarian' },
                      ].map((ann, i) => (
                        <div key={i} className="min-w-[350px] p-6 rounded-3xl bg-white border border-slate-100 shadow-sm hover:border-violet-200 transition-all snap-start">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${ann.type === 'school' ? 'bg-violet-100 text-violet-700' : 'bg-emerald-100 text-emerald-700'}`}>
                                {ann.type}
                              </span>
                              <h3 className="text-lg font-bold text-slate-900 mt-2 truncate">{ann.title}</h3>
                            </div>
                            <span className="text-xs text-slate-400 font-medium">{ann.date}</span>
                          </div>
                          <p className="text-sm text-slate-600 mb-4 leading-relaxed line-clamp-2">{ann.content}</p>
                          <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                            <User className="w-3 h-3" />
                            {ann.author}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : activeTab === 'courses' ? (
                  <div className="space-y-8">
                    {studentCourseView === 'list' ? (
                      <div className="space-y-8">
                        <div className="text-center py-10">
                          <h2 className="text-3xl font-bold text-slate-900 mb-4">My Learning Journey</h2>
                          <p className="text-slate-500 max-w-md mx-auto mb-10">Choose between structured LMS courses or traditional classroom-assisted courses.</p>
                          
                          <div className="flex gap-8 overflow-x-auto pb-10 scrollbar-hide snap-x px-4">
                            <button 
                              onClick={() => setStudentCourseView('lms')}
                              className="min-w-[320px] p-10 rounded-[48px] bg-violet-600 text-white shadow-2xl shadow-violet-200 hover:scale-105 transition-all group snap-start"
                            >
                              <div className="w-20 h-20 bg-white/20 rounded-[32px] flex items-center justify-center mx-auto mb-8 backdrop-blur-sm group-hover:rotate-6 transition-transform">
                                <Laptop className="w-10 h-10 text-white" />
                              </div>
                              <h3 className="text-2xl font-bold mb-3">LMS-Based Courses</h3>
                              <p className="text-sm text-violet-100 opacity-80">Full digital experience with study materials, grades & performance tracking.</p>
                            </button>

                            <button 
                              onClick={() => setStudentCourseView('non-lms')}
                              className="min-w-[320px] p-10 rounded-[48px] bg-white border-2 border-slate-100 text-slate-900 shadow-2xl shadow-slate-200 hover:scale-105 transition-all group snap-start"
                            >
                              <div className="w-20 h-20 bg-slate-50 rounded-[32px] flex items-center justify-center mx-auto mb-8 group-hover:-rotate-6 transition-transform">
                                <GraduationCap className="w-10 h-10 text-slate-600" />
                              </div>
                              <h3 className="text-2xl font-bold mb-3">Non-LMS Courses</h3>
                              <p className="text-sm text-slate-500">Classroom assisted learning with homeworks and teacher announcements.</p>
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : studentCourseView === 'lms' ? (
                      <div className="space-y-8">
                        <div className="flex items-center gap-4">
                          <button 
                            onClick={() => setStudentCourseView('list')}
                            className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all"
                          >
                            <ArrowLeft className="w-5 h-5" />
                          </button>
                          <h2 className="text-2xl font-bold text-slate-900">LMS-Based Courses</h2>
                        </div>

                        <div className="grid grid-cols-1 gap-6">
                          {[
                            { name: 'Advanced Physics', instructor: 'Prof. Thompson', progress: 75, grade: 'A', performance: 'Excellent', materials: ['Lecture 1.pdf', 'Lab Manual.docx'] },
                            { name: 'Modern Calculus', instructor: 'Dr. Sarah Smith', progress: 45, grade: 'B+', performance: 'Good', materials: ['Syllabus.pdf', 'Week 1 Exercises.pdf'] },
                          ].map((course, i) => (
                            <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                              <div className="flex flex-col md:flex-row justify-between gap-6 mb-8">
                                <div className="min-w-0">
                                  <h3 className="text-xl font-bold text-slate-900 mb-1 truncate">{course.name}</h3>
                                  <p className="text-sm text-slate-500 font-medium truncate">{course.instructor}</p>
                                </div>
                                <div className="flex gap-4">
                                  <div className="text-center px-4 py-2 bg-violet-50 rounded-2xl border border-violet-100">
                                    <p className="text-[10px] font-bold text-violet-600 uppercase tracking-widest">Grade</p>
                                    <p className="text-lg font-bold text-violet-900">{course.grade}</p>
                                  </div>
                                  <div className="text-center px-4 py-2 bg-emerald-50 rounded-2xl border border-emerald-100">
                                    <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Performance</p>
                                    <p className="text-lg font-bold text-emerald-900">{course.performance}</p>
                                  </div>
                                </div>
                              </div>

                              <div className="space-y-6">
                                <div>
                                  <div className="flex justify-between text-xs font-bold mb-2">
                                    <span className="text-slate-600 uppercase tracking-wider">Course Progress</span>
                                    <span className="text-violet-600">{course.progress}%</span>
                                  </div>
                                  <div className="bg-slate-100 h-3 rounded-full overflow-hidden">
                                    <div className="bg-violet-600 h-full transition-all duration-1000" style={{ width: `${course.progress}%` }}></div>
                                  </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                  <div>
                                    <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                                      <FileText className="w-4 h-4 text-violet-600" />
                                      Study Materials
                                    </h4>
                                    <div className="space-y-2">
                                      {course.materials.map((m, idx) => (
                                        <button
                                          key={idx}
                                          type="button"
                                          onClick={() =>
                                            setInfoModal({
                                              title: m,
                                              subtitle: `${course.name} • Study Material`,
                                              content: (
                                                <div className="space-y-4">
                                                  <p className="text-sm text-slate-600">Preview and study notes for <strong>{m}</strong> in {course.name}.</p>
                                                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-500 space-y-1">
                                                    <p><strong>Instructor:</strong> {course.instructor}</p>
                                                    <p><strong>Format:</strong> Course Study Resource</p>
                                                    <p><strong>Availability:</strong> Ready for download</p>
                                                  </div>
                                                  <button
                                                    type="button"
                                                    onClick={() => {
                                                      const blob = new Blob([`${course.name}\nMaterial: ${m}\nInstructor: ${course.instructor}\n`], { type: 'text/plain' });
                                                      const url = URL.createObjectURL(blob);
                                                      triggerFileDownload(url, `${m.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.txt`);
                                                      setTimeout(() => URL.revokeObjectURL(url), 1000);
                                                      showToast(`Downloaded "${m}".`);
                                                    }}
                                                    className="w-full py-2.5 rounded-xl bg-violet-600 text-white text-xs font-bold hover:bg-violet-700 transition-colors flex items-center justify-center gap-2"
                                                  >
                                                    <Download className="w-4 h-4" />
                                                    Download Material
                                                  </button>
                                                </div>
                                              ),
                                            })
                                          }
                                          className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-violet-200 hover:bg-violet-50/40 transition-all cursor-pointer group text-left"
                                        >
                                          <span className="text-xs font-medium text-slate-700 truncate">{m}</span>
                                          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-violet-600 transition-colors shrink-0" />
                                        </button>
                                      ))}
                                    </div>
                                  </div>
                                  <div>
                                    <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                                      <Search className="w-4 h-4 text-emerald-600" />
                                      Related Library Books
                                    </h4>
                                    <div className="relative mb-3">
                                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Search className="h-4 w-4 text-slate-400" />
                                      </div>
                                      <input 
                                        type="text" 
                                        className="w-full pl-9 pr-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 bg-slate-50" 
                                        placeholder={`Search books for ${course.name}...`} 
                                      />
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                      <span className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100">Reference Guide</span>
                                      <span className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100">Exam Prep</span>
                                    </div>
                                  </div>
                                </div>

                                <div className="mt-6 pt-6 border-t border-slate-50">
                                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
                                    <div>
                                      <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-1">
                                        <Award className="w-4 h-4 text-violet-600" />
                                        Certification Available
                                      </h4>
                                      <p className="text-xs text-slate-500 font-medium">Get industry-recognized credential for this course.</p>
                                    </div>
                                    <div className="flex items-center gap-4 w-full md:w-auto">
                                      <div className="text-right">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Cost</p>
                                        <p className={`text-sm font-bold ${course.name === 'Modern Calculus' ? 'text-emerald-600' : 'text-slate-900'}`}>{course.name === 'Modern Calculus' ? 'Free' : '$49.00'}</p>
                                      </div>
                                      <button 
                                        onClick={() => {
                                          if (course.name === 'Modern Calculus') {
                                            setClaimedCertificates((prev) => (prev.includes(course.name) ? prev : [...prev, course.name]));
                                            showToast(`Certificate for "${course.name}" claimed successfully!`);
                                          } else {
                                            setPaymentCourse({ name: `${course.name} Certification`, cost: '$49.00' });
                                            setShowPaymentModal(true);
                                          }
                                        }}
                                        className="flex-1 md:flex-none px-6 py-2.5 rounded-xl bg-violet-600 text-white text-xs font-bold shadow-lg shadow-violet-100 hover:bg-violet-700 transition-all"
                                      >
                                        {course.name === 'Modern Calculus' ? 'Claim Certificate' : 'Pay & Enroll'}
                                      </button>
                                    </div>
                                  </div>
                                  {course.name !== 'Modern Calculus' && (
                                    <div className="flex items-center gap-2">
                                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Accepted:</span>
                                      <div className="flex gap-2">
                                        <div className="w-8 h-5 bg-slate-100 rounded border border-slate-200 flex items-center justify-center text-[8px] font-bold text-slate-400">VISA</div>
                                        <div className="w-8 h-5 bg-slate-100 rounded border border-slate-200 flex items-center justify-center text-[8px] font-bold text-slate-400">PP</div>
                                        <div className="w-8 h-5 bg-slate-100 rounded border border-slate-200 flex items-center justify-center text-[8px] font-bold text-slate-400">AP</div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-8">
                        <div className="flex items-center gap-4">
                          <button 
                            onClick={() => setStudentCourseView('list')}
                            className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all"
                          >
                            <ArrowLeft className="w-5 h-5" />
                          </button>
                          <h2 className="text-2xl font-bold text-slate-900">Non-LMS Based Courses</h2>
                        </div>

                        <div className="grid grid-cols-1 gap-6">
                          {[
                            { name: 'World History Vol 1', teacher: 'Mrs. Davis', homeworks: ['Chapter 5 Essay', 'Timeline Project'], announcements: ['Bring textbook tomorrow', 'Quiz on Friday'] },
                            { name: 'English Literature', teacher: 'Mr. Wilson', homeworks: ['Read Hamlet Act 3', 'Character Analysis'], announcements: ['Essay deadline extended', 'Guest speaker on Monday'] },
                          ].map((course, i) => (
                            <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                              <div className="mb-6 min-w-0">
                                <h3 className="text-xl font-bold text-slate-900 mb-1 truncate">{course.name}</h3>
                                <p className="text-sm text-slate-500 font-medium truncate">{course.teacher}</p>
                              </div>

                              <div className="grid md:grid-cols-2 gap-8">
                                <div>
                                  <h4 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <ClipboardList className="w-4 h-4 text-orange-600" />
                                    Assigned Homeworks
                                  </h4>
                                  <div className="space-y-3">
                                    {course.homeworks.map((hw, idx) => (
                                      <div key={idx} className="flex items-center gap-3 p-4 rounded-2xl bg-orange-50/50 border border-orange-100">
                                        <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                                        <span className="text-sm font-medium text-slate-700 truncate">{hw}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                <div>
                                  <h4 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <Megaphone className="w-4 h-4 text-violet-600" />
                                    Teacher Announcements
                                  </h4>
                                  <div className="space-y-3">
                                    {course.announcements.map((ann, idx) => (
                                      <div key={idx} className="flex items-start gap-3 p-4 rounded-2xl bg-violet-50/50 border border-violet-100">
                                        <Bell className="w-4 h-4 text-violet-400 shrink-0 mt-0.5" />
                                        <span className="text-sm font-medium text-slate-700 line-clamp-2">{ann}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                              
                              <div className="mt-8 pt-6 border-t border-slate-50 flex justify-between items-center">
                                <div className="flex items-center gap-4">
                                  <div className="flex -space-x-2">
                                    {[1, 2, 3].map(n => (
                                      <div key={n} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[10px] font-bold">
                                        {String.fromCharCode(64 + n)}
                                      </div>
                                    ))}
                                  </div>
                                  <span className="text-xs text-slate-400 font-medium">24 classmates</span>
                                </div>
                                <button type="button" onClick={() => setActiveTab('calendar')} className="text-xs font-bold text-violet-600 hover:text-violet-700">View Schedule</button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : activeTab === 'notifications' ? (
                  <div className="space-y-8">
                    <div className="flex justify-between items-center">
                      <h2 className="text-2xl font-bold text-slate-900">Notifications & Alerts</h2>
                      <button
                        type="button"
                        onClick={() => setReadNotifications(true)}
                        className="text-xs font-bold text-violet-600 hover:text-violet-700"
                      >
                        {readNotifications ? 'All caught up ✓' : 'Mark all as read'}
                      </button>
                    </div>

                    <div className="space-y-6">
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Library Alerts</h3>
                      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
                        {[
                          { title: 'Due Date Reminder', book: 'Organic Chemistry', date: 'Due in 2 days', type: 'reminder', icon: <Clock className="w-5 h-5" />, color: 'bg-blue-100 text-blue-600' },
                          { title: 'Return Successful', book: 'Modern Calculus', date: 'Returned today', type: 'return', icon: <CheckCircle2 className="w-5 h-5" />, color: 'bg-emerald-100 text-emerald-600' },
                          { title: 'Late Return Alert', book: 'Advanced Physics', date: '5 days overdue', type: 'late', icon: <AlertCircle className="w-5 h-5" />, color: 'bg-rose-100 text-rose-600' },
                        ].map((notif, i) => (
                          <div key={i} className={`min-w-[300px] p-6 rounded-3xl bg-white border shadow-sm snap-start hover:border-violet-200 transition-all ${readNotifications ? 'border-slate-100 opacity-80' : 'border-violet-100'}`}>
                            <div className="flex items-center gap-4 mb-4">
                              <div className={`p-3 rounded-2xl ${notif.color}`}>
                                {notif.icon}
                              </div>
                              <div>
                                <h4 className="font-bold text-slate-900">{notif.title}</h4>
                                <p className="text-xs text-slate-500">{notif.book}</p>
                              </div>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-xs font-bold text-slate-400">{notif.date}</span>
                              <button
                                type="button"
                                onClick={() =>
                                  setInfoModal({
                                    title: notif.title,
                                    subtitle: `${notif.book} • ${notif.date}`,
                                    content: (
                                      <p>
                                        This library alert pertains to <strong>{notif.book}</strong> ({notif.date}). Visit the Borrow Details section to review due dates or return your item.
                                      </p>
                                    ),
                                  })
                                }
                                className="text-xs font-bold text-violet-600 hover:underline"
                              >
                                View Details
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-6">
                      <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Course Updates</h3>
                      <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x">
                        {[
                          { title: 'New Test Scheduled', course: 'Advanced Physics', detail: 'Mid-term on Mar 24', type: 'test', icon: <FileText className="w-5 h-5" />, color: 'bg-violet-100 text-violet-600' },
                          { title: 'Homework Assigned', course: 'Modern Calculus', detail: 'Week 4 Exercises', type: 'homework', icon: <ClipboardList className="w-5 h-5" />, color: 'bg-orange-100 text-orange-600' },
                          { title: 'Assignment Posted', course: 'English Literature', detail: 'Hamlet Analysis', type: 'assignment', icon: <BookOpen className="w-5 h-5" />, color: 'bg-emerald-100 text-emerald-600' },
                        ].map((update, i) => (
                          <div key={i} className={`min-w-[300px] p-6 rounded-3xl bg-white border shadow-sm snap-start hover:border-violet-200 transition-all ${readNotifications ? 'border-slate-100 opacity-80' : 'border-violet-100'}`}>
                            <div className="flex items-center gap-4 mb-4">
                              <div className={`p-3 rounded-2xl ${update.color}`}>
                                {update.icon}
                              </div>
                              <div>
                                <h4 className="font-bold text-slate-900">{update.title}</h4>
                                <p className="text-xs text-slate-500">{update.course}</p>
                              </div>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-xs font-bold text-slate-400">{update.detail}</span>
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveTab('courses');
                                  setStudentCourseView(update.course === 'English Literature' ? 'non-lms' : 'lms');
                                }}
                                className="text-xs font-bold text-violet-600 hover:underline"
                              >
                                Open Course
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : activeTab === 'help' ? (
                  <div className="space-y-8 h-full overflow-hidden flex flex-col">
                    <div className="text-center max-w-2xl mx-auto shrink-0">
                      <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <HelpCircle className="w-8 h-8 text-orange-600" />
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 mb-2">How can we help you?</h2>
                      <p className="text-sm text-slate-500">Find answers to common questions or reach out to our support team.</p>
                    </div>

                    <div className="flex-1 overflow-x-auto scrollbar-hide pb-6">
                      <div className="flex gap-6 h-full min-w-max px-4">
                        <div className="w-[400px] p-8 rounded-[40px] bg-white border border-slate-200 shadow-sm flex flex-col">
                          <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2 shrink-0">
                            <BookOpen className="w-5 h-5 text-violet-600" />
                            Platform Guides
                          </h3>
                          <div className="space-y-4 overflow-y-auto pr-2 custom-scrollbar">
                            {[
                              'How to borrow digital books?',
                              'Accessing LMS course materials',
                              'Understanding your grade report',
                              'Submitting assignments online',
                              'Managing your profile settings',
                              'Using the academic calendar',
                              'Contacting your teachers',
                              'Resetting your password'
                            ].map((guide, i) => (
                              <button
                                key={i}
                                type="button"
                                onClick={() =>
                                  setInfoModal({
                                    title: guide,
                                    subtitle: 'Smartspace LMS Help Guide',
                                    content: (
                                      <p>
                                        Navigate to the corresponding tab in your Student Hub sidebar for step-by-step tools. If you need further assistance with <strong>{guide}</strong>, send a message using the Contact Support form.
                                      </p>
                                    ),
                                  })
                                }
                                className="w-full flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-violet-200 transition-all cursor-pointer group text-left"
                              >
                                <span className="text-sm font-medium text-slate-700">{guide}</span>
                                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-violet-600 transition-colors shrink-0" />
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="w-[400px] p-8 rounded-[40px] bg-white border border-slate-200 shadow-sm flex flex-col">
                          <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2 shrink-0">
                            <Mail className="w-5 h-5 text-emerald-600" />
                            Contact Support
                          </h3>
                          <form
                            className="space-y-4 overflow-y-auto pr-2 custom-scrollbar"
                            onSubmit={(e) => {
                              e.preventDefault();
                              if (!helpMessage.trim()) {
                                setHelpFeedback('Please enter a message describing your issue.');
                                return;
                              }
                              setHelpFeedback(`Support ticket submitted for "${helpIssueType}". Our team will reply to ${profiles.student.email}.`);
                              setHelpMessage('');
                            }}
                          >
                            <div>
                              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Issue Type</label>
                              <select
                                value={helpIssueType}
                                onChange={(e) => setHelpIssueType(e.target.value)}
                                className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                              >
                                <option>Technical Problem</option>
                                <option>Course Access Issue</option>
                                <option>Library Account Issue</option>
                                <option>Other</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Message</label>
                              <textarea
                                value={helpMessage}
                                onChange={(e) => {
                                  setHelpMessage(e.target.value);
                                  if (helpFeedback) setHelpFeedback(null);
                                }}
                                className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 h-32"
                                placeholder="Describe your issue..."
                              ></textarea>
                            </div>
                            {helpFeedback && (
                              <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                                {helpFeedback}
                              </div>
                            )}
                            <button type="submit" className="w-full py-4 bg-violet-600 text-white rounded-xl font-bold shadow-lg shadow-violet-200 hover:bg-violet-700 transition-all">Send Support Request</button>
                          </form>
                        </div>

                        <div className="w-[400px] p-8 rounded-[40px] bg-violet-600 text-white shadow-xl shadow-violet-200 flex flex-col justify-center items-center text-center">
                          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-6 backdrop-blur-md">
                            <Users className="w-10 h-10 text-white" />
                          </div>
                          <h3 className="text-2xl font-bold mb-4">Community Forum</h3>
                          <p className="text-violet-100 mb-8 opacity-90">Join the discussion with fellow students and teachers to solve problems together.</p>
                          <button
                            type="button"
                            onClick={() =>
                              setInfoModal({
                                title: 'Community Forum',
                                subtitle: 'Recent Student & Faculty Discussions',
                                content: (
                                  <div className="space-y-3">
                                    {[
                                      { topic: 'Tips for the Advanced Physics Mid-Term', replies: 14, author: 'Alice J.' },
                                      { topic: 'Best Calculus Practice Sets for Derivatives', replies: 9, author: 'Dr. Sarah Smith' },
                                      { topic: 'Recommended E-Books in Computer Science', replies: 7, author: 'Emily Davis' },
                                    ].map((post, idx) => (
                                      <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                                        <p className="font-bold text-slate-900">{post.topic}</p>
                                        <p className="text-xs text-slate-500 mt-1">Posted by {post.author} • {post.replies} replies</p>
                                      </div>
                                    ))}
                                  </div>
                                ),
                              })
                            }
                            className="px-8 py-3 bg-white text-violet-600 rounded-xl font-bold hover:bg-violet-50 transition-all"
                          >
                            Visit Forum
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center text-center h-full">
                    <div>
                      <div className="w-20 h-20 bg-violet-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <BookOpen className="w-10 h-10 text-violet-600" />
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 mb-2 capitalize">{activeTab.replace('_', ' ')} Module</h2>
                      <p className="text-slate-500 max-w-md">
                        This is the <span className="capitalize">{activeTab.replace('_', ' ')}</span> section of the Student Portal. Content for this module will be displayed here.
                      </p>
                    </div>
                  </div>
                )}
              </div>
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-amber-500" />
                    Quick Actions
                  </h3>
                  <div className="space-y-3">
                    <button 
                      type="button"
                      onClick={() => navigateTab('library')}
                      className="w-full py-3 px-4 bg-violet-600 text-white rounded-xl text-xs font-bold hover:bg-violet-700 transition-all flex items-center justify-center gap-2"
                    >
                      <Book className="w-4 h-4" />
                      Borrow New Book
                    </button>
                    <button 
                      type="button"
                      onClick={() => navigateTab('grades')}
                      className="w-full py-3 px-4 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                    >
                      <LineChart className="w-4 h-4" />
                      View My Grades
                    </button>
                    <button 
                      type="button"
                      onClick={() => {
                        setLibrarianInquiry({ topic: 'Book Request', bookTitle: '', message: '', sent: false, error: '' });
                        setShowLibrarianModal(true);
                      }}
                      className="w-full py-3 px-4 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Contact Librarian
                    </button>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-4">Borrow & Return Status</h3>
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <div className="flex justify-between text-xs font-medium mb-1">
                        <span className="text-slate-600">Borrow Progress</span>
                        <span className="text-violet-600">2/5 Books</span>
                      </div>
                      <div className="bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-violet-600 w-2/5 h-full"></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-xs font-medium mb-1">
                        <span className="text-slate-600">Return Progress</span>
                        <span className="text-emerald-600">1/2 Due</span>
                      </div>
                      <div className="bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 w-1/2 h-full"></div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Recent Notifications</h4>
                    <div className="flex gap-3 items-start p-2 rounded-xl bg-violet-50 border border-violet-100">
                      <div className="bg-violet-100 p-1.5 rounded-lg">
                        <ArrowRightLeft className="w-3 h-3 text-violet-600" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-slate-900">Borrowed: "Advanced Physics"</p>
                      </div>
                    </div>
                    <div className="flex gap-3 items-start p-2 rounded-xl bg-emerald-50 border border-emerald-100">
                      <div className="bg-emerald-100 p-1.5 rounded-lg">
                        <RotateCcw className="w-3 h-3 text-emerald-600" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold text-slate-900">Returned: "Modern Calculus"</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-slate-900">Calendar</h3>
                    <span className="text-[10px] font-bold text-violet-600 uppercase tracking-wider">Mar 2026</span>
                  </div>
                  <div className="flex justify-between items-center gap-1">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                      <div key={i} className="flex flex-col items-center gap-1 flex-1">
                        <span className="text-[9px] font-bold text-slate-400 uppercase">{day}</span>
                        <div className={`w-full aspect-square rounded-lg flex items-center justify-center text-[11px] font-bold transition-all ${i === 5 ? 'bg-violet-600 text-white shadow-md shadow-violet-200' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}>
                          {21 + i > 31 ? (21 + i) - 31 : 21 + i}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-50">
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-violet-600"></div>
                      <p className="text-[10px] font-medium text-slate-600">Physics Exam in 3 days</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </motion.div>
      )}

      {view === 'teacher_dashboard' && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex h-screen bg-slate-50 overflow-hidden"
        >
          {/* Sidebar */}
          <aside className="w-20 md:w-64 bg-white border-r border-slate-200 flex flex-col transition-all duration-300">
            <button
              type="button"
              onClick={() => navigateTab('dashboard')}
              title="Go to Teacher Dashboard"
              aria-label="Go to Teacher Dashboard"
              className="w-full p-6 flex items-center gap-3 border-b border-slate-100 hover:bg-violet-50/70 transition-colors text-left group"
            >
              <div className="bg-violet-600 p-2 rounded-lg shrink-0 group-hover:scale-105 transition-transform">
                <Library className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 hidden md:block group-hover:text-violet-700 transition-colors">Smartspace</span>
            </button>
            
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
                { id: 'manage_courses', label: 'Manage Courses', icon: <BookOpen className="w-5 h-5" /> },
                { id: 'upload_content', label: 'Upload Content', icon: <ClipboardList className="w-5 h-5" /> },
                { id: 'student_performance', label: 'Student Performance', icon: <LineChart className="w-5 h-5" /> },
                { id: 'announcements', label: 'Announcements', icon: <Megaphone className="w-5 h-5" /> },
                { id: 'calendar', label: 'Calendar', icon: <Calendar className="w-5 h-5" /> },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                    activeTab === item.id 
                      ? 'bg-violet-50 text-violet-600' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span className="shrink-0">{item.icon}</span>
                  <span className="font-medium hidden md:block">{item.label}</span>
                </button>
              ))}
            </nav>

            <div className="p-4 border-t border-slate-100">
              <button 
                onClick={() => setView('home')}
                className="w-full flex items-center gap-3 p-3 rounded-xl text-rose-600 hover:bg-rose-50 transition-all"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium hidden md:block">Logout</span>
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 overflow-y-auto p-8">
            <header className="flex justify-between items-center mb-10">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 capitalize">{activeTab.replace('_', ' ')}</h1>
                <p className="text-slate-500">Welcome back, Professor!</p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setShowSearchModal(true)}
                  title="Search LMS"
                  aria-label="Search LMS"
                  className="p-2 text-slate-400 hover:text-violet-600 hover:bg-violet-50 rounded-xl transition-colors"
                >
                  <Search className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowSettingsModal(true)}
                  title="Account Settings"
                  aria-label="Account Settings"
                  className="p-2 text-slate-400 hover:text-violet-600 hover:bg-violet-50 rounded-xl transition-colors"
                >
                  <Settings className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowProfileModal(true)}
                  title="View Teacher Profile"
                  aria-label="View Teacher Profile"
                  className="w-10 h-10 rounded-full bg-violet-100 border border-violet-200 flex items-center justify-center text-violet-700 font-bold hover:bg-violet-600 hover:text-white hover:border-violet-600 transition-all shadow-sm"
                >
                  T
                </button>
              </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                {activeTab === 'dashboard' ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <button 
                        onClick={() => setActiveTab('student_performance')}
                        className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm text-left hover:border-violet-300 transition-all group"
                      >
                        <h3 className="font-bold text-slate-900 mb-2 group-hover:text-violet-600 transition-colors">Active Students</h3>
                        <p className="text-4xl font-extrabold text-violet-600">156</p>
                        <p className="text-xs text-slate-500 mt-1">+12 from last month</p>
                      </button>
                      <button 
                        onClick={() => setActiveTab('upload_content')}
                        className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm text-left hover:border-emerald-300 transition-all group"
                      >
                        <h3 className="font-bold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">Content Uploaded</h3>
                        <p className="text-4xl font-extrabold text-emerald-600">24</p>
                        <p className="text-xs text-slate-500 mt-1">Files this semester</p>
                      </button>
                    </div>
                    
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                      <h3 className="font-bold text-slate-900 mb-4">Recent Submissions</h3>
                      <div className="space-y-4">
                        {[
                          { name: 'Alex Johnson', assignment: 'Physics Lab 3', time: '10 mins ago' },
                          { name: 'Sarah Miller', assignment: 'Math Quiz 2', time: '1 hour ago' },
                          { name: 'David Chen', assignment: 'Physics Lab 3', time: '3 hours ago' },
                        ].map((sub, i) => (
                          <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-violet-100 flex items-center justify-center text-xs font-bold text-violet-700">
                                {sub.name.split(' ').map(n => n[0]).join('')}
                              </div>
                              <div>
                                <p className="text-sm font-bold text-slate-900">{sub.name}</p>
                                <p className="text-xs text-slate-500">{sub.assignment}</p>
                              </div>
                            </div>
                            <span className="text-[10px] text-slate-400 font-medium">{sub.time}</span>
                          </div>
                        ))}
                      </div>
                      <button 
                        onClick={() => setActiveTab('student_performance')}
                        className="w-full mt-6 py-3 text-xs font-bold text-slate-500 hover:text-violet-600 transition-colors border-t border-slate-50 pt-6"
                      >
                        View All Submissions
                      </button>
                    </div>
                  </div>
                ) : activeTab === 'manage_courses' ? (
                  <div className="space-y-8">
                    <div className="flex justify-between items-center">
                      <h2 className="text-2xl font-bold text-slate-900">Manage Courses</h2>
                      <button 
                        type="button"
                        onClick={() => {
                          setNewTeacherCourse({ name: '', grade: 'Grade 11', nextAssessment: 'Unit Test - Apr 10' });
                          setShowAddTeacherCourseModal(true);
                        }}
                        className="px-6 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-bold shadow-lg shadow-violet-200 hover:bg-violet-700 transition-all flex items-center gap-2"
                      >
                        <BookOpen className="w-4 h-4" />
                        Create New Course
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                      {teacherCourses.map((course, i) => (
                        <div key={i} className="bg-white p-6 rounded-[32px] border border-slate-200 shadow-sm hover:border-violet-200 transition-all group">
                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                            <div className="flex items-center gap-4">
                              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${course.color.split(' ')[0]} ${course.color.split(' ')[1]}`}>
                                <BookOpen className="w-6 h-6" />
                              </div>
                              <div>
                                <h3 className="text-lg font-bold text-slate-900 group-hover:text-violet-600 transition-colors">{course.name}</h3>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border ${course.color}`}>
                                    {course.grade}
                                  </span>
                                  <span className="text-xs text-slate-400 font-medium">• {course.students} Students</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                title="Course Settings"
                                aria-label={`Settings for ${course.name}`}
                                onClick={() =>
                                  setInfoModal({
                                    title: `${course.name} Settings`,
                                    subtitle: `${course.grade} • ${course.students} Enrolled`,
                                    content: (
                                      <div className="space-y-3">
                                        <p>Syllabus Status: <strong>{course.syllabus}</strong></p>
                                        <p>Uploaded Study Materials: <strong>{course.materials} files</strong></p>
                                        <p>Next Assessment: <strong>{course.nextAssessment}</strong></p>
                                        <p className="text-xs text-slate-500">Use Upload Content to attach new materials or Announcements to message students enrolled in this course.</p>
                                      </div>
                                    ),
                                  })
                                }
                                className="p-2 rounded-xl bg-slate-50 text-slate-400 hover:bg-violet-50 hover:text-violet-600 transition-all"
                              >
                                <Settings className="w-5 h-5" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setInfoModal({
                                    title: course.name,
                                    subtitle: `${course.grade} • Avg Performance ${course.performance}%`,
                                    content: (
                                      <div className="grid grid-cols-2 gap-3">
                                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                                          <p className="text-[10px] font-bold text-slate-400 uppercase">Students</p>
                                          <p className="text-xl font-bold text-slate-900">{course.students}</p>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                                          <p className="text-[10px] font-bold text-slate-400 uppercase">Avg Score</p>
                                          <p className="text-xl font-bold text-emerald-600">{course.performance}%</p>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                                          <p className="text-[10px] font-bold text-slate-400 uppercase">Materials</p>
                                          <p className="text-xl font-bold text-blue-600">{course.materials}</p>
                                        </div>
                                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                                          <p className="text-[10px] font-bold text-slate-400 uppercase">Syllabus</p>
                                          <p className="text-sm font-bold text-violet-700">{course.syllabus}</p>
                                        </div>
                                      </div>
                                    ),
                                  })
                                }
                                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-all"
                              >
                                View Details
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Avg Performance</p>
                              <div className="flex items-center gap-2">
                                <TrendingUp className="w-4 h-4 text-emerald-500" />
                                <span className="text-sm font-bold text-slate-900">{course.performance}%</span>
                              </div>
                            </div>
                            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Syllabus Progress</p>
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-violet-500" />
                                <span className="text-sm font-bold text-slate-900">{course.syllabus}</span>
                              </div>
                            </div>
                            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Study Materials</p>
                              <div className="flex items-center gap-2">
                                <FileText className="w-4 h-4 text-blue-500" />
                                <span className="text-sm font-bold text-slate-900">{course.materials} Files</span>
                              </div>
                            </div>
                            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Next Assessment</p>
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-orange-500" />
                                <span className="text-xs font-bold text-slate-900 truncate">{course.nextAssessment.includes(' - ') ? course.nextAssessment.split(' - ')[1] : course.nextAssessment}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900">Assignments</h3>
                          <p className="text-xs text-slate-500">Active assignments published to your classes</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setAssignmentForm({
                              title: '',
                              course: teacherCourses[0]?.name || 'Modern Calculus',
                              dueDate: '2026-04-05',
                              points: '100',
                              instructions: '',
                              error: '',
                            });
                            setShowCreateAssignmentModal(true);
                          }}
                          className="px-4 py-2 rounded-xl bg-violet-50 text-violet-700 text-xs font-bold hover:bg-violet-100 transition-colors flex items-center gap-1.5"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          New Assignment
                        </button>
                      </div>
                      <div className="space-y-3">
                        {teacherAssignments.map((asg) => (
                          <div key={asg.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-slate-900 truncate">{asg.title}</p>
                              <p className="text-xs text-slate-500 truncate">{asg.course} • {asg.points} pts{asg.instructions ? ` • ${asg.instructions}` : ''}</p>
                            </div>
                            <span className="px-3 py-1 rounded-full bg-white border border-slate-200 text-[10px] font-bold text-slate-600 shrink-0">
                              Due {asg.dueDate}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : activeTab === 'calendar' ? (
                  <div className="space-y-8">
                    <div className="flex justify-between items-center">
                      <h2 className="text-2xl font-bold text-slate-900">Academic Calendar</h2>
                      <div className="flex gap-2 bg-slate-100 p-1 rounded-2xl">
                        <button 
                          onClick={() => setCalendarView('month')}
                          className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${calendarView === 'month' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                          Month
                        </button>
                        <button 
                          onClick={() => setCalendarView('week')}
                          className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${calendarView === 'week' ? 'bg-white text-violet-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                          Week
                        </button>
                      </div>
                    </div>

                    {calendarView === 'week' ? (
                      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        <div className="lg:col-span-3 bg-slate-50 rounded-[40px] p-8 border border-slate-100">
                          <div className="flex justify-between items-center mb-8">
                            <h3 className="text-xl font-bold text-slate-900">{calendarWeekLabel}</h3>
                            <div className="flex gap-2">
                              <button type="button" onClick={() => setCalendarWeekOffset((o) => o - 1)} aria-label="Previous week" className="p-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-500 transition-all"><ArrowLeft className="w-4 h-4" /></button>
                              <button type="button" onClick={() => setCalendarWeekOffset((o) => o + 1)} aria-label="Next week" className="p-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-500 transition-all"><ArrowRight className="w-4 h-4" /></button>
                            </div>
                          </div>
                          <div className="grid grid-cols-7 gap-6">
                            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                              <div key={day} className="text-center">
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 block">{day}</span>
                                <div className={`aspect-[4/5] rounded-[24px] flex flex-col items-center justify-start py-4 transition-all relative ${calendarWeekOffset === 0 && i === 5 ? 'bg-violet-600 text-white shadow-xl shadow-violet-200' : 'bg-white text-slate-900 border border-slate-100 hover:border-violet-200'}`}>
                                  <span className="text-xl font-bold mb-2">{new Date(2026, 2, calendarWeekStartDay + i).getDate()}</span>
                                  {i === 0 && <div className="w-1.5 h-1.5 bg-rose-400 rounded-full mb-1"></div>}
                                  {i === 2 && <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mb-1"></div>}
                                  {calendarWeekOffset === 0 && i === 5 && <div className="w-1.5 h-1.5 bg-white rounded-full mb-1"></div>}
                                  
                                  {/* Mock schedule items */}
                                  <div className="absolute bottom-2 left-2 right-2 space-y-1">
                                    {i < 5 && <div className={`h-1 rounded-full ${calendarWeekOffset === 0 && i === 5 ? 'bg-white/30' : 'bg-slate-100'}`}></div>}
                                    {i < 5 && <div className={`h-1 rounded-full ${calendarWeekOffset === 0 && i === 5 ? 'bg-white/30' : 'bg-slate-100'}`}></div>}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-6">
                          <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-900 mb-6">Upcoming Events</h3>
                            <div className="space-y-6">
                              {teacherEvents.map((event, i) => (
                                <button
                                  key={i}
                                  type="button"
                                  onClick={() =>
                                    setInfoModal({
                                      title: event.title,
                                      subtitle: `${event.date} • ${event.time}`,
                                      content: (
                                        <div className="space-y-3 text-sm text-slate-600">
                                          <p>Scheduled faculty/academic event on <strong>{event.date}</strong> at <strong>{event.time}</strong>.</p>
                                          <p className="text-xs text-slate-500">Use Add New Event to add additional reminders to your teaching calendar.</p>
                                        </div>
                                      ),
                                    })
                                  }
                                  className="w-full flex gap-4 group text-left hover:bg-slate-50 p-2 -m-2 rounded-xl transition-colors"
                                >
                                  <div className={`w-1 shrink-0 rounded-full ${event.color} group-hover:scale-y-110 transition-transform`}></div>
                                  <div className="min-w-0">
                                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-violet-600 transition-colors truncate">{event.title}</h4>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider truncate">{event.date} • {event.time}</p>
                                  </div>
                                </button>
                              ))}
                            </div>
                            <button 
                              type="button"
                              onClick={() => {
                                setNewEventForm({ title: '', date: 'Mar 29', time: '10:00 AM' });
                                setShowAddEventModal(true);
                              }}
                              className="w-full mt-8 py-3 rounded-2xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-violet-50 hover:text-violet-700 hover:border-violet-200 transition-all"
                            >
                              Add New Event
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                          <div className="flex items-center gap-4">
                            <h3 className="font-bold text-slate-900">{calendarMonthLabel}</h3>
                            <button type="button" onClick={() => setCalendarMonthOffset(0)} className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-[10px] font-bold text-slate-600 hover:bg-slate-50 transition-all">Today</button>
                          </div>
                          <div className="flex gap-2">
                            <button type="button" onClick={() => setCalendarMonthOffset((o) => o - 1)} aria-label="Previous month" className="p-2 rounded-xl hover:bg-white border border-transparent hover:border-slate-200 transition-all text-slate-500"><ArrowLeft className="w-4 h-4" /></button>
                            <button type="button" onClick={() => setCalendarMonthOffset((o) => o + 1)} aria-label="Next month" className="p-2 rounded-xl hover:bg-white border border-transparent hover:border-slate-200 transition-all text-slate-500"><ArrowRight className="w-4 h-4" /></button>
                          </div>
                        </div>
                        <div className="grid grid-cols-7 border-b border-slate-100">
                          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                            <div key={day} className="py-3 text-center border-r border-slate-100 last:border-r-0">
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{day}</span>
                            </div>
                          ))}
                        </div>
                        <div className="grid grid-cols-7">
                          {Array.from({ length: 35 }).map((_, i) => {
                            const day = i - 6;
                            const isCurrentMonth = day >= 1 && day <= 31;
                            const isToday = day === 21;
                            const hasEvent = [10, 15, 24, 27].includes(day);
                            
                            const displayDay = day < 1 ? 28 + day : day > 31 ? day - 31 : day;
                            const monthPrefix = calendarMonthLabel.split(' ')[0].slice(0, 3);
                            const matchedEvents = isCurrentMonth
                              ? teacherEvents.filter((ev) => ev.date.includes(`${monthPrefix} ${displayDay}`) || ev.date.endsWith(`-${String(displayDay).padStart(2, '0')}`))
                              : [];

                            return (
                              <button
                                key={i}
                                type="button"
                                onClick={() =>
                                  setInfoModal({
                                    title: isCurrentMonth ? `${calendarMonthLabel.split(' ')[0]} ${displayDay}` : `Day ${displayDay}`,
                                    subtitle: matchedEvents.length > 0 ? `${matchedEvents.length} event(s)` : hasEvent && isCurrentMonth ? 'Scheduled reminder' : 'No events scheduled',
                                    content:
                                      matchedEvents.length > 0 ? (
                                        <div className="space-y-2">
                                          {matchedEvents.map((ev, idx) => (
                                            <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                                              <p className="text-sm font-bold text-slate-900">{ev.title}</p>
                                              <p className="text-xs text-slate-500">{ev.date} • {ev.time}</p>
                                            </div>
                                          ))}
                                        </div>
                                      ) : (
                                        <p className="text-sm text-slate-500">No events saved on this date yet. Switch to Week view and click “Add New Event” to schedule one.</p>
                                      ),
                                  })
                                }
                                className={`min-h-[80px] p-2 border-r border-b border-slate-100 last:border-r-0 transition-all hover:bg-violet-50/40 group text-left flex flex-col justify-start ${!isCurrentMonth ? 'bg-slate-50/30' : ''}`}
                              >
                                <div className="flex justify-between items-start mb-1 w-full">
                                  <span className={`text-xs font-bold transition-all group-hover:scale-110 ${!isCurrentMonth ? 'text-slate-300' : isToday ? 'text-violet-600 bg-violet-50 w-6 h-6 rounded-full flex items-center justify-center shadow-sm border border-violet-100' : 'text-slate-600'}`}>
                                    {displayDay}
                                  </span>
                                  {hasEvent && isCurrentMonth && <div className="w-1.5 h-1.5 rounded-full bg-violet-500"></div>}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                ) : activeTab === 'upload_content' ? (
                  <div className="space-y-8">
                    <div className="flex justify-between items-center">
                      <h2 className="text-2xl font-bold text-slate-900">Upload Content</h2>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setInfoModal({
                              title: 'Storage Overview',
                              subtitle: `${teacherRecentUploads.length} uploaded file${teacherRecentUploads.length === 1 ? '' : 's'}`,
                              content: (
                                <div className="space-y-4">
                                  <div className="p-4 rounded-2xl bg-violet-50 border border-violet-100">
                                    <div className="flex justify-between text-xs font-bold text-violet-900 mb-2">
                                      <span>Used Space (Session Demo)</span>
                                      <span>50.2 MB / 10 GB</span>
                                    </div>
                                    <div className="h-2.5 rounded-full bg-white overflow-hidden">
                                      <div className="h-full bg-violet-600 w-[8%]" />
                                    </div>
                                  </div>
                                  <p className="text-xs text-slate-500">All uploaded file types are supported in your current session.</p>
                                </div>
                              ),
                            })
                          }
                          className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold hover:bg-slate-200 transition-all"
                        >
                          View Storage
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      {/* Upload Form */}
                      <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
                          <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                            <Upload className="w-5 h-5 text-violet-600" />
                            New Content Upload
                          </h3>
                          
                          <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Course Selection</label>
                                <select
                                  value={teacherUploadCourse}
                                  onChange={(e) => setTeacherUploadCourse(e.target.value)}
                                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                                >
                                  <option>Grade 12 Modern Calculus</option>
                                  <option>Grade 11 Advanced Physics</option>
                                  <option>Grade 10 Biology Foundations</option>
                                  <option>Grade 9 Introduction to Algebra</option>
                                </select>
                              </div>
                              <div>
                                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Content Type</label>
                                <select
                                  value={teacherUploadType}
                                  onChange={(e) => setTeacherUploadType(e.target.value)}
                                  className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                                >
                                  <option>Lecture Notes (PDF)</option>
                                  <option>Assignment (DOCX)</option>
                                  <option>Video Lecture (MP4)</option>
                                  <option>Reading Material</option>
                                  <option>Syllabus</option>
                                </select>
                              </div>
                            </div>

                            <div>
                              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Title</label>
                              <input
                                type="text"
                                value={teacherUploadTitle}
                                onChange={(e) => {
                                  setTeacherUploadTitle(e.target.value);
                                  if (teacherUploadFeedback) setTeacherUploadFeedback(null);
                                }}
                                placeholder="e.g. Week 5: Introduction to Derivatives"
                                className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                              />
                            </div>

                            <div>
                              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Description</label>
                              <textarea
                                rows={3}
                                value={teacherUploadDescription}
                                onChange={(e) => setTeacherUploadDescription(e.target.value)}
                                placeholder="Briefly describe the content..."
                                className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                              ></textarea>
                            </div>

                            {/* Dropzone */}
                            <FileDropzone
                              files={teacherUploadFiles}
                              multiple
                              onFilesChange={(files) => {
                                setTeacherUploadFiles(files);
                                if (teacherUploadFeedback) setTeacherUploadFeedback(null);
                                if (files.length === 1 && !teacherUploadTitle.trim()) {
                                  setTeacherUploadTitle(files[0].name.replace(/\.[^/.]+$/, ''));
                                }
                              }}
                              label="Click or drag file to upload"
                              helperText="Upload any file type from your computer (multiple files supported)"
                            />

                            {teacherUploadFeedback && (
                              <div className={`flex items-center gap-2 text-xs font-semibold rounded-2xl px-4 py-3 border ${
                                teacherUploadFeedback.type === 'success'
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  : 'bg-rose-50 text-rose-700 border-rose-200'
                              }`}>
                                {teacherUploadFeedback.type === 'success' ? (
                                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                                ) : (
                                  <AlertCircle className="w-4 h-4 shrink-0" />
                                )}
                                <span>{teacherUploadFeedback.message}</span>
                              </div>
                            )}

                            <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
                              <div className="flex items-center gap-4">
                                <label className="flex items-center gap-2 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={teacherUploadNotify}
                                    onChange={(e) => setTeacherUploadNotify(e.target.checked)}
                                    className="w-4 h-4 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
                                  />
                                  <span className="text-xs font-medium text-slate-600">Notify students</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={teacherUploadSchedule}
                                    onChange={(e) => setTeacherUploadSchedule(e.target.checked)}
                                    className="w-4 h-4 rounded border-slate-300 text-violet-600 focus:ring-violet-500"
                                  />
                                  <span className="text-xs font-medium text-slate-600">Schedule publish</span>
                                </label>
                              </div>
                              <button 
                                type="button"
                                onClick={() => {
                                  if (teacherUploadFiles.length === 0) {
                                    setTeacherUploadFeedback({ type: 'error', message: 'Please select or drag at least one file from your computer to upload.' });
                                    return;
                                  }
                                  const newEntries = teacherUploadFiles.map((file, idx) => ({
                                    id: `u-${Date.now()}-${idx}`,
                                    name: file.name,
                                    title: teacherUploadTitle.trim() || file.name,
                                    course: teacherUploadCourse,
                                    type: getTeacherFileCategory(file),
                                    size: formatFileSize(file.size),
                                    date: 'Just now',
                                    url: URL.createObjectURL(file),
                                  }));
                                  setTeacherRecentUploads((prev) => [...newEntries, ...prev]);
                                  setTeacherUploadFeedback({
                                    type: 'success',
                                    message: `Uploaded ${newEntries.length} ${newEntries.length === 1 ? 'file' : 'files'} to ${teacherUploadCourse}${teacherUploadNotify ? ' (students will be notified)' : ''}.`,
                                  });
                                  setTeacherUploadFiles([]);
                                  setTeacherUploadTitle('');
                                  setTeacherUploadDescription('');
                                  setTeacherUploadNotify(false);
                                  setTeacherUploadSchedule(false);
                                }}
                                className="px-8 py-3 bg-violet-600 text-white rounded-2xl font-bold shadow-lg shadow-violet-200 hover:bg-violet-700 transition-all"
                              >
                                Upload Content
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Recent Uploads Sidebar */}
                      <div className="space-y-6">
                        <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm h-full">
                          <h3 className="text-lg font-bold text-slate-900 mb-6">Recent Uploads</h3>
                          <div className="space-y-4">
                            {teacherRecentUploads.map((file) => (
                              <div key={file.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-violet-200 transition-all group">
                                <div className="flex items-center gap-3">
                                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                                    file.type === 'pdf' ? 'bg-rose-50 text-rose-600' :
                                    file.type === 'video' ? 'bg-blue-50 text-blue-600' :
                                    file.type === 'image' ? 'bg-emerald-50 text-emerald-600' :
                                    'bg-violet-50 text-violet-600'
                                  }`}>
                                    {file.type === 'pdf' ? <FileText className="w-5 h-5" /> :
                                     file.type === 'video' ? <FileVideo className="w-5 h-5" /> :
                                     file.type === 'image' ? <Image className="w-5 h-5" /> :
                                     <BookOpen className="w-5 h-5" />}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-sm font-bold text-slate-900 truncate" title={file.name}>{file.name}</p>
                                    <p className="text-[10px] text-slate-400 font-medium truncate">{file.size} • {file.date}</p>
                                  </div>
                                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                                    <button
                                      type="button"
                                      title="Delete file"
                                      onClick={() => {
                                        if (file.url) URL.revokeObjectURL(file.url);
                                        setTeacherRecentUploads((prev) => prev.filter((item) => item.id !== file.id));
                                      }}
                                      className="p-1.5 hover:bg-white rounded-lg text-slate-400 hover:text-rose-600 transition-colors"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                    {file.url && (
                                      <button
                                        type="button"
                                        title="Download file"
                                        onClick={() => triggerFileDownload(file.url!, file.name)}
                                        className="p-1.5 hover:bg-white rounded-lg text-slate-400 hover:text-violet-600 transition-colors"
                                      >
                                        <Download className="w-4 h-4" />
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setInfoModal({
                                title: 'All Uploaded Content',
                                subtitle: `${teacherRecentUploads.length} total files`,
                                content: (
                                  <div className="space-y-2">
                                    {teacherRecentUploads.map((f) => (
                                      <div key={f.id} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                                        <div className="min-w-0">
                                          <p className="text-sm font-bold text-slate-900 truncate">{f.name}</p>
                                          <p className="text-[11px] text-slate-500 truncate">{f.size} • {f.date}</p>
                                        </div>
                                        {f.url && (
                                          <button
                                            type="button"
                                            onClick={() => triggerFileDownload(f.url!, f.name)}
                                            className="p-2 rounded-lg bg-white text-violet-600 hover:bg-violet-50 shrink-0"
                                            title="Download"
                                          >
                                            <Download className="w-4 h-4" />
                                          </button>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                ),
                              })
                            }
                            className="w-full mt-6 py-3 text-xs font-bold text-slate-500 hover:text-violet-600 transition-colors"
                          >
                            View All Content
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : activeTab === 'student_performance' ? (
                  <div className="space-y-8">
                    <div className="flex justify-between items-center">
                      <h2 className="text-2xl font-bold text-slate-900">Student Performance</h2>
                      <div className="flex gap-3">
                        <select 
                          value={performanceGradeFilter}
                          onChange={(e) => setPerformanceGradeFilter(e.target.value)}
                          className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-violet-500"
                        >
                          <option>All Grades</option>
                          <option>Grade 12</option>
                          <option>Grade 11</option>
                          <option>Grade 10</option>
                          <option>Grade 9</option>
                        </select>
                        <button
                          type="button"
                          onClick={() =>
                            downloadCsv(
                              'student_performance_report.csv',
                              ['Student Name', 'Grade', 'Attendance', 'Avg Score (%)', 'Status'],
                              filteredStudents.map((s) => [s.name, `Grade ${s.grade}`, s.attendance, s.score, s.status])
                            )
                          }
                          className="px-6 py-2 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition-all flex items-center gap-2"
                        >
                          <Download className="w-4 h-4" />
                          Export Report
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {[
                        { label: 'Class Average', value: `${performanceStats.average}%`, trend: '+2.1%', icon: <TrendingUp className="w-5 h-5 text-emerald-600" />, color: 'bg-emerald-50' },
                        { label: 'Top Performers', value: performanceStats.topPerformers.toString(), trend: 'Students', icon: <Award className="w-5 h-5 text-violet-600" />, color: 'bg-violet-50' },
                        { label: 'At Risk', value: performanceStats.atRisk.toString(), trend: '-1.5%', icon: <AlertCircle className="w-5 h-5 text-rose-600" />, color: 'bg-rose-50' },
                      ].map((stat, i) => (
                        <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                          <div className="flex items-center gap-4 mb-4">
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.color}`}>
                              {stat.icon}
                            </div>
                            <div>
                              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                              <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 text-[10px] font-bold">
                            <span className={stat.trend.startsWith('+') ? 'text-emerald-500' : stat.trend.startsWith('-') ? 'text-rose-500' : 'text-slate-400'}>
                              {stat.trend}
                            </span>
                            <span className="text-slate-400 font-medium">from last month</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-white rounded-[40px] border border-slate-200 shadow-sm overflow-hidden">
                      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                        <h3 className="font-bold text-slate-900">Student Rankings</h3>
                        <div className="relative">
                          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input 
                            type="text" 
                            placeholder="Search student..." 
                            value={performanceSearchQuery}
                            onChange={(e) => setPerformanceSearchQuery(e.target.value)}
                            className="pl-9 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-violet-500 w-64" 
                          />
                        </div>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left">
                          <thead>
                            <tr className="bg-slate-50/50">
                              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Student Name</th>
                              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Grade</th>
                              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Attendance</th>
                              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Avg Score</th>
                              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Action</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {filteredStudents.map((student, i) => (
                              <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4">
                                  <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
                                      {student.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <span className="text-sm font-bold text-slate-900 truncate">{student.name}</span>
                                  </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-slate-600 font-medium">Grade {student.grade}</td>
                                <td className="px-6 py-4 text-sm text-slate-600 font-medium">{student.attendance}</td>
                                <td className="px-6 py-4 text-sm font-bold text-slate-900">{student.score}%</td>
                                <td className="px-6 py-4">
                                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${student.color}`}>
                                    {student.status}
                                  </span>
                                </td>
                                <td className="px-6 py-4">
                                  <button
                                    type="button"
                                    title={`View ${student.name}'s profile`}
                                    onClick={() =>
                                      setInfoModal({
                                        title: student.name,
                                        subtitle: `Grade ${student.grade} • ${student.status}`,
                                        content: (
                                          <div className="grid grid-cols-3 gap-3">
                                            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                                              <p className="text-[10px] font-bold text-slate-400 uppercase">Score</p>
                                              <p className="text-xl font-bold text-violet-700">{student.score}%</p>
                                            </div>
                                            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                                              <p className="text-[10px] font-bold text-slate-400 uppercase">Attendance</p>
                                              <p className="text-xl font-bold text-emerald-600">{student.attendance}</p>
                                            </div>
                                            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                                              <p className="text-[10px] font-bold text-slate-400 uppercase">Status</p>
                                              <p className="text-xs font-bold text-slate-900 mt-1">{student.status}</p>
                                            </div>
                                          </div>
                                        ),
                                      })
                                    }
                                    className="p-2 rounded-lg hover:bg-violet-50 text-slate-400 hover:text-violet-600 transition-all"
                                  >
                                    <MoreVertical className="w-4 h-4" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                            {filteredStudents.length === 0 && (
                              <tr>
                                <td colSpan={6} className="px-6 py-12 text-center text-slate-400 font-medium">
                                  No students found matching your criteria.
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ) : activeTab === 'announcements' ? (
                  <div className="space-y-8">
                    <div className="flex justify-between items-center">
                      <h2 className="text-2xl font-bold text-slate-900">Announcements</h2>
                      <button
                        type="button"
                        onClick={() => teacherAnnTitleRef.current?.focus()}
                        className="px-6 py-2.5 rounded-xl bg-violet-600 text-white text-sm font-bold shadow-lg shadow-violet-200 hover:bg-violet-700 transition-all flex items-center gap-2"
                      >
                        <Megaphone className="w-4 h-4" />
                        New Announcement
                      </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                      <div className="lg:col-span-2 space-y-6">
                        {teacherAnnouncements.map((ann) => (
                          <div key={ann.id} className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm hover:border-violet-200 transition-all group">
                            <div className="flex justify-between items-start mb-4">
                              <div className="flex items-center gap-3 min-w-0">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                                  ann.priority === 'High' ? 'bg-rose-50 text-rose-600' :
                                  ann.priority === 'Medium' ? 'bg-orange-50 text-orange-600' :
                                  'bg-blue-50 text-blue-600'
                                }`}>
                                  <Megaphone className="w-5 h-5" />
                                </div>
                                <div className="min-w-0">
                                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-violet-600 transition-colors truncate">{ann.title}</h3>
                                  <p className="text-xs text-slate-400 font-medium truncate">{ann.date} • Target: {ann.target}</p>
                                </div>
                              </div>
                              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shrink-0 ${
                                ann.priority === 'High' ? 'bg-rose-50 text-rose-600' :
                                ann.priority === 'Medium' ? 'bg-orange-50 text-orange-600' :
                                'bg-blue-50 text-blue-600'
                              }`}>
                                {ann.priority}
                              </span>
                            </div>
                            <p className="text-sm text-slate-600 leading-relaxed mb-6">{ann.content}</p>
                            <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                              <div className="flex -space-x-2">
                                {[1, 2, 3].map(j => (
                                  <div key={j} className="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-600">
                                    {j}
                                  </div>
                                ))}
                                <div className="w-8 h-8 rounded-full border-2 border-white bg-violet-50 flex items-center justify-center text-[10px] font-bold text-violet-600">
                                  +24
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <button
                                  type="button"
                                  title="Announcement Settings"
                                  onClick={() => setEditingTeacherAnn(ann)}
                                  className="p-2 rounded-xl hover:bg-slate-50 text-slate-400 hover:text-violet-600 transition-all"
                                >
                                  <Settings className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingTeacherAnn(ann)}
                                  className="px-4 py-2 rounded-xl bg-slate-50 text-slate-900 text-xs font-bold hover:bg-slate-100 transition-all"
                                >
                                  Edit Post
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-6">
                        <div className="bg-white p-8 rounded-[40px] border border-slate-200 shadow-sm">
                          <h3 className="text-lg font-bold text-slate-900 mb-6">Create Announcement</h3>
                          <div className="space-y-4">
                            <div>
                              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Title</label>
                              <input
                                ref={teacherAnnTitleRef}
                                type="text"
                                value={teacherAnnTitle}
                                onChange={(e) => {
                                  setTeacherAnnTitle(e.target.value);
                                  if (teacherAnnFeedback) setTeacherAnnFeedback(null);
                                }}
                                placeholder="Announcement title..."
                                className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Target Audience</label>
                              <select
                                value={teacherAnnTarget}
                                onChange={(e) => setTeacherAnnTarget(e.target.value)}
                                className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                              >
                                <option>All Students</option>
                                <option>Grade 12 Only</option>
                                <option>Grade 11 Only</option>
                                <option>Faculty Only</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 ml-1">Message</label>
                              <textarea
                                rows={4}
                                value={teacherAnnContent}
                                onChange={(e) => {
                                  setTeacherAnnContent(e.target.value);
                                  if (teacherAnnFeedback) setTeacherAnnFeedback(null);
                                }}
                                placeholder="Write your message here..."
                                className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                              ></textarea>
                            </div>
                            {teacherAnnFeedback && (
                              <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">{teacherAnnFeedback}</p>
                            )}
                            <button 
                              type="button"
                              onClick={() => {
                                if (!teacherAnnTitle.trim() || !teacherAnnContent.trim()) {
                                  setTeacherAnnFeedback('Please enter both a title and message.');
                                  return;
                                }
                                setTeacherAnnouncements((prev) => [
                                  {
                                    id: `ta-${Date.now()}`,
                                    title: teacherAnnTitle.trim(),
                                    content: teacherAnnContent.trim(),
                                    target: teacherAnnTarget,
                                    date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                                    priority: 'Medium',
                                  },
                                  ...prev,
                                ]);
                                setTeacherAnnTitle('');
                                setTeacherAnnContent('');
                                setTeacherAnnFeedback('Announcement posted!');
                              }}
                              className="w-full py-3 bg-violet-600 text-white rounded-2xl font-bold shadow-lg shadow-violet-200 hover:bg-violet-700 transition-all mt-2"
                            >
                              Post Announcement
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm min-h-[400px] flex items-center justify-center text-center">
                    <div>
                      <div className="w-20 h-20 bg-violet-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <LayoutDashboard className="w-10 h-10 text-violet-600" />
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 mb-2 capitalize">{activeTab.replace('_', ' ')}</h2>
                      <p className="text-slate-500 max-w-md">
                        This is the <span className="capitalize">{activeTab.replace('_', ' ')}</span> section of the Teacher Portal. Manage your classes and resources here.
                      </p>
                    </div>
                  </div>
                )}
              </div>
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-4">Class Overview</h3>
                  <div className="space-y-4">
                    {[
                      { name: 'Grade 12 Calculus', students: 32, progress: 85 },
                      { name: 'Grade 11 Physics', students: 28, progress: 72 },
                      { name: 'Grade 10 Biology', students: 35, progress: 90 },
                      { name: 'Grade 9 Algebra', students: 42, progress: 65 },
                    ].map((cls, i) => (
                      <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <h4 className="text-sm font-bold text-slate-900 mb-1">{cls.name}</h4>
                        <p className="text-xs text-slate-500 mb-3">{cls.students} Students Enrolled</p>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 bg-slate-200 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-violet-600 h-full" style={{ width: `${cls.progress}%` }}></div>
                          </div>
                          <span className="text-[10px] font-bold text-slate-600">{cls.progress}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-amber-500" />
                    Quick Actions
                  </h3>
                  <div className="space-y-3">
                    <button 
                      type="button"
                      onClick={() => navigateTab('upload_content')}
                      className="w-full py-3 px-4 bg-violet-600 text-white rounded-xl text-xs font-bold hover:bg-violet-700 transition-all"
                    >
                      Upload New Content
                    </button>
                    <button 
                      type="button"
                      onClick={() => {
                        setAssignmentForm({
                          title: '',
                          course: teacherCourses[0]?.name || 'Modern Calculus',
                          dueDate: '2026-04-05',
                          points: '100',
                          instructions: '',
                          error: '',
                        });
                        setShowCreateAssignmentModal(true);
                      }}
                      className="w-full py-3 px-4 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all"
                    >
                      Create Assignment
                    </button>
                    <button 
                      type="button"
                      onClick={() => {
                        navigateTab('announcements');
                        setTimeout(() => teacherAnnTitleRef.current?.focus(), 120);
                      }}
                      className="w-full py-3 px-4 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all"
                    >
                      Send Announcement
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </motion.div>
      )}

      {view === 'parent_dashboard' && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex h-screen bg-slate-50 overflow-hidden"
        >
          <aside className="w-20 md:w-64 bg-white border-r border-slate-200 flex flex-col transition-all duration-300">
            <button
              type="button"
              onClick={() => navigateTab('dashboard')}
              title="Go to Parent Dashboard"
              aria-label="Go to Parent Dashboard"
              className="w-full p-6 flex items-center gap-3 border-b border-slate-100 hover:bg-violet-50/70 transition-colors text-left group"
            >
              <div className="bg-violet-600 p-2 rounded-lg shrink-0 group-hover:scale-105 transition-transform">
                <Library className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 hidden md:block group-hover:text-violet-700 transition-colors">Smartspace</span>
            </button>
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
                { id: 'child_progress', label: 'Child Progress', icon: <LineChart className="w-5 h-5" /> },
                { id: 'attendance', label: 'Attendance', icon: <Calendar className="w-5 h-5" /> },
                { id: 'notifications', label: 'Notifications', icon: <Bell className="w-5 h-5" /> },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                    activeTab === item.id 
                      ? 'bg-violet-50 text-violet-600' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span className="shrink-0">{item.icon}</span>
                  <span className="font-medium hidden md:block">{item.label}</span>
                </button>
              ))}
            </nav>
            <div className="p-4 border-t border-slate-100">
              <button 
                onClick={() => setView('home')}
                className="w-full flex items-center gap-3 p-3 rounded-xl text-rose-600 hover:bg-rose-50 transition-all"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium hidden md:block">Logout</span>
              </button>
            </div>
          </aside>
          <main className="flex-1 overflow-y-auto p-8">
            <header className="flex justify-between items-center mb-10">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 capitalize">{activeTab.replace('_', ' ')}</h1>
                <p className="text-slate-500">Welcome back, Parent!</p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setShowSearchModal(true)}
                  title="Search LMS"
                  aria-label="Search LMS"
                  className="p-2 text-slate-400 hover:text-violet-600 hover:bg-violet-50 rounded-xl transition-colors"
                >
                  <Search className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowSettingsModal(true)}
                  title="Account Settings"
                  aria-label="Account Settings"
                  className="p-2 text-slate-400 hover:text-violet-600 hover:bg-violet-50 rounded-xl transition-colors"
                >
                  <Settings className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowProfileModal(true)}
                  title="View Parent Profile"
                  aria-label="View Parent Profile"
                  className="w-10 h-10 rounded-full bg-violet-100 border border-violet-200 flex items-center justify-center text-violet-700 font-bold hover:bg-violet-600 hover:text-white hover:border-violet-600 transition-all shadow-sm"
                >
                  P
                </button>
              </div>
            </header>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                {activeTab === 'dashboard' ? (
                  <div className="space-y-6">
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-slate-900">Academic Performance</h3>
                        <span className="px-3 py-1 bg-violet-50 text-violet-600 text-[10px] font-bold rounded-full uppercase tracking-wider">Term 2 Progress</span>
                      </div>
                      <div className="h-64 flex items-end justify-between gap-4 px-4">
                        {[
                          { month: 'Jan', grade: 85 },
                          { month: 'Feb', grade: 88 },
                          { month: 'Mar', grade: 92 },
                          { month: 'Apr', grade: 89 },
                          { month: 'May', grade: 94 },
                        ].map((data, i) => (
                          <div key={i} className="flex-1 flex flex-col items-center gap-2 group relative">
                            <div className="absolute -top-8 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 text-white text-[10px] font-bold px-2 py-1 rounded pointer-events-none">
                              {data.grade}%
                            </div>
                            <div 
                              className="w-full bg-violet-500 rounded-t-xl transition-all hover:bg-violet-600 shadow-sm" 
                              style={{ height: `${data.grade}%` }}
                            ></div>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{data.month}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                        <h3 className="font-bold text-slate-900 mb-2">Attendance Rate</h3>
                        <p className="text-4xl font-extrabold text-emerald-600">98%</p>
                        <p className="text-xs text-slate-500 mt-1">Excellent consistency</p>
                      </div>
                      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                        <h3 className="font-bold text-slate-900 mb-2">Current Rank</h3>
                        <p className="text-4xl font-extrabold text-violet-600">#4</p>
                        <p className="text-xs text-slate-500 mt-1">In Grade 10 Section A</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                        <h3 className="font-bold text-slate-900 mb-6">Upcoming Exams</h3>
                        <div className="space-y-4">
                          {[
                            { subject: 'Mathematics', date: 'Mar 25', type: 'Mid-term' },
                            { subject: 'Physics', date: 'Mar 28', type: 'Unit Test' },
                          ].map((exam, i) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-slate-900 truncate">{exam.subject}</p>
                                <p className="text-[10px] text-slate-500 truncate">{exam.type}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-xs font-bold text-violet-600">{exam.date}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                        <h3 className="font-bold text-slate-900 mb-6">Homework Status</h3>
                        <div className="space-y-4">
                          {[
                            { subject: 'English', task: 'Essay Submission', status: 'Pending', color: 'text-orange-600 bg-orange-50' },
                            { subject: 'Chemistry', task: 'Lab Report', status: 'Completed', color: 'text-emerald-600 bg-emerald-50' },
                          ].map((hw, i) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-slate-900 truncate">{hw.subject}</p>
                                <p className="text-[10px] text-slate-500 truncate">{hw.task}</p>
                              </div>
                              <span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${hw.color}`}>
                                {hw.status}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                      <h3 className="font-bold text-slate-900 mb-4">Recent Teacher Feedback</h3>
                      <div className="space-y-4">
                        {[
                          { teacher: 'Dr. Sarah Smith', subject: 'Mathematics', comment: 'Excellent progress in Calculus. Very active in class discussions.', date: '2 days ago' },
                          { teacher: 'Prof. Michael Chen', subject: 'Physics', comment: 'Lab reports are thorough and well-documented. Keep up the good work.', date: '1 week ago' }
                        ].map((feedback, i) => (
                          <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                            <div className="flex justify-between items-start mb-2">
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-slate-900 truncate">{feedback.teacher}</p>
                                <p className="text-[10px] font-bold text-violet-600 uppercase tracking-wider truncate">{feedback.subject}</p>
                              </div>
                              <span className="text-[10px] text-slate-400">{feedback.date}</span>
                            </div>
                            <p className="text-xs text-slate-600 italic line-clamp-2">"{feedback.comment}"</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : activeTab === 'child_progress' ? (
                  <div className="space-y-6">
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                        <h3 className="font-bold text-slate-900">Subject-wise Grades</h3>
                        <button
                          type="button"
                          onClick={() => {
                            downloadCsv(
                              'john_doe_report_card.csv',
                              ['Subject', 'Grade', 'Score (%)', 'Trend'],
                              [
                                ['Mathematics', 'A', '94', 'up'],
                                ['Physics', 'A-', '89', 'stable'],
                                ['Chemistry', 'B+', '87', 'up'],
                                ['English Literature', 'A', '92', 'up'],
                                ['History', 'B', '82', 'down'],
                              ]
                            );
                            showToast('Report card downloaded as john_doe_report_card.csv.');
                          }}
                          className="px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold hover:bg-violet-700 transition-all flex items-center gap-1.5"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Download Report Card
                        </button>
                      </div>
                      <div className="space-y-4">
                        {[
                          { subject: 'Mathematics', grade: 'A', score: 94, trend: 'up' },
                          { subject: 'Physics', grade: 'A-', score: 89, trend: 'stable' },
                          { subject: 'Chemistry', grade: 'B+', score: 87, trend: 'up' },
                          { subject: 'English Literature', grade: 'A', score: 92, trend: 'up' },
                          { subject: 'History', grade: 'B', score: 82, trend: 'down' },
                        ].map((item, i) => (
                          <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center font-bold text-violet-600">
                                {item.grade}
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-slate-900 truncate">{item.subject}</p>
                                <div className="flex items-center gap-2">
                                  <div className="w-24 bg-slate-200 h-1 rounded-full overflow-hidden">
                                    <div className="bg-violet-600 h-full" style={{ width: `${item.score}%` }}></div>
                                  </div>
                                  <span className="text-[10px] font-bold text-slate-500">{item.score}%</span>
                                </div>
                              </div>
                            </div>
                            <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              item.trend === 'up' ? 'bg-emerald-50 text-emerald-600' :
                              item.trend === 'down' ? 'bg-rose-50 text-rose-600' :
                              'bg-slate-100 text-slate-600'
                            }`}>
                              {item.trend}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                      <h3 className="font-bold text-slate-900 mb-6">Recent Assignments</h3>
                      <div className="space-y-4">
                        {[
                          { title: 'Calculus Problem Set', subject: 'Mathematics', score: '95/100', date: 'Mar 20' },
                          { title: 'Newtonian Mechanics Lab', subject: 'Physics', score: '88/100', date: 'Mar 18' },
                          { title: 'Shakespeare Essay', subject: 'English', score: '92/100', date: 'Mar 15' },
                        ].map((asg, i) => (
                          <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-slate-900 truncate">{asg.title}</p>
                              <p className="text-[10px] font-bold text-violet-600 uppercase tracking-wider truncate">{asg.subject}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-bold text-slate-900">{asg.score}</p>
                              <p className="text-[10px] text-slate-400">{asg.date}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : activeTab === 'attendance' ? (
                  <div className="space-y-6">
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-slate-900">Attendance Calendar</h3>
                        <div className="flex gap-4">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Present</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Absent</span>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-7 gap-2">
                        {Array.from({ length: 31 }).map((_, i) => {
                          const isAbsent = [5, 18].includes(i + 1);
                          return (
                            <div 
                              key={i} 
                              className={`aspect-square rounded-xl flex items-center justify-center text-xs font-bold border transition-all ${
                                isAbsent ? 'bg-rose-50 border-rose-100 text-rose-600' : 'bg-emerald-50 border-emerald-100 text-emerald-600'
                              }`}
                            >
                              {i + 1}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                      <h3 className="font-bold text-slate-900 mb-6">Attendance Summary</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 text-center">
                          <p className="text-2xl font-extrabold text-emerald-600">29</p>
                          <p className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider">Days Present</p>
                        </div>
                        <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100 text-center">
                          <p className="text-2xl font-extrabold text-rose-600">2</p>
                          <p className="text-[10px] font-bold text-rose-700 uppercase tracking-wider">Days Absent</p>
                        </div>
                        <div className="p-4 bg-violet-50 rounded-2xl border border-violet-100 text-center">
                          <p className="text-2xl font-extrabold text-violet-600">0</p>
                          <p className="text-[10px] font-bold text-violet-700 uppercase tracking-wider">Late Arrivals</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : activeTab === 'notifications' ? (
                  <div className="space-y-6">
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                      <h3 className="font-bold text-slate-900 mb-6">All Notifications</h3>
                      <div className="space-y-4">
                        {[
                          { title: 'Parent-Teacher Meeting', content: 'Scheduled for Friday, 3:00 PM in Room 204.', date: 'Today', priority: 'High' },
                          { title: 'Library Book Overdue', content: '"Organic Chemistry" was due 2 days ago. Please return it to avoid fines.', date: '2 days ago', priority: 'Medium' },
                          { title: 'Sports Day Registration', content: 'Registration for the annual sports day is now open. View details in the events section.', date: '3 days ago', priority: 'Low' },
                          { title: 'Quarterly Results Published', content: 'The results for the second quarter have been released. View them in the progress tab.', date: '1 week ago', priority: 'High' },
                        ].map((notif, i) => (
                          <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-violet-200 transition-all cursor-default">
                            <div className="flex justify-between items-start mb-1">
                              <h4 className="text-sm font-bold text-slate-900">{notif.title}</h4>
                              <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider ${
                                notif.priority === 'High' ? 'bg-rose-100 text-rose-600' :
                                notif.priority === 'Medium' ? 'bg-orange-100 text-orange-600' :
                                'bg-blue-100 text-blue-600'
                              }`}>
                                {notif.priority}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 mb-2">{notif.content}</p>
                            <span className="text-[10px] font-bold text-slate-400">{notif.date}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm min-h-[400px] flex items-center justify-center text-center">
                    <div>
                      <div className="w-20 h-20 bg-violet-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        {activeTab === 'child_progress' ? <LineChart className="w-10 h-10 text-violet-600" /> :
                         activeTab === 'attendance' ? <Calendar className="w-10 h-10 text-violet-600" /> :
                         <Bell className="w-10 h-10 text-violet-600" />}
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 mb-2 capitalize">{activeTab.replace('_', ' ')}</h2>
                      <p className="text-slate-500 max-w-md">
                        This is the <span className="capitalize">{activeTab.replace('_', ' ')}</span> section of the Parent Portal. Stay updated with your child's journey.
                      </p>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-amber-500" />
                    Quick Actions
                  </h3>
                  <div className="space-y-3">
                    <button 
                      type="button"
                      onClick={() => navigateTab('child_progress')}
                      className="w-full py-3 px-4 bg-violet-600 text-white rounded-xl text-xs font-bold hover:bg-violet-700 transition-all"
                    >
                      View Report Card
                    </button>
                    <button 
                      onClick={() => setShowContactModal(true)}
                      className="w-full py-3 px-4 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all"
                    >
                      Contact Teacher
                    </button>
                    <button 
                      onClick={() => setShowFeeModal(true)}
                      className="w-full py-3 px-4 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all"
                    >
                      Pay School Fees
                    </button>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-4">Recent Notifications</h3>
                  <div className="space-y-4">
                    <div className="flex gap-3 items-start">
                      <div className="w-2 h-2 mt-1.5 rounded-full bg-violet-600 shrink-0"></div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">Parent-Teacher Meeting</p>
                        <p className="text-[10px] text-slate-500">Scheduled for Friday, 3:00 PM</p>
                      </div>
                    </div>
                    <div className="flex gap-3 items-start">
                      <div className="w-2 h-2 mt-1.5 rounded-full bg-orange-500 shrink-0"></div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">Library Book Overdue</p>
                        <p className="text-[10px] text-slate-500">"Organic Chemistry" due 2 days ago</p>
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab('notifications')}
                    className="w-full mt-6 py-2 text-[10px] font-bold text-slate-400 hover:text-violet-600 transition-colors uppercase tracking-widest"
                  >
                    View All Notifications
                  </button>
                </div>
              </div>
            </div>
          </main>
        </motion.div>
      )}

      {view === 'administrator_dashboard' && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex h-screen bg-slate-50 overflow-hidden"
        >
          <aside className="w-20 md:w-64 bg-white border-r border-slate-200 flex flex-col transition-all duration-300">
            <button
              type="button"
              onClick={() => navigateTab('dashboard')}
              title="Go to Administrator Dashboard"
              aria-label="Go to Administrator Dashboard"
              className="w-full p-6 flex items-center gap-3 border-b border-slate-100 hover:bg-violet-50/70 transition-colors text-left group"
            >
              <div className="bg-violet-600 p-2 rounded-lg shrink-0 group-hover:scale-105 transition-transform">
                <Library className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 hidden md:block group-hover:text-violet-700 transition-colors">Smartspace</span>
            </button>
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
                { id: 'user_management', label: 'User Management', icon: <Users className="w-5 h-5" /> },
                { id: 'course_management', label: 'Course Management', icon: <BookOpen className="w-5 h-5" /> },
                { id: 'system_settings', label: 'System Settings', icon: <Settings className="w-5 h-5" /> },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                    activeTab === item.id 
                      ? 'bg-violet-50 text-violet-600' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span className="shrink-0">{item.icon}</span>
                  <span className="font-medium hidden md:block">{item.label}</span>
                </button>
              ))}
            </nav>
            <div className="p-4 border-t border-slate-100">
              <button 
                onClick={() => setView('home')}
                className="w-full flex items-center gap-3 p-3 rounded-xl text-rose-600 hover:bg-rose-50 transition-all"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium hidden md:block">Logout</span>
              </button>
            </div>
          </aside>
          <main className="flex-1 overflow-y-auto p-8">
            <header className="flex justify-between items-center mb-10">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 capitalize">{activeTab.replace('_', ' ')}</h1>
                <p className="text-slate-500">Welcome back, Administrator!</p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setShowSearchModal(true)}
                  title="Search LMS"
                  aria-label="Search LMS"
                  className="p-2 text-slate-400 hover:text-violet-600 hover:bg-violet-50 rounded-xl transition-colors"
                >
                  <Search className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowSettingsModal(true)}
                  title="Account Settings"
                  aria-label="Account Settings"
                  className="p-2 text-slate-400 hover:text-violet-600 hover:bg-violet-50 rounded-xl transition-colors"
                >
                  <Settings className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowProfileModal(true)}
                  title="View Administrator Profile"
                  aria-label="View Administrator Profile"
                  className="w-10 h-10 rounded-full bg-violet-100 border border-violet-200 flex items-center justify-center text-violet-700 font-bold hover:bg-violet-600 hover:text-white hover:border-violet-600 transition-all shadow-sm"
                >
                  A
                </button>
              </div>
            </header>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm min-h-[500px]">
                {activeTab === 'dashboard' ? (
                  <div className="space-y-8">
                    <div className="flex justify-between items-center">
                      <h2 className="text-2xl font-bold text-slate-900">System Overview</h2>
                      <div className="flex gap-2">
                        <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-wider">Live</span>
                        <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider">v2.4.0</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="p-6 rounded-2xl bg-violet-50 border border-violet-100 group hover:bg-violet-600 transition-all cursor-default">
                        <div className="flex justify-between items-start mb-4">
                          <div className="p-2 bg-white rounded-lg shadow-sm group-hover:bg-violet-500">
                            <Users className="w-5 h-5 text-violet-600 group-hover:text-white" />
                          </div>
                          <TrendingUp className="w-4 h-4 text-violet-400 group-hover:text-violet-200" />
                        </div>
                        <h3 className="font-bold text-violet-900 mb-1 text-sm group-hover:text-violet-100">Total Users</h3>
                        <p className="text-3xl font-extrabold text-violet-600 group-hover:text-white">1,248</p>
                        <p className="text-[10px] text-violet-400 mt-2 group-hover:text-violet-200">+12% from last month</p>
                      </div>
                      <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-100 group hover:bg-emerald-600 transition-all cursor-default">
                        <div className="flex justify-between items-start mb-4">
                          <div className="p-2 bg-white rounded-lg shadow-sm group-hover:bg-emerald-500">
                            <BookOpen className="w-5 h-5 text-emerald-600 group-hover:text-white" />
                          </div>
                          <BarChart3 className="w-4 h-4 text-emerald-400 group-hover:text-emerald-200" />
                        </div>
                        <h3 className="font-bold text-emerald-900 mb-1 text-sm group-hover:text-emerald-100">Active Courses</h3>
                        <p className="text-3xl font-extrabold text-emerald-600 group-hover:text-white">42</p>
                        <p className="text-[10px] text-emerald-400 mt-2 group-hover:text-emerald-200">8 new this semester</p>
                      </div>
                      <div className="p-6 rounded-2xl bg-orange-50 border border-orange-100 group hover:bg-orange-600 transition-all cursor-default">
                        <div className="flex justify-between items-start mb-4">
                          <div className="p-2 bg-white rounded-lg shadow-sm group-hover:bg-orange-500">
                            <ShieldCheck className="w-5 h-5 text-orange-600 group-hover:text-white" />
                          </div>
                          <CheckCircle2 className="w-4 h-4 text-orange-400 group-hover:text-orange-200" />
                        </div>
                        <h3 className="font-bold text-orange-900 mb-1 text-sm group-hover:text-orange-100">System Health</h3>
                        <p className="text-3xl font-extrabold text-orange-600 group-hover:text-white">99.9%</p>
                        <p className="text-[10px] text-orange-400 mt-2 group-hover:text-orange-200">All systems operational</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                      <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
                        <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                          <BarChart3 className="w-4 h-4 text-violet-600" />
                          User Distribution
                        </h3>
                        <div className="space-y-4">
                          {[
                            { label: 'Students', count: 850, color: 'bg-violet-600', percent: 68 },
                            { label: 'Teachers', count: 120, color: 'bg-emerald-500', percent: 10 },
                            { label: 'Parents', count: 250, color: 'bg-orange-500', percent: 20 },
                            { label: 'Staff', count: 28, color: 'bg-slate-400', percent: 2 },
                          ].map((stat, i) => (
                            <div key={i}>
                              <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                                <span>{stat.label}</span>
                                <span>{stat.count} ({stat.percent}%)</span>
                              </div>
                              <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                                <div className={`h-full ${stat.color}`} style={{ width: `${stat.percent}%` }}></div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
                        <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                          <Clock className="w-4 h-4 text-violet-600" />
                          System Load
                        </h3>
                        <div className="h-32 flex items-end gap-1">
                          {[40, 65, 45, 80, 55, 90, 70, 40, 60, 85, 50, 75].map((h, i) => (
                            <div key={i} className="flex-1 bg-violet-200 rounded-t-sm hover:bg-violet-500 transition-colors cursor-help group relative" style={{ height: `${h}%` }}>
                              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-[8px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                                {h}% Load
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="flex justify-between mt-2 text-[8px] font-bold text-slate-400 uppercase tracking-widest">
                          <span>00:00</span>
                          <span>12:00</span>
                          <span>23:59</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="pt-6 border-t border-slate-100">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-slate-900">Recent System Logs</h3>
                        <button
                          type="button"
                          onClick={() =>
                            setInfoModal({
                              title: 'System Logs',
                              subtitle: 'Recent platform & security events',
                              content: (
                                <div className="space-y-2.5">
                                  {[
                                    { msg: 'New Teacher account created: Dr. Smith', time: '5 mins ago' },
                                    { msg: 'System backup completed successfully', time: '1 hour ago' },
                                    { msg: 'Database optimization routine finished', time: '3 hours ago' },
                                    { msg: 'Failed login attempt from IP 192.168.1.1', time: '5 hours ago' },
                                    { msg: '2FA policy verified across all portals', time: 'Yesterday' },
                                    { msg: 'Library inventory synced successfully', time: 'Yesterday' },
                                  ].map((item, idx) => (
                                    <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                                      <p className="text-xs font-bold text-slate-800">{item.msg}</p>
                                      <p className="text-[10px] text-slate-400 mt-0.5">{item.time}</p>
                                    </div>
                                  ))}
                                </div>
                              ),
                            })
                          }
                          className="text-[10px] font-bold text-violet-600 uppercase tracking-widest hover:underline"
                        >
                          View All Logs
                        </button>
                      </div>
                      <div className="space-y-3">
                        {[
                          { log: 'New Teacher account created: Dr. Smith', time: '5 mins ago', type: 'info', icon: <User className="w-3 h-3" /> },
                          { log: 'System backup completed successfully', time: '1 hour ago', type: 'success', icon: <ShieldCheck className="w-3 h-3" /> },
                          { log: 'Database optimization routine finished', time: '3 hours ago', type: 'success', icon: <Settings className="w-3 h-3" /> },
                          { log: 'Failed login attempt from IP 192.168.1.1', time: '5 hours ago', type: 'warning', icon: <AlertCircle className="w-3 h-3" /> },
                        ].map((log, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() =>
                              setInfoModal({
                                title: 'Audit Log Entry',
                                subtitle: `${log.time} • Level: ${log.type.toUpperCase()}`,
                                content: (
                                  <div className="space-y-3 text-sm text-slate-600">
                                    <p className="font-semibold text-slate-900">{log.log}</p>
                                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs space-y-1">
                                      <p><strong>Timestamp:</strong> {log.time}</p>
                                      <p><strong>Severity:</strong> {log.type}</p>
                                      <p><strong>Source:</strong> Smartspace LMS Security & System Service</p>
                                    </div>
                                  </div>
                                ),
                              })
                            }
                            className="w-full p-4 rounded-2xl bg-slate-50 border border-slate-100 flex justify-between items-center hover:bg-white hover:shadow-sm transition-all cursor-pointer group text-left"
                          >
                            <div className="flex items-center gap-4 min-w-0">
                              <div className={`p-2 rounded-lg shrink-0 ${
                                log.type === 'success' ? 'bg-emerald-100 text-emerald-600' : 
                                log.type === 'warning' ? 'bg-rose-100 text-rose-600' : 
                                'bg-blue-100 text-blue-600'
                              }`}>
                                {log.icon}
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-slate-700 group-hover:text-slate-900 transition-colors truncate">{log.log}</p>
                                <p className="text-[10px] text-slate-400 truncate">{log.time}</p>
                              </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-all shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : activeTab === 'user_management' ? (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">User Management</h2>
                        <p className="text-xs text-slate-500 font-medium">Manage all students, teachers, and staff accounts</p>
                      </div>
                      <button 
                        onClick={() => {
                          setEditingUser(null);
                          setShowUserModal(true);
                        }}
                        className="px-6 py-3 bg-violet-600 text-white rounded-2xl text-sm font-bold hover:bg-violet-700 transition-all shadow-lg shadow-violet-200 flex items-center gap-2"
                      >
                        <Users className="w-4 h-4" />
                        Add New User
                      </button>
                    </div>

                    <div className="relative">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input 
                        type="text" 
                        placeholder="Search users by name, email or role..." 
                        value={performanceSearchQuery}
                        onChange={(e) => setPerformanceSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                      />
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead>
                          <tr className="border-b border-slate-100">
                            <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">User</th>
                            <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Role</th>
                            <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                            <th className="pb-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                          {users.filter(u => 
                            u.name.toLowerCase().includes(performanceSearchQuery.toLowerCase()) ||
                            u.email.toLowerCase().includes(performanceSearchQuery.toLowerCase()) ||
                            u.role.toLowerCase().includes(performanceSearchQuery.toLowerCase())
                          ).map((user) => (
                            <tr key={user.id} className="group hover:bg-slate-50 transition-colors">
                              <td className="py-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xs">
                                    {user.name.split(' ').map(n => n[0]).join('')}
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
                                    <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="py-4">
                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                  user.role === 'teacher' ? 'bg-emerald-50 text-emerald-600' :
                                  user.role === 'student' ? 'bg-blue-50 text-blue-600' :
                                  'bg-purple-50 text-purple-600'
                                }`}>
                                  {user.role}
                                </span>
                              </td>
                              <td className="py-4">
                                <div className="flex items-center gap-1.5">
                                  <div className={`w-1.5 h-1.5 rounded-full ${user.status === 'active' ? 'bg-emerald-500' : 'bg-slate-300'}`}></div>
                                  <span className="text-xs font-medium text-slate-600 capitalize">{user.status}</span>
                                </div>
                              </td>
                              <td className="py-4 text-right">
                                <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                  <button 
                                    onClick={() => {
                                      setEditingUser(user);
                                      setShowUserModal(true);
                                    }}
                                    className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-violet-600 transition-all border border-transparent hover:border-slate-100"
                                  >
                                    <Settings className="w-4 h-4" />
                                  </button>
                                  <button 
                                    onClick={() => {
                                      setConfirmDialog({
                                        title: 'Delete User',
                                        message: `Are you sure you want to remove ${user.name} from the platform?`,
                                        confirmLabel: 'Delete User',
                                        onConfirm: () => {
                                          setUsers(users.filter(u => u.id !== user.id));
                                          showToast(`${user.name} has been removed.`);
                                        },
                                      });
                                    }}
                                    className="p-2 hover:bg-white rounded-lg text-slate-400 hover:text-rose-600 transition-all border border-transparent hover:border-slate-100"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : activeTab === 'course_management' ? (
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <h2 className="text-2xl font-bold text-slate-900">Course Management</h2>
                        <p className="text-xs text-slate-500 font-medium">Manage academic curriculum and teacher assignments</p>
                      </div>
                      <button 
                        onClick={() => {
                          setEditingCourse(null);
                          setShowCourseModal(true);
                        }}
                        className="px-6 py-3 bg-violet-600 text-white rounded-2xl text-sm font-bold hover:bg-violet-700 transition-all shadow-lg shadow-violet-200 flex items-center gap-2"
                      >
                        <BookOpen className="w-4 h-4" />
                        Add New Course
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {courses.map((course) => (
                        <div key={course.id} className="p-6 rounded-3xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-xl hover:shadow-violet-900/5 transition-all group">
                          <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-white rounded-2xl shadow-sm group-hover:bg-violet-600 transition-colors">
                              <Book className="w-6 h-6 text-violet-600 group-hover:text-white" />
                            </div>
                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button 
                                onClick={() => {
                                  setEditingCourse(course);
                                  setShowCourseModal(true);
                                }}
                                className="p-2 bg-white rounded-xl text-slate-400 hover:text-violet-600 shadow-sm border border-slate-100"
                              >
                                <Settings className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => {
                                  setConfirmDialog({
                                    title: 'Delete Course',
                                    message: `Are you sure you want to delete ${course.name}?`,
                                    confirmLabel: 'Delete Course',
                                    onConfirm: () => {
                                      setUsersCourses(courses.filter(c => c.id !== course.id));
                                      showToast(`${course.name} has been deleted.`);
                                    },
                                  });
                                }}
                                className="p-2 bg-white rounded-xl text-slate-400 hover:text-rose-600 shadow-sm border border-slate-100"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          <h3 className="text-lg font-bold text-slate-900 mb-1 truncate">{course.name}</h3>
                          <p className="text-xs font-bold text-violet-600 mb-4 uppercase tracking-wider">{course.code}</p>
                          
                          <div className="space-y-3">
                            <div className="flex items-center gap-2 text-sm text-slate-600">
                              <User className="w-4 h-4 text-slate-400" />
                              <span className="truncate">{course.teacher}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-slate-600">
                              <Users className="w-4 h-4 text-slate-400" />
                              <span>{course.students} Students Enrolled</span>
                            </div>
                          </div>
                          
                          <div className="mt-6 pt-6 border-t border-slate-200 flex justify-between items-center">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              course.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                            }`}>
                              {course.status}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setInfoModal({
                                  title: `${course.name} Roster`,
                                  subtitle: `${course.code} • Instructor: ${course.teacher}`,
                                  content: (
                                    <div className="space-y-2">
                                      {studentsData.slice(0, 6).map((s, idx) => (
                                        <div key={idx} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                                          <div className="min-w-0">
                                            <p className="text-sm font-bold text-slate-900 truncate">{s.name}</p>
                                            <p className="text-[11px] text-slate-500">Grade {s.grade} • Attendance {s.attendance}</p>
                                          </div>
                                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${s.color}`}>{s.score}%</span>
                                        </div>
                                      ))}
                                      <p className="text-xs text-slate-400 pt-1">Showing sample of {course.students} enrolled students.</p>
                                    </div>
                                  ),
                                })
                              }
                              className="text-xs font-bold text-violet-600 hover:underline"
                            >
                              View Roster
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : activeTab === 'system_settings' ? (
                  <div className="space-y-8">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">System Settings</h2>
                      <p className="text-xs text-slate-500 font-medium">Configure global platform parameters and security</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-widest">General Settings</h3>
                          <div className="space-y-4">
                            <div>
                              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">School Name</label>
                              <input 
                                type="text" 
                                value={systemSettings.schoolName}
                                onChange={(e) => setSystemSettings({...systemSettings, schoolName: e.target.value})}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Academic Year</label>
                              <select 
                                value={systemSettings.academicYear}
                                onChange={(e) => setSystemSettings({...systemSettings, academicYear: e.target.value})}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                              >
                                <option>2024-2025</option>
                                <option>2025-2026</option>
                                <option>2026-2027</option>
                              </select>
                            </div>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-widest">Library Policy</h3>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Max Borrow Limit</label>
                              <input 
                                type="number" 
                                value={systemSettings.maxBorrowLimit}
                                onChange={(e) => setSystemSettings({...systemSettings, maxBorrowLimit: parseInt(e.target.value) || 0})}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Grace Period (Days)</label>
                              <input 
                                type="number" 
                                value={systemSettings.gracePeriodDays}
                                onChange={(e) => setSystemSettings({...systemSettings, gracePeriodDays: parseInt(e.target.value) || 0})}
                                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <div>
                          <h3 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-widest">Security & Access</h3>
                          <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                              <div>
                                <p className="text-sm font-bold text-slate-900">Allow Self-Registration</p>
                                <p className="text-[10px] text-slate-500">Enable students to create accounts</p>
                              </div>
                              <button 
                                onClick={() => setSystemSettings({...systemSettings, allowRegistration: !systemSettings.allowRegistration})}
                                className={`w-12 h-6 rounded-full transition-all relative ${systemSettings.allowRegistration ? 'bg-violet-600' : 'bg-slate-300'}`}
                              >
                                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${systemSettings.allowRegistration ? 'right-1' : 'left-1'}`}></div>
                              </button>
                            </div>
                            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                              <div>
                                <p className="text-sm font-bold text-slate-900">Maintenance Mode</p>
                                <p className="text-[10px] text-slate-500">Restrict access for system updates</p>
                              </div>
                              <button 
                                onClick={() => setSystemSettings({...systemSettings, maintenanceMode: !systemSettings.maintenanceMode})}
                                className={`w-12 h-6 rounded-full transition-all relative ${systemSettings.maintenanceMode ? 'bg-rose-600' : 'bg-slate-300'}`}
                              >
                                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${systemSettings.maintenanceMode ? 'right-1' : 'left-1'}`}></div>
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="p-6 rounded-3xl bg-violet-600 text-white shadow-xl shadow-violet-200">
                          <h3 className="font-bold mb-2">Save Changes</h3>
                          <p className="text-xs text-violet-100 mb-6">Apply all system-wide configuration updates immediately.</p>
                          <button 
                            onClick={() => showToast('System settings updated successfully!')}
                            className="w-full py-3 bg-white text-violet-600 rounded-xl text-xs font-bold hover:bg-violet-50 transition-all"
                          >
                            Update System Configuration
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center text-center h-full">
                    <div>
                      <div className="w-20 h-20 bg-violet-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        {activeTab === 'course_management' ? <BookOpen className="w-10 h-10 text-violet-600" /> :
                         <Settings className="w-10 h-10 text-violet-600" />}
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 mb-2 capitalize">{activeTab.replace('_', ' ')}</h2>
                      <p className="text-slate-500 max-w-md">
                        This is the <span className="capitalize">{activeTab.replace('_', ' ')}</span> section. Manage system-wide {activeTab.replace('_', ' ')} here.
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveTab('system_settings')}
                        className="mt-8 px-8 py-3 bg-violet-600 text-white rounded-2xl text-sm font-bold hover:bg-violet-700 transition-all shadow-lg shadow-violet-200"
                      >
                        Configure {activeTab.replace('_', ' ')}
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="space-y-6">
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-amber-500" />
                    Quick Actions
                  </h3>
                  <div className="space-y-3">
                    <button 
                      onClick={() => {
                        setEditingUser(null);
                        setShowUserModal(true);
                      }}
                      className="w-full py-4 px-4 bg-violet-600 text-white rounded-2xl text-xs font-bold hover:bg-violet-700 transition-all shadow-lg shadow-violet-200 flex items-center justify-center gap-2"
                    >
                      <Users className="w-4 h-4" />
                      Add New User
                    </button>
                    <button 
                      type="button"
                      onClick={() => {
                        const rows = [
                          ['Total Users', String(users.length)],
                          ['Active Users', String(users.filter((u) => u.status === 'active').length)],
                          ['Total Courses', String(courses.length)],
                          ['Total Library Books', String(books.length)],
                          ['Digital Resources', String(digitalResources.length)],
                          ['Active Borrows', String(borrowRecords.filter((r) => r.status === 'borrowed').length)],
                        ];
                        downloadCsv('system_overview_report.csv', ['Metric', 'Value'], rows);
                        showToast('System report downloaded as system_overview_report.csv.');
                        setInfoModal({
                          title: 'System Overview Report',
                          subtitle: `Generated ${new Date().toLocaleString()} • Downloaded as CSV`,
                          content: (
                            <div className="space-y-3">
                              <div className="grid grid-cols-2 gap-3">
                                {rows.map(([label, val]) => (
                                  <div key={label} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{label}</p>
                                    <p className="text-xl font-extrabold text-violet-700 mt-0.5">{val}</p>
                                  </div>
                                ))}
                              </div>
                              <p className="text-xs text-slate-500">A copy of this report has been saved to your downloads folder as <strong>system_overview_report.csv</strong>.</p>
                            </div>
                          ),
                        });
                      }}
                      className="w-full py-4 px-4 bg-white border border-slate-200 text-slate-700 rounded-2xl text-xs font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                    >
                      <FileText className="w-4 h-4" />
                      Generate System Report
                    </button>
                    <button 
                      type="button"
                      onClick={() => setShowMaintenanceModal(true)}
                      className="w-full py-4 px-4 bg-white border border-slate-200 text-slate-700 rounded-2xl text-xs font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                    >
                      <Settings className="w-4 h-4" />
                      System Maintenance
                    </button>
                    <button 
                      type="button"
                      onClick={() => {
                        setBroadcastMessage('');
                        setBroadcastError('');
                        setShowBroadcastModal(true);
                      }}
                      className="w-full py-4 px-4 bg-white border border-slate-200 text-slate-700 rounded-2xl text-xs font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                    >
                      <Bell className="w-4 h-4" />
                      Broadcast Announcement
                    </button>
                  </div>
                </div>

                <div className="bg-slate-900 p-8 rounded-3xl shadow-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-violet-600 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                  <h3 className="font-bold text-white mb-4 relative z-10">System Status</h3>
                  <div className="space-y-4 relative z-10">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">Database</span>
                      <span className="text-xs font-bold text-emerald-400">Connected</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">Storage</span>
                      <span className="text-xs font-bold text-emerald-400">84% Free</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">API Latency</span>
                      <span className="text-xs font-bold text-emerald-400">24ms</span>
                    </div>
                    <div className="pt-4 border-t border-slate-800 space-y-1.5">
                      <p className="text-[10px] text-slate-500 italic">Last backup: 42 minutes ago</p>
                      {scheduledMaintenance && (
                        <p className="text-[11px] font-semibold text-amber-300">
                          Next maintenance: {scheduledMaintenance.date} at {scheduledMaintenance.time} UTC ({scheduledMaintenance.duration})
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
          
          {showUserModal && (
            <UserModal 
              isOpen={showUserModal}
              onClose={() => setShowUserModal(false)}
              user={editingUser}
              onSave={(userData) => {
                if (editingUser) {
                  setUsers(users.map(u => u.id === editingUser.id ? { ...userData, id: u.id } : u));
                } else {
                  setUsers([...users, { ...userData, id: Date.now().toString() }]);
                }
                setShowUserModal(false);
                showToast(`User ${editingUser ? 'updated' : 'created'} successfully!`);
              }}
            />
          )}

          {showCourseModal && (
            <CourseModal 
              isOpen={showCourseModal}
              onClose={() => setShowCourseModal(false)}
              course={editingCourse}
              onSave={(courseData) => {
                if (editingCourse) {
                  setUsersCourses(courses.map(c => c.id === editingCourse.id ? { ...courseData, id: c.id } : c));
                } else {
                  setUsersCourses([...courses, { ...courseData, id: Date.now().toString() }]);
                }
                setShowCourseModal(false);
                showToast(`Course ${editingCourse ? 'updated' : 'created'} successfully!`);
              }}
            />
          )}
        </motion.div>
      )}

      {view === 'librarian_dashboard' && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex h-screen bg-slate-50 overflow-hidden"
        >
          <aside className="w-20 md:w-64 bg-white border-r border-slate-200 flex flex-col transition-all duration-300">
            <button
              type="button"
              onClick={() => navigateTab('dashboard')}
              title="Go to Librarian Dashboard"
              aria-label="Go to Librarian Dashboard"
              className="w-full p-6 flex items-center gap-3 border-b border-slate-100 hover:bg-violet-50/70 transition-colors text-left group"
            >
              <div className="bg-violet-600 p-2 rounded-lg shrink-0 group-hover:scale-105 transition-transform">
                <Library className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 hidden md:block group-hover:text-violet-700 transition-colors">Smartspace</span>
            </button>
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
                { id: 'manage_books', label: 'Manage Books', icon: <Book className="w-5 h-5" /> },
                { id: 'issue_return', label: 'Issue/Return Books', icon: <ArrowRightLeft className="w-5 h-5" /> },
                { id: 'digital_library', label: 'Digital Library Access', icon: <Laptop className="w-5 h-5" /> },
                { id: 'borrow_records', label: 'Student Borrow Records', icon: <ClipboardList className="w-5 h-5" /> },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                    activeTab === item.id 
                      ? 'bg-violet-50 text-violet-600' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span className="shrink-0">{item.icon}</span>
                  <span className="font-medium hidden md:block">{item.label}</span>
                </button>
              ))}
            </nav>
            <div className="p-4 border-t border-slate-100">
              <button 
                onClick={() => setView('home')}
                className="w-full flex items-center gap-3 p-3 rounded-xl text-rose-600 hover:bg-rose-50 transition-all"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium hidden md:block">Logout</span>
              </button>
            </div>
          </aside>
          <main className="flex-1 overflow-y-auto p-8">
            <header className="flex justify-between items-center mb-10">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 capitalize">{activeTab.replace('_', ' ')}</h1>
                <p className="text-slate-500">Welcome back, Librarian!</p>
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setShowSearchModal(true)}
                  title="Search LMS"
                  aria-label="Search LMS"
                  className="p-2 text-slate-400 hover:text-violet-600 hover:bg-violet-50 rounded-xl transition-colors"
                >
                  <Search className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowSettingsModal(true)}
                  title="Account Settings"
                  aria-label="Account Settings"
                  className="p-2 text-slate-400 hover:text-violet-600 hover:bg-violet-50 rounded-xl transition-colors"
                >
                  <Settings className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => setShowProfileModal(true)}
                  title="View Librarian Profile"
                  aria-label="View Librarian Profile"
                  className="w-10 h-10 rounded-full bg-violet-100 border border-violet-200 flex items-center justify-center text-violet-700 font-bold hover:bg-violet-600 hover:text-white hover:border-violet-600 transition-all shadow-sm"
                >
                  L
                </button>
              </div>
            </header>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                {activeTab === 'dashboard' && (
                  <div className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {[
                        { label: 'Total Books', value: books.length, icon: <Book className="w-6 h-6" />, color: 'bg-blue-50 text-blue-600' },
                        { label: 'Books Issued', value: borrowRecords.filter(r => r.status === 'borrowed').length, icon: <ArrowRightLeft className="w-6 h-6" />, color: 'bg-amber-50 text-amber-600' },
                        { label: 'Overdue Books', value: '3', icon: <AlertCircle className="w-6 h-6" />, color: 'bg-rose-50 text-rose-600' },
                      ].map((stat, i) => (
                        <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                          <div className={`${stat.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-4`}>
                            {stat.icon}
                          </div>
                          <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                          <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
                        </div>
                      ))}
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold text-slate-900">Recent Borrowing Activity</h3>
                        <button type="button" onClick={() => setActiveTab('borrow_records')} className="text-violet-600 font-bold text-sm hover:underline">View All</button>
                      </div>
                      <div className="space-y-4">
                        {borrowRecords.slice(0, 5).map((record) => (
                          <div key={record.id} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 font-bold">
                                {record.studentName.charAt(0)}
                              </div>
                              <div className="min-w-0">
                                <p className="font-bold text-slate-900 truncate">{record.studentName}</p>
                                <p className="text-xs text-slate-500 truncate">Borrowed: {record.bookTitle}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-xs font-bold text-slate-900">Due: {record.dueDate}</p>
                              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                                record.status === 'borrowed' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
                              }`}>
                                {record.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'manage_books' && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <h3 className="text-xl font-bold text-slate-900">Library Collection</h3>
                      <button 
                        onClick={() => {
                          setEditingBook(null);
                          setShowBookModal(true);
                        }}
                        className="px-6 py-3 bg-violet-600 text-white rounded-2xl text-sm font-bold hover:bg-violet-700 transition-all shadow-lg shadow-violet-200 flex items-center gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        Add New Book
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {books.map((book) => (
                        <div key={book.id} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all group">
                          <div className="flex justify-between items-start mb-4">
                            <div className="bg-violet-50 p-3 rounded-2xl">
                              <Book className="w-6 h-6 text-violet-600" />
                            </div>
                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button 
                                onClick={() => {
                                  setEditingBook(book);
                                  setShowBookModal(true);
                                }}
                                className="p-2 hover:bg-slate-100 rounded-xl text-slate-400 hover:text-violet-600 transition-colors"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => {
                                  setConfirmDialog({
                                    title: 'Remove Book',
                                    message: `Are you sure you want to remove "${book.title}" from the collection?`,
                                    confirmLabel: 'Remove',
                                    onConfirm: async () => {
                                      try {
                                        const response = await fetch(`/api/library/books/${book.id}`, { method: 'DELETE' });
                                        if (response.ok) {
                                          setBooks(books.filter(b => b.id !== book.id));
                                          showToast(`Removed "${book.title}" from collection.`);
                                        } else {
                                          showToast('Failed to remove book.', 'error');
                                        }
                                      } catch (err) {
                                        console.error('Delete failed', err);
                                        showToast('Network error while removing book.', 'error');
                                      }
                                    },
                                  });
                                }}
                                className="p-2 hover:bg-rose-50 rounded-xl text-slate-400 hover:text-rose-600 transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          <h4 className="font-bold text-slate-900 mb-1 truncate">{book.title}</h4>
                          <p className="text-xs text-slate-500 mb-4 truncate">by {book.author}</p>
                          <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">ISBN</p>
                              <p className="text-xs font-medium text-slate-700">{book.isbn}</p>
                            </div>
                            <div>
                              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Category</p>
                              <p className="text-xs font-medium text-slate-700">{book.category}</p>
                            </div>
                          </div>
                          <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                            <div className="flex items-center gap-2">
                              <span className={`w-2 h-2 rounded-full ${book.available > 0 ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                              <span className="text-xs font-bold text-slate-600">{book.available} / {book.copies} Available</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                const matching = borrowRecords.filter((r) => r.bookId === book.id || r.bookTitle === book.title);
                                setInfoModal({
                                  title: `${book.title} — History`,
                                  subtitle: `by ${book.author} • ${book.available}/${book.copies} available`,
                                  content: matching.length === 0 ? (
                                    <p className="text-slate-500">No borrowing records logged for this book yet.</p>
                                  ) : (
                                    <div className="space-y-2">
                                      {matching.map((r) => (
                                        <div key={r.id} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                                          <div className="min-w-0">
                                            <p className="text-sm font-bold text-slate-900 truncate">{r.studentName}</p>
                                            <p className="text-[11px] text-slate-500">Borrowed {r.borrowDate} • Due {r.dueDate}</p>
                                          </div>
                                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${r.status === 'borrowed' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                                            {r.status}
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  ),
                                });
                              }}
                              className="text-[10px] font-bold text-violet-600 uppercase tracking-wider hover:underline"
                            >
                              View History
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'issue_return' && (
                  <div className="space-y-8">
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                      <h3 className="text-xl font-bold text-slate-900 mb-6">Issue New Book</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Student Name</label>
                          <input 
                            type="text" 
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm" 
                            placeholder="Enter student name..." 
                            value={issueStudentName}
                            onChange={(e) => setIssueStudentName(e.target.value)}
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Book ID</label>
                          <input 
                            type="text" 
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm" 
                            placeholder="Enter book ID..." 
                            value={issueBookId}
                            onChange={(e) => setIssueBookId(e.target.value)}
                          />
                        </div>
                      </div>
                      <button 
                        onClick={async () => {
                          if (!issueStudentName || !issueBookId) {
                            showToast('Please enter both student name and book ID.', 'error');
                            return;
                          }
                          try {
                            const response = await fetch(`/api/library/borrow/${issueBookId}`, {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ studentName: issueStudentName })
                            });
                            if (response.ok) {
                              showToast('Book issued successfully!');
                              setIssueStudentName('');
                              setIssueBookId('');
                              // Refresh data
                              const [booksRes, recordsRes] = await Promise.all([
                                fetch('/api/library/books'),
                                fetch('/api/library/records')
                              ]);
                              if (booksRes.ok) setBooks(await booksRes.json());
                              if (recordsRes.ok) setBorrowRecords(await recordsRes.json());
                            } else {
                              const err = await response.json();
                              showToast(`Error: ${err.error || 'Failed to issue book'}`, 'error');
                            }
                          } catch (err) {
                            console.error('Issue failed', err);
                            showToast('Network error while issuing book.', 'error');
                          }
                        }}
                        className="w-full py-4 bg-violet-600 text-white rounded-2xl font-bold hover:bg-violet-700 transition-all shadow-lg shadow-violet-200 flex items-center justify-center gap-2"
                      >
                        <ArrowRightLeft className="w-5 h-5" />
                        Complete Issue Transaction
                      </button>
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                      <h3 className="text-xl font-bold text-slate-900 mb-6">Quick Return</h3>
                      <div className="flex gap-4">
                        <input 
                          type="text" 
                          className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-500 text-sm" 
                          placeholder="Enter Book ID..." 
                          value={returnBookId}
                          onChange={(e) => setReturnBookId(e.target.value)}
                        />
                        <button 
                          onClick={async () => {
                            if (!returnBookId) {
                              showToast('Please enter book ID.', 'error');
                              return;
                            }
                            try {
                              const response = await fetch(`/api/library/return/${returnBookId}`, {
                                method: 'POST'
                              });
                              if (response.ok) {
                                showToast('Book returned successfully!');
                                setReturnBookId('');
                                // Refresh data
                                const [booksRes, recordsRes] = await Promise.all([
                                  fetch('/api/library/books'),
                                  fetch('/api/library/records')
                                ]);
                                if (booksRes.ok) setBooks(await booksRes.json());
                                if (recordsRes.ok) setBorrowRecords(await recordsRes.json());
                              } else {
                                const err = await response.json();
                                showToast(`Error: ${err.error || 'Failed to return book'}`, 'error');
                              }
                            } catch (err) {
                              console.error('Return failed', err);
                              showToast('Network error while returning book.', 'error');
                            }
                          }}
                          className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
                        >
                          Return Book
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'digital_library' && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">Digital Resources</h3>
                        <p className="text-xs text-slate-500 font-medium">Manage e-books, PDFs, and video lectures</p>
                      </div>
                      <button 
                        onClick={() => {
                          setEditingResource(null);
                          setShowResourceModal(true);
                        }}
                        className="px-6 py-3 bg-violet-600 text-white rounded-2xl text-sm font-bold hover:bg-violet-700 transition-all shadow-lg shadow-violet-200 flex items-center gap-2"
                      >
                        <Plus className="w-4 h-4" />
                        Upload Resource
                      </button>
                    </div>
                    {resourceFeedback && (
                      <div className={`flex items-center justify-between gap-2 text-xs font-semibold rounded-2xl px-4 py-3 border ${
                        resourceFeedback.type === 'success'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-rose-50 text-rose-700 border-rose-200'
                      }`}>
                        <div className="flex items-center gap-2">
                          {resourceFeedback.type === 'success' ? (
                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                          ) : (
                            <AlertCircle className="w-4 h-4 shrink-0" />
                          )}
                          <span>{resourceFeedback.message}</span>
                        </div>
                        <button type="button" onClick={() => setResourceFeedback(null)} className="p-1 hover:opacity-70" aria-label="Dismiss message">
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                              <th className="p-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Resource Title</th>
                              <th className="p-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Type</th>
                              <th className="p-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Size</th>
                              <th className="p-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Access</th>
                              <th className="p-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {digitalResources.map((res) => (
                              <tr key={res.id} className="hover:bg-slate-50 transition-colors group">
                                <td className="p-6">
                                  <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg ${
                                      res.type === 'PDF' ? 'bg-rose-50 text-rose-600' :
                                      res.type === 'Video' ? 'bg-blue-50 text-blue-600' :
                                      'bg-violet-50 text-violet-600'
                                    }`}>
                                      {res.type === 'Video' ? <FileVideo className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                                    </div>
                                    <div className="min-w-0">
                                      <p className="font-bold text-slate-900 truncate">{res.title}</p>
                                      <p className="text-[10px] text-slate-400 font-medium truncate">ID: RES-{res.id.slice(0, 4)}</p>
                                    </div>
                                  </div>
                                </td>
                                <td className="p-6">
                                  <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded-md">{res.type}</span>
                                </td>
                                <td className="p-6 text-sm text-slate-600 font-medium">{res.size}</td>
                                <td className="p-6">
                                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                                    res.access === 'Public' ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
                                  }`}>
                                    {res.access}
                                  </span>
                                </td>
                                <td className="p-6">
                                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button 
                                      onClick={() => {
                                        setEditingResource(res);
                                        setShowResourceModal(true);
                                      }}
                                      className="p-2 hover:bg-white rounded-xl text-slate-400 hover:text-violet-600 transition-all shadow-sm border border-transparent hover:border-slate-100"
                                      title="Edit Resource"
                                    >
                                      <Edit2 className="w-4 h-4" />
                                    </button>
                                    <button 
                                      onClick={() => {
                                        setConfirmDialog({
                                          title: 'Delete Resource',
                                          message: `Are you sure you want to delete "${res.title}"?`,
                                          confirmLabel: 'Delete',
                                          onConfirm: async () => {
                                            try {
                                              const response = await fetch(`/api/library/resources/${res.id}`, { method: 'DELETE' });
                                              if (response.ok) {
                                                setDigitalResources(digitalResources.filter(r => r.id !== res.id));
                                                if (uploadedResourceFiles[res.id]) {
                                                  URL.revokeObjectURL(uploadedResourceFiles[res.id].url);
                                                  setUploadedResourceFiles((prev) => {
                                                    const next = { ...prev };
                                                    delete next[res.id];
                                                    return next;
                                                  });
                                                }
                                                setResourceFeedback({ type: 'success', message: `Resource "${res.title}" deleted.` });
                                              }
                                            } catch (err) {
                                              console.error('Delete failed', err);
                                              setResourceFeedback({ type: 'error', message: 'Failed to delete resource.' });
                                            }
                                          },
                                        });
                                      }}
                                      className="p-2 hover:bg-rose-50 rounded-xl text-slate-400 hover:text-rose-600 transition-all shadow-sm border border-transparent hover:border-rose-100"
                                      title="Delete Resource"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                    <button 
                                      type="button"
                                      onClick={() => {
                                        const stored = uploadedResourceFiles[res.id];
                                        if (stored) {
                                          triggerFileDownload(stored.url, stored.fileName);
                                        } else {
                                          setResourceFeedback({ type: 'error', message: `No downloadable file is attached to "${res.title}" yet.` });
                                        }
                                      }}
                                      className="p-2 hover:bg-emerald-50 rounded-xl text-slate-400 hover:text-emerald-600 transition-all shadow-sm border border-transparent hover:border-emerald-100"
                                      title="Download"
                                    >
                                      <Download className="w-4 h-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'borrow_records' && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="text-xl font-bold text-slate-900">Borrowing History</h3>
                        <p className="text-xs text-slate-500 font-medium">Track book issues, returns, and overdue status</p>
                      </div>
                      <div className="flex gap-3">
                        <div className="relative">
                          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                          <input 
                            type="text" 
                            value={borrowRecordSearch}
                            onChange={(e) => setBorrowRecordSearch(e.target.value)}
                            placeholder="Search records..." 
                            className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-violet-500 w-64"
                          />
                        </div>
                        <button 
                          type="button"
                          onClick={() => setBorrowRecordFilter((prev) => (prev === 'all' ? 'borrowed' : prev === 'borrowed' ? 'returned' : 'all'))}
                          className={`px-4 py-2 border rounded-xl text-xs font-bold flex items-center gap-2 transition-colors ${
                            borrowRecordFilter === 'all'
                              ? 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                              : 'bg-violet-50 border-violet-200 text-violet-700 hover:bg-violet-100'
                          }`}
                        >
                          <Settings className="w-3 h-3" />
                          Filter: {borrowRecordFilter === 'all' ? 'All' : borrowRecordFilter === 'borrowed' ? 'Borrowed' : 'Returned'}
                        </button>
                        <button 
                          type="button"
                          onClick={() => {
                            const filtered = borrowRecords.filter((r) => {
                              const matchesStatus = borrowRecordFilter === 'all' || r.status === borrowRecordFilter;
                              const q = borrowRecordSearch.trim().toLowerCase();
                              const matchesQuery = !q || r.studentName.toLowerCase().includes(q) || r.bookTitle.toLowerCase().includes(q);
                              return matchesStatus && matchesQuery;
                            });
                            downloadCsv(
                              'library_borrow_records.csv',
                              ['Student', 'Book', 'Borrow Date', 'Due Date', 'Status'],
                              filtered.map((r) => [r.studentName, r.bookTitle, r.borrowDate, r.dueDate, r.status])
                            );
                            showToast(`Exported ${filtered.length} borrowing record(s) to CSV.`);
                          }}
                          className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 flex items-center gap-2"
                        >
                          <Download className="w-3 h-3" />
                          Export CSV
                        </button>
                      </div>
                    </div>
                    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-200">
                              <th className="p-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Student</th>
                              <th className="p-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Book</th>
                              <th className="p-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Dates</th>
                              <th className="p-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status</th>
                              <th className="p-6 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {borrowRecords
                              .filter((record) => {
                                const matchesStatus = borrowRecordFilter === 'all' || record.status === borrowRecordFilter;
                                const q = borrowRecordSearch.trim().toLowerCase();
                                const matchesQuery = !q || record.studentName.toLowerCase().includes(q) || record.bookTitle.toLowerCase().includes(q);
                                return matchesStatus && matchesQuery;
                              })
                              .map((record) => (
                              <tr key={record.id} className="hover:bg-slate-50 transition-colors group">
                                <td className="p-6">
                                  <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-600">
                                      {record.studentName.split(' ').map(n => n[0]).join('')}
                                    </div>
                                    <span className="font-bold text-slate-900">{record.studentName}</span>
                                  </div>
                                </td>
                                <td className="p-6">
                                  <div className="flex items-center gap-2">
                                    <Book className="w-3 h-3 text-slate-400" />
                                    <span className="text-sm text-slate-600 font-medium">{record.bookTitle}</span>
                                  </div>
                                </td>
                                <td className="p-6">
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                                      <span className="w-12">BORROWED:</span>
                                      <span className="text-slate-600">{record.borrowDate}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                                      <span className="w-12">DUE:</span>
                                      <span className={record.status === 'borrowed' ? 'text-amber-600' : 'text-slate-600'}>{record.dueDate}</span>
                                    </div>
                                  </div>
                                </td>
                                <td className="p-6">
                                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                                    record.status === 'borrowed' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
                                  }`}>
                                    {record.status}
                                  </span>
                                </td>
                                <td className="p-6">
                                  <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    {record.status === 'borrowed' ? (
                                      <>
                                        <button 
                                          onClick={async () => {
                                            try {
                                              const response = await fetch(`/api/library/return/${record.bookId}`, {
                                                method: 'POST'
                                              });
                                                if (response.ok) {
                                                  showToast('Book marked as returned!');
                                                  // Refresh data
                                                  const [booksRes, recordsRes] = await Promise.all([
                                                    fetch('/api/library/books'),
                                                    fetch('/api/library/records')
                                                  ]);
                                                  if (booksRes.ok) setBooks(await booksRes.json());
                                                  if (recordsRes.ok) setBorrowRecords(await recordsRes.json());
                                                }
                                              } catch (err) {
                                                console.error('Return failed', err);
                                                showToast('Failed to return book.', 'error');
                                              }
                                            }}
                                            className="px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg text-xs font-bold hover:bg-emerald-100 transition-colors flex items-center gap-1.5"
                                          >
                                            <RotateCcw className="w-3 h-3" />
                                            Return
                                          </button>
                                          <button 
                                            type="button"
                                            onClick={() => showToast(`Reminder sent to ${record.studentName}.`)}
                                            className="p-2 hover:bg-violet-50 rounded-xl text-slate-400 hover:text-violet-600 transition-all shadow-sm border border-transparent hover:border-violet-100"
                                            title="Send Reminder"
                                          >
                                            <Bell className="w-4 h-4" />
                                          </button>
                                        </>
                                      ) : (
                                        <button 
                                          type="button"
                                          onClick={() => {
                                            setConfirmDialog({
                                              title: 'Delete Record',
                                              message: `Delete borrowing record for "${record.bookTitle}" (${record.studentName})?`,
                                              confirmLabel: 'Delete',
                                              onConfirm: () => {
                                                setBorrowRecords(borrowRecords.filter(r => r.id !== record.id));
                                                showToast('Borrowing record deleted.');
                                              },
                                            });
                                          }}
                                        className="p-2 hover:bg-rose-50 rounded-xl text-slate-400 hover:text-rose-600 transition-all shadow-sm border border-transparent hover:border-rose-100"
                                        title="Delete Record"
                                      >
                                        <Trash2 className="w-4 h-4" />
                                      </button>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-amber-500" />
                    Quick Actions
                  </h3>
                  <div className="space-y-3">
                    <button 
                      type="button"
                      onClick={() => navigateTab('issue_return')}
                      className="w-full py-4 px-4 bg-violet-600 text-white rounded-2xl text-xs font-bold hover:bg-violet-700 transition-all shadow-lg shadow-violet-200 flex items-center justify-center gap-2"
                    >
                      <ArrowRightLeft className="w-4 h-4" />
                      Issue New Book
                    </button>
                    <button 
                      type="button"
                      onClick={() => {
                        setEditingBook(null);
                        setShowBookModal(true);
                      }}
                      className="w-full py-4 px-4 bg-white border border-slate-200 text-slate-700 rounded-2xl text-xs font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      Add New Book
                    </button>
                    <button 
                      type="button"
                      onClick={() => navigateTab('digital_library')}
                      className="w-full py-4 px-4 bg-white border border-slate-200 text-slate-700 rounded-2xl text-xs font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                    >
                      <Laptop className="w-4 h-4" />
                      Manage Resources
                    </button>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
                  <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <Megaphone className="w-5 h-5 text-violet-600" />
                    Library Announcements
                  </h3>
                  <div className="space-y-4">
                    {libraryAnnouncements.map((item, idx) => (
                      <div key={idx} className={`p-4 rounded-2xl border ${item.tone === 'violet' ? 'bg-violet-50 border-violet-100' : 'bg-amber-50 border-amber-100'}`}>
                        <p className={`text-xs font-bold mb-1 ${item.tone === 'violet' ? 'text-violet-700' : 'text-amber-700'}`}>{item.title}</p>
                        <p className="text-xs text-slate-600 leading-relaxed">{item.text}</p>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setNewLibAnn({ title: '', text: '' });
                      setShowLibAnnModal(true);
                    }}
                    className="w-full mt-6 py-3 border border-slate-200 rounded-2xl text-xs font-bold text-slate-600 hover:bg-violet-50 hover:text-violet-700 hover:border-violet-200 transition-all"
                  >
                    Post New Announcement
                  </button>
                </div>

                <div className="bg-slate-900 p-8 rounded-3xl shadow-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-violet-600 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                  <h3 className="font-bold text-white mb-4 relative z-10">Library Status</h3>
                  <div className="space-y-4 relative z-10">
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">Inventory Sync</span>
                      <span className="text-xs font-bold text-emerald-400">Active</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">Digital Server</span>
                      <span className="text-xs font-bold text-emerald-400">Online</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-slate-400">Pending Returns</span>
                      <span className="text-xs font-bold text-rose-400">12</span>
                    </div>
                    <div className="pt-4 border-t border-slate-800">
                      <p className="text-[10px] text-slate-500 italic">Next audit: 15 days left</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>

          {showBookModal && (
            <BookModal 
              isOpen={showBookModal}
              onClose={() => setShowBookModal(false)}
              book={editingBook}
              onSave={async (bookData) => {
                try {
                  const url = editingBook ? `/api/library/books/${editingBook.id}` : '/api/library/books';
                  const method = editingBook ? 'PUT' : 'POST';
                  const response = await fetch(url, {
                    method,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(bookData)
                  });
                  if (response.ok) {
                    const booksRes = await fetch('/api/library/books');
                    if (booksRes.ok) setBooks(await booksRes.json());
                    setShowBookModal(false);
                    showToast(`Book ${editingBook ? 'updated' : 'added'} successfully!`);
                  }
                } catch (err) {
                  console.error('Failed to save book', err);
                }
              }}
            />
          )}

          {showResourceModal && (
            <DigitalResourceModal 
              isOpen={showResourceModal}
              onClose={() => setShowResourceModal(false)}
              resource={editingResource}
              onSave={async (resData, file) => {
                try {
                  const url = editingResource ? `/api/library/resources/${editingResource.id}` : '/api/library/resources';
                  const method = editingResource ? 'PUT' : 'POST';
                  const response = await fetch(url, {
                    method,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(resData)
                  });
                  if (response.ok) {
                    const saved = await response.json();
                    if (file && saved?.id) {
                      const prevFile = uploadedResourceFiles[saved.id];
                      if (prevFile) URL.revokeObjectURL(prevFile.url);
                      const objectUrl = URL.createObjectURL(file);
                      setUploadedResourceFiles((prev) => ({
                        ...prev,
                        [saved.id]: { url: objectUrl, fileName: file.name },
                      }));
                    }
                    const resourcesRes = await fetch('/api/library/resources');
                    if (resourcesRes.ok) setDigitalResources(await resourcesRes.json());
                    setShowResourceModal(false);
                    setResourceFeedback({
                      type: 'success',
                      message: `Resource "${resData.title}" ${editingResource ? 'updated' : 'uploaded'} successfully.`,
                    });
                  } else {
                    setResourceFeedback({ type: 'error', message: 'Failed to save resource. Please try again.' });
                  }
                } catch (err) {
                  console.error('Failed to save resource', err);
                  setResourceFeedback({ type: 'error', message: 'Network error while saving resource.' });
                }
              }}
            />
          )}
        </motion.div>
      )}

      {showPaymentModal && (
        <PaymentModal 
          isOpen={showPaymentModal} 
          onClose={() => setShowPaymentModal(false)} 
          course={paymentCourse}
          selectedMethod={selectedPaymentMethod}
          setSelectedMethod={setSelectedPaymentMethod}
        />
      )}

      {showContactModal && (
        <ContactTeacherModal 
          isOpen={showContactModal}
          onClose={() => setShowContactModal(false)}
          message={parentMessage}
          setMessage={setParentMessage}
        />
      )}

      {showFeeModal && (
        <FeePaymentModal 
          isOpen={showFeeModal}
          onClose={() => setShowFeeModal(false)}
        />
      )}

      <ProfileModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        profile={currentProfile}
        onSave={(updated) => setProfiles((prev) => ({ ...prev, [activeRole]: updated }))}
        onOpenSettings={() => setShowSettingsModal(true)}
        onLogout={() => setView('home')}
        stats={getRoleStats(activeRole)}
      />

      <GlobalSearchModal
        isOpen={showSearchModal}
        onClose={() => setShowSearchModal(false)}
        items={getSearchItems()}
      />

      <AccountSettingsModal
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        settings={accountSettings}
        onSave={(next) => {
          setAccountSettings(next);
          setProfiles((prev) => ({
            ...prev,
            [activeRole]: { ...prev[activeRole], twoFactorEnabled: next.twoFactorEnabled },
          }));
        }}
        onOpenSystemSettings={activeRole === 'administrator' ? () => setActiveTab('system_settings') : undefined}
      />

      <InfoModal modal={infoModal} onClose={() => setInfoModal(null)} />

      {showForgotModal && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowForgotModal(false)}>
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md rounded-[36px] shadow-2xl overflow-hidden"
          >
            <div className="p-7 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Reset Password</h3>
                <p className="text-xs text-slate-500 font-medium">We will send a reset link to your email</p>
              </div>
              <button type="button" onClick={() => setShowForgotModal(false)} className="p-2 hover:bg-slate-100 rounded-full">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="p-7 space-y-4">
              {forgotSent ? (
                <div className="text-center space-y-3 py-2">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-bold text-slate-900">Reset link sent</p>
                  <p className="text-xs text-slate-500">Check <strong>{forgotEmail || 'your inbox'}</strong> for instructions to reset your password.</p>
                  <button type="button" onClick={() => setShowForgotModal(false)} className="w-full py-3 rounded-2xl bg-violet-600 text-white font-bold hover:bg-violet-700">
                    Back to Login
                  </button>
                </div>
              ) : (
                <>
                  <input
                    type="email"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="Enter your school email..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                  <button
                    type="button"
                    onClick={() => setForgotSent(true)}
                    className="w-full py-3.5 rounded-2xl bg-violet-600 text-white font-bold hover:bg-violet-700 transition-all"
                  >
                    Send Reset Link
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}

      {showAddTeacherCourseModal && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowAddTeacherCourseModal(false)}>
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md rounded-[36px] shadow-2xl overflow-hidden"
          >
            <div className="p-7 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-900">Create New Course</h3>
              <button type="button" onClick={() => setShowAddTeacherCourseModal(false)} className="p-2 hover:bg-slate-100 rounded-full">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="p-7 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Course Name</label>
                <input
                  type="text"
                  value={newTeacherCourse.name}
                  onChange={(e) => setNewTeacherCourse({ ...newTeacherCourse, name: e.target.value })}
                  placeholder="e.g. AP Computer Science"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Grade Level</label>
                <select
                  value={newTeacherCourse.grade}
                  onChange={(e) => setNewTeacherCourse({ ...newTeacherCourse, grade: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 bg-white"
                >
                  <option>Grade 9</option>
                  <option>Grade 10</option>
                  <option>Grade 11</option>
                  <option>Grade 12</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 ml-1">Next Assessment</label>
                <input
                  type="text"
                  value={newTeacherCourse.nextAssessment}
                  onChange={(e) => setNewTeacherCourse({ ...newTeacherCourse, nextAssessment: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!newTeacherCourse.name.trim()) return;
                  setTeacherCourses((prev) => [
                    {
                      name: newTeacherCourse.name.trim(),
                      grade: newTeacherCourse.grade,
                      students: 0,
                      performance: 0,
                      syllabus: '0% Complete',
                      materials: 0,
                      nextAssessment: newTeacherCourse.nextAssessment.includes(' - ') ? newTeacherCourse.nextAssessment : `Assessment - ${newTeacherCourse.nextAssessment}`,
                      color: 'bg-violet-50 text-violet-600 border-violet-100',
                    },
                    ...prev,
                  ]);
                  setShowAddTeacherCourseModal(false);
                }}
                className="w-full py-3.5 rounded-2xl bg-violet-600 text-white font-bold hover:bg-violet-700 transition-all"
              >
                Create Course
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {showAddEventModal && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowAddEventModal(false)}>
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md rounded-[36px] shadow-2xl overflow-hidden"
          >
            <div className="p-7 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-900">Add Calendar Event</h3>
              <button type="button" onClick={() => setShowAddEventModal(false)} className="p-2 hover:bg-slate-100 rounded-full">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="p-7 space-y-4">
              <input
                type="text"
                value={newEventForm.title}
                onChange={(e) => setNewEventForm({ ...newEventForm, title: e.target.value })}
                placeholder="Event title..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={newEventForm.date}
                  onChange={(e) => setNewEventForm({ ...newEventForm, date: e.target.value })}
                  placeholder="Mar 29"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                <input
                  type="text"
                  value={newEventForm.time}
                  onChange={(e) => setNewEventForm({ ...newEventForm, time: e.target.value })}
                  placeholder="10:00 AM"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  if (!newEventForm.title.trim()) return;
                  setTeacherEvents((prev) => [
                    { title: newEventForm.title.trim(), date: newEventForm.date || 'TBD', time: newEventForm.time || 'TBD', color: 'bg-violet-500' },
                    ...prev,
                  ]);
                  setShowAddEventModal(false);
                }}
                className="w-full py-3.5 rounded-2xl bg-violet-600 text-white font-bold hover:bg-violet-700 transition-all"
              >
                Save Event
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {editingTeacherAnn && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={() => setEditingTeacherAnn(null)}>
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md rounded-[36px] shadow-2xl overflow-hidden"
          >
            <div className="p-7 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-900">Edit Announcement</h3>
              <button type="button" onClick={() => setEditingTeacherAnn(null)} className="p-2 hover:bg-slate-100 rounded-full">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="p-7 space-y-4">
              <input
                type="text"
                value={editingTeacherAnn.title}
                onChange={(e) => setEditingTeacherAnn({ ...editingTeacherAnn, title: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              <select
                value={editingTeacherAnn.priority}
                onChange={(e) => setEditingTeacherAnn({ ...editingTeacherAnn, priority: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 bg-white"
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
              <textarea
                rows={4}
                value={editingTeacherAnn.content}
                onChange={(e) => setEditingTeacherAnn({ ...editingTeacherAnn, content: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              <button
                type="button"
                onClick={() => {
                  setTeacherAnnouncements((prev) => prev.map((a) => (a.id === editingTeacherAnn.id ? editingTeacherAnn : a)));
                  setEditingTeacherAnn(null);
                }}
                className="w-full py-3.5 rounded-2xl bg-violet-600 text-white font-bold hover:bg-violet-700 transition-all"
              >
                Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {showLibAnnModal && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowLibAnnModal(false)}>
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md rounded-[36px] shadow-2xl overflow-hidden"
          >
            <div className="p-7 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-900">New Library Notice</h3>
              <button type="button" onClick={() => setShowLibAnnModal(false)} className="p-2 hover:bg-slate-100 rounded-full">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="p-7 space-y-4">
              <input
                type="text"
                value={newLibAnn.title}
                onChange={(e) => setNewLibAnn({ ...newLibAnn, title: e.target.value })}
                placeholder="Notice title..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              <textarea
                rows={3}
                value={newLibAnn.text}
                onChange={(e) => setNewLibAnn({ ...newLibAnn, text: e.target.value })}
                placeholder="Write announcement details..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newLibAnn.title.trim() || !newLibAnn.text.trim()) return;
                  setLibraryAnnouncements((prev) => [{ title: newLibAnn.title.trim(), text: newLibAnn.text.trim(), tone: 'violet' }, ...prev]);
                  setShowLibAnnModal(false);
                }}
                className="w-full py-3.5 rounded-2xl bg-violet-600 text-white font-bold hover:bg-violet-700 transition-all"
              >
                Post Announcement
              </button>
            </div>
          </motion.div>
        </div>
      )}
      {showBroadcastModal && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowBroadcastModal(false)}>
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md rounded-[36px] shadow-2xl overflow-hidden"
          >
            <div className="p-7 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Broadcast Announcement</h3>
                <p className="text-xs text-slate-500 font-medium">Send a notice to all LMS users</p>
              </div>
              <button type="button" onClick={() => setShowBroadcastModal(false)} className="p-2 hover:bg-slate-100 rounded-full">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="p-7 space-y-4">
              <textarea
                rows={4}
                value={broadcastMessage}
                onChange={(e) => {
                  setBroadcastMessage(e.target.value);
                  if (broadcastError) setBroadcastError('');
                }}
                placeholder="Write your announcement message..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              {broadcastError && <p className="text-xs text-rose-600 font-medium">{broadcastError}</p>}
              <button
                type="button"
                onClick={() => {
                  const trimmed = broadcastMessage.trim();
                  if (!trimmed) {
                    setBroadcastError('Please enter an announcement message.');
                    return;
                  }
                  const todayLabel = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                  setLibraryAnnouncements((prev) => [{ title: 'System Broadcast', text: trimmed, tone: 'violet' }, ...prev]);
                  setTeacherAnnouncements((prev) => [{ id: `sys-${Date.now()}`, title: 'System Broadcast', content: trimmed, target: 'All Students & Staff', date: todayLabel, priority: 'High' }, ...prev]);
                  setShowBroadcastModal(false);
                  showToast('Announcement broadcasted to all users!');
                }}
                className="w-full py-3.5 rounded-2xl bg-violet-600 text-white font-bold hover:bg-violet-700 transition-all"
              >
                Send Broadcast
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {showLibrarianModal && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowLibrarianModal(false)}>
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md rounded-[36px] shadow-2xl overflow-hidden"
          >
            <div className="p-7 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Contact Librarian</h3>
                <p className="text-xs text-slate-500 font-medium">Main Library Desk • Emily Davis</p>
              </div>
              <button type="button" onClick={() => setShowLibrarianModal(false)} className="p-2 hover:bg-slate-100 rounded-full">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            {librarianInquiry.sent ? (
              <div className="p-7 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-base font-bold text-slate-900">Inquiry Sent</p>
                  <p className="text-xs text-slate-500 mt-1">The librarian received your <strong>{librarianInquiry.topic}</strong> message and will follow up shortly.</p>
                </div>
                <button type="button" onClick={() => setShowLibrarianModal(false)} className="w-full py-3.5 rounded-2xl bg-violet-600 text-white font-bold hover:bg-violet-700">
                  Done
                </button>
              </div>
            ) : (
              <div className="p-7 space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Inquiry Type</label>
                  <select
                    value={librarianInquiry.topic}
                    onChange={(e) => setLibrarianInquiry({ ...librarianInquiry, topic: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  >
                    <option>Book Request</option>
                    <option>Due Date Extension</option>
                    <option>Lost / Damaged Book</option>
                    <option>Digital Resource Access</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Book Title (Optional)</label>
                  <input
                    type="text"
                    value={librarianInquiry.bookTitle}
                    onChange={(e) => setLibrarianInquiry({ ...librarianInquiry, bookTitle: e.target.value })}
                    placeholder="e.g. Organic Chemistry"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Message</label>
                  <textarea
                    rows={3}
                    value={librarianInquiry.message}
                    onChange={(e) => setLibrarianInquiry({ ...librarianInquiry, message: e.target.value, error: '' })}
                    placeholder="How can the library team help you?"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                  {librarianInquiry.error && <p className="text-xs text-rose-600 font-medium mt-1.5">{librarianInquiry.error}</p>}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (!librarianInquiry.message.trim()) {
                      setLibrarianInquiry((prev) => ({ ...prev, error: 'Please write a message for the librarian.' }));
                      return;
                    }
                    setLibrarianInquiry((prev) => ({ ...prev, sent: true, error: '' }));
                    showToast('Librarian has been notified. They will contact you shortly.');
                  }}
                  className="w-full py-3.5 rounded-2xl bg-violet-600 text-white font-bold hover:bg-violet-700 transition-all"
                >
                  Send to Librarian
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}

      {showCreateAssignmentModal && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowCreateAssignmentModal(false)}>
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md max-h-[90vh] flex flex-col rounded-[36px] shadow-2xl overflow-hidden"
          >
            <div className="p-7 border-b border-slate-100 flex justify-between items-center shrink-0">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Create Assignment</h3>
                <p className="text-xs text-slate-500 font-medium">Assign work to students and add it to the calendar</p>
              </div>
              <button type="button" onClick={() => setShowCreateAssignmentModal(false)} className="p-2 hover:bg-slate-100 rounded-full">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="p-7 space-y-4 overflow-y-auto">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Assignment Title</label>
                <input
                  type="text"
                  value={assignmentForm.title}
                  onChange={(e) => setAssignmentForm({ ...assignmentForm, title: e.target.value, error: '' })}
                  placeholder="e.g. Chapter 7 Practice Quiz"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Course</label>
                <select
                  value={assignmentForm.course}
                  onChange={(e) => setAssignmentForm({ ...assignmentForm, course: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                >
                  {teacherCourses.map((c) => (
                    <option key={c.name} value={c.name}>{c.name} ({c.grade})</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Due Date</label>
                  <input
                    type="date"
                    value={assignmentForm.dueDate}
                    onChange={(e) => setAssignmentForm({ ...assignmentForm, dueDate: e.target.value })}
                    className="w-full px-3.5 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Max Points</label>
                  <input
                    type="number"
                    min="1"
                    value={assignmentForm.points}
                    onChange={(e) => setAssignmentForm({ ...assignmentForm, points: e.target.value })}
                    className="w-full px-3.5 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Instructions</label>
                <textarea
                  rows={3}
                  value={assignmentForm.instructions}
                  onChange={(e) => setAssignmentForm({ ...assignmentForm, instructions: e.target.value })}
                  placeholder="Describe submission requirements..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>
              {assignmentForm.error && <p className="text-xs text-rose-600 font-medium">{assignmentForm.error}</p>}
              <button
                type="button"
                onClick={() => {
                  if (!assignmentForm.title.trim()) {
                    setAssignmentForm((prev) => ({ ...prev, error: 'Please enter an assignment title.' }));
                    return;
                  }
                  const todayLabel = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
                  setTeacherAssignments((prev) => [
                    {
                      id: `asg-${Date.now()}`,
                      title: assignmentForm.title.trim(),
                      course: assignmentForm.course,
                      dueDate: assignmentForm.dueDate,
                      points: assignmentForm.points || '100',
                      instructions: assignmentForm.instructions.trim(),
                      createdAt: todayLabel,
                    },
                    ...prev,
                  ]);
                  setTeacherEvents((prev) => [
                    { title: `Due: ${assignmentForm.title.trim()}`, time: '11:59 PM', date: assignmentForm.dueDate, color: 'bg-violet-500' },
                    ...prev,
                  ]);
                  setShowCreateAssignmentModal(false);
                  navigateTab('manage_courses');
                  showToast(`Assignment "${assignmentForm.title.trim()}" published to ${assignmentForm.course}.`);
                }}
                className="w-full py-3.5 rounded-2xl bg-violet-600 text-white font-bold hover:bg-violet-700 transition-all"
              >
                Publish Assignment
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {showMaintenanceModal && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowMaintenanceModal(false)}>
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md max-h-[90vh] flex flex-col rounded-[36px] shadow-2xl overflow-hidden"
          >
            <div className="p-7 border-b border-slate-100 flex justify-between items-center shrink-0">
              <div>
                <h3 className="text-xl font-bold text-slate-900">System Maintenance</h3>
                <p className="text-xs text-slate-500 font-medium">Schedule a platform maintenance window</p>
              </div>
              <button type="button" onClick={() => setShowMaintenanceModal(false)} className="p-2 hover:bg-slate-100 rounded-full">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="p-7 space-y-4 overflow-y-auto">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Maintenance Type</label>
                <select
                  value={maintenanceForm.mode}
                  onChange={(e) => setMaintenanceForm({ ...maintenanceForm, mode: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                >
                  <option>Scheduled Backup & Restart</option>
                  <option>Database Optimization</option>
                  <option>Security Patch Deployment</option>
                  <option>Read-Only Audit Window</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Date</label>
                  <input
                    type="date"
                    value={maintenanceForm.date}
                    onChange={(e) => setMaintenanceForm({ ...maintenanceForm, date: e.target.value })}
                    className="w-full px-3.5 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Time (UTC)</label>
                  <input
                    type="time"
                    value={maintenanceForm.time}
                    onChange={(e) => setMaintenanceForm({ ...maintenanceForm, time: e.target.value })}
                    className="w-full px-3.5 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-1">Estimated Duration</label>
                <select
                  value={maintenanceForm.duration}
                  onChange={(e) => setMaintenanceForm({ ...maintenanceForm, duration: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                >
                  <option>15 minutes</option>
                  <option>30 minutes</option>
                  <option>45 minutes</option>
                  <option>2 hours</option>
                </select>
              </div>
              <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={maintenanceForm.notifyUsers}
                  onChange={(e) => setMaintenanceForm({ ...maintenanceForm, notifyUsers: e.target.checked })}
                  className="rounded border-slate-300 text-violet-600 focus:ring-violet-500"
                />
                Notify all users via dashboard announcements
              </label>
              <button
                type="button"
                onClick={() => {
                  setScheduledMaintenance({
                    date: maintenanceForm.date,
                    time: maintenanceForm.time,
                    duration: maintenanceForm.duration,
                    mode: maintenanceForm.mode,
                  });
                  if (maintenanceForm.notifyUsers) {
                    setLibraryAnnouncements((prev) => [
                      {
                        title: 'Scheduled Maintenance',
                        text: `${maintenanceForm.mode} on ${maintenanceForm.date} at ${maintenanceForm.time} UTC (${maintenanceForm.duration}).`,
                        tone: 'amber',
                      },
                      ...prev,
                    ]);
                  }
                  setShowMaintenanceModal(false);
                  showToast(`Maintenance scheduled for ${maintenanceForm.date} at ${maintenanceForm.time} UTC.`);
                }}
                className="w-full py-3.5 rounded-2xl bg-violet-600 text-white font-bold hover:bg-violet-700 transition-all"
              >
                Schedule Maintenance
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {confirmDialog && (
        <div className="fixed inset-0 z-[140] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" onClick={() => setConfirmDialog(null)}>
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-sm rounded-[32px] shadow-2xl overflow-hidden p-7 space-y-5"
          >
            <div>
              <h3 className="text-lg font-bold text-slate-900">{confirmDialog.title}</h3>
              <p className="text-sm text-slate-500 mt-1">{confirmDialog.message}</p>
            </div>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-sm font-bold hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  const action = confirmDialog.onConfirm;
                  setConfirmDialog(null);
                  action();
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 text-white text-sm font-bold hover:bg-rose-700 transition-colors"
              >
                {confirmDialog.confirmLabel || 'Confirm'}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {appToast && (
        <div
          className={`fixed bottom-6 right-6 z-[150] max-w-sm px-5 py-3.5 rounded-2xl shadow-2xl border flex items-center gap-3 text-sm font-semibold ${
            appToast.type === 'success'
              ? 'bg-emerald-900 text-white border-emerald-700'
              : 'bg-rose-900 text-white border-rose-700'
          }`}
        >
          {appToast.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-300" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-300" />
          )}
          <span className="leading-snug">{appToast.message}</span>
          <button type="button" onClick={() => setAppToast(null)} className="p-0.5 hover:opacity-75 shrink-0" aria-label="Dismiss notification">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
