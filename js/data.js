/*
 * 虫洞 · 站点数据
 *
 * 所有角色和随笔都写在这个文件里。
 * 改完保存，刷新页面即可看到变化，不需要重新生成或构建。
 *
 * 字段说明和替换方法见 README.md。
 */
window.SITE_DATA = {
  /* 站点信息 */
  site: {
    name: "虫洞",
    tagline: "原创角色与随笔",
    quote: "山烟浮野去，江鹭送潮还。",
    quoteSource: "姚燮《江上送客》"
  },

  /*
   * 角色档案
   * 顺序就是角色列表的顺序；首页显示前 3 位，列表页显示全部。
   * id 用来生成详情页链接（character.html?id=huoji），每个角色不要重复。
   * thumbnail 可选；不写时会自动使用 image。
   */
  characters: [
    {
      id: "huoji",
      name: "霍济",
      image: "assets/images/huoji_common1.jpg",
      summary: "送潮门大师姐",
      identity: "送潮门大师姐",
      intro: [
        "号“涉川散人”，小字“无央”，原是陌城霍家的小姐。无情道天才，少时偶遇（？）了游历中的齐天水，遂被对方收入门下。常用的武器是棍和锏。"
      ],
      abilities: [
        {
          name: "待定",
          description: "待定"
        }
      ]
    },
    {
      id: "qitianshui",
      name: "齐天水",
      image: "assets/images/qitianshui_common1.jpg",
      summary: "送潮门掌门，霍济的师父",
      identity: "送潮门掌门",
      intro: [
        "号“明河真人”，擅长阵法与弓术，有名弓“星渡”。出身于飞星楼，觉醒天眼后离开宗门四处游历。收徒后数年，在东海边的鱼洋城外建立了自己的门派“送潮门”。"
      ],
      abilities: [
        {
          name: "天眼",
          description: "待定"
        }
      ]
    },
    {
      id: "mengxia",
      name: "孟夏",
      image: "assets/images/mengxia_common1.jpg",
      summary: "轻鸿剑灵",
      identity: "剑灵",
      intro: [
        "沉睡了上百年的剑灵。不知为何，比起剑法，更擅长各种乐器……"
      ],
      abilities: [
        {
          name: "待定",
          description: "待定"
        }
      ]
    },
    {
      id: "zhaomingshu",
      name: "赵明舒",
      image: "assets/images/zhaomingshu_common1.jpg",
      summary: "平湖剑派弟子",
      identity: "平湖剑派弟子",
      intro: [
        "字“晴岚”，剑修。某天在湖边修行时捡到了一把沉睡着剑灵的古剑“轻鸿”。"
      ],
      abilities: [
        {
          name: "待定",
          description: "待定"
        }
      ]
    },
    {
      id: "qianluo",
      name: "茜罗",
      image: "assets/images/qianluo_common1.jpg",
      summary: "万叶堂医师，妖族。",
      identity: "万叶堂医师",
      intro: [
        "一位病人为报救命之恩而送给展家的南洋鹦鹉。一直由展琼枝照顾。能够化形后开始负责万叶堂总堂的护理工作。"
      ],
      abilities: [
        {
          name: "待定",
          description: "待定"
        }
      ]
    },
    {
      id: "zhanqiongzhi",
      name: "展琼枝",
      image: "assets/images/zhanqiongzhi_common1.png",
      summary: "万叶堂堂主",
      identity: "万叶堂堂主",
      intro: [
        "医修，擅长药理与针灸。父母去世后继承了祖传的医馆。"
      ],
      abilities: [
        {
          name: "待定",
          description: "待定"
        }
      ]
    },
    {
      id: "youleying",
      name: "酉乐盈",
      image: "assets/images/youleying_common1.png",
      summary: "飞星楼卦师，齐天水的同窗",
      identity: "飞星楼隐光阁副阁主",
      intro: [
        "齐天水在飞星楼修行时的同窗，专攻卜术，尤擅六爻。"
      ],
      abilities: [
        {
          name: "待定",
          description: "待定"
        }
      ]
    },
    {
      id: "yangzi",
      name: "杨梓",
      image: "assets/images/yangzi_common1.png",
      summary: "送潮门弟子，在鱼洋城外做摆渡人",
      identity: "送潮门弟子",
      intro: [
        "字“子伫”，蕰江上最好的摆渡人。喜欢在大风天的江上驾船。"
      ],
      abilities: [
        {
          name: "待定",
          description: "待定"
        }
      ]
    },
    {
      id: "yunxiao",
      name: "云绡",
      image: "assets/images/yunxiao_common1.png",
      summary: "东海鲛人",
      identity: "雨霁宫主",
      intro: [
        "即将化龙的鲛人，已经有了布云雨的能力。喜欢混进人类的庆典。"
      ],
      abilities: [
        {
          name: "织绡",
          description: "待定"
        },
        {
          name: "牧云雷",
          description: "待定"
        }
      ]
    },
  ],

  /*
   * 随笔
   * 顺序就是列表顺序；首页显示前 3 篇，建议把新写的放在最上面。
   * date 使用 YYYY-MM-DD 格式。
   * body 是一段普通文本：
   *   - 空一行 = 新段落
   *   - "## 小标题" = 小标题
   *   - "> 引用" = 引用
   */
  essays: [
    {
      id: "About places",
      title: "地点",
      date: "2026-12-28",
      excerpt: "-",
      body: `
## 鱼洋

东海边的小城。蕰江穿城而过，在不远处入海。附近居民多以捕鱼为业。

## 陌城

历史悠久的中原名城。蕰江从城南流过，水陆交通都很发达。

## 兰泽

南方的一片广阔湿地。湖泊星罗棋布，鸟兽繁多。大部分地区归属于平湖剑派。

## 北荒

大随最北方的地区，人烟稀少，九月飞雪。产出的灵木品质上乘，常用于制作法器。
绥安岭：北荒最长的山脉

## 西越

西南地区的统称。山高水深，相当闭塞，文化与中原多有不同。

      `
    },
    {
      id: "degrees",
      title: "修炼境界",
      date: "2026-12-27",
      excerpt: "-",
      body: `
## 筑基

修炼的基础阶段，以炼体为主，此境界者还不能使用灵力。不会明显增加寿命，但随着境界提高身体会更加强健，轻易不会受伤或患病。

## 炼气

打通基本的经脉，引气入丹田。这时可以调动，并通过修炼增加自身灵力。寿命120~200岁。可以保持相对年轻的身体状态，但总体上还是会衰老。
此阶段若过度使用灵力，容易导致境界跌落、身体受损。大多数修士止步于此。

## 化神

炼体的最高境界。打通周身经脉，调动天地灵气，与自身的灵力结合，形成内丹。寿命300~500岁，能够永驻青春。

## 还虚

以神魂修炼为主。此时元神归于虚无，可以脱离身体，即“出神”。若无意外，可以长生。

## 合道

“粉碎虚空”，不生不灭，与道合一。
真的有人曾经走到过这里吗？
      `
    },
    {
      id: "Illuminations1",
      title: "素材堆放处1",
      date: "2026-12-27",
      excerpt: "-",
      body: `
> 千金贾胡，安稳获济；吾弟穷悴，乃罹此殃，焉用尔庙为！
鬼神不畏忿怒，而畏果敢，以其诚也。君今为人果敢如是，吾所以怀畏。
——唐·袁郊《甘泽谣·韦驺》

> 李公以无由叙话，望之潸然。圆观又唱竹枝，步步前去。山长水远，尚闻歌声，词切韵高，莫知所谓。
初到寺前，歌曰：三生石上旧精魂，赏月吟风不要论。惭愧情人远相访，此身虽异性长存。寺前又歌曰：身前身后事茫茫，欲话因缘恐断肠。吴越溪山寻已遍，却回烟棹上瞿塘。
——唐·袁郊《甘泽谣·圆观》
      `
    },
    {
      id: "About forces",
      title: "修真门派",
      date: "2026-12-26",
      excerpt: "-",
      body: `
## 送潮门

齐天水离开飞星楼后建立的门派，坐落在鱼洋城外的远山上。规模很小，成员不到三十位。

## 平湖剑派

大随南方人数最多、最负盛名的仙门。以剑入道。

## 未春山

位于北荒绥安岭的深山中。尚武，以《开河刀法》闻名于世，但由于气候苦寒，门人并不多。

## 飞星楼

历史悠久的仙门，以钻研术数为务。由“洞明”、“隐光”两阁组成，洞明阁司观星推演与命术，隐光阁司卜术与堪舆。弟子全部通过占卜选出。

## 万叶堂

展家祖传的药铺兼医馆。由展琼枝接手后，开始扩张规模，并在大随各地设立分号。

## 点玉坛

精于炼制丹药、制作法器的门派。出品是修士间流传的硬通货。
      `
    },
    {
      id: "About this world",
      title: "关于燕归洲",
      date: "2026-12-26",
      excerpt: "书衔燕子青春早，剑拂仙衣白日长。",
      body: `
## 书衔燕子青春早，剑拂仙衣白日长。

一个离完善还遥遥无期的故事（世界？），一切都可能被推翻重来。
大体上是低魔低武世界观。
      `
    },
  ]
};
