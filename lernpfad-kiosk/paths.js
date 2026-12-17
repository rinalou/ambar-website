// Prototype data: requirements/goals are a discussion draft for the Edu team.
export const paths = [
  {id:'soundbox-start',url:'https://edutools.ch/lernpfad/?id=ambarstart',title:'Soundbox Start',description:'Einführung in die Bedienung der Soundbox und die Grundlagen der digitalen Klangerzeugung.',level:1,lessons:3,goals:['soundbox'],goalLabel:'Soundbox kennenlernen',hardware:['notebook'],hardwareLabel:'Notebook, WLAN, Kopfhörer'},
  {id:'kinetische-klanginstallation',url:'https://edutools.ch/lernpfad/?id=klanginstallation',title:'Kinetische Klanginstallation',description:'Einführung in die Programmierung und Steuerung von Aktoren mit MakeCode und Calliope mini.',level:1,lessons:3,goals:['programming','makecode','sensors','calliope'],goalLabel:'Einführung Programmierung',hardware:['notebook','calliope','codebox','craft'],hardwareLabel:'Notebook, WLAN, Calliope mini, Sensoren, Aktoren, Bastelmaterial'},
  {id:'bandprobe',url:'https://edutools.ch/lernpfad/?id=bandprobe',title:'Bandprobe',description:'Einführung in das gemeinsame Musizieren mit digitalen Instrumenten.',level:2,lessons:10,goals:['soundbox','calliope'],goalLabel:'Soundbox kennenlernen',hardware:['notebook','calliope'],hardwareLabel:'Notebook, WLAN, Calliope mini, Kopfhörer'},
  {id:'abc-notation',title:'ABC-Notation',description:'Erkunde, wie sich musikalische Ideen mit Zeichen und Code festhalten und zum Klingen bringen lassen.',level:2,lessons:10,goals:['soundbox','programming'],goalLabel:'Soundbox kennenlernen',hardware:['notebook'],hardwareLabel:'Notebook, WLAN, Kopfhörer',sample:true},
  {id:'bildvertonung',title:'Bildvertonung',description:'Entwickle eine Klangwelt zu einem Bild und experimentiere mit Geräuschen, Klängen und musikalischen Stimmungen.',level:2,lessons:10,goals:['soundbox'],goalLabel:'Soundbox kennenlernen',hardware:['notebook'],hardwareLabel:'Notebook, WLAN, Kopfhörer',sample:true},
  {id:'calliope-mini-z3',title:'Calliope mini im Z3',description:'Lerne den Calliope mini kennen und erprobe einfache Programme für eigene Klangexperimente.',level:2,lessons:10,goals:['calliope','programming','makecode'],goalLabel:'Calliope Mini kennenlernen',hardware:['notebook','calliope'],hardwareLabel:'Notebook, WLAN, Calliope mini, USB-Kabel',sample:true}
];

export function filterPaths(items, {hardware,goals,level='all',maxLessons=Infinity}) {
  return items.filter(path => path.hardware.every(item => hardware.includes(item)) && (!goals.length || path.goals.some(goal => goals.includes(goal))) && (level === 'all' || path.level === Number(level)) && path.lessons <= maxLessons);
}
