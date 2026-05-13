# Pixel Survivor

一款使用原生 HTML5 Canvas + TypeScript + Vue 3 开发的像素风横版动作生存游戏。

## 🎮 游戏特性

- **原生 Canvas 渲染**：纯程序化像素风格绘制，无需外部图片资源
- **流畅 60FPS**：基于 requestAnimationFrame 的游戏循环，支持 delta time
- **物理系统**：玩家移动带加速度与摩擦力，手感丝滑
- **战斗系统**：圆形碰撞检测，多种怪物 AI
- **升级系统**：击杀怪物获得经验，升级时三选一技能强化
- **粒子特效**：击中、死亡、升级特效，视觉反馈丰富
- **响应式适配**：自动缩放适配任意屏幕尺寸

## 🕹️ 操作说明

| 按键 | 功能 |
|------|------|
| `W / ↑` | 向上移动 |
| `S / ↓` | 向下移动 |
| `A / ←` | 向左移动 |
| `D / →` | 向右移动 |
| 鼠标移动 | 瞄准方向 |
| 鼠标左键 | 射击（按住持续射击） |
| `ESC` | 暂停/继续游戏 |

## 📦 技术栈

- **游戏核心**：TypeScript + 原生 HTML5 Canvas
- **UI 框架**：Vue 3 (Composition API)
- **构建工具**：Vite
- **测试框架**：Vitest + @vue/test-utils
- **覆盖率**：V8

## 🚀 快速开始

```bash
# 安装依赖
npm install

# 开发模式运行
npm run dev

# 生产构建
npm run build

# 预览构建结果
npm run preview
```

打开浏览器访问 http://localhost:3000 即可开始游戏。

## 🧪 自动化测试体系

项目采用分层自动化测试体系，确保代码质量和可维护性。

### 测试分层

| 层级 | 目录 | 测试内容 | 运行命令 |
|------|------|----------|----------|
| 冒烟测试 | `tests/smoke/` | 核心功能快速验证 | `npm run test:smoke` |
| 单元测试 | `tests/unit/` | 纯逻辑模块 + Vue 组件 | `npm run test:unit` |
| 集成测试 | `tests/integration/` | 业务流程端到端 | 包含在 `npm run test` |

### 测试命令

```bash
# 运行所有测试
npm run test

# 仅运行冒烟测试（快速 PR 门禁）
npm run test:smoke

# 监视模式开发
npm run test:watch

# 运行并生成覆盖率报告
npm run test:coverage

# 夜间全量测试（CI 使用）
npm run test:nightly
```

### 可测试性设计

为了保障测试的确定性和可重复性，项目采用以下设计：

1. **纯逻辑解耦**：将游戏核心逻辑从 Canvas 渲染中分离到 `src/game/pure/`
   - `Vector2.ts` - 向量计算（纯函数）
   - `Collision.ts` - 碰撞检测（纯函数）
   - `Physics.ts` - 物理系统（加速度/摩擦力）
   - `ExperienceSystem.ts` - 经验升级系统
   - `CombatSystem.ts` - 战斗系统
   - `Random.ts` - 确定性随机数生成器

2. **确定性 RNG**：使用固定种子的线性同余生成器
   ```typescript
   const rng = new DeterministicRandom(42)
   rng.next()  // 相同种子，结果可复现
   ```

3. **Given-When-Then 风格**：所有验收用例采用清晰的三段式结构

## 🔄 CI/CD 流水线

项目配置了 GitHub Actions 自动化流水线：

### PR 门禁 (`.github/workflows/ci.yml`)

- **触发条件**：Push 到 main/develop 分支、Pull Request
- **执行步骤**：
  1. 安装依赖 (`npm ci`)
  2. 冒烟测试（< 1 秒）
  3. TypeScript 类型检查
  4. 全量测试 + 覆盖率报告
  5. 生产构建验证

### 夜间全量测试 (`.github/workflows/nightly.yml`)

- **触发条件**：每天凌晨 2:00 自动运行 + 手动触发
- **额外内容**：
  - 构建产物大小分析
  - 详细 JSON 测试报告
  - 性能基准测试扩展点

## 📁 项目结构

```
pixel-survivor/
├── src/
│   ├── components/          # Vue 3 UI 组件
│   │   ├── GameCanvas.vue   # 游戏主容器
│   │   ├── GameHUD.vue      # 生命值/经验条
│   │   ├── LevelUpModal.vue # 升级技能选择
│   │   ├── StartMenu.vue    # 开始菜单
│   │   └── GameOverModal.vue# 游戏结束
│   ├── game/                # 游戏核心逻辑
│   │   ├── pure/            # 纯逻辑模块（可测试）
│   │   │   ├── Vector2.ts
│   │   │   ├── Collision.ts
│   │   │   ├── Physics.ts
│   │   │   ├── ExperienceSystem.ts
│   │   │   ├── CombatSystem.ts
│   │   │   └── Random.ts
│   │   ├── GameEngine.ts    # 游戏主循环
│   │   ├── Player.ts        # 玩家系统
│   │   ├── Monster.ts       # 怪物系统
│   │   ├── Bullet.ts        # 子弹系统
│   │   ├── ExperienceOrb.ts # 经验球
│   │   ├── ParticleSystem.ts# 粒子特效
│   │   └── Skills.ts        # 技能系统
│   ├── types/               # TypeScript 类型定义
│   ├── App.vue
│   └── main.ts
├── tests/
│   ├── smoke/               # 冒烟测试
│   ├── unit/                # 单元测试
│   │   ├── components/      # Vue 组件测试
│   │   └── *.test.ts        # 纯逻辑测试
│   └── integration/         # 集成测试
├── .github/workflows/
│   ├── ci.yml               # PR 门禁流水线
│   └── nightly.yml          # 夜间全量测试
├── vitest.config.ts         # Vitest 配置
├── vite.config.ts           # Vite 配置
└── package.json
```

## 🎯 技能列表

| 技能 | 效果 |
|------|------|
| 生命强化 | 最大生命值 +20，恢复全部生命 |
| 伤害强化 | 子弹伤害 +5 |
| 速度提升 | 移动速度 +50 |
| 射速提升 | 射击间隔 -30ms |
| 弹速提升 | 子弹速度 +100 |
| 巨型子弹 | 子弹大小 +3 |
| 多重射击 | 每次射击多发射一颗子弹 |
| 生命恢复 | 恢复 30 点生命值 |

## 📝 开发注意事项

- 所有纯逻辑模块避免依赖浏览器 API，便于单元测试
- 新增游戏逻辑优先考虑是否可以抽离为纯函数
- 新增功能必须配套单元测试或集成测试
- 提交 PR 前确保冒烟测试通过

## 📄 License

MIT License
