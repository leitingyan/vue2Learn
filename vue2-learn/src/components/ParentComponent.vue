<template>
  <div class="parent-container">
    <h1>父子组件通信实例</h1>
    <!-- 传递给子组件的数据   -->
    <div class="parent-data">
      <h3>父组件数据：</h3>
      <p class="data-show">{{parentMessage}}</p>
    </div>
    <!-- 使用子组件ChildA，传递数据和接收事件   -->
    <ChildA
      :message="parentMessage"
      @update-message="handleUpdateMessage"
    />
    <!-- 使用子组件ChildB,只传递数据  -->
    <ChildB  :message="parentMessage"/>
    <!-- 额外的控制按钮 -->
    <div class="parent-actions">
      <button @click="resetMessage" class="reset-btn">重置数据</button>
    </div>
  </div>
</template>

<script>
import ChildA from "@/components/ChildA.vue";
import ChildB from "@/components/ChildB.vue";

export default {
  name:'ParentComponent',
  components: {
    ChildB,
    ChildA
  },
  data(){
    return{
      parentMessage: '这是来自父组件的初始数据'
    }
  },
  methods:{
    // 接收子组件A传递过来的新数据并更新
    handleUpdateMessage(newMessage){
      this.parentMessage = newMessage;
    },
    resetMessage(){
      this.parentMessage = '这是来自父组件的初始数据'
    }
  }
}
</script>

<style>
  .parent-container{
    max-width: 600px;
    margin: 0 auto;
    padding: 20px;
    font-family: Arial, sans-serif;
  }
  h1{
    text-align: center;
    color: #333;
    margin-bottom: 30px;
  }
  .parent-data{
    background-color: #f0f0f0;
    border-radius: 8px;
    margin-bottom: 20px;
  }
  .data-show{
    font-size: 18px;
    color: #2196F3;
    font-weight: bold;
    padding: 10px;
    background-color: white;
    border-radius: 4px;
    border-left: 4px solid #2196F3;
  }

  .parent-actions{
    text-align: center;
    margin-top: 20px;
  }
  .reset-btn{
    padding: 8px 16px;
    background-color: #ff9800;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
  }
  .reset-btn:hover{
    background-color: #e68900;
  }
</style>