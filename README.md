# 纺小通产品介绍页

这是一个纯静态单页，灵感来自「泥工」产品页的结构（hero / widgets / features / privacy / FAQ），文案、视觉和手机截图都换成了「纺小通」自己的内容。

## 本地预览

在项目根目录（`campus-app`）执行：

```powershell
python -m http.server 8787 --bind 127.0.0.1 --directory website
```

然后打开：<http://127.0.0.1:8787/>

## 当前公网地址

- 页面：<https://alexxxyou.github.io/fangxiaotong/>
- 源仓库：<https://github.com/alexxxyou/fangxiaotong>

该仓库只包含 `website/` 的发布内容（页面、截图、APK）；更新页面时同步更新该仓库即可重新构建。GitHub Pages 源为 `main` 分支根目录，已启用 HTTPS。

页面不需要构建、不依赖 CDN、没有外部字体或脚本，直接部署整个 `website/` 目录即可。

## 发布前需要更新的内容

1. 构建 APK 后，把安装包放到 `website/assets/fangxiaotong-v1.3.1.apk`。该文件当前已经存在，但 `.gitignore` 忽略了 `website/assets/*.apk`（避免把 56 MB 二进制塞进仓库）；部署时请连同这个文件一起上传。
2. 把 `index.html` 里 `#apkSize` 和 `#apkSha` 的占位文本替换为最终 APK 的大小和 SHA-256。当前 v1.3.1 已填：56.7 MB / `77BCE7CA01C1BC2070880DF0596CC8354B240D779DF89755B52D5BF8B78693F3`。
3. 如果版本号变化，同步更新页面上的 `v1.3.1` 和 APK 文件名。
4. 把最终真机截图替换到 `website/assets/`：
   - `app-timetable.png`：本周课表（完整地点；状态栏通知小图标已清除、灵动岛为纯黑）
   - `app-homework.png`：学习通作业页（作业/随堂练习两个子栏目）
   - 可选：其他功能截图

## 部署

当前已部署在 GitHub Pages。静态站也可以放到服务器 Nginx / Caddy 或对象存储静态站点；若走 GitHub Pages，可以保留空的 `.nojekyll` 文件。

页面中的深浅色切换依赖浏览器本地存储；首次打开跟随系统 `prefers-color-scheme`。
