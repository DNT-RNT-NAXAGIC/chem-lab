export type Lang='ru'|'hy';
export type Localized={ru:string;hy:string};
export const tr=(ru:string,hy:string):Localized=>({ru,hy});
export type Amounts=Record<string,number>;
export type Mixture={volume:number;species:Amounts;temperature:number;settled:number;agitation:number;events:Record<string,number>;gas:number;heat:number;unknown:boolean};
export type Reaction={id:string;name:Localized;reactants:Amounts;products:Amounts;type:Localized;equation:string;observation:Localized;explanation:Localized;effect:'precipitate'|'gas'|'neutralization'|'dissolution'|'redox'|'heat';colorBefore:string;colorAfter:string;precipitate?:string;precipitateColor?:string;gas?:string;gasAppearance?:string;enthalpy?:number;minTemp?:number;rate:number;source:string};
export type Reagent={id:string;formula:string;name:Localized;concentration:string;concentrationM:number|null;volumeMl:number;species:Amounts;capacity:number;organic:boolean;material:'clear'|'amber'|'plastic'|'dropper';dry?:boolean;hazard:Localized};
export const emptyMixture=():Mixture=>({volume:0,species:{},temperature:22,settled:0,agitation:0,events:{},gas:0,heat:0,unknown:false});
