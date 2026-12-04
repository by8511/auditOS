const sportteryUrl = "https://webapi.sporttery.cn/gateway/jc/football/getMatchCalculatorV1.qry";

const configs = [
  { id:"2043233", league:"日本职业联赛", number:"周五001", kickoff:"2026-12-04T17:30:00+08:00", home:"东京FC", away:"川崎前锋", venue:"日本国立竞技场", ranks:["日职第1","日职第6"], records:["11胜5平1负","8胜4平5负"], forms:["DDWWW","LWWLL"], leaders:["Marcelo Ryan · 6球","Yasuto Wakisaka · 5球"], direction:"home_or_draw", probs:[56,22,22], scores:["2-1","1-1","1-0"], had:[1.56,3.95,4.10], other:[1.67,4.30,4.40], eventId:"401877522", official:{name:"J.League",url:"https://www.jleague.jp/en/"}, focus:"东京FC的排名、赛季战绩和主场条件同时占优；川崎前锋仍有8胜基础，主队不败比单押大胜更符合风险边界。2-1覆盖主队一球优势，1-1保留僵持，1-0保留低比分控制。" },
  { id:"2043234", league:"德国乙级联赛", number:"周五002", kickoff:"2026-12-05T01:30:00+08:00", home:"比勒费尔德", away:"德累斯顿", venue:"SchücoArena", ranks:["德乙第7","德乙第12"], records:["5胜3平5负","4胜3平6负"], forms:["DLWWL","DWDWL"], leaders:["Joel Grodowski · 7球","Ben Bobzien · 3球"], direction:"home_or_draw", probs:[53,25,22], scores:["1-1","2-1","1-0"], had:[1.66,3.55,3.91], other:[1.80,3.85,4.00], eventId:"401885031", official:{name:"2. Bundesliga",url:"https://www.bundesliga.com/en/2bundesliga"}, focus:"比勒费尔德在排名、胜场和主要得分点产出上均领先，但双方赛季负场差距只有1场。方向采用主队不败，主推1-1控制主胜强度，2-1和1-0覆盖主队小胜。" },
  { id:"2043235", league:"挪威超级联赛", number:"周五003", kickoff:"2026-12-05T02:00:00+08:00", home:"莫尔德", away:"维京", venue:"Aker Stadion", ranks:["挪超第5","挪超第2"], records:["13胜5平10负","21胜2平5负"], forms:["LLDLW","WLLWW"], leaders:["Emil Breivik · 10球","Peter Christiansen · 19球"], direction:"away_or_draw", probs:[27,20,53], scores:["1-2","2-2","1-1"], had:[3.32,4.45,1.63], other:[3.35,4.60,1.83], eventId:"401843502", official:{name:"Eliteserien",url:"https://www.eliteserien.no/"}, focus:"维京的胜场、排名和头号得分点产出形成明确优势，莫尔德的主场条件限制客胜强度。方向采用客队不败，1-2对应客队效率优势，2-2与1-1覆盖主队主场抵抗。" },
  { id:"2043236", league:"荷兰甲级联赛", number:"周五004", kickoff:"2026-12-05T03:00:00+08:00", home:"特尔斯达", away:"格罗宁根", venue:"711 Stadion", ranks:["荷甲第16","荷甲第11"], records:["2胜4平8负","4胜4平6负"], forms:["LLDWL","DLLLL"], leaders:["Tyrone Owusu · 5球","Thom van Bergen · 10球"], direction:"away_or_draw", probs:[32,24,44], scores:["1-2","1-1","2-1"], had:[2.81,3.70,1.95], other:[2.95,3.80,2.20], eventId:"401875522", official:{name:"Eredivisie",url:"https://eredivisie.com/home/"}, focus:"格罗宁根的排名、胜场和头号得分点数据占优，但近5场序列并不支持高强度客胜。方向收窄为客队不败，比分池保留1-1，并用2-1记录主队反向风险。" },
  { id:"2043237", league:"荷兰乙级联赛", number:"周五005", kickoff:"2026-12-05T03:00:00+08:00", home:"奥斯", away:"阿尔梅勒城", venue:"Frans Heesen Stadion", ranks:["荷乙第14","荷乙第3"], records:["6胜2平8负","10胜1平5负"], forms:["LWWDL","WLWWW"], leaders:["Mauresmo Hinoke · 6球","Ferdy Druijf · 11球"], direction:"away_or_draw", probs:[21,21,58], scores:["1-2","1-1","0-2"], had:[4.45,4.18,1.48], other:[4.30,4.30,1.69], eventId:"401876065", official:{name:"Keuken Kampioen Divisie",url:"https://keukenkampioendivisie.nl/"}, focus:"阿尔梅勒城在排名、胜场、近期序列和主要射手产出上均领先。方向采用客队不败；1-2作为主推，1-1覆盖客场受阻，0-2覆盖客队控制与零封路径。" },
  { id:"2043238", league:"德国甲级联赛", number:"周五006", kickoff:"2026-12-05T03:30:00+08:00", home:"拜仁慕尼黑", away:"帕德博恩", venue:"Allianz Arena", ranks:["德甲第2","德甲第11"], records:["6胜5平0负","3胜4平4负"], forms:["WDLDW","DLDDL"], leaders:["Michael Olise · 6球","Stefano Marino · 5球"], direction:"home", probs:[82,11,7], scores:["3-0","3-1","2-0"], had:null, other:[1.13,8.50,13.00], eventId:"401884718", official:{name:"Bundesliga",url:"https://www.bundesliga.com/en/bundesliga"}, focus:"拜仁赛季保持不败，排名、胜场和主场条件构成同向优势；帕德博恩近5场序列只有平负。主胜成立，但中国竞彩开放的是-2球玩法，比分池仍保留2-0，避免把方向判断等同于净胜三球。" },
  { id:"2043239", league:"意大利甲级联赛", number:"周五007", kickoff:"2026-12-05T03:45:00+08:00", home:"博洛尼亚", away:"罗马", venue:"Renato Dall'Ara", ranks:["意甲第9","意甲第2"], records:["5胜4平4负","10胜3平0负"], forms:["DDWWW","WDWWL"], leaders:["Federico Bernardeschi · 3球","Donyell Malen · 13球"], direction:"away_or_draw", probs:[20,23,57], scores:["1-2","0-1","0-2"], had:[4.70,3.85,1.50], other:[4.40,3.85,1.69], eventId:"401874984", official:{name:"Lega Serie A",url:"https://en.legaseriea.it/"}, focus:"罗马保持联赛不败，胜场和主要得分点产出明显领先；博洛尼亚近5场序列较强且拥有主场。方向采用客队不败，比分池以一球客胜为主，同时保留0-2的客队控制路径。" },
  { id:"2043240", league:"法国甲级联赛", number:"周五008", kickoff:"2026-12-05T03:45:00+08:00", home:"图卢兹", away:"巴黎圣日尔曼", venue:"Stadium de Toulouse", ranks:["法甲第10","法甲第1"], records:["4胜5平3负","9胜2平1负"], forms:["WDWLD","WDWWW"], leaders:["Casper Tengstedt · 6球","Ferran Torres · 5球"], direction:"away_or_draw", probs:[16,19,65], scores:["1-2","0-2","1-1"], had:[5.40,4.70,1.35], other:[6.00,5.00,1.45], eventId:"401876378", official:{name:"Ligue 1",url:"https://ligue1.com/"}, focus:"巴黎圣日尔曼的排名、胜场和近期序列领先，图卢兹的主场与5场平局记录保留平局路径。方向采用客队不败，1-2与0-2覆盖客队优势，1-1用于约束客胜强度。" },
  { id:"2043241", league:"英格兰冠军联赛", number:"周五009", kickoff:"2026-12-05T04:00:00+08:00", home:"谢菲尔德联", away:"西汉姆联", venue:"Bramall Lane", ranks:["英冠第11","英冠第10"], records:["7胜6平5负","7胜6平5负"], forms:["DDWLW","WLDLD"], leaders:["Sydie Peck · 6球","Jarrod Bowen · 7球"], direction:"away_or_draw", probs:[30,27,43], scores:["1-1","1-2","0-1"], had:[3.17,3.30,1.92], other:[2.95,3.45,2.40], eventId:"401880116", official:{name:"EFL Championship",url:"https://www.efl.com/competitions/sky-bet-championship/"}, focus:"双方赛季战绩完全相同，排名只差1位，客队主要射手产出略高。两组市场数据都把客胜放在最低价格，但差距不足以支持强客胜；方向采用客队不败，主推1-1。" },
  { id:"2043242", league:"西班牙甲级联赛", number:"周五010", kickoff:"2026-12-05T04:00:00+08:00", home:"阿拉维斯", away:"西班牙人", venue:"Mendizorrotza", ranks:["西甲第9","西甲第11"], records:["5胜4平5负","4胜4平6负"], forms:["WWWWD","DWDWL"], leaders:["Lucas Boyé · 6球","Roberto Fernández · 7球"], direction:"home_or_draw", probs:[49,28,23], scores:["1-1","1-0","2-1"], had:[1.75,3.18,3.95], other:[1.95,3.40,4.10], eventId:"401882786", official:{name:"LALIGA",url:"https://www.laliga.com/en-GB"}, focus:"阿拉维斯的排名、赛季战绩和近5场序列占优，西班牙人主要射手进球数略高。方向采用主队不败，主推1-1控制主胜强度，1-0与2-1覆盖主队小胜。" },
];

const roles = ["primary", "secondary", "aggressive"];

function scorePick(score, role) {
  const [home, away] = score.split("-").map(Number);
  return { role, home_goals:home, away_goals:away };
}

function publicMatch(config, index) {
  const marketText = config.had
    ? `中国竞彩网1X2为${config.had.join(" / ")}，同期辅助市场为${config.other.join(" / ")}。两组数据仅用于赛前方向交叉核对。`
    : `中国竞彩网开放让球玩法；辅助市场1X2为${config.other.join(" / ")}。不同玩法不直接比较价格。`;
  return {
    match_id:`sporttery:${config.id}`,
    official_match_number:config.number,
    competition_name:config.league,
    kickoff_at:config.kickoff,
    home_name:config.home,
    away_name:config.away,
    featured:[4,5,6,7].includes(index),
    prediction:{
      model_version:"Grogu V2.1 · 赛前存档",
      direction:config.direction,
      probabilities:{home_bp:config.probs[0]*100,draw_bp:config.probs[1]*100,away_bp:config.probs[2]*100},
      score_picks:config.scores.map((score, scoreIndex) => scorePick(score, roles[scoreIndex])),
    },
    analysis_sections:[
      {key:"pre_match_view",title:"赛前观点",body:config.focus},
      {key:"team_basics",title:"双方球队基本信息",body:`${config.home}与${config.away}参加${config.league}，本场在${config.venue}进行。赛前排名为${config.ranks[0]}和${config.ranks[1]}；赛季战绩分别为${config.records[0]}和${config.records[1]}。`},
      {key:"strength_and_form",title:"双方实力与状态分化",body:`近5场结果序列分别为${config.forms[0]}和${config.forms[1]}。已记录的主要联赛进球点为${config.leaders[0]}和${config.leaders[1]}。`},
      {key:"model_inputs",title:"模型输入摘要",body:marketText},
      {key:"judgement_focus",title:"判断重点",body:config.focus},
    ],
    sources:[
      {source_code:"sporttery",name:"中国竞彩网",url:sportteryUrl,used_fields:["赛事编号","开赛时间","排名","官方赔率"]},
      {source_code:"espn",name:"ESPN Match Centre",url:`https://www.espn.com/soccer/match/_/gameId/${config.eventId}`,used_fields:["赛季战绩","近期结果","主要得分点","场地"]},
      {source_code:"competition",name:config.official.name,url:config.official.url,used_fields:["赛事身份","赛事体系"]},
    ],
  };
}

export const todayArchive = {
  release_id:"2026-12-04-pre-match-archive-v1",
  display_name:"12月4日赛前观点存档",
  business_date:"2026-12-04",
  matches:configs.map(publicMatch),
};
