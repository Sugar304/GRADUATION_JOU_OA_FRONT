<template>
  <div class="container-create-product">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/product' }"> 产品介绍</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/product/add' }">
          <div style="font-weight: bolder; color: #41b883">产品添加</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-row class="content-fixed-fit"/>
    <div class="content-product-create">
      <custom-title title="产品基本信息"/>
      <el-card class="card-content info-card">
        <div class="info-content">
          <el-form :model="product" ref="formRef" label-width="100px" class="form-container">
            <el-row style="justify-content: space-between">
              <el-form-item label="产品图标" style="width: 300px">
                <div class="icon-container">
                  <el-upload
                      drag
                      :before-upload="beforeUpload"
                      :on-change="handleChange"
                      :show-file-list="false"
                      :auto-upload="false"
                      accept="image/*"
                  >
                    <template v-slot:default>
                      <div
                          class="upload"
                      >
                        <img v-if="product.icon" :src="product.icon.url" class="icon-preview"/>
                        <el-icon v-else class="avatar-uploader-icon">
                          <Plus/>
                        </el-icon>
                      </div>
                    </template>
                  </el-upload>
                </div>
              </el-form-item>
              <div style="display: flex; flex-direction: column; width: 450px">
                <el-form-item label="产品名称" prop="name"
                              :rules="[{ required: true, message: '请输入产品名称', trigger: 'blur' }]">
                  <el-input v-model="product.name" placeholder="请输入产品名称"/>
                </el-form-item>

                <el-form-item label="产品类型" prop="type"
                              :rules="[{ required: true, message: '请选择产品类型', trigger: 'change' }]">
                  <el-select v-model="product.type" placeholder="请选择产品类型">
                    <el-option label="软件产品" :value="1"/>
                    <el-option label="终端产品" :value="2"/>
                  </el-select>
                </el-form-item>

                <el-form-item label="产品简介" prop="brief"
                              :rules="[{ required: true, message: '请输入产品信息', trigger: 'blur' }]">
                  <el-input type="textarea" v-model="product.brief" placeholder="请输入产品信息"/>
                </el-form-item>
              </div>
            </el-row>

          </el-form>
        </div>
      </el-card>
      <el-collapse>
        <el-collapse-item>
          <template #title>
            <custom-title title="轮播图"/>
          </template>
          <el-card class="card-content carousel-card">
            <el-upload
                v-model:file-list="product.rotate"
                action=""
                list-type="picture-card"
                :limit="9"
                :on-preview="handlePictureCardPreview"
                :multiple="true"
                :auto-upload="false"
            >
              <el-icon>
                <Plus/>
              </el-icon>
            </el-upload>
          </el-card>
        </el-collapse-item>
        <el-collapse-item>
          <template #title>
            <custom-title title="资料影像"/>
          </template>
          <el-card class="card-content carousel-card">
            <el-upload
                v-model:file-list="product.video"
                :on-preview="handleVideoPreview"
                :multiple="true"
                :auto-upload="false"
                style="display: flex; flex-direction: column; width: 100%; align-items: center"
            >
              <el-row style="width: 100%; justify-content: center">

                <el-icon>
                  <Plus/>
                </el-icon>
              </el-row>

            </el-upload>
          </el-card>
        </el-collapse-item>
        <el-collapse-item>
          <template #title>
            <custom-title title="产品亮点"/>
          </template>
          <el-card class="card-content highlights-card">
            <AirMDEdit v-model="product.specificity"></AirMDEdit>
          </el-card>
        </el-collapse-item>
        <el-collapse-item>
          <template #title>
            <custom-title title="应用场景"/>
          </template>
          <el-card class="card-content application-card">
            <AirMDEdit v-model="product.scenario"></AirMDEdit>
          </el-card>
        </el-collapse-item>
        <el-collapse-item>
          <template #title>
            <custom-title title="产品参数"/>
          </template>
          <el-card class="card-content parameters-card">
            <AirMDEdit v-model="product.parameters"></AirMDEdit>
          </el-card>
        </el-collapse-item>
        <el-collapse-item>
          <template #title>
            <custom-title title="补充信息"/>
          </template>
          <el-card class="card-content other-card">
            <AirMDEdit v-model="product.other"></AirMDEdit>
          </el-card>
        </el-collapse-item>
      </el-collapse>

      <el-form-item class="form-buttons">
        <el-button type="primary" @click="submitForm" class="submit-button">提交</el-button>
        <el-button @click="resetForm" class="reset-button">重置</el-button>
      </el-form-item>
    </div>

    <el-dialog v-model="dialogVisible">
      <img w-full :src="dialogImageUrl" alt="Preview Image"/>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import {ref} from 'vue';
import {ElForm, ElMessage, type FormInstance, type UploadFile, type UploadProps} from 'element-plus';
import {ArrowRight, Plus} from "@element-plus/icons-vue";
import CustomTitle from "@/views/components/CustomTitle.vue";
import {saveProduct} from "@/api/ProductApi";
import AirMDEdit from "@/views/common/AirMDEdit.vue";
import {useRouter} from "vue-router";
import CommonUtil from "@/utils/CommonUtil";

const $router = useRouter()

const product = ref<{
  name: string,
  type: string,
  icon: any | null,
  brief: string,
  rotate: any[],
  video: any[],
  specificity: string,
  scenario: string,
  parameters: string,
  other: string
}>({
  name: '',
  type: '',
  icon: null,
  brief: '',
  rotate: [],
  video: [],
  specificity: '',
  scenario: '',
  parameters: '',
  other: ''
});

const iconUrl = ref<string>('')

const rotateUrls = ref<string[]>([])

const formRef = ref<FormInstance>();

const dialogImageUrl = ref('')
const dialogVisible = ref(false)

const beforeUpload = (file: File) => {
  const isImage = file.type.startsWith('image/');
  if (!isImage) {
    ElMessage.error('上传文件只能是图片！');
  }
  return isImage;
};

const handleChange = (file: any, fileList: any[]) => {
  const reader = new FileReader();
  reader.onload = (e) => {
    product.value.icon = {
      name: file.name,
      url: e.target?.result as string,
      raw: file.raw
    }; // 设置图标预览
  };
  reader.readAsDataURL(file.raw);
};

const handlePictureCardPreview: UploadProps['onPreview'] = (uploadFile) => {
  dialogImageUrl.value = uploadFile.url!
  dialogVisible.value = true
}

const handleVideoPreview: UploadProps['onPreview'] = (uploadFile) => {
  dialogImageUrl.value = uploadFile.url!
  dialogVisible.value = true
}

const submitForm = async () => {
  try {
    CommonUtil.load(true)
    if (await formRef.value?.validate()) {
      const data: FormData = new FormData();
      data.append('productIcon', product.value.icon.raw, product.value.icon.name);
      data.append('productName', product.value.name)
      data.append('productType', product.value.type.toString())
      data.append('brief', product.value.brief)
      for (let rotate of product.value.rotate) {
        data.append('rotate', rotate.raw, rotate.name)
      }
      for (let video of product.value.video) {
        data.append('video', video.raw, video.name)
      }
      data.append('specificity', product.value.specificity);
      data.append('scenario', product.value.scenario);
      data.append('parameters', product.value.parameters);
      data.append('other', product.value.other);
      // data.append('appendix', product.value.appendix);
      saveProduct(data).then(res => {
        if (res.code === 200) {
          ElMessage.success('创建成功')
          $router.back()
        }
        CommonUtil.load(false)
      })
    }
  } catch (error) {
    console.error('验证失败:', error);
  }
};

const resetForm = () => {
  formRef.value?.resetFields();
  product.value.icon = null;
  product.value.rotate = [];
};
</script>

<style lang="scss" scoped>
.container-create-product {
  width: 100%;
  height: 100%;
  background-color: #f9f9f9;
  display: flex;
  flex-direction: column;
  position: relative;

  .content-fixed {
    width: 100%;
    position: fixed;
    height: 36px;
    padding: 12px;
    display: flex;
    z-index: 100;
    justify-content: space-between;
    background-color: #ffffff;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .content-fixed-fit {
    width: 100%;
    padding: 18px;
  }

  .content-product-create {
    display: flex;
    width: 100%;
    flex-direction: column;

    :deep(.el-collapse-item__content) {
      padding-bottom: 0;
    }

    :deep(.el-upload-list) {
      width: 100%;
    }
  }

  h2 {
    text-align: center;
    margin-bottom: 30px;
    color: #333;
    font-size: 24px; /* 增加字体大小 */
  }

  .el-card {
    margin-bottom: 10px;
    padding: 20px;
    border-radius: 12px;
    background-color: #fff;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

    :deep(.el-card__body) {
      width: 100%;
    }

    h3 {
      margin-bottom: 15px;
      color: #666; /* 标签颜色 */
      font-size: 18px; /* 标题字体大小 */
    }
  }

  .card-content {
    width: 100%;
    display: flex;
    align-items: flex-start; /* 左对齐 */
    gap: 20px; /* 项目间距 */
    padding: 0;

    .icon-container {
      :deep(.el-upload-dragger) {
        padding: 0;
        border: none;
      }

      .upload {
        width: 150px;
        height: 150px;
        border-radius: 150px;
        border: 2px dashed #d3d3d3;
        margin-bottom: 15px;
        display: flex;
        justify-content: center;
        align-items: center;

        .icon-preview {
          width: 100%;
          height: 100%;
          border-radius: 100%;
        }

        .avatar-uploader-icon {
          width: 100%;
          height: 100%;
          border-radius: 100%;
        }
      }
    }

    .form-container {
      width: 100%;
    }
  }

  .carousel-card {
    .carousel-image {
      width: 100%; /* 轮播图占满卡片宽度 */
      height: 100%; /* 高度自适应 */
      object-fit: cover; /* 保持宽高比，裁剪多余部分 */
    }

    .upload-carousel {
      margin-top: 15px;
    }
  }

  .form-buttons {
    display: flex;
    justify-content: center; /* 中心对齐 */
    margin-top: 20px;

    .submit-button {
      margin-right: 10px;
    }

    .reset-button {
      background-color: #f0f0f0;
      color: #333;

      &:hover {
        background-color: #e0e0e0; /* 悬停效果 */
      }
    }
  }
}
</style>
