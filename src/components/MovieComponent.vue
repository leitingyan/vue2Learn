<template>
  <div class="movie-container" >
    <el-card>
      <div slot="header">
        <span>搜索电影</span>
      </div>
      <el-form :inline="true">
       <el-form-item label="电影名称:">
         <el-input
             style="width: 250px"
             type="text"
             @keyup.enter="searchMovie"
             placeholder="请输入电影名称"
             prefix-icon="el-icon-search"
             v-model="searchQuery" clearable>
         </el-input>
       </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="searchMovie" >搜索</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <div v-if="loading"  class="loading">加载中...</div>
    <div v-if="error" class="error">{{error}}</div>
    <!--搜索结果-->
    <div v-if="movies.length >0" class="result">
      <el-row :gutter="20" class="movie-row">
        <el-col
            :xs="24" :sm="12" :md="8" :lg="6" :xl="4"
            v-for="movie in movies" :key="movie.imdbID" class="movie-card">
          <el-card :body-style="{ padding: '0px' }" class="movie-detail">
            <img  class="movie-poster" :src="movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x445?text=No+Poster'" :alt="movie.Title">
            <div class="movie-info">
              <div class="movie-title">{{ movie.Title }}</div>
              <div class="movie-meta">
                <span>年份: {{ movie.Year }}</span>
                <span>类型: {{ movie.Type }}</span>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script>
import axios from 'axios'
export default {
  name:'MovieComponent',
  data(){
    return{
      searchQuery:'',
      apiKey:'4ddf6266',
      movies:[],
      loading:false,
      error:null,
      searched:false
    }
  },
  computed:{
    isSearch(){
      return this.searchQuery.trim() !== ''
    }
  },
  methods:{
    searchMovie(){
      if (!this.searchQuery.trim()) return
      this.loading = true
      this.error = false
      this.searched = true

      //使用axios 发送get请求
      axios.get('http://www.omdbapi.com/',{
        params:{
          apikey:this.apiKey,
          s:this.searchQuery.trim(),
          type:'movie' // 只搜电影类型
        }
      }).then(response=>{
        if (response.data.Response === 'True'){
          this.movies = response.data.Search || []
        }else {
          this.error =response.data.Error || '搜索失败'
          this.movies = []
        }
      }).catch(err=>{
        console.error('请求失败:', err)
        this.error = '网络请求失败，请稍后重试'
        this.movies = []
      }).finally(()=>{
        this.loading = false
      })
    }
  }
}
</script>


<style>
 .movie-container{
   width: 90%;
   margin: 0 auto;
 }
 .loading{
   margin-top: 20px;
   border-radius: 5px;
   background-color: cadetblue;
   height:  100px;
   color: white;
   font-weight: bold;
   font-size: 20px;
   display: flex;
   justify-content: center;  /* 水平居中 */
   align-items: center;/* 垂直居中（如果需要） */
 }
 .error{
   margin-top: 20px;
   border-radius: 5px;
   background-color: #e85a2f;
   height:  100px;
   color: white;
   font-weight: bold;
   font-size: 20px;
   display: flex;
   justify-content: center;  /* 水平居中 */
   align-items: center;/* 垂直居中（如果需要） */
 }
 .result{
   margin-top: 20px;
 }
 .movie-row {
   margin: 0 -10px; /* 抵消 gutter 带来的负边距影响 */
 }
 .movie-card{
   height: 100%; /* 让卡片高度占满 */
   margin-bottom: 20px;
   transition: all 0.3s;
 }
 .movie-card:hover {
   transform: translateY(-5px);
   box-shadow: 0 4px 12px rgba(0,0,0,0.15);
 }
 .movie-poster {
   width: 100%;
   height: 300px; /* 固定图片高度 */
   object-fit: cover; /* 保持图片比例，裁剪多余部分 */
   display: block;
 }

 .movie-info {
   padding: 14px;
 }

 .movie-title {
   font-size: 16px;
   font-weight: bold;
   margin-bottom: 8px;
   white-space: nowrap;
   overflow: hidden;
   text-overflow: ellipsis; /* 标题过长显示省略号 */
 }

 .movie-meta {
   display: flex;
   justify-content: space-between;
   color: #666;
   font-size: 14px;
 }

 .movie-meta span {
   background-color: #f0f2f5;
   padding: 2px 8px;
   border-radius: 4px;
 }

</style>