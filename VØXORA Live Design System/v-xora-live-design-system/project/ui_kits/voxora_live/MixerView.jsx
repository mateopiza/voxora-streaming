const { GlassCard, Eyebrow, Badge, Fader, Toggle, IconTile, Button } = window.VXORALiveDesignSystem_d19400;

function MixerView(){
  const [levels, setLevels] = React.useState({ mic:72, music:38, voice:88, fill:20 });
  const [ducking, setDucking] = React.useState(true);
  const [fill, setFill] = React.useState('room');
  return (
    <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16, height:'100%'}}>
      <GlassCard tone="60" radius="2xl" padding="lg" shadow="lg" style={{display:'flex', flexDirection:'column', gap:12}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div>
            <Eyebrow>Audio Mixer · 4 canales</Eyebrow>
            <div style={{fontSize:18, fontWeight:700, fontFamily:'var(--font-display)'}}>Mezcla en vivo</div>
          </div>
          <div style={{display:'flex', gap:6}}>
            <Badge tone="cyan" size="xs">-14 LUFS</Badge>
            <Badge tone="violet" size="xs">48 kHz · 24-bit</Badge>
          </div>
        </div>
        <div style={{display:'flex', gap:16, justifyContent:'center', flex:1, alignItems:'center', padding:12, background:'var(--glass-40)', borderRadius:20}}>
          {[
            ['mic','Mic','#22D3EE'],['music','Music','#8B5CF6'],['voice','Voice','#EC4899'],['fill','Fill','#F59E0B'],
          ].map(([k,l,c]) => (
            <div key={k} style={{display:'flex', flexDirection:'column', alignItems:'center', gap:6, padding:'10px 6px', background:'var(--glass-60)', borderRadius:16, border:'var(--border-glass-soft)', minWidth:70}}>
              <IconTile color={c} size={28}><span style={{fontSize:12, fontWeight:900}}>{l[0]}</span></IconTile>
              <Fader value={levels[k]} onChange={v=>setLevels({...levels,[k]:v})} label={l} color={c}/>
              <span style={{fontSize:9, fontWeight:700, letterSpacing:'.15em', textTransform:'uppercase', color:'var(--text-quiet)'}}>{levels[k]<5?'muted':'live'}</span>
            </div>
          ))}
        </div>
        <div style={{display:'flex', gap:10, justifyContent:'space-between', alignItems:'center'}}>
          <Toggle checked={ducking} onChange={setDucking} label="Ducking automático" />
          <Button variant="glass" size="sm">RESET</Button>
        </div>
      </GlassCard>

      <div style={{display:'grid', gridTemplateRows:'auto 1fr auto', gap:12, minHeight:0}}>
        <GlassCard tone="60" radius="xl" padding="md" shadow="sm">
          <Eyebrow>Relleno de pausas</Eyebrow>
          <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:6, marginTop:8}}>
            {[['white','Ruido blanco'],['pink','Ruido rosa'],['room','Ambiente 6s']].map(([k,n]) => (
              <button key={k} onClick={()=>setFill(k)} style={{
                padding:'12px 6px', borderRadius:12, cursor:'pointer',
                background: fill===k?'var(--gradient-brand)':'var(--glass-40)',
                color: fill===k?'#fff':'var(--ink-black)',
                border: fill===k?'none':'1px solid var(--glass-hairline-soft)',
                fontSize:10, fontWeight:900, letterSpacing:'.15em', textTransform:'uppercase',
              }}>{n}</button>
            ))}
          </div>
        </GlassCard>

        <GlassCard tone="60" radius="xl" padding="md" shadow="sm" style={{display:'flex', flexDirection:'column', minHeight:0}}>
          <Eyebrow>Waveform · últimos 20s</Eyebrow>
          <div style={{flex:1, marginTop:8, borderRadius:14, background:'linear-gradient(180deg, rgba(34,211,238,.08), rgba(139,92,246,.06))', border:'var(--border-glass-soft)', padding:12, position:'relative', overflow:'hidden', minHeight:120}}>
            <svg viewBox="0 0 400 100" preserveAspectRatio="none" style={{width:'100%', height:'100%'}}>
              {Array.from({length:60}).map((_,i) => {
                const h = 20 + Math.abs(Math.sin(i*0.5)*30) + Math.abs(Math.sin(i*0.13)*25);
                return <rect key={i} x={i*6+2} y={50-h/2} width="3" height={h} rx="1" fill={i<30?'#22D3EE':'#8B5CF6'} opacity={0.7}/>;
              })}
            </svg>
          </div>
        </GlassCard>

        <GlassCard tone="60" radius="xl" padding="md" shadow="sm">
          <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <Eyebrow>Enrutamiento</Eyebrow>
            <Badge tone="success" size="xs">VB-Cable OK</Badge>
          </div>
          <div style={{display:'flex', flexDirection:'column', gap:6, marginTop:8, fontSize:11, color:'var(--ink-slate-600)'}}>
            <div style={{display:'flex', justifyContent:'space-between'}}><span>Salida principal</span><b>CABLE-A Input (VB-Audio)</b></div>
            <div style={{display:'flex', justifyContent:'space-between'}}><span>Monitor</span><b>MacBook Pro Speakers</b></div>
            <div style={{display:'flex', justifyContent:'space-between'}}><span>OBS ↔ Voice bus</span><b>Ruteado</b></div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
window.MixerView = MixerView;
