<template>
  <div class="file-uploader-element">
    <h2>Element UI 文件上传</h2>
    <el-upload
      ref="upload"
      class="upload-demo"
      drag
      multiple
      :auto-upload="false"
      :file-list="fileList"
      :on-change="handleChange"
      :on-remove="handleRemove"
      :before-remove="beforeRemove"
      :http-request="customUpload"
      action="#"
      list-type="text">
      <i class="el-icon-upload"></i>
      <div class="el_upload_text">将文件拖拽到此，或点击选择</div>
      <div class="el-upload__tip" slot="tip">支持单个或多个文件，点击“开始上传”按钮模拟上传</div>
    </el-upload>
    <div class="actions">
      <el-button type="primary" @click="submitUpload" :disabled="fileList.length === 0">
        开始上传({{fileList.length}})
      </el-button>
      <el-button @click="clearFiles" :disabled="fileList.length === 0">清空列表</el-button>
    </div>
    <!-- 显示上传状态   -->
    <el-alert
      v-if="uploading"
      type="info"
      :closable="false"
      show-icon
      title="正在模拟上传中...">
    </el-alert>
    <el-alert
      v-if="uploadSuccess"
      type="success"
      :closable="false"
      show-icon
      title="所有文件模拟上传完成"
      class="status-alert">
    </el-alert>
  </div>
</template>
<script>
export default {
  name:'FileUploaderElement',
  data(){
    return{
      fileList:[],
      uploading:false,
      uploadSuccess: false
    }
  },
  methods:{
    handleChange(file,fileList){
      this.fileList = fileList
    },
    //文件被移除时触发
    handleRemove(file,fileList){
      this.fileList = fileList
    },
    //移除文件前确认
    beforeRemove(file){
      return this.$confirm(`确定移除${file.name}?`)
    },
    //自定义上传方法
    customUpload(options){
      const {file,onSuccess,onError } = options;
      //模拟上传延迟
      setTimeout(()=>{
        if (Math.random()>0.1){
          onSuccess;
          console.log(`模拟上传成功: ${file.name}`);
        }else {
          onError(new Error('上传失败')); // 上传失败
        }
      },800)
    },
    //手动触发上传
    submitUpload(){
      if (this.fileList.length === 0) return;

      this.uploading = true;
      this.uploadSuccess = false;

      // 获取 el-upload 组件实例，调用 submit 方法会依次上传每个文件
      this.$refs.upload.submit();

      // 由于 submit 是异步的，我们需要监听所有文件上传完成
      // 这里简单使用一个定时器模拟所有上传完成（实际应根据文件数量动态判断）
      // 更严谨的做法是记录每个文件的状态，但为了简化，我们采用轮询
      const checkAllDone = () => {
        const pendingFiles = this.fileList.filter(f => f.status !== 'success' && f.status !== 'fail');
        if (pendingFiles.length === 0) {
          this.uploading = false;
          this.uploadSuccess = true;
          setTimeout(() => {
            this.uploadSuccess = false;
          }, 3000);
        } else {
          setTimeout(checkAllDone, 300);
        }
      };
      checkAllDone();
    },
    clearFiles() {
      this.$confirm('确定清空所有文件吗？').then(() => {
        this.fileList = [];
        this.uploading = false;
        this.uploadSuccess = false;
      }).catch(() => {});
    }
  }
}
</script>

<style scoped>
 .file-uploader-element{
   max-width: 600px;
   margin: 0 auto;
   padding: 25px;
   background-color: #fff;
   border-radius: 8px;
   box-shadow: 0 2px 12px 0 rgba(0,0,0,0.1);
 }
 h2{
   text-align: center;
   color: #409EFF;
   margin-bottom: 24px;
 }
 .actions{
   margin-top: 20px;
   display: flex;
   gap: 12px;
   justify-content: center;
 }
 .status-alert{
   margin-top: 20px;
 }
</style>