export type PersonId =
  | "kongzi"
  | "zilu"
  | "yanhui"
  | "zigong"
  | "zaiyu"
  | "zengzi"
  | "ranqiu"
  | "gongxihua"
  | "zengdian"
  | "minzi"
  | "zhonggong"
  | "zixia"
  | "ziyou"
  | "zizhang"
  | "fanchi"
  | "simaniu"
  | "gaochai";

export interface Remark {
  text: string;
  source: string;
  translation: string;
}

export interface Person {
  id: PersonId;
  /** 群名片 */
  name: string;
  /** 本名 / 备注 */
  fullName: string;
  /** 头像上的单字 */
  char: string;
  /** 头像底色 */
  color: string;
  /** 孔门四科 / 身份标签 */
  tag: string;
  /** 简介 */
  bio: string;
  /** 夫子锐评（对孔子本人则为自评） */
  remark: Remark;
}

export const PEOPLE: Person[] = [
  {
    id: "kongzi",
    name: "夫子",
    fullName: "孔丘，字仲尼",
    char: "孔",
    color: "#9a3b2e",
    tag: "群主",
    bio: "鲁国人，教书的。带过三千学生，被拒绝过七十几个国君。周游列国十四年，饿过肚子，被人围过，回来接着教书。",
    remark: {
      text: "其为人也，发愤忘食，乐以忘忧，不知老之将至云尔。",
      source: "《论语·述而》",
      translation: "他这个人啊，用起功来忘了吃饭，快乐起来忘了忧愁，连自己快老了都没察觉。（孔子的自我介绍）",
    },
  },
  {
    id: "zilu",
    name: "子路",
    fullName: "仲由，字子路",
    char: "由",
    color: "#3e6b48",
    tag: "政事科",
    bio: "卞人，比夫子小九岁，跟得最久的学生。莽，直，讲义气，全群唯一敢当面怼夫子的人。挨骂最多，被夸也不少。",
    remark: {
      text: "由也好勇过我，无所取材。",
      source: "《论语·公冶长》",
      translation: "仲由好勇超过我，只是没地方取材（用他这股勇）。",
    },
  },
  {
    id: "yanhui",
    name: "颜回",
    fullName: "颜回，字子渊",
    char: "回",
    color: "#5b6d8f",
    tag: "德行科",
    bio: "鲁国人，全门第一名。住陋巷，吃粗饭，闻一知十，从不迁怒，不犯同样的错。夫子最爱的学生，没有之一。",
    remark: {
      text: "贤哉，回也！一箪食，一瓢饮，在陋巷，人不堪其忧，回也不改其乐。",
      source: "《论语·雍也》",
      translation: "颜回多贤德啊！一筐饭一瓢水住破巷子，别人受不了那种苦，他却不改变他的快乐。",
    },
  },
  {
    id: "zigong",
    name: "子贡",
    fullName: "端木赐，字子贡",
    char: "赐",
    color: "#a8842c",
    tag: "言语科",
    bio: "卫国人，孔门首富，外交天才。会说话，会经商，会问问题。夫子去世后守墓六年，也是把夫子推向后世的最大功臣。",
    remark: {
      text: "女，器也。……瑚琏也。",
      source: "《论语·公冶长》",
      translation: "你是个器物。——是宗庙里盛黍稷的瑚琏（最贵重的那种）。",
    },
  },
  {
    id: "zaiyu",
    name: "宰予",
    fullName: "宰予，字子我",
    char: "予",
    color: "#7a5c8a",
    tag: "言语科",
    bio: "鲁国人，口才与胆量并存。爱睡觉，爱抬杠，专问刁钻问题，贡献了《论语》里最狠的一次挨骂，仍位列孔门十哲。",
    remark: {
      text: "朽木不可雕也，粪土之墙不可杇也。",
      source: "《论语·公冶长》",
      translation: "腐烂的木头没法雕刻，粪土垒的墙没法粉刷。（起因：白天睡觉）",
    },
  },
  {
    id: "zengzi",
    name: "曾参",
    fullName: "曾参，字子舆",
    char: "参",
    color: "#4a7d7d",
    tag: "传道者",
    bio: "南武城人，比夫子小四十六岁。反应不快，功夫全在笨办法上：每天复盘，一生践行。后世尊为曾子，儒家道统关键一环。",
    remark: {
      text: "参也鲁。",
      source: "《论语·先进》",
      translation: "曾参啊，迟钝。（但夫子临终把学问托付给了这个「迟钝」的人）",
    },
  },
  {
    id: "ranqiu",
    name: "冉求",
    fullName: "冉求，字子有",
    char: "求",
    color: "#806048",
    tag: "政事科",
    bio: "鲁国人，多才多艺的实干派，季氏总管。业务能力极强，立场偶尔跑偏，因帮老板增税被夫子公开除名（后来和好了）。",
    remark: {
      text: "求也艺，于从政乎何有？",
      source: "《论语·雍也》",
      translation: "冉求多才多艺，治理政事对他有什么难的？",
    },
  },
  {
    id: "gongxihua",
    name: "公西华",
    fullName: "公西赤，字子华",
    char: "赤",
    color: "#8a5a6d",
    tag: "礼仪担当",
    bio: "鲁国人，比夫子小四十二岁。精通礼仪，擅长外交场合，志向是在宗庙祭祀时当个小司仪——全群最谦虚的志向。",
    remark: {
      text: "赤也，束带立于朝，可使与宾客言也。",
      source: "《论语·公冶长》",
      translation: "公西赤啊，穿上礼服站在朝堂上，可以让他接待贵宾。",
    },
  },
  {
    id: "zengdian",
    name: "曾点",
    fullName: "曾点，字皙（曾参之父）",
    char: "点",
    color: "#6b7a4a",
    tag: "狂者",
    bio: "南武城人，曾参的父亲，父子同门。别人谈志向都在治国，他说想暮春时节去河里洗澡、吹吹风、唱着歌回家——夫子当场表示：我和他想的一样。",
    remark: {
      text: "吾与点也！",
      source: "《论语·先进》",
      translation: "我赞同曾点啊！",
    },
  },
  {
    id: "minzi",
    name: "闵子骞",
    fullName: "闵损，字子骞",
    char: "损",
    color: "#4f6b6b",
    tag: "德行科",
    bio: "鲁国人，孝出了名：后母虐待他，父亲要休妻，他说「母在一子寒，母去三子单」。话少，一开口必在点上。",
    remark: {
      text: "孝哉闵子骞！人不间于其父母昆弟之言。",
      source: "《论语·先进》",
      translation: "闵子骞真孝顺！别人对他父母兄弟夸他的话都挑不出毛病。",
    },
  },
  {
    id: "zhonggong",
    name: "仲弓",
    fullName: "冉雍，字仲弓",
    char: "雍",
    color: "#5c5470",
    tag: "德行科",
    bio: "鲁国人，出身寒微，气度雍容。夫子给他的评价是全门天花板级别的——「可使南面」，意思是有当国君的气象。",
    remark: {
      text: "雍也可使南面。",
      source: "《论语·雍也》",
      translation: "冉雍这个人，可以让他面南而坐（治理一方）。",
    },
  },
  {
    id: "zixia",
    name: "子夏",
    fullName: "卜商，字子夏",
    char: "商",
    color: "#7d5b3e",
    tag: "文学科",
    bio: "卫国人，比夫子小四十四岁。文献学问第一，晚年在西河讲学，魏文侯拜他为师。「四海之内皆兄弟」「博学笃志」都出自他。",
    remark: {
      text: "起予者商也！始可与言《诗》已矣。",
      source: "《论语·八佾》",
      translation: "启发我的是卜商啊！现在可以跟你讨论《诗经》了。",
    },
  },
  {
    id: "ziyou",
    name: "子游",
    fullName: "言偃，字子游",
    char: "偃",
    color: "#3f6470",
    tag: "文学科",
    bio: "吴国人，孔门唯一的南方学生。当武城县长时用礼乐治理小城，被夫子开玩笑「割鸡焉用牛刀」，随后夫子当众承认：刚才是开玩笑。",
    remark: {
      text: "二三子！偃之言是也。前言戏之耳。",
      source: "《论语·阳货》",
      translation: "同学们！言偃说得对，我刚才那句是开玩笑的。",
    },
  },
  {
    id: "zizhang",
    name: "子张",
    fullName: "颛孙师，字子张",
    char: "师",
    color: "#8a4a4a",
    tag: "气象派",
    bio: "陈国人，比夫子小四十八岁。志向高远，气象开阔，偶尔用力过猛——「过犹不及」里那个「过」说的就是他。",
    remark: {
      text: "师也过，商也不及。……过犹不及。",
      source: "《论语·先进》",
      translation: "颛孙师做过头，卜商做不足。——过头和不足，一样不好。",
    },
  },
  {
    id: "fanchi",
    name: "樊迟",
    fullName: "樊须，字子迟",
    char: "须",
    color: "#5e7a52",
    tag: "提问担当",
    bio: "鲁国人，给夫子驾车的常任司机。问题最多的学生：问仁、问知、问孝、问崇德辨惑，还问过怎么种地——那次被骂了。",
    remark: {
      text: "小人哉，樊须也！",
      source: "《论语·子路》",
      translation: "樊须真是个小人（格局小）啊！（起因：他想跟夫子学种庄稼）",
    },
  },
  {
    id: "simaniu",
    name: "司马牛",
    fullName: "司马耕，字子牛",
    char: "牛",
    color: "#75585e",
    tag: "忧郁担当",
    bio: "宋国人，出身显赫却众叛亲离，哥哥桓魋还想杀孔子。全群最焦虑的人，「人皆有兄弟，我独亡」就是他的叹息。",
    remark: {
      text: "君子不忧不惧。……内省不疚，夫何忧何惧？",
      source: "《论语·颜渊》",
      translation: "君子不忧愁不恐惧。反省自己而问心无愧，还忧什么、怕什么？（这是夫子专门说给他的）",
    },
  },
  {
    id: "gaochai",
    name: "高柴",
    fullName: "高柴，字子羔",
    char: "柴",
    color: "#6d6d54",
    tag: "老实人",
    bio: "齐国人，身高不足五尺。夫子嫌他愚，子路却推荐他当县长。执法以仁，逃难时被他判过刖刑的人反过来救了他。",
    remark: {
      text: "柴也愚。",
      source: "《论语·先进》",
      translation: "高柴啊，愚直。（同一条消息里还点评了曾参鲁、子张辟、子路喭）",
    },
  },
];

export const peopleById: Record<PersonId, Person> = Object.fromEntries(
  PEOPLE.map((p) => [p.id, p]),
) as Record<PersonId, Person>;

export const DISCIPLES = PEOPLE.filter((p) => p.id !== "kongzi");
