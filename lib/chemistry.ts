export type Lang='ru'|'hy';
export type Text={ru:string;hy:string};
export type Reagent={id:string;formula:string;name:Text;organic:boolean;school:boolean;color:string;hazard:Text};
const names=(ru:string,hy:string):Text=>({ru,hy});
const irritant=names('Раздражающее вещество.','Գրգռիչ նյութ։');
const corrosive=names('Едкое вещество. Нужны очки и перчатки.','Քայքայիչ նյութ։ Անհրաժեշտ են ակնոց և ձեռնոցներ։');
const low=names('Не употреблять лабораторные вещества в пищу.','Լաբորատոր նյութերը սննդի համար չեն օգտագործվում։');
const virtual=names('Расширенный набор: опыт только в виртуальной лаборатории.','Ընդլայնված հավաքածու․ փորձը՝ միայն վիրտուալ լաբորատորիայում։');
export const reagents:Reagent[]=[
 ['cuso4','CuSO₄','Сульфат меди(II)','Պղնձի(II) սուլֆատ',false,true,'#35b5ec',irritant],
 ['naoh','NaOH','Гидроксид натрия','Նատրիումի հիդրօքսիդ',false,true,'#c6e6ef',corrosive],
 ['hcl','HCl','Соляная кислота','Աղաթթու',false,true,'#c6e6ef',corrosive],
 ['soda','NaHCO₃','Гидрокарбонат натрия','Նատրիումի հիդրոկարբոնատ',false,true,'#dce9eb',low],
 ['nacl','NaCl','Хлорид натрия','Նատրիումի քլորիդ',false,true,'#dce9eb',low],
 ['fe','Fe','Железо','Երկաթ',false,true,'#909b9e',low],
 ['caoh','Ca(OH)₂','Известковая вода','Կրաջուր',false,true,'#dce9eb',irritant],
 ['co2','CO₂','Углекислый газ','Ածխածնի երկօքսիդ',false,true,'#c6e6ef',irritant],
 ['water','H₂O','Дистиллированная вода','Թորած ջուր',false,true,'#c6e6ef',low],
 ['iodine','I₂ / KI','Раствор йода в KI','Յոդի լուծույթ KI-ում',false,true,'#c98832',irritant],
 ['agno3','AgNO₃','Нитрат серебра','Արծաթի նիտրատ',false,false,'#dce9eb',virtual],
 ['ki','KI','Иодид калия','Կալիումի յոդիդ',false,false,'#dce9eb',virtual],
 ['pb','Pb(NO₃)₂','Нитрат свинца(II)','Կապարի(II) նիտրատ',false,false,'#dce9eb',virtual],
 ['kmno4','KMnO₄','Перманганат калия','Կալիումի պերմանգանատ',false,false,'#b561e2',virtual],
 ['h2so4','H₂SO₄','Серная кислота','Ծծմբական թթու',false,false,'#dce9eb',virtual],
 ['baca','BaCl₂','Хлорид бария','Բարիումի քլորիդ',false,false,'#dce9eb',virtual],
 ['starch','(C₆H₁₀O₅)ₙ','Крахмал','Օսլա',true,true,'#dfebea',low],
 ['acetic','CH₃COOH','Уксусная кислота','Քացախաթթու',true,true,'#dfebea',irritant],
 ['glucose','C₆H₁₂O₆','Глюкоза','Գլյուկոզ',true,true,'#dfebea',low],
 ['ethanol','C₂H₅OH','Этанол','Էթանոլ',true,true,'#c6e6ef',names('Легковоспламеняющееся вещество.','Դյուրավառ նյութ։')],
 ['benedict','Cu²⁺ / citrate','Реактив Бенедикта','Բենեդիկտի ազդանյութ',true,false,'#39a8dd',virtual],
 ['phenolp','C₂₀H₁₄O₄','Фенолфталеин','Ֆենոլֆտալեին',true,false,'#dce9eb',virtual],
 ['acetone','C₃H₆O','Ацетон','Ացետոն',true,false,'#dce9eb',virtual],
 ['glycerol','C₃H₈O₃','Глицерин','Գլիցերին',true,false,'#dce9eb',low],
].map(([id,formula,ru,hy,organic,school,color,hazard])=>({id,formula,name:names(ru as string,hy as string),organic,school,color,hazard})) as Reagent[];
export type Experiment={id:string;name:Text;pair:[string,string];organic:boolean;equation:string;observation:Text;explanation:Text;color:string;effect:'precipitate'|'gas'|'color'|'neutral';minTemp?:number;maxTemp?:number;source:string};
export const experiments:Experiment[]=[
 {id:'blue',name:names('Голубой осадок','Երկնագույն նստվածք'),pair:['cuso4','naoh'],organic:false,equation:'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄',observation:names('Появляется голубой студенистый осадок.','Առաջանում է երկնագույն դոնդողանման նստվածք։'),explanation:names('Ионы Cu²⁺ и OH⁻ образуют малорастворимый гидроксид меди(II). При сильном нагревании он разлагается; эта модель ограничена 20–40 °C.','Cu²⁺ և OH⁻ իոնները առաջացնում են քիչ լուծվող պղնձի(II) հիդրօքսիդ։ Ուժեղ տաքացնելիս այն քայքայվում է․ այս մոդելը սահմանափակված է 20–40 °C-ով։'),color:'#67c9f0',effect:'precipitate',maxTemp:40,source:'https://www2.chem.wisc.edu/deptfiles/genchem/lab/ccaold/sthtm/cuso/cusonaoh.htm'},
 {id:'gas',name:names('Выделение газа','Գազի անջատում'),pair:['soda','hcl'],organic:false,equation:'NaHCO₃ + HCl → NaCl + H₂O + CO₂↑',observation:names('Образуются пузырьки углекислого газа.','Առաջանում են ածխածնի երկօքսիդի պղպջակներ։'),explanation:names('Кислота реагирует с гидрокарбонатом. Образующаяся угольная кислота распадается на воду и CO₂.','Թթուն փոխազդում է հիդրոկարբոնատի հետ։ Առաջացող ածխաթթուն քայքայվում է ջրի և CO₂-ի։'),color:'#b3e4e7',effect:'gas',source:'https://chemed.chem.purdue.edu/demos/demosheets/11.3.html'},
 {id:'starch',name:names('Проба на крахмал','Օսլայի հայտնաբերում'),pair:['starch','iodine'],organic:true,equation:'крахмал / օսլա + I₂ / I₃⁻ ⇌ комплекс / կոմպլեքս',observation:names('Раствор приобретает тёмную сине-фиолетовую окраску.','Լուծույթը ստանում է մուգ կապտամանուշակագույն գույն։'),explanation:names('Йод и полииодидные частицы образуют окрашенный комплекс с амилозой. Здесь показана схема комплексообразования, а не стехиометрическое уравнение.','Յոդը և պոլիյոդիդային մասնիկները ամիլոզի հետ առաջացնում են գունավոր կոմպլեքս։ Այստեղ բերված է կոմպլեքսագոյացման սխեմա, ոչ թե ստեքիոմետրիկ հավասարում։'),color:'#31205e',effect:'color',maxTemp:40,source:'https://wisflora.botany.wisc.edu/botany_130/Organic_compounds/index.html'},
 {id:'silver',name:names('Белый осадок','Սպիտակ նստվածք'),pair:['agno3','nacl'],organic:false,equation:'AgNO₃ + NaCl → AgCl↓ + NaNO₃',observation:names('Выпадает белый осадок хлорида серебра.','Անջատվում է արծաթի քլորիդի սպիտակ նստվածք։'),explanation:names('Ионы Ag⁺ и Cl⁻ связываются в малорастворимый AgCl. На свету осадок со временем темнеет; фотолиз здесь не моделируется.','Ag⁺ և Cl⁻ իոնները առաջացնում են քիչ լուծվող AgCl։ Լույսի ազդեցությամբ նստվածքը ժամանակի ընթացքում մգանում է․ ֆոտոլիզն այստեղ չի մոդելավորվում։'),color:'#ecedef',effect:'precipitate',source:'https://sciencedemonstrations.fas.harvard.edu/presentations/precipitation-silver-chloride'},
 {id:'copper',name:names('Вытеснение меди','Պղնձի դուրսմղում'),pair:['fe','cuso4'],organic:false,equation:'Fe + CuSO₄ → FeSO₄ + Cu↓',observation:names('На железе появляется красно-бурый слой меди; голубая окраска ослабевает.','Երկաթի վրա առաջանում է պղնձի կարմրագորշ շերտ․ երկնագույն գույնը թուլանում է։'),explanation:names('Железо отдаёт электроны ионам меди(II). Это окислительно-восстановительная реакция замещения.','Երկաթը էլեկտրոններ է տալիս պղնձի(II) իոններին։ Սա տեղակալման օքսիդավերականգնման ռեակցիա է։'),color:'#aa663e',effect:'precipitate',source:'https://chem.uiuc.edu/rogers/Text8/Tx82/tx82.html'},
 {id:'vinegar',name:names('Кислота и сода','Թթու և սոդա'),pair:['acetic','soda'],organic:true,equation:'CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂↑',observation:names('Выделяется CO₂, появляются пузырьки.','Անջատվում է CO₂, առաջանում են պղպջակներ։'),explanation:names('Уксусная кислота проявляет кислотные свойства, реагируя с гидрокарбонатом натрия.','Քացախաթթուն դրսևորում է թթվային հատկություններ՝ փոխազդելով նատրիումի հիդրոկարբոնատի հետ։'),color:'#b3e4e7',effect:'gas',source:'https://ditc.ccny.cuny.edu/designTasks/bakingSoda/finding.html'},
 {id:'glucose',name:names('Обнаружение глюкозы','Գլյուկոզի հայտնաբերում'),pair:['glucose','benedict'],organic:true,equation:'C₆H₁₂O₆ + 2Cu²⁺ + 5OH⁻ → C₆H₁₁O₇⁻ + Cu₂O↓ + 3H₂O',observation:names('При нагревании появляется кирпично-красный осадок Cu₂O.','Տաքացնելիս առաջանում է Cu₂O-ի աղյուսակարմիր նստվածք։'),explanation:names('Глюкоза — восстанавливающий сахар. В щелочной среде она восстанавливает Cu(II) до Cu(I). Нагрейте модель до 70 °C или выше.','Գլյուկոզը վերականգնող շաքար է։ Հիմնային միջավայրում այն Cu(II)-ը վերականգնում է մինչև Cu(I)։ Մոդելը տաքացրեք մինչև առնվազն 70 °C։'),color:'#c45d30',effect:'precipitate',minTemp:70,source:'https://wisflora.botany.wisc.edu/botany_130/Organic_compounds/index.html'},
 {id:'neutral',name:names('Нейтрализация','Չեզոքացում'),pair:['hcl','naoh'],organic:false,equation:'HCl + NaOH → NaCl + H₂O',observation:names('Раствор остаётся прозрачным. Реакция сопровождается выделением тепла.','Լուծույթը մնում է թափանցիկ։ Ռեակցիան ուղեկցվում է ջերմության անջատմամբ։'),explanation:names('H⁺ + OH⁻ → H₂O. Без индикатора внешние изменения почти незаметны. Тепловой эффект показан качественно, точная температура не рассчитывается.','H⁺ + OH⁻ → H₂O։ Առանց հայտանյութի արտաքին փոփոխությունները գրեթե աննկատ են։ Ջերմային էֆեկտը ներկայացված է որակապես․ ճշգրիտ ջերմաստիճանը չի հաշվարկվում։'),color:'#b3e4e7',effect:'neutral',source:'https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions'},
];
export function evaluate(ids:string[],temperature:number):{status:'ready'|'unsupported'|'temperature'|'incomplete';experiment?:Experiment}{
 if(ids.length!==2||new Set(ids).size!==2)return {status:'incomplete'};
 const experiment=experiments.find(e=>e.pair.every(id=>ids.includes(id)));
 if(!experiment)return {status:'unsupported'};
 if(!Number.isFinite(temperature)||temperature<(experiment.minTemp??20)||temperature>(experiment.maxTemp??90))return {status:'temperature',experiment};
 return {status:'ready',experiment};
}
