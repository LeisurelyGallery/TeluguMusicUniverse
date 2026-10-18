import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Compass, Disc3, Heart, Library, Pause, Play, Search, SkipBack, SkipForward, Sparkles, Users, Volume2 } from 'lucide-react';
import './styles.css';

type Track = { id: string; title: string; artist: string; era: string; album: string; color: string };
const tracks: Track[] = [
  { id: '1', title: 'Neeli Meghamulalo', artist: 'Ghantasala · P. Susheela', era: 'Golden Era', album: 'Classic Telugu Cinema', color: '#d5a84d' },
  { id: '2', title: 'Aamani Paadave', artist: 'S. P. Balasubrahmanyam', era: 'The 1990s', album: 'Roja', color: '#7e6cff' },
  { id: '3', title: 'Vachinde', artist: 'M. M. Manasi', era: 'The 2010s', album: 'Fidaa', color: '#24d5c0' },
  { id: '4', title: 'Inkem Inkem Inkem Kaavaale', artist: 'Sid Sriram', era: 'The 2010s', album: 'Geetha Govindam', color: '#ff6ca8' },
  { id: '5', title: 'Samajavaragamana', artist: 'Sid Sriram', era: 'The 2020s', album: 'Ala Vaikunthapurramuloo', color: '#37b8ff' },
  { id: '6', title: 'Kadhile Kaalame', artist: 'Karthik', era: 'The 2000s', album: 'Aarya', color: '#895cff' },
];
const eras = ['All eras', 'Golden Era', 'The 1980s', 'The 1990s', 'The 2000s', 'The 2010s', 'The 2020s'];

function Galaxy({ active, onSelect }: { active: Track; onSelect: (track: Track) => void }) {
  const stars = useMemo(() => Array.from({ length: 58 }, (_, i) => ({ x: 8 + ((i * 37) % 84), y: 8 + ((i * 61) % 82), size: 2 + (i % 3) })), []);
  return <div className="galaxy" aria-label="Interactive music galaxy">
    <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
    {stars.map((star, index) => <button key={index} className="star" aria-label="Explore music star" onClick={() => onSelect(tracks[index % tracks.length])} style={{ left: `${star.x}%`, top: `${star.y}%`, width: star.size, height: star.size }} />)}
    <div className="core" style={{ '--core': active.color } as React.CSSProperties}>♫</div>
    <div className="galaxy-label"><span>NOW ORBITING</span><strong>{active.title}</strong><small>{active.artist}</small></div>
  </div>;
}

function App() {
  const [era, setEra] = useState('All eras'); const [query, setQuery] = useState(''); const [active, setActive] = useState(tracks[2]); const [playing, setPlaying] = useState(false); const [saved, setSaved] = useState(false);
  const goToDiscovery = () => document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const chooseEra = (value: string) => { setEra(value); goToDiscovery(); };
  const filtered = tracks.filter(track => (era === 'All eras' || track.era === era) && `${track.title} ${track.artist} ${track.album}`.toLowerCase().includes(query.toLowerCase()));
  const choose = (track: Track) => { setActive(track); setPlaying(true); };
  return <main className="app"><aside className="sidebar"><div className="brand"><b>✦</b><span>Telugu Music<br /><small>UNIVERSE</small></span></div><nav><button className="active" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><Compass />Universe</button><button onClick={goToDiscovery}><Disc3 />Explore</button><button onClick={() => { setQuery(''); goToDiscovery(); }}><Users />Artists</button><button onClick={() => chooseEra('All eras')}><Sparkles />Music eras</button><button onClick={() => { setQuery(''); goToDiscovery(); }}><Library />My library</button></nav><div className="status">● LIVE CONSTELLATION<br /><small>Local discovery mode</small></div></aside><section className="content"><header><div className="mobile-brand">✦ Telugu Music Universe</div><label className="search"><Search size={16} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search songs, artists, albums..." /></label><button className="avatar">TM</button></header><section className="hero"><div className="copy"><span className="eyebrow">A LIVING ARCHIVE OF SOUND</span><h1>Every era.<br /><em>Every emotion.</em><br />One universe.</h1><p>Journey through the songs that shaped Telugu cinema — from golden melodies to tomorrow's anthems.</p><div className="actions"><button className="primary" onClick={() => setPlaying(!playing)}>{playing ? <Pause size={16} /> : <Play size={16} />} {playing ? 'Pause featured' : 'Play featured'}</button><button className="secondary" onClick={goToDiscovery}>Discover eras →</button></div></div><Galaxy active={active} onSelect={choose} /></section><section id="discover" className="discover"><div className="section-heading"><div><span className="eyebrow">NAVIGATE THE ARCHIVE</span><h2>Find your constellation</h2></div><button onClick={() => { setEra('All eras'); setQuery(''); }}>Reset</button></div><div className="eras">{eras.map(item => <button className={era === item ? 'selected' : ''} onClick={() => setEra(item)} key={item}>{item}</button>)}</div><div className="tracks">{filtered.map(track => <article className={active.id === track.id ? 'track selected-track' : 'track'} key={track.id} onClick={() => choose(track)}><div className="cover" style={{ '--cover': track.color } as React.CSSProperties}>✦</div><div><b>{track.title}</b><small>{track.artist}</small><label>{track.era}</label></div><button className="save" aria-label="Save track" onClick={event => { event.stopPropagation(); setSaved(!saved); }}><Heart size={16} fill={saved ? 'currentColor' : 'none'} /></button></article>)}</div></section></section><footer className="player"><div className="now"><div className="mini-cover" style={{ '--cover': active.color } as React.CSSProperties}>✦</div><div><b>{active.title}</b><small>{active.artist}</small></div></div><div className="controls"><button aria-label="Previous track" onClick={() => setActive(tracks[(tracks.findIndex(track => track.id === active.id) + tracks.length - 1) % tracks.length])}><SkipBack size={17} /></button><button className="play-button" onClick={() => setPlaying(!playing)}>{playing ? <Pause size={17} /> : <Play size={17} />}</button><button aria-label="Next track" onClick={() => setActive(tracks[(tracks.findIndex(track => track.id === active.id) + 1) % tracks.length])}><SkipForward size={17} /></button></div><div className="progress"><span>0:00</span><div><i style={{ width: playing ? '28%' : '0%' }} /></div><span>—:—</span></div><div className="volume"><Volume2 size={16} /><div /></div></footer></main>;
}

createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
