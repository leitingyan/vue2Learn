
<template>
  <div class="child-b-container">
    <h3>子组件 B(显示数据)</h3>
    <!-- 显示接收到的数据   -->
    <div class="display-area">
      <p class="label">当前接收到数据：</p>
      <div class="message-display">
        {{message}}
      </div>
    </div>
    <!-- 数据显示统计   -->
    <div class="stats">
      <p>数据长度：<span class="stat-value">{{messageLength }}</span></p>
      <p>是否包含"更新"：<span class="stat-value">{{ hasUpdateWord ? '是' : '否'  }}</span></p>
      <p>大写形式：<span class="stat-value">{{ uppercaseMessage }}</span></p>
    </div>
    <!-- 更新事件戳   -->
    <p class="update-time" v-if="lastUpdate">
      最后更新：{{lastUpdate}}
    </p>
  </div>
</template>

<script>
export default {
  name:'ChildB',
  props:{
    message:{
      type:String,
      required:true,
      default:''
    }
  },
  data(){
    return{
      lastUpdate:'' // 记录最后更新时间
    }
  },
  computed:{
    //计算属性：消息长度
    messageLength(){
      return this.message.length
    },
    //计算属性：是否包含更新
    hasUpdateWord(){
      return this.message.includes('更新')
    },
    //计算属性：大写形式
    uppercaseMessage(){
      return this.message.toUpperCase()
    }
  },
  watch:{
    message(newVal,oldVal){
      if (newVal!==oldVal){
        this.lastUpdate = new Date().toLocaleTimeString()
        console.log('ChildB:数据已更新',newVal)
      }
    }
  },
  //组件挂载时记录时间
  mounted() {
    this.lastUpdate = new Date().toLocaleTimeString()
  }
}
</script>

<style>
 .child-b-container{
   background-color: #e3f2fd;
   padding: 20px;
   border-radius: 8px;
   border-left: 4px solid #2196F3;
 }

 h3{
   color: #1565C0;
   margin-top: 0;
   margin-bottom: 15px;
 }
 .display-area{
   background-color: white;
   padding: 15px;
   border-radius: 4px;
   margin-bottom: 15px;
 }
 .label{
   margin: 0 0 10px 0;
   color: #666;
 }
 .message-display{
   font-size: 18px;
   color: #2196F3;
   font-weight: bold;
   padding: 10px;
   background-color: #f5f5f5;
   border-radius: 4px;
   word-break: break-all;
 }
 .stats{
   background-color: white;
   padding: 15px;
   border-radius: 4px;
   margin-bottom: 10px;
 }

 .stats p{
   margin: 5px 0;
   color: #555;
 }

 .stat-value{
   color: #2196F3;
   font-weight: bold;
   margin-left: 5px;
 }
 .update-time{
   text-align: right;
   color: #999;
   font-size: 12px;
   margin: 5px 0 0 0;
 }
</style>