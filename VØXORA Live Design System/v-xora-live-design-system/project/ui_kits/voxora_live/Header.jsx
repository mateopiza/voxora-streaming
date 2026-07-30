const { Logo, Badge, StatTile, SegmentedTabs, Button } = window.VXORALiveDesignSystem_d19400;

function Header({ lang, setLang, balance }){
  return (
    <header style={{
      display:'grid', gridTemplateColumns:'auto 1fr auto', alignItems:'center', gap:20,
      padding:'10px 16px',
      background:'var(--glass-70)',
      backdropFilter:'blur(32px)', WebkitBackdropFilter:'blur(32px)',
      border:'var(--border-glass)',
      borderRadius:'var(--radius-3xl)',
      boxShadow:'var(--shadow-glass-sm)',
    }}>
      <div style={{display:'flex', alignItems:'center', gap:14}}>
        <Logo size="sm" />
        <Badge tone="cyan" size="xs">Vocal Glass</Badge>
      </div>

      <div style={{display:'flex', justifyContent:'center', gap:10}}>
        <div style={{minWidth:150}}><StatTile tone="cyan" value={balance.credits} label="Créditos VOX" icon={<span>◐</span>} /></div>
        <div style={{minWidth:150}}><StatTile tone="violet" value={balance.hours} unit="h" label="Horas Live" icon={<span>◑</span>} /></div>
        <div style={{minWidth:120}}><StatTile tone="pink" value={balance.viewers} label="En sala" icon={<span>♥</span>} /></div>
      </div>

      <div style={{display:'flex', alignItems:'center', gap:10}}>
        <SegmentedTabs size="sm" value={lang} onChange={setLang}
          items={[{value:'es',label:'ES'},{value:'en',label:'EN'},{value:'ru',label:'RU'}]} />
        <Button variant="brand" size="sm" trailingIcon="→">EN VIVO</Button>
      </div>
    </header>
  );
}
window.Header = Header;
