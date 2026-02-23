<template>

  <div class="counter-container">
    <h1>计数器</h1>
    <div class="counter-show">
      <div class="counter-input">{{counter}}</div>
      <button class="add-btn" @click="addValue">增1</button>
      <button class="jian-btn" @click="jianValue">减1</button>
    </div>

  </div>
</template>
<script>
export default {
  name:'CounterDemo',
  data(){
    return{
      counter:0
    }
  },
  methods:{
    addValue(){
      this.counter = this.counter+1;
    },
    jianValue(){
      this.counter = this.counter-1;
    }
  }
}
</script>
<style scoped>
  .counter-container{
    max-width: 600px;
    margin: 0 auto;
    padding: 20px;
  }

  h1{
    text-align:left;
    color: #333;
    margin-bottom: 30px;
  }
  .counter-show{
    display: flex;
    gap: 10px;
    align-items: center;
  }
  .counter-input{
    border: none;
    width: 50px;
    height: 50px;
    background-color: #999999;
    color: whitesmoke;
    font-size: 16px;
    display: flex;
    justify-content: center; /* 水平居中 */
    align-items: center;     /* 垂直居中 */
    border-radius: 5px;
  }
  .add-btn{
    border-radius: 5px;
    border: none;
    background-color: #42b983;
    color: white;
    height: 50px;
    width: 50px;
  }
  .add-btn:hover{
    background-color: #4CAF50;
    color: white;
  }
  .jian-btn{
    border-radius: 5px;
    border: none;
    background-color: #f44336;
    color: white;
    height: 50px;
    width: 50px;
  }
  .jian-btn:hover{
    background-color: #da190b;
    color: white;
  }
</style>