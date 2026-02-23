<template>
  <div id="app">
    <el-container>
      <el-aside width="200px" style="background-color:  #545c64;">
        <el-menu
         :router="true"
         background-color="#545c64"
         text-color="#fff"
         active-text-color="#ffd04b"
         :default-active="activeMenu"
        >
          <el-menu-item index="/">
            <i class="el-icon-house"></i>
            <span slot="title">待办列表</span>
          </el-menu-item>
          <el-menu-item index="/todomarkdown">
            <i class="el-icon-house"></i>
            <span slot="title">待办笔记</span>
          </el-menu-item>
          <el-menu-item index="/counter">
            <i class="el-icon-film"></i>
            <span slot="title">计数器</span>
          </el-menu-item>
          <el-menu-item index="/parent">
            <i class="el-icon-phone"></i>
            <span slot="title">组件通信</span>
          </el-menu-item>
          <el-menu-item index="/upload">
            <i class="el-icon-upload"></i>
            <span slot="title">文件上传</span>
          </el-menu-item>
          <el-menu-item index="/movie">
            <i class="el-icon-film"></i>
            <span slot="title">电影搜索</span>
          </el-menu-item>

          <el-menu-item index="/shopping">
            <i class="el-icon-shopping-cart-2"></i>
            <span slot="title">购物车</span>
          </el-menu-item>

          <el-menu-item index="/carousel">
            <i class="el-icon-picture"></i>
            <span slot="title">轮播图</span>
          </el-menu-item>

        </el-menu>
      </el-aside>
      <el-container>
        <el-header style="background-color: #fff; border-bottom: 1px solid #ddd;">
          <h2>Vue 2 学习案例整合</h2>
        </el-header>

        <el-main>
          <!-- 路由出口：匹配的组件会在这里渲染 -->
          <router-view></router-view>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<script>
export default {
  name: 'App',
  computed:{
    activeMenu(){
      return this.$route.path
    }
  }
}
</script>

<style>
html,body{
  margin: 0;
  padding: 0;
  height: 100%;
}
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
.el-header {
  display: flex;
  align-items: center;
  padding: 0 20px !important;
}

.el-header h2 {
  margin: 0;
  color: #409EFF;
}

.el-aside {
  height: 100vh;
  overflow-y: auto;
}

.el-main {
  background-color: #f5f7fa;
  height: calc(100vh - 60px);
  overflow-y: auto;
}

.el-menu {
  border-right: none !important;
}

.el-submenu .el-menu-item {
  min-width: 180px !important;
}
</style>
