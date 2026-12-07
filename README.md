# 拾光词屿 · 时代少年团背单词

一个纯前端、纯本地的背单词单页应用，打开就是一个愿意坐下来的学习角落。

**零依赖**：原生 HTML / CSS / JS，不需要 Node、不需要构建、不联网也能用。

```bash
git clone https://github.com/XT512/shiguangciyu.git
cd shiguangciyu
# 双击 index.html 即可，或者：
python -m http.server 8000   # 然后访问 http://localhost:8000
```

## 功能

| 模块 | 说明 |
| --- | --- |
| 首页 | 选一位伴读成员，看今日计划、连续打卡、学习档案 |
| 背单词 | 四六级核心词 120 个（6 单元：四级 4 单元 + 六级 2 单元），四选一，答对累计「心动值」 |
| 词库 | 按单元浏览全部单词，点击可朗读，显示掌握状态 |
| 心动剧场 | 七封原创信件，读完 +3 心动值 |
| 我的 | 学习统计、每日目标、朗读语速、清空进度 |

## 交互细节

- 键盘 `1` `2` `3` `4` 选答案，`Enter` 进入下一个词。
- 单词用浏览器 `speechSynthesis`（en-US）朗读，需要系统装有英文语音包。
- 答错的词自动进入「复习错词」队列；每日目标达成后计入连续打卡。
- 进度用 `localStorage` 保存在本机（key：`shiguangciyu_v1`），换浏览器或清缓存会重新开始。
- 路由为 hash 路由：`#/home` `#/study` `#/library` `#/theater` `#/me`。

## 目录结构

```
shiguangciyu/
├─ index.html            # 页面结构（约 200 行）
├─ assets/
│  ├─ css/style.css      # 全部样式（米白纸质 + 玻璃卡 + 宋体大字）
│  ├─ js/data.js         # 数据层：120 个四六级词、6 个单元、7 位成员与剧场文案
│  ├─ js/app.js          # 逻辑层：状态 / 路由 / 渲染 / 交互
│  └─ members/           # 成员照片目录（见下节说明，默认不含图片）
├─ LICENSE
└─ README.md
```

## 素材说明（重要）

- **成员照片未随仓库分发**。仓库里没有 `assets/members/*.jpg`，这是故意的：公开再分发他人照片涉及肖像权与版权。
  缺少图片时页面会自动降级——头像显示姓氏首字、插画位置显示渐变底色，功能完全不受影响。
  想还原完整效果，把你自己的图片按下面的文件名放进 `assets/members/`：

  ```
  mjq.jpg  dcx.jpg  syx.jpg  lyw.jpg  zzy.jpg  yhx.jpg  hjl.jpg
  ```

  建议 3:4 竖版、宽 720px 左右，页面会自动裁切。
- 词库为自建的四六级常用词表（四级 80 词 + 六级 40 词），释义与例句人工整理，可自由替换 `assets/js/data.js` 里的 `VOCAB_TEXT`。
- 剧场信件为原创虚构内容，仅用于学习陪伴，不代表任何艺人本人的言行。
- 本项目为同人向学习工具，与任何经纪公司无关，请勿商用。

## 自定义

- **换词库**：`data.js` 中 `VOCAB_TEXT` 每行一个词，格式 `单词|音标|中文释义|英文例句|中文译文`，每 20 个词自动归为一个单元，同步改 `UNIT_NAMES` / `UNIT_LEVEL` 即可。
- **换成员**：`data.js` 中 `MEMBERS` 数组，含姓名、关键词、tint 主色、三页信件文案。
- **换配色**：`style.css` 顶部 `:root` 里的 CSS 变量（`--paper` `--gold` `--ink` 等）。

## License

代码以 MIT 协议开源，见 [LICENSE](LICENSE)。照片、艺人姓名与相关形象权利归各自权利人所有，不在本协议授权范围内。
