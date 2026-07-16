# 艾兰得灵芝蛋白粉 · 小红书创作者协作中心

面向单一店铺的静态协作后台，已按产品 brief 配置小红书渠道、产品卖点、合作话术、审核清单、投流素材库和默认合作规范。

## 本地预览

直接在浏览器打开 `index.html` 即可使用。

## 部署到 Vercel

1. 将此项目推送到你自己的 GitHub 仓库。
2. 在 [Vercel](https://vercel.com/new) 导入该仓库。
3. Framework Preset 选择 `Other`，无需设置构建命令或输出目录。
4. 点击 Deploy。Vercel 会自动托管 `index.html`，并应用 `vercel.json` 的基础安全响应头。

目前所有内容在浏览器端演示运行；接入登录、内容审核记录、素材上传和真实数据存储时，建议增加 Supabase 或其他数据库服务。
