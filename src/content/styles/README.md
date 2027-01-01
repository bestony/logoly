# 风格的说明文字

每种风格有一个说明页，例如 `/overlap` 和 `/zh/overlap`。文字写在这里，一种风格一个文件夹，一种语言一个文件：

```
src/content/styles/overlap/zh.md   → logoly.pro/zh/overlap
src/content/styles/overlap/en.md   → logoly.pro/overlap
```

文件夹名是网址里的风格名，见 `src/engine/engine.js` 里的 `STYLES`。文件名是语言，见 `src/i18n/locales.ts`。

有了文字，这个页面就会自己放进网站地图，让搜索引擎收录；没有文字的页面不收录。每种语言各算各的，写了哪种就收录哪种。

支持的写法：

```
# 页面标题，不写就用风格的名字

第一段也会用作搜索结果里的简介。

## 小标题

- 列表
- **加粗**和[链接](https://example.com)，站内链接写成 [隐私政策](/privacy)
```

制作页（例如 `/overlap/make`）上通往说明页的链接，以及它自己的标题和简介，写在 `src/i18n/style-pages.ts`。写了说明之后记得也在那里加上，不然站内没有链接通到这里。
