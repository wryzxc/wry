# 个人介绍网站

这是一个基于React和Express的个人介绍网站，用于展示个人信息、技能和项目经历。

## 技术栈

- **前端**：React、Vite、CSS3
- **后端**：Express
- **版本控制**：Git

## 项目结构

```
.
├── src/
│   ├── App.jsx          # 主应用组件
│   ├── App.css          # 应用样式
│   ├── main.jsx         # 应用入口
│   └── index.css        # 全局样式
├── server.js            # 后端服务器
├── package.json         # 项目依赖
├── vite.config.js       # Vite配置
├── index.html           # HTML入口
└── .gitignore           # Git忽略文件
```

## 功能特性

- 个人信息展示
- 技能展示
- 项目经历展示
- 响应式设计，适配不同屏幕尺寸
- 前后端分离架构

## 如何运行

### 安装依赖

```bash
npm install
```

### 开发模式运行

```bash
# 启动前端开发服务器
npm run dev

# 启动后端服务器
npm start
```

### 构建生产版本

```bash
npm run build
```

## 访问方式

- 本地访问：http://localhost:3000
- GitHub仓库：https://github.com/username/personal-portfolio

## API接口

- `GET /api/user` - 获取用户信息

## 数据结构

```json
{
  "name": "张三",
  "major": "商务数据分析与应用",
  "school": "广东科学技术职业学院商学院",
  "bio": "热爱数据分析，擅长使用Python和SQL进行数据处理和分析",
  "skills": ["Python", "SQL", "Excel", "Tableau", "Power BI"],
  "projects": [
    {
      "name": "电商平台销售数据分析",
      "description": "使用Python分析电商平台销售数据，发现销售趋势和客户行为模式",
      "technologies": ["Python", "Pandas", "Matplotlib"]
    },
    {
      "name": "社交媒体用户分析",
      "description": "分析社交媒体用户数据，为营销策略提供数据支持",
      "technologies": ["SQL", "Tableau"]
    }
  ]
}
```
