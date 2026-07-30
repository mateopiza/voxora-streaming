const { GlassCard, Eyebrow, Badge, ChatMessage, PrivateBubble, Input, Button, IconTile } = window.VXORALiveDesignSystem_d19400;

const FEED = [
  { platform:'chaturbate', username:'mike_88',      message:'beautiful, where are you from?',   translated:'qué hermosa, ¿de dónde eres?' },
  { platform:'stripchat',  username:'tokyo_fan',    message:'konnichiwa!',                      translated:'¡hola!' },
  { platform:'chaturbate', username:'whale_42',     message:'you\'re the best',                translated:'eres la mejor', kind:'tip', tipAmount:200 },
  { platform:'camsoda',    username:'roma_star',    message:'ciao bella!',                     translated:'¡hola bella!' },
  { platform:'stripchat',  username:'paris_lover',  message:'ton sourire est magnifique',       translated:'tu sonrisa es hermosa' },
  { platform:'chaturbate', username:'silver_shark', message:'take a chance, i tipped 500',      translated:'aprovéchalo, di un tip de 500', kind:'tip', tipAmount:500 },
  { platform:'system',     username:'@copilot',     message:'Sugerencia: agradece a mike_88 en inglés — parece nuevo en la sala.' },
];

const VIEWERS = [
  { user:'whale_42',     tips:12800, msg:41,  flag:'VIP',    color:'#F59E0B' },
  { user:'silver_shark', tips:6400,  msg:22,  flag:'VIP',    color:'#8B5CF6' },
  { user:'tokyo_fan',    tips:3100,  msg:18,  flag:'',       color:'#22D3EE' },
  { user:'mike_88',      tips:900,   msg:12,  flag:'nuevo', color:'#10B981' },
  { user:'roma_star',    tips:600,   msg:8,   flag:'',       color:'#EC4899' },
  { user:'paris_lover',  tips:400,   msg:5,   flag:'',       color:'#3B82F6' },
];

function ConnectView(){
  return (
    <div style={{display:'grid', gridTemplateColumns:'1fr 360px 300px', gap:16, height:'100%'}}>
      {/* Feed */}
      <GlassCard tone="60" radius="2xl" padding="lg" shadow="lg" style={{display:'flex', flexDirection:'column', gap:10, minHeight:0}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div>
            <Eyebrow>OmniChatFeed · público</Eyebrow>
            <div style={{fontSize:16, fontWeight:700, fontFamily:'var(--font-display)'}}>3 plataformas · sin iframes</div>
          </div>
          <div style={{display:'flex', gap:6}}>
            <Badge tone="cyan" size="xs">CB · 128</Badge>
            <Badge tone="violet" size="xs">SC · 47</Badge>
            <Badge tone="danger" size="xs">CS · 12</Badge>
          </div>
        </div>
        <div style={{flex:1, overflow:'auto', display:'flex', flexDirection:'column', gap:6, paddingRight:4}}>
          {FEED.map((m,i) => <ChatMessage key={i} {...m} />)}
        </div>
        <div style={{display:'flex', gap:8}}>
          <div style={{flex:1}}><Input placeholder="@copilot escribe una respuesta corta y coqueta…" /></div>
          <Button variant="brand" size="sm">ENVIAR</Button>
        </div>
      </GlassCard>

      {/* Private bubbles */}
      <div style={{display:'flex', flexDirection:'column', gap:12}}>
        <Eyebrow style={{padding:'0 4px'}}>Privados · alta prioridad</Eyebrow>
        <PrivateBubble username="whale_42"     tipAmount={500} message="Show me your smile princess!" translated="¡Muéstrame tu sonrisa, princesa!" avatarColor="#F59E0B" />
        <PrivateBubble username="silver_shark" tipAmount={200} message="What's your favorite drink?"   translated="¿Cuál es tu bebida favorita?"   avatarColor="#8B5CF6" />
        <PrivateBubble username="tokyo_fan"                     message="You look amazing tonight."       translated="Te ves increíble esta noche." avatarColor="#22D3EE" />
      </div>

      {/* CRM leaderboard */}
      <GlassCard tone="60" radius="2xl" padding="md" shadow="md" style={{display:'flex', flexDirection:'column', minHeight:0}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <Eyebrow>CRM · top viewers</Eyebrow>
          <Badge tone="dark" size="xs">7d</Badge>
        </div>
        <div style={{flex:1, overflow:'auto', display:'flex', flexDirection:'column', gap:6, marginTop:8}}>
          {VIEWERS.map(v => (
            <div key={v.user} style={{display:'flex', alignItems:'center', gap:8, padding:8, borderRadius:12, background:'var(--glass-40)', border:'var(--border-glass-soft)'}}>
              <IconTile color={v.color} size={30} radius={999}><span style={{fontSize:10, fontWeight:900}}>{v.user.slice(0,2).toUpperCase()}</span></IconTile>
              <div style={{flex:1, minWidth:0}}>
                <div style={{display:'flex', gap:6, alignItems:'center'}}>
                  <span style={{fontSize:11, fontWeight:700, color:'var(--ink-black)'}}>{v.user}</span>
                  {v.flag ? <Badge tone={v.flag==='VIP'?'amber':'success'} size="xs">{v.flag}</Badge> : null}
                </div>
                <div style={{fontSize:10, color:'var(--text-muted)'}}>{v.msg} msg · último visto hace 3 min</div>
              </div>
              <span style={{fontSize:11, fontWeight:900, color:'#B45309', fontFamily:'var(--font-display)'}}>{v.tips.toLocaleString('es-CO')}<small style={{fontWeight:500, marginLeft:2}}>tk</small></span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
window.ConnectView = ConnectView;
