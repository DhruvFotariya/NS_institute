import { useEffect, useState } from 'react';
import { CheckCircle2, LogOut } from 'lucide-react';
import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { COURSES } from '../data/instituteData';
import { OperationType, db, handleFirestoreError } from '../firebase';
import {
  BATCH_PREFERENCES,
  generateSafeDocId,
  validateAdmissionInput,
  type AdmissionFormInput,
  type FieldErrors,
} from '../utils/validation';

interface AdmissionsPageProps {
  preselectedCourseId?: string;
}

interface StoredAdmissionRecord extends AdmissionFormInput {
  id: string;
  status: 'submitted' | 'under_review' | 'enrolled' | 'withdrawn';
  createdAtLabel: string;
  syncedToCloud: boolean;
}

const LOCAL_ADMISSIONS_KEY = 'ns_institute_local_admissions_v1';

const STATUS_LABELS: Record<StoredAdmissionRecord['status'], string> = {
  submitted: 'Application Submitted',
  under_review: 'Counselor Review',
  enrolled: 'Enrolled',
  withdrawn: 'Withdrawn',
};

export function AdmissionsPage({ preselectedCourseId }: AdmissionsPageProps) {
  const { user, profile, authReady, authBusy, authError, isAdmin, signInWithGoogle, signOutUser } =
    useAuth();

  const initialCourse =
    COURSES.find((c) => c.id === preselectedCourseId) ?? COURSES[0];

  const [form, setForm] = useState<AdmissionFormInput>({
    fullName: '',
    email: '',
    phone: '',
    courseId: initialCourse.id,
    courseTitle: initialCourse.title,
    batchPreference: BATCH_PREFERENCES[0],
    educationLevel: '',
    goals: '',
  });

  const [errors, setErrors] = useState<FieldErrors<AdmissionFormInput>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitBanner, setSubmitBanner] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [cloudAdmissions, setCloudAdmissions] = useState<StoredAdmissionRecord[]>([]);
  const [localAdmissions, setLocalAdmissions] = useState<StoredAdmissionRecord[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_ADMISSIONS_KEY);
      return raw ? (JSON.parse(raw) as StoredAdmissionRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (preselectedCourseId) {
      const matched = COURSES.find((c) => c.id === preselectedCourseId);
      if (matched) {
        setForm((prev) => ({
          ...prev,
          courseId: matched.id,
          courseTitle: matched.title,
        }));
      }
    }
  }, [preselectedCourseId]);

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        fullName: prev.fullName || user.displayName || '',
        email: prev.email || user.email || '',
      }));
    }
  }, [user]);

  useEffect(() => {
    if (!authReady || !user) {
      setCloudAdmissions([]);
      return;
    }

    const q = isAdmin
      ? query(collection(db, 'admissions'), orderBy('createdAt', 'desc'), limit(25))
      : query(
          collection(db, 'admissions'),
          where('ownerId', '==', user.uid),
          orderBy('createdAt', 'desc'),
          limit(25)
        );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const rows: StoredAdmissionRecord[] = snapshot.docs.map((d) => {
          const data = d.data();
          const ts = data.createdAt?.toDate ? data.createdAt.toDate() : null;
          return {
            id: d.id,
            fullName: String(data.fullName ?? ''),
            email: String(data.email ?? ''),
            phone: String(data.phone ?? ''),
            courseId: String(data.courseId ?? ''),
            courseTitle: String(data.courseTitle ?? ''),
            batchPreference: String(data.batchPreference ?? BATCH_PREFERENCES[0]),
            educationLevel: String(data.educationLevel ?? ''),
            goals: String(data.goals ?? ''),
            status: (data.status as StoredAdmissionRecord['status']) || 'submitted',
            createdAtLabel: ts ? ts.toLocaleDateString() : 'Just now',
            syncedToCloud: true,
          };
        });
        setCloudAdmissions(rows);
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, 'admissions');
        } catch (wrapped) {
          console.error(wrapped);
        }
      }
    );

    return () => unsubscribe();
  }, [authReady, user, isAdmin]);

  const handleCourseChange = (courseId: string) => {
    const chosen = COURSES.find((c) => c.id === courseId);
    if (!chosen) return;
    setForm((prev) => ({
      ...prev,
      courseId: chosen.id,
      courseTitle: chosen.title,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitBanner(null);
    setSubmitError(null);

    const validation = validateAdmissionInput(form);
    setErrors(validation.errors);
    if (!validation.valid) return;

    setSubmitting(true);
    const id = generateSafeDocId('adm');

    if (user && user.emailVerified) {
      const path = `admissions/${id}`;
      try {
        await setDoc(doc(db, 'admissions', id), {
          id,
          ownerId: user.uid,
          fullName: validation.sanitized.fullName,
          email: validation.sanitized.email,
          phone: validation.sanitized.phone,
          courseId: validation.sanitized.courseId,
          courseTitle: validation.sanitized.courseTitle,
          batchPreference: validation.sanitized.batchPreference,
          educationLevel: validation.sanitized.educationLevel,
          goals: validation.sanitized.goals,
          status: 'submitted',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        setSubmitBanner(
          `Registration ${id} has been saved to your Student Portal. Our admissions desk will confirm your batch timing shortly.`
        );
        setForm((prev) => ({
          ...prev,
          phone: '',
          educationLevel: '',
          goals: '',
        }));
      } catch (error) {
        try {
          handleFirestoreError(error, OperationType.CREATE, path);
        } catch (wrapped) {
          setSubmitError(
            wrapped instanceof Error
              ? wrapped.message
              : 'Could not submit application to Firestore.'
          );
        }
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Local device fallback when visitor has not signed in yet
    const newRecord: StoredAdmissionRecord = {
      ...validation.sanitized,
      id,
      status: 'submitted',
      createdAtLabel: new Date().toLocaleDateString(),
      syncedToCloud: false,
    };
    const nextLocal = [newRecord, ...localAdmissions].slice(0, 10);
    setLocalAdmissions(nextLocal);
    try {
      localStorage.setItem(LOCAL_ADMISSIONS_KEY, JSON.stringify(nextLocal));
    } catch {
      // Ignore storage quota errors
    }
    setSubmitBanner(
      `Registration ${id} recorded on this device. Sign in with Google above to sync your application to the institute cloud portal.`
    );
    setForm((prev) => ({
      ...prev,
      phone: '',
      educationLevel: '',
      goals: '',
    }));
    setSubmitting(false);
  };

  const handleWithdrawCloud = async (admissionId: string) => {
    const path = `admissions/${admissionId}`;
    try {
      await updateDoc(doc(db, 'admissions', admissionId), {
        status: 'withdrawn',
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.UPDATE, path);
      } catch (wrapped) {
        setSubmitError(
          wrapped instanceof Error ? wrapped.message : 'Unable to withdraw application.'
        );
      }
    }
  };

  const displayedApplications = user ? cloudAdmissions : localAdmissions;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-12 space-y-12">
      <div className="space-y-3 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#C81E24]">
          January 2027 &amp; Ongoing Batches
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2438] headline-balance">
          Admissions &amp; Registration
        </h1>
        <p className="text-base text-[#425669] leading-relaxed">
          Complete the registration form below to reserve your seat in an upcoming cohort. Sign in
          with Google to save and track your application status across devices.
        </p>
      </div>

      {/* Student Portal Google Auth Strip */}
      <div className="bg-white border border-[#D8E4EE] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {user ? (
          <>
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#0277B5]">
                Signed in to Student Portal {isAdmin ? '· Staff Admin' : ''}
              </p>
              <p className="text-base font-semibold text-[#0F2438]">
                {profile?.displayName || user.displayName || 'Registered Student'}
              </p>
              <p className="text-xs font-mono text-[#5B7083]">{user.email}</p>
            </div>
            <button
              type="button"
              onClick={signOutUser}
              disabled={authBusy}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#283E52] border border-[#C6D7E6] rounded-lg hover:bg-[#F0F6FA] transition-colors self-start sm:self-auto"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </>
        ) : (
          <>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#0F2438]">
                Student Portal Cloud Sync (Optional)
              </p>
              <p className="text-sm text-[#425669]">
                Sign in with your Google account to securely store and review your applications in
                our institute portal.
              </p>
              {authError && <p className="text-xs text-[#C81E24] pt-1">{authError}</p>}
            </div>
            <button
              type="button"
              onClick={signInWithGoogle}
              disabled={authBusy}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#0277B5] rounded-lg hover:bg-[#015D90] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              {authBusy ? 'Connecting...' : 'Sign in with Google'}
            </button>
          </>
        )}
      </div>

      {/* Main Split: Application Form + Admissions Steps & Saved Applications */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-white border border-[#D8E4EE] rounded-xl p-6 sm:p-8 space-y-6"
        >
          <h2 className="font-display text-2xl font-semibold text-[#0F2438]">
            Course Registration Form
          </h2>

          {submitBanner && (
            <div
              role="status"
              className="p-4 rounded-lg border border-[#B8DCF0] bg-[#EAF6FC] text-sm text-[#0277B5] flex items-start gap-2.5"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{submitBanner}</span>
            </div>
          )}

          {submitError && (
            <div
              role="alert"
              className="p-4 rounded-lg border border-[#F0C6C8] bg-[#FDF4F4] text-sm text-[#9E1C22]"
            >
              {submitError}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label htmlFor="adm-name" className="block text-xs font-semibold text-[#0F2438]">
                Full Name *
              </label>
              <input
                id="adm-name"
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Your full name"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C6D7E6] rounded-lg text-[#0F2438] focus:outline-none focus:border-[#0277B5]"
              />
              {errors.fullName && <p className="text-xs text-[#C81E24]">{errors.fullName}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="adm-phone" className="block text-xs font-semibold text-[#0F2438]">
                Phone Number *
              </label>
              <input
                id="adm-phone"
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
              <label htmlFor="adm-email" className="block text-xs font-semibold text-[#0F2438]">
                Email Address *
              </label>
              <input
                id="adm-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C6D7E6] rounded-lg text-[#0F2438] focus:outline-none focus:border-[#0277B5]"
              />
              {errors.email && <p className="text-xs text-[#C81E24]">{errors.email}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="adm-edu" className="block text-xs font-semibold text-[#0F2438]">
                Current Education / Background *
              </label>
              <input
                id="adm-edu"
                type="text"
                value={form.educationLevel}
                onChange={(e) => setForm({ ...form, educationLevel: e.target.value })}
                placeholder="e.g., 12th Pass, Graduate, Homemaker"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C6D7E6] rounded-lg text-[#0F2438] focus:outline-none focus:border-[#0277B5]"
              />
              {errors.educationLevel && (
                <p className="text-xs text-[#C81E24]">{errors.educationLevel}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label htmlFor="adm-course" className="block text-xs font-semibold text-[#0F2438]">
                Select Course *
              </label>
              <select
                id="adm-course"
                value={form.courseId}
                onChange={(e) => handleCourseChange(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C6D7E6] rounded-lg text-[#0F2438] focus:outline-none focus:border-[#0277B5]"
              >
                {COURSES.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.code} — {course.title}
                  </option>
                ))}
              </select>
              {errors.courseId && <p className="text-xs text-[#C81E24]">{errors.courseId}</p>}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="adm-batch" className="block text-xs font-semibold text-[#0F2438]">
                Preferred Batch Timing *
              </label>
              <select
                id="adm-batch"
                value={form.batchPreference}
                onChange={(e) => setForm({ ...form, batchPreference: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C6D7E6] rounded-lg text-[#0F2438] focus:outline-none focus:border-[#0277B5]"
              >
                {BATCH_PREFERENCES.map((batch) => (
                  <option key={batch} value={batch}>
                    {batch}
                  </option>
                ))}
              </select>
              {errors.batchPreference && (
                <p className="text-xs text-[#C81E24]">{errors.batchPreference}</p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="adm-goals" className="block text-xs font-semibold text-[#0F2438]">
              Learning Goals or Questions (Optional)
            </label>
            <textarea
              id="adm-goals"
              rows={3}
              value={form.goals}
              onChange={(e) => setForm({ ...form, goals: e.target.value })}
              maxLength={600}
              placeholder="Share what skills you want to focus on or any schedule needs."
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#C6D7E6] rounded-lg text-[#0F2438] focus:outline-none focus:border-[#0277B5]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-3 text-sm font-medium text-white bg-[#0277B5] rounded-lg hover:bg-[#015D90] disabled:opacity-60 transition-colors"
          >
            {submitting ? 'Submitting Registration...' : 'Submit Admission Form'}
          </button>
        </form>

        {/* Right Column: Process + Submitted Applications */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-[#D8E4EE] rounded-xl p-6 space-y-4">
            <h2 className="font-display text-xl font-semibold text-[#0F2438]">
              Three-Step Enrollment
            </h2>
            <ol className="space-y-4 text-sm text-[#425669]">
              <li className="space-y-1">
                <p className="font-semibold text-[#0F2438]">
                  <span className="text-[#C81E24] font-mono mr-1.5">01.</span>Submit Registration
                </p>
                <p>Select your course and preferred morning, afternoon, evening, or weekend slot.</p>
              </li>
              <li className="space-y-1">
                <p className="font-semibold text-[#0F2438]">
                  <span className="text-[#0277B5] font-mono mr-1.5">02.</span>Campus Counseling &amp; Studio Tour
                </p>
                <p>Meet an instructor to review modules and inspect the training studios.</p>
              </li>
              <li className="space-y-1">
                <p className="font-semibold text-[#0F2438]">
                  <span className="text-[#C81E24] font-mono mr-1.5">03.</span>Begin Practical Training
                </p>
                <p>Receive your workbook, practice kit schedule, and cohort seat confirmation.</p>
              </li>
            </ol>
          </div>

          <div className="bg-white border border-[#D8E4EE] rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-[#0F2438]">
                Your Applications
              </h2>
              <span className="text-xs font-mono text-[#5B7083] tabular-nums">
                {displayedApplications.length} total
              </span>
            </div>

            {displayedApplications.length === 0 ? (
              <p className="text-sm text-[#5B7083] leading-relaxed">
                No applications submitted yet. Complete the registration form to track your seat
                request here.
              </p>
            ) : (
              <div className="space-y-3" data-testid="applications-list">
                {displayedApplications.map((app) => (
                  <div
                    key={app.id}
                    className="p-4 rounded-lg border border-[#E2ECF4] bg-[#F7FAFD] space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-[#0F2438]">{app.courseTitle}</p>
                      <span className="text-xs font-mono text-[#0277B5] whitespace-nowrap">
                        {STATUS_LABELS[app.status]}
                      </span>
                    </div>
                    <p className="text-xs text-[#425669]">
                      {app.fullName} · {app.batchPreference}
                    </p>
                    <div className="flex items-center justify-between pt-1 text-xs text-[#5B7083]">
                      <span className="font-mono">
                        {app.id} · {app.createdAtLabel}
                      </span>
                      {app.syncedToCloud &&
                        (app.status === 'submitted' || app.status === 'under_review') && (
                          <button
                            type="button"
                            onClick={() => handleWithdrawCloud(app.id)}
                            className="text-xs font-medium text-[#C81E24] hover:underline"
                          >
                            Withdraw
                          </button>
                        )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
