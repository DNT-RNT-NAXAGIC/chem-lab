import {tr,type Localized} from '../chemistry/types';
export type Kind='bottle'|'beaker'|'flask'|'round'|'cylinder'|'volumetric'|'tube'|'pipette'|'dropper'|'rod'|'funnel'|'watch'|'dish';
export type Equipment={id:string;kind:Kind;name:Localized;capacity:number;profile:[number,number][];graduation:number};
// radius, height in scene units, from interior base upwards
export const EQUIPMENT:Equipment[]=[
 {id:'beaker100',kind:'beaker',name:tr('Стакан 100 mL','Բաժակ 100 mL'),capacity:100,profile:[[.42,0],[.48,.06],[.48,1.1],[.51,1.14]],graduation:20},
 {id:'beaker250',kind:'beaker',name:tr('Стакан 250 mL','Բաժակ 250 mL'),capacity:250,profile:[[.59,0],[.64,.06],[.64,1.43],[.68,1.48]],graduation:50},
 {id:'flask250',kind:'flask',name:tr('Колба Эрленмейера','Էրլենմեյերի կոլբա'),capacity:250,profile:[[.58,0],[.69,.1],[.27,1.24],[.23,1.42],[.23,1.92],[.27,1.96]],graduation:50},
 {id:'round250',kind:'round',name:tr('Круглодонная колба','Կլորահատակ կոլբա'),capacity:250,profile:[[.05,0],[.44,.16],[.67,.48],[.7,.75],[.59,1.07],[.23,1.35],[.22,1.91],[.25,1.96]],graduation:0},
 {id:'cylinder50',kind:'cylinder',name:tr('Мерный цилиндр 50 mL','Չափագլան 50 mL'),capacity:50,profile:[[.22,0],[.25,.06],[.25,2.15],[.29,2.2]],graduation:5},
 {id:'cylinder100',kind:'cylinder',name:tr('Мерный цилиндр 100 mL','Չափագլան 100 mL'),capacity:100,profile:[[.29,0],[.32,.05],[.32,2.25],[.36,2.3]],graduation:10},
 {id:'volumetric100',kind:'volumetric',name:tr('Мерная колба 100 mL','Չափիչ կոլբա 100 mL'),capacity:100,profile:[[.37,0],[.54,.15],[.52,.65],[.18,1.1],[.13,1.3],[.13,2.15],[.17,2.2]],graduation:100},
 {id:'tube1',kind:'tube',name:tr('Пробирка 20 mL','Փորձանոթ 20 mL'),capacity:20,profile:[[.03,0],[.17,.1],[.22,.25],[.22,1.7],[.25,1.75]],graduation:5},
 {id:'tube2',kind:'tube',name:tr('Пробирка 20 mL','Փորձանոթ 20 mL'),capacity:20,profile:[[.03,0],[.17,.1],[.22,.25],[.22,1.7],[.25,1.75]],graduation:5},
 {id:'pipette',kind:'pipette',name:tr('Пипетка 5 mL','Պիպետ 5 mL'),capacity:5,profile:[[.025,0],[.08,.17],[.09,1.7],[.08,1.8]],graduation:1},
 {id:'dropper',kind:'dropper',name:tr('Капельница 1 mL','Կաթոցիկ 1 mL'),capacity:1,profile:[[.02,0],[.065,.18],[.075,.9],[.07,1.05]],graduation:0},
 {id:'rod',kind:'rod',name:tr('Стеклянная палочка','Ապակե ձողիկ'),capacity:0,profile:[[.035,0],[.035,1.8]],graduation:0},
 {id:'funnel',kind:'funnel',name:tr('Воронка','Ձագար'),capacity:0,profile:[[.05,0],[.055,.65],[.48,1.14]],graduation:0},
 {id:'watch',kind:'watch',name:tr('Часовое стекло','Ժամապակի'),capacity:8,profile:[[.03,0],[.29,.045],[.6,.15]],graduation:0},
 {id:'dish',kind:'dish',name:tr('Фарфоровая чашка','Հախճապակե թաս'),capacity:50,profile:[[.24,0],[.42,.12],[.55,.35],[.58,.55]],graduation:0},
];
export function bottleProfile(capacity:number):[number,number][]{const s=capacity>=200?1.2:capacity<=50?.72:1;return [[.38*s,0],[.42*s,.06*s],[.42*s,1.15*s],[.21*s,1.38*s],[.19*s,1.68*s],[.23*s,1.71*s]];}
