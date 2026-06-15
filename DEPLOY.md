# 部署指南

## 第一步：配置 Supabase（云数据库）

### 1. 创建 Supabase 项目
1. 访问 https://supabase.com/dashboard
2. 点击 "New Project"
3. 选择 Region（建议选靠近你的）
4. 设置项目名称（如：ai-security-training）
5. 设置数据库密码（保存好！）

### 2. 获取 API Keys
1. 进入 Project Settings > API
2. 复制以下信息：
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY`

### 3. 创建数据库表
1. 进入 SQL Editor
2. 粘贴 `supabase/schema.sql` 的内容
3. 点击 Run

### 4. 配置环境变量
创建 `.env.local` 文件：
```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

---

## 第二步：部署到 Vercel

### 方式一：GitHub 部署（推荐）
1. 将代码推送到 GitHub 仓库
2. 访问 https://vercel.com
3. 点击 "New Project"
4. 导入你的 GitHub 仓库
5. 添加环境变量（Supabase 的三个 key）
6. 点击 Deploy

### 方式二：CLI 部署
```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
vercel

# 设置生产环境
vercel --prod
```

---

## 第三步：配置 Vercel 环境变量

在 Vercel Project Settings > Environment Variables 添加：
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

然后重新部署。

---

## 验证部署

访问你的 Vercel URL，检查：
1. 首页是否正常显示
2. 登录/注册是否正常
3. 完成任务后数据是否保存
