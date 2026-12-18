import { useState } from 'react';
import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { CampusMap } from '../components/CampusMap';
import { useAuth } from '../context/AuthContext';
import { INSTITUTE_INFO, SOCIAL_LINKS } from '../data/instituteData';
import { OperationType, db, handleFirestoreError } from '../firebase';
import { buildWhatsAppUrl } from '../utils/contactLinks';
import {
  INQUIRY_TOPICS,
  generateSafeDocId,
  validateInquiryInput,
  type FieldErrors,
  type InquiryFormInput,
} from '../utils/validation';

export function ContactPage() {
  const { user, signInWithGoogle, authBusy } = useAuth();

  const [form, setForm] = useState<InquiryFormInput>({
    senderName: user?.displayName || '',
    senderEmail: user?.email || '',
    phone: '',
    topic: INQUIRY_TOPICS[0],
    message: '',
  });
  const [errors, setErrors] = useState<FieldErrors<InquiryFormInput>>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  const whatsappUrl = buildWhatsAppUrl(
    INSTITUTE_INFO.whatsappNumber,
    'Hello NS Institute of Skill Development, I would like admission & batch details.'
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmation(null);
    setErrorBanner(null);

    const validation = validateInquiryInput(form);
    setErrors(validation.errors);
    if (!validation.valid) return;

    setSubmitting(true);
    const id = generateSafeDocId('inq');

    if (user && user.emailVerified) {
      const path = `inquiries/${id}`;
      try {
        await setDoc(doc(db, 'inquiries', id), {
          id,
          ownerId: user.uid,
          senderName: validation.sanitized.senderName,
          senderEmail: validation.sanitized.senderEmail,
          phone: validation.sanitized.phone,
          topic: validation.sanitized.topic,
          message: validation.sanitized.message,
          status: 'new',
          createdAt: serverTimestamp(),
        });
        setConfirmation(
          `Thank you, ${validation.sanitized.senderName}. Reference ${id} has been logged with our Kolawadi, Pune campus desk.`
        );
        setForm((prev) => ({ ...prev, phone: '', message: '' }));
      } catch (error) {
        try {
          handleFirestoreError(error, OperationType.CREATE, path);
        } catch (wrapped) {
          setErrorBanner(
            wrapped instanceof Error ? wrapped.message : 'Unable to send inquiry right now.'
          );
        }
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setConfirmation(
      `Thank you, ${validation.sanitized.senderName}. Your message (${id}) has been prepared. You can also reach us on WhatsApp at ${INSTITUTE_INFO.phone} during campus hours.`
    );
    setForm((prev) => ({ ...prev, phone: '', message: '' }));
    setSubmitting(false);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-12 space-y-12">
      <div className="space-y-3 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#C81E24]">
          Kolawadi, Pune Campus Desk
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2438] headline-balance">
          Contact Us &amp; Campus Directions
        </h1>
        <p className="text-base text-[#425669] leading-relaxed">
          Have a question about Aari Work, Makeup, MS-CIT, Mehendi Art batches, or visiting our
          Kolawadi campus? Send an enquiry, chat on WhatsApp, or follow the interactive campus map.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Campus Details & Social Media */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-[#D8E4EE] rounded-xl p-6 sm:p-7 space-y-6">
            <h2 className="font-display text-xl font-semibold text-[#0F2438]">
              {INSTITUTE_INFO.titleCaseName}
            </h2>

            <div className="space-y-4 text-sm text-[#283E52]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0277B5] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#0F2438]">Campus Address</p>
                  <p>{INSTITUTE_INFO.addressLine1}</p>
                  <p>{INSTITUTE_INFO.addressLine2}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#0277B5] mt-1 shrink-0" />
                <div className="space-y-1">
                  <p className="font-medium text-[#0F2438]">Phone &amp; WhatsApp Desk</p>
                  <p className="font-mono text-xs">{INSTITUTE_INFO.phone}</p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#128C7E] hover:underline"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    Chat on WhatsApp ({INSTITUTE_INFO.whatsappNumber})
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#C81E24] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#0F2438]">Email</p>
                  <a
                    href={`mailto:${INSTITUTE_INFO.email}`}
                    className="font-mono text-xs pt-0.5 text-[#0277B5] hover:underline block"
                  >
                    {INSTITUTE_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C81E24] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#0F2438]">Visiting Hours</p>
                  <p>{INSTITUTE_INFO.hours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media Integration */}
          <div className="bg-white border border-[#D8E4EE] rounded-xl p-6 space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#0277B5]">
                Connect Online
              </p>
              <h2 className="font-display text-lg font-semibold text-[#0F2438]">
                Social Media &amp; Student Updates
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg border border-[#D8E4EE] bg-[#F7FAFD] hover:bg-[#EAF6FC] hover:border-[#0277B5] transition-colors space-y-0.5"
                >
                  <div className="flex items-center justify-between text-xs font-semibold text-[#0F2438]">
                    <span>{item.label}</span>
                    <ExternalLink className="w-3 h-3 text-[#0277B5]" aria-hidden="true" />
                  </div>
                  <p className="text-[11px] font-mono text-[#0277B5]">{item.handle}</p>
                </a>
              ))}
            </div>
          </div>

          {!user && (
            <div className="bg-[#F0F6FA] border border-[#D8E4EE] rounded-xl p-6 space-y-3">
              <p className="text-sm font-semibold text-[#0F2438]">
                Want to save your counseling inquiry?
              </p>
              <p className="text-xs text-[#425669] leading-relaxed">
                Sign in with Google to attach inquiries directly to your student record in
                Firestore.
              </p>
              <button
                type="button"
                onClick={signInWithGoogle}
                disabled={authBusy}
                className="px-4 py-2 text-xs font-medium text-white bg-[#0277B5] rounded-lg hover:bg-[#015D90] transition-colors"
              >
                {authBusy ? 'Connecting...' : 'Sign in with Google'}
              </button>
            </div>
          )}
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-white border border-[#D8E4EE] rounded-xl p-6 sm:p-8 space-y-5"
        >
          <h2 className="font-display text-2xl font-semibold text-[#0F2438]">Send an Inquiry</h2>

          {confirmation && (
            <div
              role="status"
              className="p-4 rounded-lg border border-[#B8DCF0] bg-[#EAF6FC] text-sm text-[#0277B5] flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{confirmation}</span>
            </div>
          )}

          {errorBanner && (
            <div
              role="alert"
              className="p-4 rounded-lg border border-[#F0C6C8] bg-[#FDF4F4] text-sm text-[#9E1C22]"
            >
              {errorBanner}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label htmlFor="inq-name" className="block text-xs font-semibold text-[#0F2438]">
                Your Name *
              </label>
              <input
                id="inq-name"
                type="text"
                value={form.senderName}
                onChange={(e) => setForm({ ...form, senderName: e.target.value })}
                placeholder="Full name"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C6D7E6] rounded-lg text-[#0F2438] focus:outline-none focus:border-[#0277B5]"
              />
              {errors.senderName && <p className="text-xs text-[#C81E24]">{errors.senderName}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="inq-phone" className="block text-xs font-semibold text-[#0F2438]">
                Phone / WhatsApp Number *
              </label>
              <input
                id="inq-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 77760 00000"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C6D7E6] rounded-lg text-[#0F2438] focus:outline-none focus:border-[#0277B5]"
              />
              {errors.phone && <p className="text-xs text-[#C81E24]">{errors.phone}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label htmlFor="inq-email" className="block text-xs font-semibold text-[#0F2438]">
                Email Address *
              </label>
              <input
                id="inq-email"
                type="email"
                value={form.senderEmail}
                onChange={(e) => setForm({ ...form, senderEmail: e.target.value })}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C6D7E6] rounded-lg text-[#0F2438] focus:outline-none focus:border-[#0277B5]"
              />
              {errors.senderEmail && (
                <p className="text-xs text-[#C81E24]">{errors.senderEmail}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="inq-topic" className="block text-xs font-semibold text-[#0F2438]">
                Inquiry Topic *
              </label>
              <select
                id="inq-topic"
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C6D7E6] rounded-lg text-[#0F2438] focus:outline-none focus:border-[#0277B5]"
              >
                {INQUIRY_TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
              {errors.topic && <p className="text-xs text-[#C81E24]">{errors.topic}</p>}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="inq-msg" className="block text-xs font-semibold text-[#0F2438]">
              Message *
            </label>
            <textarea
              id="inq-msg"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              maxLength={1000}
              placeholder="Tell us which course or batch timing you would like to discuss."
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C6D7E6] rounded-lg text-[#0F2438] focus:outline-none focus:border-[#0277B5]"
            />
            {errors.message && <p className="text-xs text-[#C81E24]">{errors.message}</p>}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-3 text-sm font-medium text-white bg-[#0277B5] rounded-lg hover:bg-[#015D90] disabled:opacity-60 transition-colors"
            >
              {submitting ? 'Sending Message...' : 'Send Message'}
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#128C7E] border border-[#B2DFDB] bg-[#F2FBF9] rounded-lg hover:bg-[#E4F6F3] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Message on WhatsApp
            </a>
          </div>
        </form>
      </div>

      {/* Google Maps Integration */}
      <CampusMap />
    </div>
  );
}
