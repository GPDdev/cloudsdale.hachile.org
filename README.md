<div align="center">

<img src="assets/mark.png" alt="" width="58">

# Cloudsdale 云中城

天蓝晨风（Skyblue Mornbreeze / Pegasus Bluie）和朋友们在云上的家。

[![Pages](https://img.shields.io/badge/GitHub_Pages-Cloudsdale-287ad0)](https://cloudsdale.hachile.org/)
[![License](https://img.shields.io/badge/code-MIT-25876a)](LICENSE)
[![Node](https://img.shields.io/badge/Node.js-22.12%2B-387c45)](src/build.mjs)

[首页](https://cloudsdale.hachile.org/) / [云上站点](https://cloudsdale.hachile.org/sites/) / [小马社群](https://cloudsdale.hachile.org/groups/) / [朋友们](https://cloudsdale.hachile.org/#friends)

</div>

[浏览](#浏览) / [本地预览](#本地预览) / [维护](#维护) / [素材与授权](#素材与授权)

## 浏览

这里把散落在多个站点的画作、朋友和社群放在一起。首页可以打开画册，查看友链并联系站主。站点目录收录 7 个站点，社群目录收录 30 个 QQ 群，可按兴趣筛选、按原名或群号搜索，点击号码复制。群号与备注保留原始记录，收录不代表当前开放加入。

网站独立运行，无账号、登录或后端服务。搜索在当前页面内匹配，筛选条件写入当前地址，分享链接前可清空搜索框。图像、字体、脚本均由本站提供。

简体中文使用根路径，繁體中文、English、日本語、한국어、Deutsch、Français、Italiano 分别使用 `/fz/`、`/en/`、`/ja/`、`/ko/`、`/de/`、`/fr/`、`/it/`。切换时保留页面，例如 `/sites/fr/` 和 `/groups/ja/`。前缀式链接如 `/en/sites/` 会转到对应的后缀式地址。

## 本地预览

仓库已包含生成好的 HTML。在仓库根目录运行以下命令，并打开 [本地首页](http://127.0.0.1:8080/)。

```sh
python -m http.server 8080 --bind 127.0.0.1
```

## 维护

联系方式和友链入口由 `src/build.mjs` 生成。修改后确认链接仍由预期的站主使用，并重新构建所有语言页面。

生成脚本使用 Node.js 22.12 或更新版本，无需安装依赖。修改源文件后重新生成并检查输出。

```sh
node src/build.mjs
node --check assets/site.js
node --test src/check.test.mjs
git diff --check
```

| 文件 | 内容 |
| --- | --- |
| `src/build.mjs` | 页面布局、导航、友链、语言路由 |
| `src/words.mjs` | 八种语言的界面文字 |
| `src/groups.json` | QQ 群原名、群号和备注 |
| `src/catalog.mjs` | 站点介绍、社群分类和多语言名称 |
| `assets/` | 样式、交互、字体和绘画 |

欢迎提交纠错。新增群聊时请确认群号可公开，同时维护群号对应的分类和译名。提交前一并检查手机窄屏、语言切换、群号复制及空搜索结果。静态页面和源码一起提交，由 GitHub Pages 从 `main` 根目录发布，保留 `CNAME` 与 `.nojekyll`。

## 素材与授权

角色设定见 [Pony](https://pony.hachile.org/)，画作和云海来自[云中城小屋](https://cloud.hachile.org/)，友链来自 [Sky](https://sky.hachile.org/)。插画、角色和标记的权利归各自权利人。原创网页代码使用 [MIT 许可证](LICENSE)，不包括上述美术素材。随站点分发的 [Leckerli One](assets/fonts/OFL-leckerli-one.txt) 和 [Nunito](assets/fonts/OFL-nunito.txt) 分别遵守其 SIL Open Font License。
