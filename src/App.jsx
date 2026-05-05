import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [userInfo, setUserInfo] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 从后端API获取用户信息
    fetch('/api/user')
      .then(response => response.json())
      .then(data => {
        setUserInfo(data)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error fetching user info:', error)
        // 提供默认数据
        setUserInfo({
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
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <div className="loading">加载中...</div>
  }

  return (
    <div className="App">
      <nav className="navbar">
        <div className="container">
          <ul className="nav-links">
            <li><a href="#about">关于我</a></li>
            <li><a href="#skills">技能</a></li>
            <li><a href="#projects">项目经历</a></li>
            <li><a href="http://8.134.248.43/" target="_blank" rel="noopener noreferrer">Python学练考平台</a></li>
          </ul>
        </div>
      </nav>

      <header className="header">
        <div className="container">
          <h1>{userInfo.name}</h1>
          <p className="subtitle">{userInfo.major} | {userInfo.school}</p>
        </div>
      </header>

      <section className="about">
        <div className="container">
          <h2>关于我</h2>
          <p>{userInfo.bio}</p>
        </div>
      </section>

      <section className="skills">
        <div className="container">
          <h2>技能</h2>
          <div className="skills-list">
            {userInfo.skills.map((skill, index) => (
              <div key={index} className="skill-item">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="projects">
        <div className="container">
          <h2>项目经历</h2>
          <div className="projects-list">
            {userInfo.projects.map((project, index) => (
              <div key={index} className="project-item">
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>© 2024 个人介绍网站</p>
        </div>
      </footer>
    </div>
  )
}

export default App