---
description: 如何更新代码并自动部署到 Vercel
---

每次您在本地修改了代码后，只需要执行这三步，Vercel 就会自动更新：

1.  **添加到暂存区 (Add)**
    ```bash
    git add .
    ```

2.  **提交保存 (Commit)**
    ```bash
    git commit -m "这里写您改了什么，例如：修改了标题文案"
    ```

3.  **推送到 GitHub (Push)**
    ```bash
    git push
    ```

**完成！**
只要您执行了第3步 `git push`，Vercel 就会检测到 GitHub 的变动，并自动开始构建和发布。通常 1-2 分钟后上线。
