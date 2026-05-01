import { MapPin, Briefcase, DollarSign, Clock, ArrowRight, Search, Filter, Building } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

const jobListings = [
  { id: 1, title: 'Civil Engineer', company: 'Saudi Aramco', location: 'Riyadh, Saudi Arabia', salary: 'SAR 8,000 – 12,000', type: 'Full Time', category: 'Engineering', urgent: true, image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=400&q=80', postedDays: 2, slots: 15 },
  { id: 2, title: 'Registered Nurse (ICU)', company: 'NMC Healthcare', location: 'Abu Dhabi, UAE', salary: 'AED 6,000 – 9,000', type: 'Full Time', category: 'Healthcare', urgent: true, image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=400&q=80', postedDays: 1, slots: 20 },
  { id: 3, title: 'IT Systems Administrator', company: 'Qatar Telecom', location: 'Doha, Qatar', salary: 'QAR 7,500 – 10,000', type: 'Full Time', category: 'IT & Tech', urgent: false, image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=400&q=80', postedDays: 4, slots: 8 },
  { id: 4, title: 'Heavy Equipment Operator', company: 'Bechtel Corporation', location: 'Kuwait City, Kuwait', salary: 'KWD 350 – 500', type: 'Full Time', category: 'Construction', urgent: false, image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80', postedDays: 3, slots: 30 },
  { id: 5, title: 'Hotel Manager', company: 'Marriott International', location: 'Dubai, UAE', salary: 'AED 12,000 – 18,000', type: 'Full Time', category: 'Hospitality', urgent: false, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80', postedDays: 5, slots: 5 },
  { id: 6, title: 'Electrical Technician', company: 'DEWA', location: 'Dubai, UAE', salary: 'AED 4,500 – 7,000', type: 'Full Time', category: 'Engineering', urgent: true, image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=400&q=80', postedDays: 1, slots: 25 },
  { id: 7, title: 'Logistics Coordinator', company: 'DHL Supply Chain', location: 'Bahrain', salary: 'BHD 800 – 1,200', type: 'Full Time', category: 'Logistics', urgent: false, image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=400&q=80', postedDays: 7, slots: 12 },
  { id: 8, title: 'Accountant (CPA)', company: 'KPMG Middle East', location: 'Riyadh, Saudi Arabia', salary: 'SAR 10,000 – 15,000', type: 'Full Time', category: 'Finance', urgent: false, image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=400&q=80', postedDays: 6, slots: 10 },
  { id: 9, title: 'Security Guard (Supervisor)', company: 'G4S Security Solutions', location: 'Abu Dhabi, UAE', salary: 'AED 3,000 – 4,500', type: 'Full Time', category: 'Security', urgent: true, image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=400&q=80', postedDays: 2, slots: 40 },
];

const categories = ['All', 'Engineering', 'Healthcare', 'IT & Tech', 'Construction', 'Hospitality', 'Finance', 'Logistics', 'Security'];

const categoryStyle = {
  Engineering:   { bg: 'rgba(249,115,22,0.12)', color: '#f97316' },
  Healthcare:    { bg: 'rgba(16,185,129,0.12)', color: '#059669' },
  'IT & Tech':   { bg: 'rgba(139,92,246,0.12)', color: '#7c3aed' },
  Construction:  { bg: 'rgba(249,115,22,0.1)', color: '#ea6500' },
  Hospitality:   { bg: 'rgba(236,72,153,0.1)', color: '#db2777' },
  Finance:       { bg: 'rgba(234,179,8,0.12)', color: '#ca8a04' },
  Logistics:     { bg: 'rgba(6,182,212,0.12)', color: '#0891b2' },
  Security:      { bg: 'rgba(100,116,139,0.12)', color: '#475569' },
};

function JobCard({ job }) {
  const style = categoryStyle[job.category] || { bg: 'rgba(100,116,139,0.1)', color: '#475569' };
  return (
    <div className="animate-on-scroll group bg-white rounded-2xl border border-gray-100 shadow-sm card-hover overflow-hidden flex flex-col">
      <div className="relative h-40 overflow-hidden">
        <img src={job.image} alt={job.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(8,15,36,0.75), rgba(8,15,36,0.1))' }} />
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: style.bg, color: style.color, backdropFilter: 'blur(8px)' }}>
            {job.category}
          </span>
          {job.urgent && (
            <span className="text-xs font-bold px-2.5 py-1 rounded-full animate-pulse" style={{ background: '#ef4444', color: '#fff' }}>
              Urgent
            </span>
          )}
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2">
          <div className="w-7 h-7 bg-white rounded-lg flex items-center justify-center shadow flex-shrink-0">
            <Building className="w-4 h-4" style={{ color: '#f97316' }} />
          </div>
          <span className="text-white text-xs font-medium truncate">{job.company}</span>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-gray-900 text-base mb-3 leading-snug transition-colors duration-200 group-hover:text-orange-500">{job.title}</h3>
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-gray-500 text-xs">
            <MapPin className="w-3.5 h-3.5" style={{ color: '#f97316' }} />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-500 text-xs">
            <DollarSign className="w-3.5 h-3.5" style={{ color: '#059669' }} />
            <span>{job.salary} / month</span>
          </div>
          <div className="flex items-center justify-between text-xs text-gray-400">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>{job.postedDays === 1 ? 'Posted today' : `${job.postedDays} days ago`}</span>
            </div>
            <span className="font-semibold" style={{ color: '#7c3aed' }}>{job.slots} slots</span>
          </div>
        </div>
        <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs font-medium text-gray-500 bg-gray-50 px-2.5 py-1 rounded-full">{job.type}</span>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-1.5 font-semibold text-xs transition-all duration-200 group/link"
            style={{ color: '#f97316' }}
          >
            Apply Now
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Jobs() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const sectionRef = useRef(null);

  const filteredJobs = jobListings.filter((job) => {
    const matchesCat = activeCategory === 'All' || job.category === activeCategory;
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) || job.company.toLowerCase().includes(searchQuery.toLowerCase()) || job.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((entry) => { if (entry.isIntersecting) entry.target.querySelectorAll('.animate-on-scroll').forEach((el) => el.classList.add('visible')); }); },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setTimeout(() => { document.querySelectorAll('#jobs .animate-on-scroll').forEach((el) => el.classList.add('visible')); }, 50);
  }, [filteredJobs]);

  return (
    <section id="jobs" ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12 animate-on-scroll">
          <span className="inline-block font-semibold text-sm tracking-widest uppercase px-4 py-2 rounded-full mb-4" style={{ background: 'rgba(249,115,22,0.08)', color: '#f97316' }}>
            Current Openings
          </span>
          <h2 className="section-title">Latest <span className="text-gradient">Job Opportunities</span></h2>
          <p className="section-subtitle">Explore our current vacancies with leading international employers. New positions added weekly across all industries.</p>
        </div>

        {/* Search */}
        <div className="animate-on-scroll flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by title, company, or location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 bg-gray-50"
              style={{ '--tw-ring-color': 'rgba(249,115,22,0.3)' }}
              onFocus={e => e.target.style.borderColor = '#f97316'}
              onBlur={e => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>
          <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-gray-500">
            <Filter className="w-4 h-4" style={{ color: '#7c3aed' }} />
            <span>{filteredJobs.length} positions found</span>
          </div>
        </div>

        {/* Category tabs */}
        <div className="animate-on-scroll flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
              style={activeCategory === cat
                ? { background: 'linear-gradient(135deg, #f97316, #7c3aed)', color: '#fff', boxShadow: '0 4px 12px rgba(249,115,22,0.3)' }
                : { background: '#f3f4f6', color: '#6b7280' }
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {filteredJobs.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => <JobCard key={job.id} job={job} />)}
          </div>
        ) : (
          <div className="text-center py-16">
            <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-gray-500 font-medium mb-2">No jobs found</h3>
            <p className="text-gray-400 text-sm">Try adjusting your search or category filter.</p>
          </div>
        )}

        <div className="animate-on-scroll text-center mt-14">
          <p className="text-gray-500 mb-5 text-sm">Don't see the right fit? Send us your CV and we'll match you with upcoming opportunities.</p>
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 font-bold px-8 py-4 rounded-full transition-all duration-300 hover:-translate-y-0.5 text-white text-sm"
            style={{ background: 'linear-gradient(135deg, #f97316, #7c3aed)', boxShadow: '0 8px 24px rgba(249,115,22,0.3)' }}
          >
            Submit Your CV
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
