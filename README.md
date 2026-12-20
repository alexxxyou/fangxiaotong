# 纺小通产品介绍页

这是一个纯静态单页，灵感来自「泥工」产品页的结构（hero / widgets / features / privacy / FAQ），文案、视觉和手机截图都换成了「纺小通」自己的内容。

## 本地预览

在项目根目录（`campus-app`）执行：

```powershell
python -m http.server 8787 --bind 127.0.0.1 --directory website
```

然后打开：<http://127.0.0.1:8787/>

## 当前公网地址

- 国内主站（ReTiHe）：<https://fangxiaotong.rth1.xyz/>
- GitHub Pages 备用：<https://alexxxyou.github.io/fangxiaotong/>（源仓库：<https://github.com/alexxxyou/fangxiaotong>）
- APK 国内直链（Gitee Release）：<https://gitee.com/thinkkkkkk/fangxiaotong/releases/download/v1.3.6/fangxiaotong-v1.3.6-android.apk>
- 更新清单：<https://fangxiaotong.rth1.xyz/update.json>（Gitee 备用：<https://gitee.com/thinkkkkkk/fangxiaotong/raw/master/update.json>）

页面不需要构建、不依赖 CDN、没有外部字体或脚本，直接部署整个 `website/` 目录即可。下载按钮直接指向 Gitee Release 附件；热铁盒只负责页面，不再存放 57 MB 的 APK。

## 发布前需要更新的内容

1. 在 Gitee 仓库 `thinkkkkkk/fangxiaotong` 的「发行版」新建版本标签，并上传 APK 附件（当前 v1.3.6 构建号 22 覆盖原 `fangxiaotong-v1.3.6-android.apk`）。
2. 更新 `update.json` 的 `version`、`versionCode`、`apkUrl`、`size` 和 `sha256`；同时同步到 Gitee 仓库根目录的 `update.json`。
3. 把 `index.html` 里 `#apkSize` 和 `#apkSha` 替换为最终 APK 的大小和 SHA-256；当前 v1.3.6 已填：60,339,262 字节 / `A10F863001DEE7A914B225AC061C57733FB048AFFD3123C80D98AD6F4B541F03`。
4. 如果版本号变化，同步更新页面上的 `v1.3.6` 和下载链接里的文件名。
5. 把最终真机截图替换到 `website/assets/`：
   - `app-timetable.png`：本周课表（完整地点；状态栏通知小图标已清除、灵动岛为纯黑）
   - `app-homework.png`：学习通作业页（作业/随堂练习两个子栏目）
   - 可选：其他功能截图

## 部署

- **ReTiHe 主站**：把 `website/` 中除旧 APK 外的文件放进部署目录，用热铁盒官方 CLI 上传。不要包含 `.apk`（单文件限制 4 MB）。
- **GitHub Pages 备用**：把 `website/` 的页面、截图和 `update.json` 同步到 `alexxxyou/fangxiaotong` 仓库根目录。
- 静态站也可以放到服务器 Nginx / Caddy 或对象存储静态站点；若走 GitHub Pages，可以保留空的 `.nojekyll` 文件。

页面中的深浅色切换依赖浏览器本地存储；首次打开跟随系统 `prefers-color-scheme`。
