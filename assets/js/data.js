/* =====================================================================
   数据层：词库 / 单元 / 成员与心动剧场文案
   ===================================================================== */

/* =======================================================================
   1. 单词数据  word|音标|释义|例句|译文
   ======================================================================= */
const VOCAB_TEXT = `
acquire|əˈkwaɪə(r)|获得；学到|It takes years to acquire a language.|掌握一门语言需要好几年。
analyze|ˈænəlaɪz|分析|Analyze the question before you answer it.|回答之前先分析题目。
approach|əˈprəʊtʃ|方法；接近|Try a different approach this time.|这次换一种方法试试。
assess|əˈses|评估；评定|Teachers assess progress, not just results.|老师评估的是进步，不只是结果。
benefit|ˈbenɪfɪt|益处；受益|Reading benefits your whole life.|阅读让你一生受益。
comprehend|ˌkɒmprɪˈhend|理解；领会|I can't comprehend why he left.|我无法理解他为什么离开。
concentrate|ˈkɒnsntreɪt|集中；专心|I can't concentrate in a noisy room.|在吵闹的房间里我无法集中注意力。
confident|ˈkɒnfɪdənt|自信的；确信的|She is confident about the interview.|她对这次面试很有信心。
consequence|ˈkɒnsɪkwəns|结果；后果|Every choice has its consequence.|每个选择都有它的结果。
considerable|kənˈsɪdərəbl|相当大的；重要的|The project took a considerable amount of time.|这个项目花了相当多时间。
contribute|kənˈtrɪbjuːt|贡献；促成|Small habits contribute to big changes.|小习惯促成大改变。
define|dɪˈfaɪn|定义；界定|Define the word in your own way.|用你自己的方式定义这个词。
demonstrate|ˈdemənstreɪt|证明；演示|The data demonstrates a clear trend.|数据表明了一个清晰的趋势。
derive|dɪˈraɪv|源于；获得|Many English words derive from Latin.|许多英语单词源自拉丁语。
emphasize|ˈemfəsaɪz|强调|He emphasized the importance of rest.|他强调了休息的重要性。
evaluate|ɪˈvæljueɪt|评价；评估|Evaluate your progress once a week.|每周评估一次自己的进度。
evidence|ˈevɪdəns|证据；证明|There is no evidence for that claim.|那个说法没有证据。
interpret|ɪnˈtɜːprɪt|解释；口译|How do you interpret this sentence?|你怎么理解这句话？
method|ˈmeθəd|方法；办法|This method suits slow learners.|这个方法适合学得慢的人。
obtain|əbˈteɪn|获得；得到|You can obtain the form online.|你可以在网上获取这份表格。
abandon|əˈbændən|放弃；抛弃|Never abandon a book halfway.|别把一本书读到一半就丢下。
accompany|əˈkʌmpəni|陪伴；伴随|Rain accompanied us all the way home.|雨陪我们走回了家。
anxious|ˈæŋkʃəs|焦虑的；渴望的|She felt anxious before the exam.|考试前她感到焦虑。
appreciate|əˈpriːʃieɪt|感激；欣赏|I appreciate your patience with me.|谢谢你对我有耐心。
attitude|ˈætɪtjuːd|态度；看法|Attitude decides half the result.|态度决定一半的结果。
aware|əˈweə(r)|意识到的；明白的|He was aware of the risk but went on.|他知道有风险，但还是继续了。
comfort|ˈkʌmfət|安慰；舒适|Her words gave me great comfort.|她的话给了我很大安慰。
convince|kənˈvɪns|使确信；说服|He convinced me to try again.|他说服我再试一次。
curious|ˈkjʊəriəs|好奇的|Stay curious about ordinary things.|对平常的事物保持好奇。
encourage|ɪnˈkʌrɪdʒ|鼓励；支持|My teacher encouraged me to speak up.|老师鼓励我大胆发言。
enthusiastic|ɪnˌθjuːziˈæstɪk|热情的；热衷的|She is enthusiastic about her new plan.|她对新计划充满热情。
familiar|fəˈmɪliə(r)|熟悉的|This word looks familiar to me.|这个词我看着眼熟。
generous|ˈdʒenərəs|慷慨的；大方的|He is generous with his time.|他很愿意花时间帮别人。
grateful|ˈɡreɪtfl|感激的|I'm grateful for that quiet evening.|我感激那个安静的晚上。
honest|ˈɒnɪst|诚实的|Be honest with yourself first.|先对自己诚实。
impression|ɪmˈpreʃn|印象；感想|First impressions fade slowly.|第一印象消退得很慢。
inspire|ɪnˈspaɪə(r)|激励；启发|Her story inspired the whole class.|她的故事激励了全班。
patience|ˈpeɪʃns|耐心|Patience is a quiet kind of power.|耐心是一种安静的力量。
sincere|sɪnˈsɪə(r)|真诚的|A sincere apology is never wasted.|真诚的道歉从不浪费。
sympathy|ˈsɪmpəθi|同情；共鸣|I have great sympathy for her choice.|我很理解并同情她的选择。
authority|ɔːˈθɒrəti|权威；当局|The local authority rebuilt the road.|当地政府重修了这条路。
community|kəˈmjuːnəti|社区；群体|The library is the heart of the community.|图书馆是社区的心脏。
culture|ˈkʌltʃə(r)|文化|Food is part of culture.|饮食是文化的一部分。
custom|ˈkʌstəm|习俗；风俗|It is a custom to give red packets.|发红包是一种习俗。
diverse|daɪˈvɜːs|多样的|The city has a diverse population.|这座城市人口多元。
economy|ɪˈkɒnəmi|经济；节约|The local economy depends on tourism.|当地经济依靠旅游业。
educate|ˈedʒukeɪt|教育；培养|Books educate more than they entertain.|书不只是娱乐，更在教育人。
employ|ɪmˈplɔɪ|雇用；使用|The factory employs two hundred people.|这家工厂雇了两百人。
equality|iˈkwɒləti|平等|Equality begins in small conversations.|平等从细小的对话开始。
establish|ɪˈstæblɪʃ|建立；确立|They established a study group last year.|他们去年成立了一个学习小组。
generation|ˌdʒenəˈreɪʃn|一代人|Each generation reads differently.|每一代人的阅读方式都不同。
identity|aɪˈdentəti|身份；认同|Language is part of identity.|语言是身份认同的一部分。
influence|ˈɪnfluəns|影响；作用|Friends influence how we speak.|朋友影响我们说话的方式。
institution|ˌɪnstɪˈtjuːʃn|机构；制度|The museum is a public institution.|这座博物馆是公共机构。
participate|pɑːˈtɪsɪpeɪt|参与；参加|Everyone should participate in the discussion.|每个人都该参与讨论。
policy|ˈpɒləsi|政策；方针|The school changed its grading policy.|学校改了评分政策。
publish|ˈpʌblɪʃ|出版；发表|The paper was published last month.|这篇论文上个月发表了。
religion|rɪˈlɪdʒən|宗教|Religion shapes many customs.|宗教塑造了许多习俗。
tradition|trəˈdɪʃn|传统|The tradition has lasted a century.|这个传统延续了一个世纪。
welfare|ˈwelfeə(r)|福利；幸福|They care about children's welfare.|他们关心儿童福利。
absorb|əbˈzɔːb|吸收；吸引|Plants absorb light and water.|植物吸收光和水分。
atmosphere|ˈætməsfɪə(r)|大气；氛围|The cafe has a calm atmosphere.|这家咖啡馆氛围安静。
available|əˈveɪləbl|可获得的；有空的|Tickets are still available online.|网上还有票。
climate|ˈklaɪmət|气候|The climate here is mild all year.|这里全年气候温和。
consume|kənˈsjuːm|消耗；消费|Old fridges consume more power.|旧冰箱耗电更多。
device|dɪˈvaɪs|装置；设备|This device reads your voice.|这个设备能识别你的声音。
efficient|ɪˈfɪʃnt|高效的|A short review is more efficient.|短时复习更高效。
energy|ˈenədʒi|能量；精力|Solar energy is getting cheaper.|太阳能越来越便宜。
environment|ɪnˈvaɪrənmənt|环境|Quiet helps the learning environment.|安静有助于学习环境。
expand|ɪkˈspænd|扩大；扩展|Reading expands your vocabulary.|阅读扩大你的词汇量。
function|ˈfʌŋkʃn|功能；运转|The app still functions offline.|这个应用离线也能用。
generate|ˈdʒenəreɪt|产生；生成|Wind can generate electricity.|风能可以发电。
innovation|ˌɪnəˈveɪʃn|创新|Innovation often starts with a question.|创新常常始于一个问题。
material|məˈtɪəriəl|材料；资料|The bag is made of recycled material.|这个包用回收材料做成。
measure|ˈmeʒə(r)|测量；措施|Measure your progress by weeks.|按周来衡量进步。
reduce|rɪˈdjuːs|减少；降低|Short breaks reduce tiredness.|短暂休息能减少疲惫。
resource|rɪˈsɔːs|资源|Time is the scarcest resource.|时间是最稀缺的资源。
species|ˈspiːʃiːz|物种|Many species live in this forest.|许多物种生活在这片森林里。
technology|tekˈnɒlədʒi|技术|Technology changes how we memorize.|技术改变了我们记忆的方式。
transform|trænsˈfɔːm|改变；转化|One habit can transform a year.|一个习惯能改变一整年。
ambiguous|æmˈbɪɡjuəs|模棱两可的|His answer was deliberately ambiguous.|他的回答有意含糊。
arbitrary|ˈɑːbɪtrəri|任意的；专断的|The rule feels arbitrary to students.|这条规定在学生看来很随意。
coherent|kəʊˈhɪərənt|连贯的；一致的|Write a coherent paragraph first.|先写一段连贯的文字。
compatible|kəmˈpætəbl|兼容的；合得来的|The file is compatible with older devices.|这个文件兼容旧设备。
comprehensive|ˌkɒmprɪˈhensɪv|全面的；综合的|She gave a comprehensive summary.|她做了一个全面的总结。
controversy|ˈkɒntrəvɜːsi|争议；争论|The plan caused public controversy.|这个方案引发了公众争议。
deteriorate|dɪˈtɪəriəreɪt|恶化；变坏|His eyesight deteriorated slowly.|他的视力慢慢变差了。
dilemma|dɪˈlemə|困境；两难|I'm in a dilemma about quitting.|我在要不要退出这件事上两难。
exaggerate|ɪɡˈzædʒəreɪt|夸大；夸张|Don't exaggerate the difficulty.|别夸大难度。
inevitable|ɪnˈevɪtəbl|不可避免的|Mistakes are inevitable when learning.|学习时犯错不可避免。
inherent|ɪnˈhɪərənt|固有的；内在的|There is an inherent risk in every plan.|每个计划都有内在风险。
integrate|ˈɪntɪɡreɪt|整合；融入|Integrate new words into sentences.|把新词放进句子里。
justify|ˈdʒʌstɪfaɪ|证明…正当|Nothing can justify cheating.|没有任何理由能为作弊开脱。
legitimate|liˈdʒɪtɪmət|合法的；合理的|That's a legitimate question.|这是个合理的问题。
manipulate|məˈnɪpjuleɪt|操纵；处理|Numbers can be manipulated easily.|数字很容易被操纵。
notorious|nəʊˈtɔːriəs|臭名昭著的|The street is notorious for traffic.|这条街以堵车出名。
paradox|ˈpærədɒks|悖论；矛盾|It's a paradox: rest makes you faster.|这是个悖论：休息让你更快。
perceive|pəˈsiːv|察觉；认为|We perceive time differently under stress.|压力下我们对时间的感受不同。
reluctant|rɪˈlʌktənt|不情愿的|He was reluctant to ask for help.|他不愿开口求助。
sustain|səˈsteɪn|维持；支撑|Can you sustain this pace for a month?|这个节奏你能维持一个月吗？
advocate|ˈædvəkeɪt|提倡；拥护者|She advocates reading before bed.|她提倡睡前阅读。
alleviate|əˈliːvieɪt|减轻；缓和|A walk can alleviate anxiety.|散步能缓解焦虑。
anticipate|ænˈtɪsɪpeɪt|预料；期望|We anticipate some difficulties.|我们预料会有一些困难。
compel|kəmˈpel|强迫；迫使|Nothing can compel you to quit.|没有什么能逼你放弃。
compensate|ˈkɒmpenseɪt|补偿；弥补|Extra practice compensates for talent.|额外的练习能弥补天赋。
consensus|kənˈsensəs|共识；一致意见|The group reached a consensus.|这个小组达成了共识。
constrain|kənˈstreɪn|限制；约束|Time constrains what we can do.|时间限制了我们能做的事。
criterion|kraɪˈtɪəriən|标准；准则|Accuracy is the main criterion.|准确性是主要标准。
diminish|dɪˈmɪnɪʃ|减少；削弱|Interest diminishes without progress.|没有进步，兴趣就会减弱。
erode|ɪˈrəʊd|侵蚀；削弱|Doubt erodes confidence slowly.|怀疑会慢慢侵蚀信心。
feasible|ˈfiːzəbl|可行的|Is the plan feasible in two weeks?|这个计划两周内可行吗？
facilitate|fəˈsɪlɪteɪt|促进；使便利|Notes facilitate later review.|笔记方便日后复习。
implicit|ɪmˈplɪsɪt|含蓄的；隐含的|There is an implicit promise in it.|这里面有一个隐含的承诺。
incur|ɪnˈkɜː(r)|招致；遭受|Late nights incur a cost.|熬夜是有代价的。
negligible|ˈneɡlɪdʒəbl|微不足道的|The difference is negligible.|差别微不足道。
plausible|ˈplɔːzəbl|貌似合理的|That's a plausible explanation.|那是个说得通的解释。
prevail|prɪˈveɪl|盛行；占优势|Calm will prevail in the end.|平静最终会占上风。
profound|prəˈfaʊnd|深刻的；深远的|One book can have a profound effect.|一本书能产生深远影响。
reinforce|ˌriːɪnˈfɔːs|加强；巩固|Review reinforces memory.|复习强化记忆。
retain|rɪˈteɪn|保留；保持|We retain what we use.|我们记得住会用到的内容。`;

const UNIT_NAMES = ["四级·思考", "四级·情感", "四级·社会", "四级·科技", "六级·抽象", "六级·学术"];
const UNIT_LEVEL = ["CET-4", "CET-4", "CET-4", "CET-4", "CET-6", "CET-6"];

const WORDS = VOCAB_TEXT.trim().split("\n").map(function (line, i) {
  const p = line.split("|");
  return { id: i, w: p[0].trim(), phon: p[1].trim(), m: p[2].trim(), ex: p[3].trim(), tr: p[4].trim(), unit: Math.floor(i / 20) };
});

/* =======================================================================
   2. 角色与剧场
   ======================================================================= */
const MEMBERS = [
  { id: "mjq", name: "马嘉祺", en: "MA JIA QI", ch: "马", role: "沉稳", tint: "#EEDFBF", ink: "#7E6432",
    quote: "把生词读成诗，就不算难。", call: "嘉祺", tags: ["队长", "主唱", "把话说慢"],
    letter: { no: "01", title: "写给开学的信", scene: "秋日教室", pages: [
      "开学第一天，教室里还留着夏天的味道。我把信纸摊在窗边，等你坐下。你不必急着翻开单词本，先把书包放下，把肩膀松开。",
      "我知道背单词像在一条很长的走廊里找灯。这一页有二十个词，就当是二十盏。你读一个，我替你记住一个。",
      "如果今天只记住三个，那就三个。走廊再长，也总有一盏灯是为你留的。明天见。"
    ] } },
  { id: "dcx", name: "丁程鑫", en: "DING CHENG XIN", ch: "丁", role: "笃定", tint: "#EFD8CC", ink: "#8C5B45",
    quote: "记不住的词会再来找你，直到你认得它。", call: "程鑫", tags: ["舞台", "演员", "不催你"],
    letter: { no: "02", title: "第七封信 · 深夜电台", scene: "雨夜书桌", pages: [
      "凌晨的台灯比月亮亮。收音机里在放一首旧歌，我在桌边写第七封信——前六封都寄去了不同的夏天。",
      "你大概又在和 consider 较劲。别怕，记不住的词会再来找你，直到你认得它。",
      "累了就把书合上，听一分钟雨。雨停之前，我替你守着这个频道。"
    ] } },
  { id: "syx", name: "宋亚轩", en: "SONG YA XUAN", ch: "宋", role: "清澈", tint: "#D5E7E2", ink: "#3F6E64",
    quote: "潮水退下去，会留下贝壳；你读过的词，会留下你。", call: "亚轩", tags: ["主唱", "海风", "轻声"],
    letter: { no: "03", title: "夏末的海", scene: "海边灯塔", pages: [
      "海边的风把信纸吹得发抖，我按住一角，写下今天的第一个词：horizon。天和海在那里分开，又在远处连起来。",
      "你也有这样的时刻吧，觉得自己被分成两半，一半想放弃，一半还在读。",
      "潮水退下去，会留下贝壳。你把今天读过的词留下，就已经很好了。"
    ] } },
  { id: "lyw", name: "刘耀文", en: "LIU YAO WEN", ch: "刘", role: "少年气", tint: "#D7E1EE", ink: "#456079",
    quote: "跑不动就走，走不动就站着，别退回去。", call: "耀文", tags: ["rap", "天台", "直球"],
    letter: { no: "04", title: "天台上的风", scene: "黄昏天台", pages: [
      "天台的风把晾着的衬衫吹成一面小旗子。我数着楼下的灯，一盏一盏，像在数你今天记下的词。",
      "我不太会说漂亮话，只知道一件事：跑不动的时候就走，走不动的时候就站着，别退回去。",
      "风很大，但天很干净。明天我还在这儿等你。"
    ] } },
  { id: "zzy", name: "张真源", en: "ZHANG ZHEN YUAN", ch: "张", role: "温厚", tint: "#EBE3C6", ink: "#7A6B36",
    quote: "你念错的时候我当没听见，念对了我替你鼓掌。", call: "真源", tags: ["主唱", "冬日", "热可可"],
    letter: { no: "05", title: "冬日咖啡馆", scene: "雪窗咖啡", pages: [
      "窗玻璃上结了雾，我用指尖画了一个小小的词：warm。热可可放在手边，慢慢凉下去。",
      "冬天背单词最难，手指冷，心也容易冷。所以我把这张桌子留给你，暖气开得很足。",
      "你念错的时候，我就当没听见；你念对的时候，我会在心里替你鼓一次掌。"
    ] } },
  { id: "yhx", name: "严浩翔", en: "YAN HAO XIANG", ch: "严", role: "锋利", tint: "#E0DBEF", ink: "#5C5080",
    quote: "城市的灯会灭，你心里那盏我帮你留着。", call: "浩翔", tags: ["rap", "凌晨四点", "清醒"],
    letter: { no: "06", title: "凌晨四点的街", scene: "雨后夜街", pages: [
      "凌晨四点，街很空，只有便利店还亮着。我买了一瓶热牛奶，站在门口看路灯下的雨丝。",
      "这个时间还在读书的人不多，所以你更要被好好对待。别熬太晚，明早还要继续。",
      "城市的灯会一盏盏灭掉，但你心里那盏，我帮你留着。"
    ] } },
  { id: "hjl", name: "贺峻霖", en: "HE JUN LIN", ch: "贺", role: "明亮", tint: "#F0D9DD", ink: "#8A4F58",
    quote: "书要还的，词不用。读完这一页，把它们带走。", call: "峻霖", tags: ["主唱", "图书馆", "碎碎念"],
    letter: { no: "07", title: "图书馆的第七排", scene: "清晨书架", pages: [
      "我坐在图书馆第七排靠窗的位置，阳光正好落在单词本的第三个词上。灰尘在光里慢慢飘。",
      "这一排很少有人的脚步声，安静得能听见自己翻页。我想，你也适合这样的时刻。",
      "书要还的，词不用。读完这一页，把它们带走。"
    ] } }
];
