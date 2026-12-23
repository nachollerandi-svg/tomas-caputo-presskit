/* CONTENIDO EDITABLE: fechas, música, sets, fotos e Instagram */
const L=(es,en)=>`<span lang="es">${es}</span><span lang="en">${en}</span>`;
const DATA={
 booth:['Kolombo','Jay de Lys','Toman','Di Chiara Brothers','Elio Riso','Joey Daniel','Fran Bortolossi','Bob Tosh','Bodeler','Giu Giu Giu','Super'],
 sets:[
  {id:'D9T6NJSkA2w',t:'FVCK Club x The Family',s:L('Junio 2026 · 1 h 44 min','June 2026 · 1 h 44 min'),img:'family'},
  {id:'Pqc_ptCv1ng',t:'This is Techno · Pajas Bravas',s:L('Bahía Blanca · warm up de Jay de Lys · 1 h 25 min','Bahía Blanca · warm-up for Jay de Lys · 1 h 25 min'),img:'sur-publico'},
  {id:'QC9SsEo_zDg',t:'Flat & Groove 001',s:L('Laureano Café · 1 h 21 min','Laureano Café · 1 h 21 min'),img:'sur-azul'}],
 releases:[
  {t:'Omg',l:L('Enero 2026','January 2026'),img:'cover-omg',u:'https://open.spotify.com/track/4YkorBwqu43epgXm27j4FI'},
  {t:'Groovy Patient',l:'La Blue Label · '+L('Noviembre 2026','November 2026'),img:'cover-groovy',u:'https://open.spotify.com/album/1RzM3kzRQm3BCHq0z6rWCY'},
  {t:'Melo',l:'Globo Records · '+L('Junio 2026','June 2026'),img:'cover-melo',u:'https://open.spotify.com/track/4Gm6XuHwoZVsCSUiujdP3Z'},
  {t:'Bass All Around',img:'cover-houselove',tag:L('Próximamente','Coming soon'),l:L('con Nacho Llerandi · House Love Records · Mayo 2027','with Nacho Llerandi · House Love Records · May 2027')}],
 support:[['Luciano','Groovy Patient'],['Jamie Jones','House Gardener'],['The Martinez Brothers','Your Hips Sway'],['Marco Carola',''],['Paco Osuna',''],['Hot Since 82','Technologic (Edit)']],
 /* d en formato AAAA-MM-DD: si todavía no pasó, aparece marcada como próxima */
 dates:[
  {d:'2026-12-24',f:'24.12.2026',e:'Hector Couto',w:'The Family x FVCK · Predio FISA',c:'Bahía Blanca'},
  {f:'13.06.2026',e:'Classmatic',w:'The Family x FVCK',c:'Bahía Blanca'},
  {e:'Kolombo',w:'This is Techno',c:'Bahía Blanca'},
  {e:'Toman',w:'The Family x FVCK',c:'Bahía Blanca'},
  {e:'Levels',w:'Levels Community',c:'Viedma'},
  {e:'La Juanita',w:'',c:'Buenos Aires'}],
 photos:[['sur-auris','l'],['road-bn','p'],['toman','q'],['rojo','q'],['road-color','q'],['sur-publico','h'],['family','h'],['bn-sonrisa','p'],['sur-azul','l']],
 ig:[
  ['fvckclub/p/DgDynH_myPT','ig-couto',L('Con Hector Couto','With Hector Couto')],
  ['tomascaputomusic/reel/DUZYXwxgAg_','ig-viedma','Reel · Feb 2026'],
  ['tomascaputomusic/reel/DMJOVFISX-h','ig-kolombo','Reel · Jul 2025'],
  ['fvckclub/p/DYib7eaEfZN','ig-classmatic',L('Con Classmatic','With Classmatic')],
  ['tomascaputomusic/reel/DZvq_pJAekx','ig-family','Reel · Jun 2026'],
  ['tomascaputomusic/reel/DPPcCpdkTXF','ig-rojo','Reel · Sep 2025']]
};
