<template>
  <div class="container-edit-product">
    <el-row class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/product' }"> 产品介绍</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/product/add' }">
          <div style="font-weight: bolder; color: #41b883">产品编辑</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </el-row>
    <el-row class="content-fixed-fit"/>
    <custom-title title="产品基本信息"/>
    <div class="content-product-edit">
      <el-card class="card-content info-card">
        <div class="info-content">
          <el-form :model="product" ref="formRef" label-width="100px" class="form-container">
            <el-row style="justify-content: space-between">
              <el-form-item label="产品图标" style="width: 300px">
                <div class="icon-container">
                  <el-upload
                      drag
                      v-model="icon"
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
<!--                        <img v-if="product.productIcon" :src="getImg(product.productIcon)" class="icon-preview"/>-->
                        <img
                            v-if="product.productIcon"
                            :src="isBase64(product.productIcon) ? product.productIcon : getImg(product.productIcon)"
                            class="icon-preview"
                        />
                        <el-icon v-else class="avatar-uploader-icon">
                          <Plus/>
                        </el-icon>
                      </div>
                    </template>
                  </el-upload>
                </div>
              </el-form-item>
              <div style="display: flex; flex-direction: column; width: 450px">
                <el-form-item label="产品名称" prop="productName"
                              :rules="[{ required: true, message: '请输入产品名称', trigger: 'blur' }]">
                  <el-input v-model="product.productName" placeholder="请输入产品名称"/>
                </el-form-item>

                <el-form-item label="产品类型" prop="productType"
                              :rules="[{ required: true, message: '请选择产品类型', trigger: 'change' }]">
                  <el-select v-model="product.productType" placeholder="请选择产品类型">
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
                list-type="picture-card"
                :multiple="true"
                :auto-upload="false"
                style="width: 100%;"
            >
              <el-icon>
                <Plus/>
              </el-icon>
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
    <el-dialog v-model="dialogVisible" style="max-width: 80vw; max-height: 90vh">
      <img :src="dialogImageUrl" alt="Preview Image" style="max-width: 100%; max-height: 100%"/>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import {onMounted, reactive, ref} from 'vue';
import {ElForm, ElMessage, type FormInstance, type UploadProps} from 'element-plus';
import {ArrowRight, Plus} from "@element-plus/icons-vue";
import CustomTitle from "@/views/components/CustomTitle.vue";
import {infoProduct, updateProduct} from "@/api/ProductApi";
import AirMDEdit from "@/views/common/AirMDEdit.vue";
import {getImg, getVideo} from "@/api/FileApi";
import type {Product} from "@/views/product/Product.vue";
import {useRoute, useRouter} from "vue-router";

const $router = useRouter()
const $route = useRoute()

const product = reactive<Product>({
  productId: '',
  productIcon: '',
  productName: '',
  productType: 0,
  brief: '',
  rotate: [],
  video: [],
  specificity: '',
  scenario: '',
  parameters: '',
  other: ''
})

const icon = ref<any | null>(null)

const rotates = ref<any[]>([])

const videos = ref<any[]>([])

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
    product.productIcon = e.target?.result as string;
    icon.value = {
      preview: e.target?.result as string,
      // console.log(product.productIcon,icon.value)
      file: file.raw
    };
  };
  reader.readAsDataURL(file.raw);
};

const handlePictureCardPreview: UploadProps['onPreview'] = (uploadFile) => {
  dialogImageUrl.value = uploadFile.url!
  dialogVisible.value = true
}

const submitForm = async () => {
  try {
    if (await formRef.value?.validate()) {
      const data: FormData = new FormData();
      data.append('productId', $route.params.productId as string);
      if (icon.value && icon.value.file) {
        data.append('productIcon', icon.value.file, icon.value.file.name);
      }
      data.append('productName', product.productName)
      data.append('productType', product.productType.toString())
      data.append('brief', product.brief)
      for (let rotate of product.rotate) {
        if (rotate.raw) {
          data.append('rotate', rotate.raw, rotate.name)
        } else if (rotate._raw) {
          data.append('rotate_', rotate._raw)
        }
      }
      for (let video of product.video) {
        if (video.raw) {
          data.append('video', video.raw, video.name)
        } else if (video._raw) {
          data.append('video_', video._raw)
        }
      }
      // data.append('_rotate', JSON.stringify(_rotate))
      data.append('specificity', product.specificity);
      data.append('scenario', product.scenario);
      data.append('parameters', product.parameters);
      data.append('other', product.other);
      // data.append('appendix', product.value.appendix);
      updateProduct(data).then(res => {
        if (res.code === 200) {
          ElMessage.success('修改成功, 即将返回产品详情页面')
          setTimeout(() => {
            $router.back()
          }, 2000)
        }
      })
    }
  } catch (error) {
    console.error('验证失败:', error);
  }
};

const resetForm = () => {

};

const isBase64 = (str: string) => {
  return /^data:image\/(png|jpeg|jpg|gif);base64,/.test(str);
}

function getInfo() {
  infoProduct($route.params.productId as string).then((res) => {
    if (res.code === 200) {
      product.productId = res.product.productId;
      product.productIcon = res.product.productIcon;
      product.productName = res.product.productName;
      product.productType = res.product.productType;
      product.brief = res.product.brief;
      product.rotate = res.product.rotate ? res.product.rotate.map((val: string, index: string) => {
            return {
              name: `IMAGE${index}`,
              _raw: val,
              url: getImg(val)
            }
          }
      ) : []
      product.video = res.product.video ? res.product.video.map((val: string, index: string) => {
            return {
              name: `VIDEO${index}`,
              _raw: val,
              url: getVideo(val)
            }
          }
      ) : []
      product.specificity = res.product.specificity;
      product.scenario = res.product.scenario;
      product.parameters = res.product.parameters;
      product.other = res.product.other;
    }
  })
}

onMounted(() => {
  getInfo()
})
</script>

<style lang="scss" scoped>
.container-edit-product {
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

  .content-product-edit {
    display: flex;
    width: 100%;
    flex-direction: column;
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
