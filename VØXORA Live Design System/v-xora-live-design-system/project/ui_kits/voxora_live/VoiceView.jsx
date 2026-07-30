const { GlassCard, Eyebrow, Button, Badge, Toggle } = window.VXORALiveDesignSystem_d19400;

const LANGS = [
  { c:'EN', n:'English',   hex:'#22D3EE' },
  { c:'IT', n:'Italiano',  hex:'#8B5CF6' },
  { c:'FR', n:'Français',  hex:'#EC4899' },
  { c:'JA', n:'日本語',     hex:'#F59E0B' },
  { c:'ZH', n:'中文',       hex:'#10B981' },
  { c:'PT', n:'Português', hex:'#3B82F6' },
];

function VoiceView(){
  const [target, setTarget] = React.useState('EN');
  const [isLive, setLive] = React.useState(true);
  const [autoSync, setAutoSync] = React.useState(true);

  return (
    <div style={{display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:16, height:'100%'}}>
      {/* Camera + hero transcript */}
      <GlassCard tone="60" radius="2xl" padding="lg" shadow="lg" style={{display:'flex', flexDirection:'column', gap:12}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div>
            <Eyebrow>Camera · lip-sync</Eyebrow>
            <div style={{fontSize:18, fontWeight:700, fontFamily:'var(--font-display)'}}>La cámara está sincronizada</div>
          </div>
          <div style={{display:'flex', gap:6, alignItems:'center'}}>
            <span style={{width:8, height:8, borderRadius:'50%', background:isLive?'#10B981':'#94A3B8', boxShadow:isLive?'0 0 0 4px rgba(16,185,129,.15)':'none'}}/>
            <span style={{fontSize:10, fontWeight:900, letterSpacing:'.2em', textTransform:'uppercase', color:isLive?'#059669':'#64748B'}}>{isLive?'On air · 620ms':'Idle'}</span>
          </div>
        </div>

        {/* Fake camera frame */}
        <div style={{
          flex:1, position:'relative', borderRadius:20, overflow:'hidden',
          background:'linear-gradient(135deg,#1a1030,#2d1a4a)',
          minHeight:280,
        }}>
          <div style={{position:'absolute', inset:0, background:'radial-gradient(circle at 30% 40%, rgba(236,72,153,.4), transparent 40%), radial-gradient(circle at 70% 70%, rgba(34,211,238,.35), transparent 45%)'}}/>
          <div style={{position:'absolute', top:'40%', left:'50%', transform:'translate(-50%,-50%)', width:120, height:120, borderRadius:'50%', background:'radial-gradient(circle at 40% 40%, #FBCFE8, #F472B6)', boxShadow:'0 12px 40px rgba(0,0,0,.4)'}}/>
          <div style={{position:'absolute', top:14, left:14, display:'flex', gap:6}}>
            <Badge tone="dark" size="xs">1080p · 30fps</Badge>
            <Badge tone="pink" size="xs">● REC</Badge>
          </div>
          <div style={{position:'absolute', bottom:0, left:0, right:0, padding:16, background:'linear-gradient(180deg, transparent, rgba(0,0,0,.55))'}}>
            <div style={{fontSize:11, letterSpacing:'.2em', textTransform:'uppercase', color:'rgba(255,255,255,.7)', fontWeight:700}}>Original · Español</div>
            <div style={{fontSize:15, color:'#fff', fontWeight:500, marginTop:4}}>Hola mi amor, hoy estoy súper feliz de verte por aquí…</div>
            <div style={{fontSize:11, letterSpacing:'.2em', textTransform:'uppercase', color:'#22D3EE', fontWeight:700, marginTop:10}}>Traducido · {target}</div>
            <div style={{fontSize:15, color:'#fff', fontWeight:500, marginTop:4, fontStyle:'italic'}}>Hi my love, today I'm so happy to see you here…</div>
          </div>
        </div>

        <div style={{display:'flex', gap:10, alignItems:'center', justifyContent:'space-between'}}>
          <div style={{display:'flex', gap:8}}>
            <Toggle checked={autoSync} onChange={setAutoSync} label="Auto lip-sync" />
            <Toggle checked={true} onChange={()=>{}} label="Aislamiento de voz" />
          </div>
          <div style={{display:'flex', gap:6}}>
            <Button variant="glass" size="sm">CLONAR VOZ</Button>
            <Button variant={isLive?'dark':'brand'} size="sm" onClick={()=>setLive(!isLive)}>{isLive?'DETENER':'INICIAR'}</Button>
          </div>
        </div>
      </GlassCard>

      {/* Target language dial + history */}
      <div style={{display:'grid', gridTemplateRows:'auto 1fr', gap:16}}>
        <GlassCard tone="60" radius="2xl" padding="lg" shadow="md">
          <Eyebrow>Idioma destino</Eyebrow>
          <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:8, marginTop:10}}>
            {LANGS.map(l => {
              const active = target === l.c;
              return (
                <button key={l.c} onClick={()=>setTarget(l.c)}
                  style={{
                    display:'flex', flexDirection:'column', alignItems:'center', gap:2,
                    padding:'10px 6px', borderRadius:14, cursor:'pointer',
                    background: active ? `${l.hex}20` : 'var(--glass-40)',
                    border: active ? `1px solid ${l.hex}` : '1px solid var(--glass-hairline-soft)',
                    color:'var(--ink-black)',
                  }}>
                  <span style={{fontSize:16, fontWeight:900, fontFamily:'var(--font-display)', color: active ? l.hex : 'var(--ink-black)'}}>{l.c}</span>
                  <span style={{fontSize:9, fontWeight:700, letterSpacing:'.15em', textTransform:'uppercase', color:'var(--text-muted)'}}>{l.n}</span>
                </button>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard tone="50" radius="2xl" padding="lg" shadow="md" style={{overflow:'hidden', display:'flex', flexDirection:'column'}}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:8}}>
            <Eyebrow>Historial · últimas 4 frases</Eyebrow>
            <Badge tone="violet" size="xs">v3 model</Badge>
          </div>
          <div style={{display:'flex', flexDirection:'column', gap:8, overflow:'auto'}}>
            {[
              ['Hola mi amor…','Hi my love, today I\'m so happy to see you here…','620ms'],
              ['¿Cómo estás cariño?','How are you sweetheart?','580ms'],
              ['Gracias por el tip.','Thanks for the tip.','490ms'],
              ['Ya vengo, un segundo.','Be right back, one second.','510ms'],
            ].map(([es,en,lat],i)=>(
              <div key={i} style={{padding:10, borderRadius:12, background:'var(--glass-60)', border:'var(--border-glass-soft)'}}>
                <div style={{fontSize:12, color:'var(--ink-black)'}}>{es}</div>
                <div style={{fontSize:11, color:'var(--brand-violet)', fontStyle:'italic', marginTop:2}}>→ {en}</div>
                <div style={{fontSize:9, color:'var(--text-quiet)', marginTop:4, letterSpacing:'.15em', fontWeight:700}}>{lat} · ELEVENLABS · v3</div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
window.VoiceView = VoiceView;
