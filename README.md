# 思屿 · AI 课程笔记

一个安静、清晰、适合长期整理人工智能课程笔记的静态网站。

## 功能

- 按课程分类浏览笔记
- 全文搜索与收藏
- 沉浸式 Markdown 阅读器
- 阅读进度与掌握标记
- 深色 / 浅色主题
- 在浏览器中新建笔记（保存在本机）
- 桌面端与移动端响应式布局

## 本地打开

直接双击 `index.html` 即可。也可以在目录中启动任意静态文件服务器：

```bash
python -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 发布到 GitHub Pages

1. 在 GitHub 创建名为 `ai-course-notes` 的公开仓库。
2. 推送本项目文件。
3. 进入仓库的 **Settings → Pages**。
4. 在 **Build and deployment** 中选择 **Deploy from a branch**。
5. 分支选择 `main`，目录选择 `/ (root)`，保存即可。

网站发布后通常可通过以下地址访问：

```text
https://<你的 GitHub 用户名>.github.io/ai-course-notes/
```

## 添加永久课程笔记

课程笔记数据位于 `app.js` 中的 `DEFAULT_NOTES` 数组。复制一篇笔记对象并修改以下字段即可：

```js
{
  id: "unique-note-id",
  title: "笔记标题",
  category: "dl",
  date: "2026-12-07",
  updatedAt: "2026-12-07T10:00:00+08:00",
  readingTime: 8,
  summary: "一句话摘要",
  tags: ["标签一", "标签二"],
  content: `## 正文标题

正文内容支持 Markdown。`
}
```

可用的分类 ID：`ml`、`dl`、`cv`、`nlp`、`genai`、`project`。

网页内新建的笔记会保存在当前浏览器的 `localStorage`，不会自动同步到 GitHub。
