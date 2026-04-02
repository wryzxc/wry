import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 3000

// 静态文件服务
app.use(express.static(path.join(__dirname, 'dist')))

// API路由
app.get('/api/user', (req, res) => {
  res.json({
    name: '张三',
    major: '商务数据分析与应用',
    school: '广东科学技术职业学院商学院',
    bio: '热爱数据分析，擅长使用Python和SQL进行数据处理和分析',
    skills: ['Python', 'SQL', 'Excel', 'Tableau', 'Power BI'],
    projects: [
      {
        name: '电商平台销售数据分析',
        description: '使用Python分析电商平台销售数据，发现销售趋势和客户行为模式',
        technologies: ['Python', 'Pandas', 'Matplotlib']
      },
      {
        name: '社交媒体用户分析',
        description: '分析社交媒体用户数据，为营销策略提供数据支持',
        technologies: ['SQL', 'Tableau']
      }
    ]
  })
})

// 处理所有其他路由，返回index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'))
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
