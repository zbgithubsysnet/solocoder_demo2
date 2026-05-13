<template>
  <div class="start-menu">
    <div class="menu-content">
      <h1 class="game-title">Pixel Survivor</h1>
      <p class="game-subtitle">像素幸存者</p>
      
      <div class="instructions">
        <h3>操作说明</h3>
        <ul>
          <li><span class="key">W A S D</span> 或 <span class="key">方向键</span> - 移动</li>
          <li><span class="key">鼠标移动</span> - 瞄准</li>
          <li><span class="key">鼠标左键</span> - 射击</li>
          <li><span class="key">ESC</span> - 暂停</li>
        </ul>
      </div>

      <button class="start-btn" @click="$emit('start')">
        开始游戏
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineEmits<{
  start: []
}>()
</script>

<style scoped>
.start-menu {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 500;
}

.menu-content {
  text-align: center;
}

.game-title {
  font-size: 72px;
  color: #FFD700;
  margin: 0 0 10px 0;
  text-shadow: 0 0 30px rgba(255, 215, 0, 0.8), 4px 4px 0 #8B6914;
  font-family: 'Courier New', monospace;
  letter-spacing: 4px;
}

.game-subtitle {
  font-size: 24px;
  color: #aaa;
  margin: 0 0 50px 0;
  font-family: 'Courier New', monospace;
}

.instructions {
  background: rgba(50, 50, 80, 0.5);
  border: 2px solid #4a4a6a;
  border-radius: 12px;
  padding: 30px 50px;
  margin-bottom: 50px;
}

.instructions h3 {
  color: #fff;
  margin: 0 0 20px 0;
  font-size: 20px;
  font-family: 'Courier New', monospace;
}

.instructions ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.instructions li {
  color: #ccc;
  margin: 15px 0;
  font-size: 16px;
  font-family: 'Courier New', monospace;
}

.key {
  display: inline-block;
  background: #333;
  border: 1px solid #555;
  border-radius: 4px;
  padding: 4px 10px;
  color: #FFD700;
  font-weight: bold;
}

.start-btn {
  background: linear-gradient(180deg, #FFD700 0%, #FFA500 100%);
  border: none;
  border-radius: 8px;
  padding: 20px 80px;
  font-size: 24px;
  color: #1a1a2e;
  font-weight: bold;
  cursor: pointer;
  font-family: 'Courier New', monospace;
  transition: all 0.3s ease;
  box-shadow: 0 4px 0 #8B6914;
}

.start-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 0 #8B6914;
}

.start-btn:active {
  transform: translateY(2px);
  box-shadow: 0 2px 0 #8B6914;
}
</style>
