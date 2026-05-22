# Todo App V1 - 技术架构文档

## 1. 系统架构概述

### 1.1 架构图

```
┌─────────────────────────────────────────────────────────┐
│                      Vercel (部署平台)                    │
├─────────────────────────────────────────────────────────┤
│  ┌───────────────────┐    ┌───────────────────────────┐  │
│  │   React Frontend   │◄──►│   Express API Server      │  │
│  │   (TypeScript)     │    │   (Node.js)               │  │
│  │   TailwindCSS      │    │   JWT Middleware          │  │
│  └───────────────────┘    └─────────────┬─────────────┘  │
│                                         │                │
│                              ┌──────────▼──────────┐     │
│                              │   SQLite Database    │     │
│                              │   (users, todos)     │     │
│                              └─────────────────────┘     │
└─────────────────────────────────────────────────────────┘
```

### 1.2 技术选型理由
- **React**: 组件化开发，生态成熟
- **TypeScript**: 类型安全，提升代码质量
- **TailwindCSS**: 原子化 CSS，快速构建 UI
- **Express**: 轻量级后端框架
- **JWT**: 无状态认证，适合分布式部署
- **SQLite**: 零配置数据库，适合 Vercel Serverless 部署

---

## 2. 项目结构

```
todo-app-v1/
├── PRD.md                          # 产品需求文档
├── ARCHITECTURE.md                 # 技术架构文档
├── backend/                        # 后端服务
│   ├── package.json
│   ├── tsconfig.json
│   ├── src/
│   │   ├── index.ts               # 入口文件
│   │   ├── config/
│   │   │   └── database.ts        # 数据库配置
│   │   ├── middleware/
│   │   │   └── auth.ts            # JWT 认证中间件
│   │   ├── routes/
│   │   │   ├── auth.ts            # 认证路由
│   │   │   ├── todos.ts           # 任务路由
│   │   │   └── user.ts            # 用户路由
│   │   ├── controllers/
│   │   │   ├── authController.ts  # 认证控制器
│   │   │   ├── todoController.ts  # 任务控制器
│   │   │   └── userController.ts  # 用户控制器
│   │   └── utils/
│   │       └── index.ts           # 工具函数
│   └── data/                      # SQLite 数据库文件
│       └── todo.db
│
└── frontend/                       # 前端应用
    ├── package.json
    ├── tsconfig.json
    ├── tailwind.config.js
    ├── vite.config.ts
    ├── index.html
    └── src/
        ├── main.tsx               # 入口文件
        ├── App.tsx                # 根组件
        ├── api/
        │   ├── client.ts          # API 客户端
        │   ├── auth.ts            # 认证 API
        │   └── todos.ts           # 任务 API
        ├── components/
        │   ├── Login.tsx          # 登录组件
        │   ├── Register.tsx       # 注册组件
        │   ├── Dashboard.tsx      # 主面板
        │   ├── Profile.tsx        # 个人资料
        │   ├── TodoList.tsx       # 任务列表
        │   ├── TodoItem.tsx       # 任务项
        │   ├── TodoForm.tsx       # 任务表单
        │   ├── Filters.tsx        # 筛选器
        │   └── Stats.tsx          # 统计面板
        ├── hooks/
        │   └── useAuth.ts         # 认证 Hook
        ├── context/
        │   └── AuthContext.tsx    # 认证上下文
        ├── types/
        │   └── index.ts           # TypeScript 类型定义
        └── utils/
            └── index.ts           # 工具函数
```

---

## 3. 数据库设计

### 3.1 数据库初始化

```sql
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS todos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  category TEXT DEFAULT 'life',
  priority TEXT DEFAULT 'medium',
  is_completed BOOLEAN DEFAULT 0,
  due_date DATETIME DEFAULT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

### 3.2 索引优化

```sql
CREATE INDEX IF NOT EXISTS idx_todos_user_id ON todos(user_id);
CREATE INDEX IF NOT EXISTS idx_todos_category ON todos(category);
CREATE INDEX IF NOT EXISTS idx_todos_priority ON todos(priority);
CREATE INDEX IF NOT EXISTS idx_todos_is_completed ON todos(is_completed);
```

---

## 4. API 设计

### 4.1 认证模块

| 方法 | 路径 | 描述 | 认证 |
|------|------|------|------|
| POST | `/api/auth/register` | 用户注册 | 否 |
| POST | `/api/auth/login` | 用户登录 | 否 |

### 4.2 用户模块

| 方法 | 路径 | 描述 | 认证 |
|------|------|------|------|
| GET | `/api/user/profile` | 获取个人资料 | 是 |
| PUT | `/api/user/profile` | 更新个人资料 | 是 |
| PUT | `/api/user/password` | 修改密码 | 是 |

### 4.3 任务模块

| 方法 | 路径 | 描述 | 认证 |
|------|------|------|------|
| GET | `/api/todos` | 获取任务列表 | 是 |
| GET | `/api/todos/stats` | 获取统计信息 | 是 |
| POST | `/api/todos` | 创建任务 | 是 |
| PUT | `/api/todos/:id` | 更新任务 | 是 |
| DELETE | `/api/todos/:id` | 删除任务 | 是 |
| PATCH | `/api/todos/:id/toggle` | 切换完成状态 | 是 |

### 4.4 请求/响应示例

#### 用户注册
```json
// POST /api/auth/register
// Request:
{
  "username": "testuser",
  "password": "123456"
}

// Response 201:
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": 1,
      "username": "testuser",
      "created_at": "2024-01-01T00:00:00Z"
    }
  }
}
```

#### 创建任务
```json
// POST /api/todos
// Request:
{
  "title": "完成项目文档",
  "description": "编写PRD和技术架构文档",
  "category": "work",
  "priority": "high",
  "due_date": "2024-12-31"
}

// Response 201:
{
  "success": true,
  "data": {
    "id": 1,
    "title": "完成项目文档",
    "description": "编写PRD和技术架构文档",
    "category": "work",
    "priority": "high",
    "is_completed": false,
    "due_date": "2024-12-31",
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

#### 获取任务列表（带筛选）
```
// GET /api/todos?category=work&priority=high&is_completed=false&search=文档

// Response 200:
{
  "success": true,
  "data": {
    "todos": [...],
    "total": 10,
    "stats": {
      "total": 20,
      "completed": 8,
      "pending": 12,
      "by_category": { "work": 10, "life": 5, "study": 5 },
      "by_priority": { "high": 5, "medium": 10, "low": 5 }
    }
  }
}
```

---

## 5. 前端架构

### 5.1 路由设计

```typescript
const routes = [
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/dashboard', component: Dashboard, auth: true },
  { path: '/profile', component: Profile, auth: true },
  { path: '*', redirect: '/dashboard' }
];
```

### 5.2 状态管理
- 使用 React Context + Hooks 进行状态管理
- `AuthContext` 管理用户认证状态
- 任务状态通过 API 调用 + 本地状态管理

### 5.3 组件层次结构

```
App
├── AuthProvider
│   └── Router
│       ├── Login
│       ├── Register
│       ├── Dashboard
│       │   ├── Header
│       │   │   ├── Logo
│       │   │   ├── SearchBar
│       │   │   └── UserMenu
│       │   ├── Sidebar
│       │   │   ├── Filters
│       │   │   └── Stats
│       │   ├── TodoList
│       │   │   └── TodoItem (x N)
│       │   └── TodoForm (Modal)
│       └── Profile
│           ├── UserInfo
│           └── PasswordForm
```

### 5.4 类型定义

```typescript
interface User {
  id: number;
  username: string;
  created_at: string;
  updated_at: string;
}

interface Todo {
  id: number;
  user_id: number;
  title: string;
  description: string;
  category: 'work' | 'life' | 'study';
  priority: 'high' | 'medium' | 'low';
  is_completed: boolean;
  due_date: string | null;
  created_at: string;
  updated_at: string;
}

interface TodoFilters {
  category?: string;
  priority?: string;
  is_completed?: boolean;
  search?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
```

---

## 6. 安全设计

### 6.1 密码安全
- 使用 bcrypt 进行密码哈希
- 盐值轮数：10

### 6.2 JWT 安全
- 密钥通过环境变量配置
- Token 有效期：24 小时
- 使用 HTTPS 传输

### 6.3 数据隔离
- 所有 SQL 查询都通过 user_id 进行数据隔离
- 使用参数化查询防止 SQL 注入

### 6.4 CORS 配置
- 配置允许的域名白名单
- 支持认证请求的跨域

---

## 7. 部署方案

### 7.1 Vercel 部署结构

```
vercel.json
{
  "builds": [
    { "src": "frontend/package.json", "use": "@vercel/static-build" },
    { "src": "backend/src/index.ts", "use": "@vercel/node" }
  ],
  "routes": [
    { "src": "/api/(.*)", "dest": "backend/src/index.ts" },
    { "src": "/(.*)", "dest": "frontend/$1" }
  ]
}
```

### 7.2 环境变量

```env
# 后端
JWT_SECRET=your-secret-key-here
NODE_ENV=production
DATABASE_PATH=./data/todo.db

# 前端
VITE_API_URL=/api
```

---

## 8. 开发规范

### 8.1 代码风格
- 使用 ESLint + Prettier 进行代码格式化
- TypeScript 严格模式

### 8.2 命名规范
- 文件名：camelCase 或 PascalCase（组件）
- 变量名：camelCase
- 常量：UPPER_SNAKE_CASE
- 类型/接口：PascalCase

### 8.3 Git 提交规范
- `feat`: 新功能
- `fix`: 修复 bug
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建/工具相关

---

## 9. 错误处理

### 9.1 后端错误响应格式

```json
{
  "success": false,
  "error": {
    "code": "AUTH_FAILED",
    "message": "用户名或密码错误"
  }
}
```

### 9.2 前端错误处理
- API 错误统一拦截
- 用户友好的错误提示
- 网络异常处理

---

## 10. 性能优化

### 10.1 前端优化
- React.memo 优化组件渲染
- 虚拟滚动（任务列表过长时）
- 图片懒加载
- 代码分割

### 10.2 后端优化
- 数据库索引优化
- 查询参数化
- 响应缓存（静态数据）
