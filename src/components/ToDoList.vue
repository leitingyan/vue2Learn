<template>
  <div class="todo-container">
   <h1>我的待办事项</h1>
    <!--添加待办事项-->
    <div class="add-todo">
      <input
      type="text"
      v-model="newTodo"
      @keyup.enter="addTodo"
      placeholder="请输入新的待办事项..."
      class="todo-input"
      >
      <button @click="addTodo" class="add-btn">添加</button>
    </div>
   <!--待办事项列-->
   <div class="todo-list">
     <h2>进行中的({{penddingTodos.length}})</h2>
     <ul>
       <li v-for="todo in penddingTodos" :key="todo.id" class="todo-item">
         <input
         type="checkbox"
         v-model="todo.completed"
         @change="updateTodo(todo)"
         >
         <span :class="{'completed-text':todo.completed}">{{todo.text}}</span>
         <button @click="deleteTodo(todo.id)" class="delete-btn">删除</button>
       </li>
       <li v-if="penddingTodos.length === 0" class="empty-message">
         暂无待办事项，添加一个吧！
       </li>
     </ul>
     <h2 v-if="completeTodos.length>0">(已完成{{completeTodos.length}})</h2>
     <ul>
       <li v-for="todo in completeTodos" :key="todo.id" class="todo-item">
         <input
             type="checkbox"
             v-model="todo.completed"
             @change="updateTodo(todo)"
         >
         <span :class="{'completed-text':todo.completed}">{{todo.text}}</span>
         <button @click="deleteTodo(todo.id)" class="delete-btn">删除</button>
       </li>
     </ul>
   </div>

   <div class="actions" v-if="todos.length > 0">
     <button @click="clearCompleted" class="clear-btn">清除已完成</button>
     <span class="total-count">总计: {{ todos.length }}</span>
   </div>

 </div>
</template>
<script>
export default {
  name:'ToDoList',
  data(){
    return{
      //待办事项数据
      todos:[
        { id: 1, text: '学习Vue 2', completed: false },
        { id: 2, text: '练习JavaScript', completed: true },
        { id: 3, text: '编写TodoList应用', completed: false }
      ],
      //新待办事项输入框
      newTodo:''
    }
  },
  computed:{
    //进行中的待办事项
    penddingTodos(){
      return this.todos.filter(todo=>!todo.completed)
    },
    //已完成的待办事项
    completeTodos(){
      return this.todos.filter(todo=>todo.completed)
    }
  },
  methods:{
    //添加待办事项
    addTodo(){
      if (this.newTodo.trim()===''){
        alert('请输入待办事项内容！')
        return
      }
      const todo = {
        id:Date.now(),
        text:this.newTodo,
        completed:false
      }
      this.todos.push(todo)
      this.newTodo = '' //清空输入框
    },
    //删除待办事项
    deleteTodo(id){
      if (confirm('确定要删除这个待办事项吗?')){
        this.todos = this.todos.filter(todo => todo.id != id)
      }
    },
    //更新待办事项的状态
    updateTodo(updatedTodo) {
      const index = this.todos.findIndex(todo=>todo.id === updatedTodo.id);
      if (index !== -1){
        this.$set(this.todos,index,updatedTodo)
      }
    },
    //清楚已完成事项
    clearCompleted(){
      if (confirm('确定要清楚所有已完成的事项吗?')){
        this.todos = this.todos.filter(todo => !todo.completed)
      }
    }
  },
  //生命周期钩子示例

}

</script>
<style scoped>
  .todo-container{
    max-width: 600px ;
    margin: 0 auto;
    padding: 20px;
    font-family: Arial,sans-serif;
  }
  h1{
    text-align: center;
    color: #333;
    margin-bottom: 30px;
  }
  h2{
    color: #666;
    font-size: 1.2em;
    margin: 20px 0 10px;
  }
  .add-todo{
    display: flex;
    gap: 10px;
    margin-bottom: 30px;
  }
  .todo-input{
    flex: 1;
    padding: 10px;
    border: 2px solid #ddd;
    border-radius: 5px;
    font-size: 16px;
  }
  .todo-input:focus{
    outline: none;
    border-color: #4CAF50;
  }
  .add-btn{
    padding: 10px 20px;
    background-color: #4CAF50;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 16px;
  }
  .add-btn:hover{
    background-color: #42b983;
  }
  .todo-list ul{
    list-style: none;
    padding: 0;
  }
  .todo-item{
    display: flex;
    align-items: center;
    padding: 12px;
    margin: 8px 0;
    background-color: #d6ddf1;
    border-radius: 5px;
  }
  .todo-item:hover{
    background-color: #CED7F4FF;
  }
  .todo-item.completed{
    opacity: 0.7;
  }
  .todo-item input[type="checkbox"]{
    margin-right: 10px;
    width: 18px;
    height: 18px;
    cursor: pointer;
  }
  .todo-item span{
    font-size: 16px;
  }
  .completed-text{
    text-decoration: line-through;
    color: #999;
  }
  .delete-btn{
    margin-left: 30px;
    padding: 5px 10px;
    background-color: #f44336;
    color: white;
    border: none;
    border-radius: 3px;
    cursor: pointer;
    transition: background-color 0.3s;
  }
  .delete-btn:hover{
    background-color: #da190b;
  }
  .empty-message{
    text-align: center;
    color: #999;
    padding: 20px;
    background-color: #f9f9f9;
    border-radius: 5px;
  }
  .actions{
    margin-top: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;
    background-color: #f5f5f5;
    border-radius: 5px;
  }
  .clear-btn{
    padding: 8px 16px;
    background-color: #ff9800;
    color: white;
    border: none;
    border-radius: 3px;
    cursor: pointer;
  }
  .clear-btn:hover{
    background-color: #e68900;
  }
  .total-count{
    color: #666;
    font-size: 14px;
  }


</style>