import { type PageId } from '../components/Navbar';
import { TRAINING_PROGRAMS } from '../data/instituteData';

interface ProgramsPageProps {
  onNavigate: (page: PageId) => void;
}

export function ProgramsPage({ onNavigate }: ProgramsPageProps) {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-12 space-y-12">
      <div className="space-y-3 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#C81E24]">
          Specialized Training Tracks
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F2438] headline-balance">
          Training Programs
        </h1>
        <p className="text-base text-[#425669] leading-relaxed">
          Beyond standalone courses, our structured training tracks adapt to women entrepreneurs,
          college students preparing for employment, and evening learners building practical skills.
        </p>
      </div>

      <div className="space-y-6">
        {TRAINING_PROGRAMS.map((program) => (
          <section
            key={program.id}
            className="bg-white border border-[#D8E4EE] rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#C81E24] tabular-nums">
                <span>Program {program.indexLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#0277B5]">{program.duration}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#425669]">{program.format}</span>
              </div>

              <h2 className="font-display text-2xl font-semibold text-[#0F2438]">
                {program.title}
              </h2>

              <p className="text-sm text-[#425669] leading-relaxed">{program.description}</p>

              <p className="text-xs text-[#283E52] pt-1">
                <span className="font-semibold">Ideal for:</span> {program.audience}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-between bg-[#F7FAFD] border border-[#E2ECF4] rounded-lg p-5 space-y-5">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#0F2438]">Program Structure</p>
                <ul className="space-y-2 text-sm text-[#283E52]">
                  {program.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#E31E24] font-mono text-xs mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('admissions')}
                  className="px-4 py-2 text-xs font-medium text-white bg-[#0277B5] rounded-lg hover:bg-[#015D90] transition-colors whitespace-nowrap"
                >
                  Register Interest
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-4 py-2 text-xs font-medium text-[#0F2438] border border-[#C6D7E6] bg-white rounded-lg hover:bg-[#F0F6FA] transition-colors whitespace-nowrap"
                >
                  Request Group Syllabus
                </button>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
