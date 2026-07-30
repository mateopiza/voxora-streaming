const { GlassCard, Eyebrow, Badge, Button, IconTile, Toggle } = window.VXORALiveDesignSystem_d19400;

const ADVICE = [
  { color:'#22D3EE', title:'Sube el bitrate a 4500 Kbps', body:'La bitrate actual está saturada; los últimos 3 min mostraron 6% de frame drop.', tag:'Video' },
  { color:'#EC4899', title:'Responde a whale_42', body:'Ha dado 3 tips en 8 minutos y aún no le respondes por nombre. Puntuación VIP.', tag:'Chat' },
  { color:'#8B5CF6', title:'Cambia a Eleven v3 para mensajes cortos', body:'Flash está introduciendo un delay perceptible en frases de <4 palabras.', tag:'Voz' },
];

const LOG = [
  { t:'19:04', kind:'copilot', text:'Título de sala cambiado: "Live translation night · EN/JP" ' },
  { t:'19:02', kind:'copilot', text:'Mensaje enviado al chat: "Thanks for the tips!"' },
  { t:'18:57', kind:'advisor', text:'Sugerencia aplicada: reducir ganancia del ruido de relleno -3dB' },
  { t:'18:52', kind:'copilot', text:'Login manual detectado · chaturbate.com' },
];

function AgentView(){
  const [copilot, setCopilot] = React.useState(true);
  return (
    <div style={{display:'grid', gridTemplateColumns:'1.3fr 1fr', gap:16, height:'100%'}}>
      <div style={{display:'grid', gridTemplateRows:'auto 1fr', gap:16, minHeight:0}}>
        {/* Copilot header */}
        <GlassCard tone="60" radius="2xl" padding="lg" shadow="lg">
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:12}}>
            <div>
              <Eyebrow tone="pink">VOXORA Agent</Eyebrow>
              <div style={{fontSize:20, fontWeight:700, fontFamily:'var(--font-display)', marginTop:4}}>Copilot · Chaturbate</div>
              <div style={{fontSize:12, color:'var(--text-muted)', marginTop:4, maxWidth:520}}>Un agente que cambia escenas, bitrate, idioma, voz y destinos con instrucciones naturales — con auditoría de cada acción.</div>
            </div>
            <div style={{display:'flex', flexDirection:'column', alignItems:'flex-end', gap:8}}>
              <Toggle checked={copilot} onChange={setCopilot} label="Copilot activo" />
              <Badge tone={copilot?'success':'neutral'} size="xs">{copilot?'Login manual OK':'Standby'}</Badge>
            </div>
          </div>
        </GlassCard>

        {/* Advice */}
        <GlassCard tone="50" radius="2xl" padding="lg" shadow="md" style={{overflow:'hidden', display:'flex', flexDirection:'column'}}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <Eyebrow>Advisor · sugerencias en vivo</Eyebrow>
            <Badge tone="cyan" size="xs">3 nuevas</Badge>
          </div>
          <div style={{display:'flex', flexDirection:'column', gap:10, marginTop:12, overflow:'auto'}}>
            {ADVICE.map((a,i)=>(
              <div key={i} style={{
                display:'flex', gap:12, padding:'12px 14px', borderRadius:16,
                background:'var(--glass-60)', border:'var(--border-glass-soft)',
              }}>
                <IconTile color={a.color} size={36} radius={12}><span style={{fontSize:14, fontWeight:900}}>✦</span></IconTile>
                <div style={{flex:1}}>
                  <div style={{display:'flex', justifyContent:'space-between', gap:8}}>
                    <div style={{fontSize:13, fontWeight:700, color:'var(--ink-black)', fontFamily:'var(--font-display)'}}>{a.title}</div>
                    <Badge tone="neutral" size="xs">{a.tag}</Badge>
                  </div>
                  <div style={{fontSize:11, color:'var(--text-muted)', marginTop:4}}>{a.body}</div>
                  <div style={{display:'flex', gap:6, marginTop:8}}>
                    <Button variant="brand" size="xs">APLICAR</Button>
                    <Button variant="glass" size="xs">DESCARTAR</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Right column: action log */}
      <div style={{display:'grid', gridTemplateRows:'auto 1fr', gap:16, minHeight:0}}>
        <GlassCard tone="60" radius="2xl" padding="lg" shadow="md">
          <Eyebrow>Cascada de visión</Eyebrow>
          <div style={{display:'flex', gap:8, marginTop:10}}>
            {['Gemini 2.0','GPT-4o','Claude'].map((n,i) => (
              <div key={n} style={{flex:1, background: i===0?'rgba(34,211,238,.10)': i===1?'rgba(139,92,246,.10)':'rgba(236,72,153,.10)', border:'var(--border-glass-soft)', borderRadius:14, padding:'10px 12px'}}>
                <div style={{fontSize:9, fontWeight:900, letterSpacing:'.2em', textTransform:'uppercase', color: i===0?'#088395':i===1?'#7C3AED':'#BE185D'}}>Nivel {i+1}</div>
                <div style={{fontSize:12, fontWeight:700, color:'var(--ink-black)', marginTop:4}}>{n}</div>
                <div style={{fontSize:10, color:'var(--text-muted)', marginTop:2}}>{i===0?'92% aciertos':i===1?'7% caídas':'último recurso'}</div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard tone="50" radius="2xl" padding="md" shadow="md" style={{overflow:'hidden', display:'flex', flexDirection:'column'}}>
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <Eyebrow>Auditoría · últimas acciones</Eyebrow>
            <Badge tone="dark" size="xs">200 max</Badge>
          </div>
          <div style={{display:'flex', flexDirection:'column', gap:6, marginTop:10, overflow:'auto'}}>
            {LOG.map((l,i)=>(
              <div key={i} style={{display:'flex', gap:10, alignItems:'flex-start', padding:'8px 10px', borderRadius:12, background:'var(--glass-60)', border:'var(--border-glass-soft)'}}>
                <span style={{fontFamily:'var(--font-mono)', fontSize:10, color:'var(--text-quiet)', fontWeight:700}}>{l.t}</span>
                <Badge tone={l.kind==='copilot'?'violet':'cyan'} size="xs">{l.kind}</Badge>
                <span style={{flex:1, fontSize:11, color:'var(--ink-slate-600)'}}>{l.text}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
window.AgentView = AgentView;
