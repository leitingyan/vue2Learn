<template>
  <div class="shopping-cart">
    <h2>Element UI 购物车</h2>
    <el-card class="add-card">
      <div slot="header">
        <span>添加新商品</span>
      </div>
      <el-form :inline="true" :model="newProduct" label-width="80px">
        <el-form-item label="商品名称">
          <el-input v-model="newProduct.name" placeholder="例如：苹果" clearable></el-input>
        </el-form-item>
        <el-form-item label="商品单价">
          <el-input-number
            v-model="newProduct.price"
            :precision="2"
            :min="0.01"
            :step="0.1"
            placeholder="0.00">
          </el-input-number>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="addProduct" :disabled="!canAdd">添加到购物车</el-button>
        </el-form-item>
      </el-form>
    </el-card>
    <!--  购物车商品列表  -->
    <el-card class="cart-list" v-if="cartItems.length>0">
      <div slot="header">
        <span>购物车商品</span>
        <el-button type="text" style="float: right; padding: 3px 0" @click="clearCart">清空购物车</el-button>
      </div>
      <el-table :data="cartItems" stripe style="width: 100%">
        <el-table-column prop="name" label="商品名称" min-width="120"></el-table-column>
        <!-- slot-scope="scope" 中的 scope 是一个对象，它包含了当前行的所有数据以及一些有用的属性和方法：-->
        <el-table-column label="单价" width="100">
          <template slot-scope="scope">
            ¥{{ scope.row.price.toFixed(2) }}
          </template>
        </el-table-column>
        <el-table-column label="数量" width="180">
          <template slot-scope="scope">
            <el-input-number
                v-model="scope.row.quantity"
                :min="1"
                size="small"
                @change="handleQuantityChange(scope.row)"
            ></el-input-number>
          </template>
        </el-table-column>
        <el-table-column label="小计" width="100">
          <template slot-scope="scope">
            ¥{{ (scope.row.price * scope.row.quantity).toFixed(2) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="80">
          <template slot-scope="scope">
            <el-button type="danger" icon="el-icon-delete" size="mini" circle @click="removeItem(scope.row.id)"></el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 统计信息 -->
      <div class="cart-summary">
        <el-row :gutter="20">
          <el-col :span="12" style="text-align: right;">
            <span class="summary-label">商品总数量：</span>
            <el-tag type="info">{{ totalQuantity }}</el-tag>
          </el-col>
          <el-col :span="12" style="text-align: left;">
            <span class="summary-label">商品总价：</span>
            <el-tag type="success">¥{{ totalPrice.toFixed(2) }}</el-tag>
          </el-col>
        </el-row>
      </div>
    </el-card>
    <!-- 空购物车提示 -->
    <el-card v-else class="empty-cart">
      <el-empty description="购物车空空如也，去添加点商品吧～"></el-empty>
    </el-card>
  </div>
</template>

<script>
export default {
  name:'ShoppingCartElement',
  data(){
    return{
      cartItems: [
        { id: 1, name: '苹果', price: 5.5, quantity: 2 },
        { id: 2, name: '香蕉', price: 3.2, quantity: 3 }
      ],
      // 新商品表单
      newProduct: {
        name: '',
        price: 0.01
      },
      nextId:3,
    }
  },
  computed:{
    //是否可以添加商品
    canAdd(){
      return this.newProduct.name.trim()!==''&& this.newProduct.price>0
    },
    //总数量
    totalQuantity(){
      return this.cartItems.reduce((sum,item)=>sum+item.quantity,0)
    },
    //总价
    totalPrice(){
      return this.cartItems.reduce((sum,item)=>sum+item.price*item.quantity,0)
    }
  },
  methods:{
    //添加商品
    addProduct(){
      if (!this.canAdd) return
      const newItem = {
        id:this.nextId++,
        name:this.newProduct.name.trim(),
        price:this.newProduct.price,
        quality:1
      }
      this.cartItems.push(newItem)
      //清空表单
      this.newProduct.name = ''
      this.newProduct.price = 0.01
      this.$message.success('商品已添加到购物车')
    },
    //删除商品
    removeItem(id){
      this.$confirm('确定从购物车移除该商品吗?','提示',{
        confirmButtonText:'确定',
        cancelButtonText:'取消',
        type:'warning'
      }).then(()=>{
        this.cartItems = this.cartItems.filter(item => item.id !== id)
        this.$message.success('已移除')
      }).catch(() => {})
    },
    //清空购物车
    clearCart(){
      if (this.cartItems.length === 0) return
      this.$confirm('确定清空购物车吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.cartItems = []
        this.$message.success('购物车已清空')
      }).catch(() => {})
    },

  // 数量变化时的处理（可添加额外逻辑，比如校验或提示）
    handleQuantityChange(row) {
      console.log(`商品 ${row.name} 数量变更为 ${row.quantity}`)
      // 可以在这里触发重新计算总价（计算属性自动更新）
    }
  }
}
</script>

<style>
  .shopping-cart{
    max-width: 900px;
    margin: 30px auto;
    padding: 20px;
  }
  h2{
    text-align: center;
    color: #409EFF;
    margin-bottom: 24px;
  }
  .add-card{
    margin-bottom: 20px;
  }
  .cart-list{
    margin-top: 20px;
  }
  .cart-summary{
    margin-top: 20px;
    padding: 10px 0;
    background-color: #f9fafc;
    border-radius: 4px;
  }
  .summary-label{
    font-weight: bold;
    margin-right: 10px;
    color: #606266;
  }
  .empty-cart{
    margin-top: 20px;
  }


</style>