import { useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const exploreData = [
  {
    id: 1,
    slug: 'tech',
    title: 'Tech',
    description: 'GenAI, startup builds, and creator tools that are changing the way Telugu communities learn.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
    items: ['AI for creators', 'Developer tools', 'Product design tips'],
  },
  {
    id: 2,
    slug: 'tollywood',
    title: 'Tollywood',
    description: 'Behind-the-scenes stories, star style drops, and cinematic edits with strong local appeal.',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=80',
    items: ['Movie edits', 'Fan reactions', 'Style highlights'],
  },
  {
    id: 3,
    slug: 'food',
    title: 'Food',
    description: 'Street food discoveries, home recipes, and flavor trends from across Telangana and Andhra.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    items: ['Fusion recipes', 'Food reels', 'Cafe finds'],
  },
  {
    id: 4,
    slug: 'society',
    title: 'Society',
    description: 'Local journeys, community conversations, and cultural moments everyone can relate to.',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80',
    items: ['Neighborhood updates', 'Social stories', 'Local events'],
  },
];

const Explore = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'tech';

  const selectedCard = useMemo(() => exploreData.find((item) => item.slug === activeCategory) || exploreData[0], [activeCategory]);

  const handleSelect = (slug) => {
    navigate(`/explore?category=${slug}`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 lg:px-6">
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-violet-600">Explore</p>
        <h1 className="text-3xl font-bold text-slate-900">Discover content by interest</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-4 md:grid-cols-2">
          {exploreData.map((item) => (
            <button
              key={item.id}
              onClick={() => handleSelect(item.slug)}
              className={`overflow-hidden rounded-3xl border text-left shadow-sm transition hover:-translate-y-1 ${activeCategory === item.slug ? 'border-violet-500 ring-2 ring-violet-200' : 'border-slate-200 bg-white'}`}
            >
              <img src={item.image} alt={item.title} className="h-36 w-full object-cover" />
              <div className="p-4">
                <p className="text-lg font-semibold text-slate-900">{item.title}</p>
                <p className="mt-2 text-sm text-slate-600">{item.description}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-violet-900 to-cyan-700 p-6 text-white shadow-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-200">Now exploring</p>
          <h2 className="mt-2 text-2xl font-semibold">{selectedCard.title}</h2>
          <p className="mt-3 text-sm text-white/80">{selectedCard.description}</p>
          <div className="mt-5 space-y-2">
            {selectedCard.items.map((entry) => (
              <div key={entry} className="rounded-2xl bg-white/15 px-3 py-2 text-sm backdrop-blur">{entry}</div>
            ))}
          </div>
          <button onClick={() => navigate('/community')} className="mt-6 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900">
            Open related community
          </button>
        </div>
      </div>
    </div>
  );
};

export default Explore;