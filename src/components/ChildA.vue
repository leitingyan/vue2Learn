<template>
  <div class="child-a-container">
    <h3>子组件A(修改数组)</h3>
    <!-- 显示接收到的数据   -->
    <div class="received-data">
      <p>接收到的数据：<span class="data-text">{{message}}</span></p>
    </div>
    <!-- 修改数据的表单   -->
    <div class="update-form">
      <input
      type="text"
      v-model="newMessage"
      placeholder="输入新的消息..."
      class="message-input"
      @keyup.enter="updateParentData"
      >
      <button @click="updateParentData" class="update-btn">更新父组件数据</button>
    </div>
    <!-- 预设的快捷键更新按钮   -->
    <div class="quick-actions">
      <button @click="quickUpdate('Hello from Child A!')" class="quick-bt">问候</button>
      <button @click="quickUpdate('数据已更新！')" class="quick-bt">更新</button>
      <button @click="quickUpdate('点击了子组件!')" class="quick-bt">点击</button>
    </div>
  </div>
</template>
<script>
export default {
  name:'ChildA',
  // 接收从父组件传递过来得数据
  props:{
    message:{
      type:String,//指定类型为字符串
      required:true,//必须传递
      default:''
    }
  },
  data(){
    return{
      newMessage:'',
    }
  },
  methods:{
    updateParentData(){
      if (this.newMessage.trim()===''){
        alert('请输入要更新的内容！')
        return
      }
      //通过$emit触发自定义事件，将新数据传递给父组件
      this.$emit('update-message',this.newMessage)
      //清空输入框内容
      this.newMessage = ''
    },
    //快捷更新
    quickUpdate(text){
      this.$emit('update-message',text)
    }
  },
  watch:{
    message(newVal){
      console.log('ChildA接收到的数据更新了：',newVal)
    }
  }
}

</script>

<style scoped>
  .child-a-container{
    background-color: #e8f5e8;
    padding: 20px;
    border-radius: 8px;
    margin-bottom: 20px;
    border-left: 4px solid #4CAF50;
  }
  h3 {
    color: #2e7d32;
    margin-top: 0;
    margin-bottom: 15px;
  }

  .received-data {
    background-color: white;
    padding: 10px;
    border-radius: 4px;
    margin-bottom: 15px;
  }
  .data-text{
    color: #4CAF50;
    font-weight: bold;
  }
  .update-form{
    display: flex;
    gap: 10px;
    margin-bottom: 15px;
  }
  .message-input{
    flex: 1;
    padding: 8px;
    border: 2px solid #ddd;
    border-radius: 4px;
    font-size: 14px;
  }
  .message-input:focus{
    outline: none;
    border-color: #4CAF50;
  }
  .update-btn{
    padding: 8px 16px;
    background-color: #4CAF50;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
  }
  .update-btn:hover {
    background-color: #45a049;
  }
  .quick-actions {
    display: flex;
    gap: 10px;
  }
  .quick-btn {
    padding: 6px 12px;
    background-color: #2196F3;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 12px;
    flex: 1;
  }
  .quick-btn {
    padding: 6px 12px;
    background-color: #2196F3;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 12px;
    flex: 1;
  }
</style>