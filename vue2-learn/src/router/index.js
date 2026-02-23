import Vue from "vue";
import VueRouter from "vue-router";
//导入组件
import ToDoList from "@/components/ToDoList.vue";
import CounterDemo from "@/components/CounterDemo.vue";
import ParentComponent from "@/components/ParentComponent.vue";
import FileUploaderElement from "@/components/FileUploaderElement.vue";
import MovieComponent from "@/components/MovieComponent.vue";
import ShoppingCar from "@/components/ShoppingCar.vue";
import CarouselComponent from "@/components/CarouselComponent.vue";
import ToDoListMarkDown from "@/components/ToDoListMarkDown.vue";

//注册路由插件

Vue.use(VueRouter)
//定义路由配置
const routes = [
    {
        path:'/',
        name:'ToDoList',
        component:ToDoList
    },
    {
        path: '/todo',
        name: 'ToDoList',
        component: ToDoList
    },
    {
        path: '/todomarkdown',
        name: 'ToDoListMarkDown',
        component: ToDoListMarkDown
    },
    {
        path: '/counter',
        name: 'CounterDemo',
        component: CounterDemo
    },
    {
        path: '/parent',
        name: 'ParentComponent',
        component: ParentComponent
    },
    {
        path: '/upload',
        name: 'FileUploaderElement',
        component: FileUploaderElement
    },
    {
        path: '/movie',
        name: 'MovieComponent',
        component: MovieComponent
    },
    {
        path: '/shopping',
        name: 'ShoppingCar',
        component: ShoppingCar
    },
    {
        path: '/carousel',
        name: 'CarouselComponent',
        component: CarouselComponent
    }
]
//创建路由实例
const rounter = new VueRouter({
    mode:'history',//使用history 模式，url中不会出现#
    routes //简写，相当于routes: routes
})
export default rounter