const { SegmentedTabs } = window.VXORALiveDesignSystem_d19400;
function TabBar({ tab, setTab }){
  return (
    <div style={{display:'flex', justifyContent:'center', margin:'14px 0'}}>
      <SegmentedTabs size="lg" tone="dark" value={tab} onChange={setTab}
        items={[
          { value:'voice',   label:'Voice',   icon:<span>◐</span> },
          { value:'studio',  label:'Studio',  icon:<span>◆</span> },
          { value:'connect', label:'Connect', icon:<span>✉</span> },
          { value:'agent',   label:'Agent',   icon:<span>✦</span> },
          { value:'mixer',   label:'Mixer',   icon:<span>≡</span> },
        ]} />
    </div>
  );
}
window.TabBar = TabBar;
