import { useState } from 'react';
import { Search, Droplet, Sparkle, ArrowRight } from 'lucide-react';
import { CATEGORIES, concerns } from '../data/concerns';
import { ingredients } from '../data/ingredients';
import { articles, tips } from '../data/content';
import { has } from '../lib/util';
import { useStore } from '../lib/store';
import { ConcernCard } from '../components/ui';
const POPULAR = ['pimples', 'blackheads', 'dry-flaky-skin', 'dark-spots', 'redness', 'excess-oiliness'];
export default function Home() {
  const { recentC, journal } = useStore(); const [q, setQ] = useState(''); const [cat, setCat] = useState('All');
  const res = q.trim() ? [
    ...concerns.filter(c => has(c.name + ' ' + c.description, q)).map(c => ({ href: `#/concerns/${c.id}`, label: c.name, sub: c.category })),
    ...ingredients.filter(i => has(i.name, q)).map(i => ({ href: `#/ingredients/${i.id}`, label: i.name, sub: 'Ingredient' }))] : [];
  const list = concerns.filter(c => (cat === 'All' ? POPULAR.includes(c.id) : c.category === cat));
  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <section className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-end">
        <div>
          <Sparkle size={46} strokeWidth={1.3} className="mb-5" />
          <h1 className="font-serif text-7xl font-medium leading-[.9] md:text-9xl">Know</h1>
          <h2 className="mt-2 font-serif text-5xl font-medium leading-[.95] md:text-7xl">your skin</h2>
          <p className="mt-6 max-w-sm text-ink/65">Where education brings out your natural glow. Plain-language guides to common skin concerns and ingredients.</p>
          <div className="relative mt-6 max-w-md"><Search className="absolute left-4 top-3 text-ink/40" size={18} />
            <input className="input pl-11" placeholder="Search a concern or ingredient" aria-label="Search" value={q} onChange={e => setQ(e.target.value)} />
            {q.trim() && <ul className="absolute z-10 mt-1 max-h-64 w-full overflow-auto border border-line bg-surface text-ink">
              {res.length ? res.map(r => <li key={r.href}><a href={r.href} className="flex justify-between px-4 py-2.5 text-sm hover:bg-beige"><span>{r.label}</span><span className="text-ink/50">{r.sub}</span></a></li>)
                : <li className="px-4 py-3 text-sm text-ink/60">No matches. Try “pimples” or “niacinamide”.</li>}</ul>}</div>
          <div className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row"><a href="#/concerns" className="btn flex-1">Get Started</a><a href="#/quiz" className="btn-ghost justify-center py-3">Take the questionnaire</a></div>
        </div>
        <div className="space-y-6">
          <div className="olive flex items-center justify-between px-6 py-5">
            <p className="flex items-center gap-3 font-serif text-2xl"><Droplet size={18} />Skin Journal</p>
            <div className="flex items-center gap-4"><span className="font-serif text-4xl">{journal.length}</span>
              <span className="flex h-12 w-12 items-center justify-center border-2 border-white/80 text-[11px]!">{journal.length ? 'Active' : 'Start'}</span></div>
          </div>
          <div className="glass p-6"><p className="font-serif text-2xl">Today’s tip</p><p className="mt-2 text-sm text-ink/75">{tips[new Date().getDate() % tips.length]}</p></div>
        </div>
      </section>
      <h2 className="h2 mt-16">For Your Skin</h2>
      <div className="mt-4 mb-6 flex flex-wrap gap-2">{['All', ...CATEGORIES].map(c => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`btn-ghost ${cat === c ? 'bg-coral! border-coral! text-ivory!' : ''}`}>{c}</button>)}</div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{list.map(c => <ConcernCard key={c.id} c={c} />)}</div>
      {recentC.length > 0 && <><h2 className="h2 mt-14 mb-4">Recently explored</h2>
        <div className="flex flex-wrap gap-2">{recentC.slice(0, 6).map(id => <a key={id} href={`#/concerns/${id}`} className="btn-ghost">{concerns.find(c => c.id === id)?.name}</a>)}</div></>}
      <h2 className="h2 mt-14 mb-2">Quick Guides</h2>
      <div className="divide-y divide-line border-y border-line">{articles.map((a, i) => (
        <a key={a.id} href={`#/article/${a.id}`} className="flex items-center gap-4 py-4 hover:bg-white/25">
          <span className="olive flex h-14 w-14 shrink-0 items-center justify-center font-serif text-2xl shadow-none">{i + 1}</span>
          <span className="flex-1"><span className="block font-serif text-xl font-semibold">{a.title}</span><span className="text-sm text-ink/60">{a.summary}</span></span>
          <ArrowRight size={18} /></a>))}</div>
    </div>);
}
