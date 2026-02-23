<template>
  <div>
    <iframe :src="pageUrl" width="100%" height="1200px" frameborder="0"></iframe>
  </div>
</template>

<script>
export default {
  data() {
    return {
      pageUrl: 'https://www.yuque.com/u22437515/nwtmpv/zkmywb1lug318zxn?singleDoc=' // 替换成你的目标URL
    }
  }
}
</script>