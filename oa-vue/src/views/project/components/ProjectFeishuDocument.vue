<template>
  <div class="content">
    <div class="title-section">
      <h2>飞书文档访问设置</h2>
      <div class="state-badge" :class="hasUrl ? 'set' : 'unset'">
        {{ hasUrl ? '已设置URL' : '未设置URL' }}
      </div>
    </div>

    <!-- URL未设置时显示的引导 -->
    <div v-if="!loading && !hasUrl" class="preview-content">
      <div class="doc-placeholder">
        <p>您尚未设置飞书文档URL，请点击下方<span class="highlight-text">"设置文档URL"</span>按钮添加文档链接。</p>
      </div>
    </div>
    <!-- URL 设置后：页面内预览（iframe） -->
    <div v-else-if="!loading && hasUrl" class="doc-preview">
      <div class="doc-preview-header">
        <h3 style="margin-left: 5px">文档预览</h3>
        <!-- 外链仍然保留（在飞书中打开） -->
        <a :href="currentFeishuUrl" class="doc-link" target="_blank" rel="noopener noreferrer">
          在飞书中打开
        </a>
      </div>

      <div  class="preview-content">
        <!-- 内嵌 WebView (iframe)。注意：飞书文档需开放“拥有链接的人可查看”权限才可内嵌 -->
        <iframe
            v-if="currentFeishuUrl"
            :src="currentFeishuUrl"
            width="100%"
            :height="iframeHeight"
            frameborder="0"
            style="border-radius: 8px; border: 1px solid #eaeaea;"
        ></iframe>
      </div>
    </div>

    <div class="button-group1">
      <el-button
          type="primary"
          plain
          @click="openEditDialog"
      >
        {{ hasUrl ? '修改文档URL' : '设置文档URL' }}
      </el-button>
    </div>

  </div>
  <el-dialog
      v-model="isModifyUrl"
      title="飞书文档URL设置"
      width="500px"
      :close-on-click-modal="false"
      @close="closeDialog"
  >
    <div class="url-form">
      <div class="form-group">
        <label for="docUrl">飞书文档URL</label>
        <el-input
            type="url"
            v-model="editFeishuUrl"
            placeholder="https://your.feishu.doc.url"
            class="url-input"
            clearable
        />
        <small class="input-hint">请输入有效的飞书文档链接</small>
      </div>

      <div class="button-group">
        <el-button @click="closeDialog">取消</el-button>
        <el-button
            type="primary"
            @click="modifyFeishuUrl"

        >保存设置</el-button>
      </div>
    </div>
  </el-dialog>
</template>

<script setup lang="ts">
import {watch} from "vue";
import {ref} from "vue";
import {computed, onMounted} from "vue";
import {getEvaluationUrl, setEvaluationUrl} from "@/api/ProjectApi";
import {ElMessage} from "element-plus";

const props = defineProps<{
  divisionId: string;
  activeTab: string;
}>();
const isModifyUrl = ref(false)
const currentFeishuUrl = ref('')  // 当前显示的URL
const editFeishuUrl = ref('')     // 编辑状态的URL
const hasUrl = ref(false);
const showSuccess = ref(false);
const divisionId = ref('')
const iframeHeight = computed(() => {
  // 你可以改为动态高度, 这里用 600 px 作为默认
  return '580';
});
const loading = ref(true);
const closeDialog = () =>{
  isModifyUrl.value = false
  editFeishuUrl.value = currentFeishuUrl.value
}
const modifyFeishuUrl = ()=>{
  if (!editFeishuUrl.value) {
    return ElMessage.warning('URL不能为空')
  }
  if (!editFeishuUrl.value.startsWith('http')) {
    ElMessage.warning('请输入有效的URL，以http或https开头');
    return;
  }

  setEvaluationUrl({divisionId:props.divisionId,url: editFeishuUrl.value}).then(res=>{
    if(res.code==200){
      console.log('SET响应:', JSON.stringify(res));
      currentFeishuUrl.value = editFeishuUrl.value
      hasUrl.value = true;
      // saveToLocalStorage();
      // 显示成功消息
      showSuccess.value = true;
      ElMessage.success('URL修改成功')
      isModifyUrl.value = false
    }
    else{
      ElMessage.error('URL修改失败')
    }
  })


}
const openEditDialog= ()=>{
  editFeishuUrl.value = currentFeishuUrl.value
  isModifyUrl.value = true
}
watch([() => props.activeTab, () => props.divisionId], () => {
  if (props.activeTab == 'feishuDocument') {
    divisionId.value = props.divisionId;
  }
}, {
  immediate: true
})
onMounted(()=>{
  getEvaluationUrl(props.divisionId).then(res=>{
    if(res.code == 200 && res.url) {
      hasUrl.value = true ;
      currentFeishuUrl.value = res.url
    }
  }).finally(()=>{loading.value = false;})
})
</script>

<style scoped lang="scss">
.content{
  width:1550px
}
.title-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}
.title-section h2 {
  font-size: 18px;
  font-weight: 600;
  color: #1f2d3d;
  margin: 0;
}

.state-badge {
  display: inline-block;
  padding: 4px 16px;
  border-radius: 50px;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: 15px;
}

.state-badge.unset {
  background: #ffedcc;
  color: #e67c00;
}

.state-badge.set {
  background: #d6f4e0;
  color: #0da753;
}

.message-box {
  background: #f8f9fd;
  border-radius: 10px;
  padding: 15px;
  margin: 15px 0;
  border-left: 4px solid #3370ff;
}

.message-box h3 {
  color: #1f2d3d;
  font-size: 18px;
  margin-bottom: 6px;
}

.message-box p {
  color: #666;
  line-height: 1.6;
  margin: 0;
}

.url-form {
  background: #f0f5ff;
  border-radius: 12px;
  padding: 25px;
  margin-top: 6px;
}

.form-group {
  margin-bottom: 10px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #555;
}

.url-input {
  width: 100%;
}

.input-hint {
  display: block;
  margin-top: 8px;
  color: #888;
  font-size: 0.85em;
}

.button-group {
  display: flex;
  gap: 15px;
  margin-top: 8px;
  justify-content: flex-end;
}
.button-group1 {
  display: flex;
  gap: 15px;
  margin-top: 10px;
  justify-content: flex-end;
}

.doc-preview-header {
  background: #f5f7fa;
  padding: 6px 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #eaeaea;
  height:40px
}

.doc-preview-header h3 {
  font-size: 17px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.preview-content {
  min-height: 60px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  background: #fafbfc;
  padding: 10px;
}

.doc-placeholder {
  display: flex;
  justify-content: space-between;
  text-align: center;
  max-width: 4000px;
}

.doc-placeholder i {
  font-size: 64px;
  color: #3370ff;
  margin-bottom: 20px;
  opacity: 0.7;
}

.doc-placeholder h3 {
  font-size: 22px;
  color: #1f2d3d;
  margin-bottom: 15px;
}

.doc-placeholder p {
  color: #666;
  line-height: 1.6;
  margin-bottom: 10px;
}

.highlight-text {
  color: #3370ff;
  font-weight: 500;
}

.current-url {
  word-break: break-all;
  display: inline-block;
  max-width: 300px;
}

.doc-link {
  color: #3370ff;
  font-weight: 500;
  text-decoration: none;
  font-size: 16px;
  display: inline-flex;
  align-items: center;
}

.doc-link i {
  margin-left: 5px;
  font-size: 14px;
}

</style>