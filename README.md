# 资料中转站小程序

基于原生微信小程序与微信云开发的个人资料整理与分享工具。

## 本地运行

1. 使用微信开发者工具导入当前项目根目录。
2. 将 `project.config.json` 中的 `appid` 替换为你自己的小程序 AppID。
3. 在微信开发者工具中开通云开发环境，并将当前项目绑定到该环境。
4. 上传并部署 `cloudfunctions/` 目录下的全部云函数。
5. 在云开发数据库中创建 `materials`、`categories`、`tags` 三个集合。

## 测试

运行：

```bash
npm test
```

## 云函数

当前项目依赖以下云函数：

- `login`
- `bootstrap-taxonomies`
- `material-query`
- `material-detail`
- `material-upsert`
- `material-delete`
- `category-upsert`
- `category-delete`
- `tag-upsert`
- `tag-delete`

## 注意事项

- 个人主体首版按个人资料整理工具申报。
- 未发布资料不应对访客可见。
- 正式送审前请替换 `touristappid` 为真实 AppID。
- 如果页面一直停在加载状态，优先检查：`AppID` 是否已替换、云开发环境是否已绑定、10 个云函数是否已全部部署。
- 首次进入如果分类和标签为空，小程序会尝试自动初始化默认分类和默认标签。
