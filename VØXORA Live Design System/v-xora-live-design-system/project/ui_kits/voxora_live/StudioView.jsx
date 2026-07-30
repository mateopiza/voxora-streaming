const { GlassCard, Eyebrow, Button, Badge, Toggle, IconTile } = window.VXORALiveDesignSystem_d19400;

function StudioView(){
  const [scene, setScene] = React.useState('main');
  const [mirror, setMirror] = React.useState(true);
  const [zoom, setZoom] = React.useState(1.2);
  return (
    <div style={{display:'grid', gridTemplateColumns:'1fr 340px', gap:16, height:'100%'}}>
      <GlassCard tone="60" radius="2xl" padding="lg" shadow="lg" style={{display:'flex', flexDirection:'column', gap:12}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div>
            <Eyebrow>Canvas · sale por RTMP</Eyebrow>
            <div style={{fontSize:18, fontWeight:700, fontFamily:'var(--font-display)'}}>Escena · {scene === 'main' ? 'Principal' : scene === 'chill' ? 'Chill' : 'Party'}</div>
          </div>
          <div style={{display:'flex', gap:6}}>
            <Badge tone="cyan" size="xs">Zoom {zoom.toFixed(1)}×</Badge>
            <Badge tone="violet" size="xs">Espejo {mirror?'ON':'OFF'}</Badge>
            <Badge tone="dark" size="xs">3 overlays</Badge>
          </div>
        </div>
        <div style={{
          flex:1, borderRadius:20, position:'relative', overflow:'hidden',
          background:'linear-gradient(135deg,#0f172a,#1e1b4b)',
          minHeight:320,
        }}>
          <div style={{position:'absolute', inset:0, background:'radial-gradient(circle at 30% 30%, rgba(236,72,153,.35), transparent 45%), radial-gradient(circle at 70% 60%, rgba(34,211,238,.30), transparent 45%)'}}/>
          <div style={{position:'absolute', top:'42%', left:'50%', transform:'translate(-50%,-50%) scale('+zoom+')', width:180, height:180, borderRadius:'50%', background:'radial-gradient(circle at 40% 35%, #FBCFE8, #F472B6)', boxShadow:'0 20px 60px rgba(0,0,0,.5)'}}/>
          {/* Overlay: tip counter */}
          <div style={{position:'absolute', top:16, right:16, background:'rgba(0,0,0,.55)', backdropFilter:'blur(16px)', color:'#fff', padding:'8px 14px', borderRadius:14, border:'1px solid rgba(255,255,255,.15)'}}>
            <div style={{fontSize:9, fontWeight:700, letterSpacing:'.2em', textTransform:'uppercase', color:'#22D3EE'}}>Meta del día</div>
            <div style={{fontSize:18, fontWeight:900, fontFamily:'var(--font-display)'}}>2 480 <small style={{fontSize:10, fontWeight:500}}>/ 5 000 tk</small></div>
          </div>
          {/* Overlay: name plate */}
          <div style={{position:'absolute', left:16, bottom:16, background:'linear-gradient(135deg,#22D3EE,#8B5CF6)', color:'#fff', padding:'8px 14px', borderRadius:14, boxShadow:'0 10px 25px -5px rgba(139,92,246,.5)'}}>
            <div style={{fontSize:9, fontWeight:700, letterSpacing:'.2em', textTransform:'uppercase'}}>Room</div>
            <div style={{fontSize:14, fontWeight:900, letterSpacing:'.05em'}}>LUNA_VELVET</div>
          </div>
          <div style={{position:'absolute', bottom:16, right:16, padding:'6px 10px', borderRadius:12, background:'rgba(255,255,255,.15)', backdropFilter:'blur(16px)', color:'#fff', fontSize:10, fontWeight:700, letterSpacing:'.15em', textTransform:'uppercase'}}>1080p · NVENC</div>
        </div>

        <div style={{display:'flex', gap:10, justifyContent:'space-between', alignItems:'center'}}>
          <div style={{display:'flex', gap:8}}>
            <Toggle checked={mirror} onChange={setMirror} label="Espejo" />
            <Toggle checked={true} onChange={()=>{}} label="Filtros" />
            <Toggle checked={false} onChange={()=>{}} label="Grabar" />
          </div>
          <div style={{display:'flex', gap:6, alignItems:'center'}}>
            <span style={{fontSize:10, fontWeight:700, letterSpacing:'.2em', textTransform:'uppercase', color:'var(--text-muted)'}}>Zoom</span>
            <input type="range" min="1" max="3" step="0.1" value={zoom} onChange={e=>setZoom(+e.target.value)} style={{accentColor:'#22D3EE', width:120}}/>
          </div>
        </div>
      </GlassCard>

      <div style={{display:'grid', gridTemplateRows:'auto auto 1fr', gap:12}}>
        <GlassCard tone="60" radius="xl" padding="md" shadow="sm">
          <Eyebrow>Perfiles de escena</Eyebrow>
          <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:6, marginTop:8}}>
            {['main','chill','party'].map(s => (
              <button key={s} onClick={()=>setScene(s)}
                style={{
                  padding:'12px 6px', borderRadius:12, cursor:'pointer',
                  background: scene===s ? 'var(--gradient-brand)' : 'var(--glass-40)',
                  color: scene===s ? '#fff' : 'var(--ink-black)',
                  border: scene===s ? 'none' : '1px solid var(--glass-hairline-soft)',
                  fontSize:10, fontWeight:900, letterSpacing:'.2em', textTransform:'uppercase',
                }}>{s}</button>
            ))}
          </div>
        </GlassCard>

        <GlassCard tone="60" radius="xl" padding="md" shadow="sm">
          <Eyebrow>Multi-stream · 3 destinos</Eyebrow>
          <div style={{display:'flex', flexDirection:'column', gap:6, marginTop:8}}>
            {[
              ['#F97316','Chaturbate','luna_velvet','On air'],
              ['#8B5CF6','Stripchat','LunaVelvetHD','On air'],
              ['#EF4444','Camsoda','LunaVelvet','Idle'],
            ].map(([c,n,u,st]) => (
              <div key={n} style={{display:'flex', alignItems:'center', gap:10, padding:8, borderRadius:12, background:'var(--glass-40)', border:'var(--border-glass-soft)'}}>
                <IconTile color={c} size={26} radius={7}><span style={{fontSize:11, fontWeight:900}}>{n[0]}</span></IconTile>
                <div style={{flex:1, minWidth:0}}>
                  <div style={{fontSize:11, fontWeight:700, color:'var(--ink-black)'}}>{n}</div>
                  <div style={{fontSize:10, color:'var(--text-muted)'}}>{u}</div>
                </div>
                <span style={{fontSize:9, fontWeight:900, letterSpacing:'.15em', textTransform:'uppercase', color: st==='On air'?'#059669':'#94A3B8'}}>{st}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard tone="60" radius="xl" padding="md" shadow="sm">
          <Eyebrow>Overlays activos</Eyebrow>
          <div style={{display:'flex', flexDirection:'column', gap:6, marginTop:8}}>
            {[
              ['Meta del día · 2 480 tk','texto','#22D3EE'],
              ['Nameplate LUNA_VELVET','texto','#8B5CF6'],
              ['Logo esquina','imagen','#EC4899'],
            ].map(([t,k,c],i) => (
              <div key={i} style={{display:'flex', alignItems:'center', gap:8, padding:'8px 10px', borderRadius:10, background:'var(--glass-50)', border:'var(--border-glass-soft)'}}>
                <span style={{width:8, height:8, borderRadius:'50%', background:c}}/>
                <div style={{flex:1, fontSize:11, color:'var(--ink-black)'}}>{t}</div>
                <span style={{fontSize:9, letterSpacing:'.15em', textTransform:'uppercase', color:'var(--text-quiet)', fontWeight:700}}>{k}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
window.StudioView = StudioView;
