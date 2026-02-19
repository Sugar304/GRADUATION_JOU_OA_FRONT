<template>
  <div class="container-product-detail">
    <el-row id="content-fixed" ref="contentRef" class="content-fixed">
      <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item :to="{ path: '/home' }"> 主页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/home/product' }">产品介绍</el-breadcrumb-item>
        <el-breadcrumb-item :to="$route">
          <div style="font-weight: bolder; color: #41b883">产品详情 -- {{ product.productName }}</div>
        </el-breadcrumb-item>
      </el-breadcrumb>
      <div style="width: 300px; height: 100%">
        <el-button link href="#" style="height: 100%" @click="showUnimplementedDialog()">分类</el-button>
        <el-button link @click="toEdit" style="height: 100%">编辑</el-button>
      </div>
    </el-row>
    <el-row class="content-fixed-fit"/>
    <el-col class="content-product-detail">
      <el-card id="container-video" class="container-video" v-if="videos && videos.length"
               style="width: 100%; height: 80vh">
        <el-carousel
            v-if="videos.length > 1"
            arrow="always"
            indicator-position="none"
            :autoplay="false"
            :cardScale="0.01"
            style="width: 100%; height: 100%">
          <el-carousel-item v-for="item in videos"
                            style="width: 100%; height: 100%; display: flex; flex-direction: row; justify-content: center;">
            <el-row style="width: 80%; height: 100%; justify-content: center; position: relative;">
              <video :src="item.value" controls
                     controlsList="nodownload"
                     autoplay
                     width="100%"
                     height="100%"/>
              <div @click="downloadVideo(item.key)"
                   style="width: 30px; height: 30px; display: flex; justify-content: center; position: absolute; border-radius: 50%; bottom: 50%; right: 10px; align-items: center; background-color: rgba(194,194,194,0.26);">
                <img src="@/assets/img/ic_download.svg" style="width: 20px;"/>
              </div>
            </el-row>
          </el-carousel-item>
        </el-carousel>
        <el-row v-else-if="videos.length == 1" style="width: 100%; height: 100%; justify-content: center; position: relative">
          <video :src="videos[0].value" controls
                 controlsList="nodownload"
                 autoplay
                 loop
                 width="100%"
                 height="100%"
          />
          <div @click="downloadVideo(videos[0].key)"
               style="width: 30px; height: 30px; display: flex; justify-content: center; position: absolute; border-radius: 50%; bottom: 50%; right: 10px; align-items: center; background-color: #000000;">
            <img src="@/assets/img/ic_download.svg" style="width: 20px;"/>
          </div>
        </el-row>
      </el-card>

      <el-row style="display: flex; flex-direction: row; width: 100%; height: 40vh; min-height: 569px">
        <section class="product-display">
          <!-- 大图轮播 -->
          <div class="image-container">
            <el-image id="image" ref="imageRef" @mousemove="handleMouseMove" @mouseleave="handleMouseLeave"
                      :src="swipper[currentThumbnailIndex]"
                      :previewSrcList="swipper"
                      fit="scale-down"
                      style="max-width: 100%; max-height: 100%; position: relative"></el-image>
            <div v-if="showZoom" class="zoom-image" :style="zoomStyle">
              <el-image :src="swipper[currentThumbnailIndex]"
                        :style="imageStyle"
                        fit="scale-down" width="100" height="100" style="background-color: #ffffff"></el-image>
            </div>
            <div class="image-indicator">
              <span>{{ currentThumbnailIndex + 1 }} / {{ swipper.length }}</span>
            </div>
          </div>
          <el-divider style="margin: 12px 0"/>
          <!-- 缩略图轮播 -->
          <div class="thumbnail-carousel-container">
            <el-carousel
                ref="thumbnailCarousel"
                trigger="click"
                :interval="0"
                arrow="always"
                type="card"
                class="thumbnail-carousel"
                @change="handleThumbnailCarouselChange"
            >
              <el-carousel-item v-for="(image, index) in swipper" :key="index">
                <el-image :src="image" :alt="'缩略图' + (index + 1)" fit="contain" class="thumbnail-image"/>
              </el-carousel-item>
            </el-carousel>
          </div>
        </section>

        <section class="product-description">
          <div class="product-info">
            <h1 style="font-weight: bold">{{ product.productName }}</h1>
            <div class="action-buttons">
            </div>
          </div>
          <h3>产品简介</h3>
          <p>{{ product.brief }}</p>
        </section>
      </el-row>
      <el-affix target=".content-product-detail__" :offset="offset" style="width: 100%;">
        <el-row style="width: 100%; background-color: #ffffff; align-items: center;
        justify-content: space-between;
        padding: 2px 10px;
        border-top: 1px solid #c0c0c0;
        border-bottom: 1px solid #d3d3d3;">
          <el-anchor :offset="70" direction="horizontal" style="width: 50%">
            <el-anchor-link v-for="item in anchors" :href="`#${item.href}`">
              <template #default>
                <el-text size="large" style="font-weight: bolder">{{ item.title }}</el-text>
              </template>
            </el-anchor-link>
          </el-anchor>
        </el-row>
      </el-affix>
      <div class="content-product-detail__">
        <section id="view-content-specificity" class="view-content" v-if="product.specificity.trim().length">
          <CustomTitle title="产品特点"></CustomTitle>
          <AirMDPreview v-model="product.specificity"></AirMDPreview>
        </section>
        <section id="view-content-scenario" class="view-content" v-if="product.scenario.trim().length">
          <CustomTitle title="应用场景"></CustomTitle>
          <AirMDPreview v-model="product.scenario"></AirMDPreview>
        </section>
        <section id="view-content-parameters" class="view-content" v-if="product.parameters.trim().length">
          <CustomTitle title="详细参数"></CustomTitle>
          <AirMDPreview v-model="product.parameters"></AirMDPreview>
        </section>
        <section id="view-content-other" class="view-content" v-if="product.other.trim().length">
          <CustomTitle title="补充说明"></CustomTitle>
          <AirMDPreview v-model="product.other"></AirMDPreview>
        </section>
      </div>
    </el-col>

    <footer>
      <div class="footer-links">
        <a href="#">联系我们</a>
        <a href="#">隐私政策</a>
        <a href="#">服务条款</a>
      </div>
      <div class="footer-info">
        <p>© 2024 公司名称. 版权所有.</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import {computed, type CSSProperties, onMounted, onUnmounted, reactive, ref, watch} from 'vue';
import {ElCarousel, ElCarouselItem, ElMessageBox} from 'element-plus';
import 'element-plus/theme-chalk/el-carousel.css';
import 'element-plus/theme-chalk/el-carousel-item.css';
import {useRoute, useRouter} from "vue-router";
import {infoProduct} from "@/api/ProductApi";
import AirMDPreview from "@/views/common/AirMDPreview.vue";
import {download, getImg, getVideo} from "@/api/FileApi";
import CustomTitle from "@/views/components/CustomTitle.vue";
import type {Product} from "@/views/product/Product.vue";
import {ArrowRight} from "@element-plus/icons-vue";
import Constants from "@/model/constants/Constants";
import {showUnimplementedDialog} from "@/utils/AirDialog";

interface Review {
  id: number;
  username: string;
  comment: string;
  rating: number;
}

const $router = useRouter()
const $route = useRoute()
const contentRef = ref<HTMLDivElement>()
const videoRef = ref<any | null>(null)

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
const video_view = ref<any | null>('card')
const offset = ref<number>(0)
const anchors = ref<any[]>([])
const swipper = ref<string[]>([])
const videos = ref<any[]>([])
const videoUrl = ref("/hoperun/file/stream/103305239549054976");

const imageRef = ref<HTMLElement | null>(null);
const showZoom = ref(false);
const zoomSize = 200;
const zoomPosition = ref({x: 0, y: 0});
const zoomStyle = computed<CSSProperties>(() => ({
  position: 'absolute',
  left: `${zoomPosition.value.x - zoomSize / 2}px`,
  top: `${zoomPosition.value.y - zoomSize / 2}px`,
  width: `${zoomSize}px`,
  height: `${zoomSize}px`,
  overflow: 'hidden',
  pointerEvents: 'none',
}));
const imageStyle = ref()

const currentThumbnailIndex = ref(0);

const handleThumbnailCarouselChange = (index: number) => {
  currentThumbnailIndex.value = index; // Synchronize large carousel index
};

const handleMouseMove = (event: MouseEvent) => {
  const imageRef = document.getElementById("image")
  if (imageRef) {
    const rect = imageRef.getBoundingClientRect(); // 获取图像位置和尺寸
    const offsetX = event.clientX - rect.left; // 鼠标相对于图像的 x 坐标
    const offsetY = event.clientY - rect.top; // 鼠标相对于图像的 y 坐标

    // 确保在图像范围内
    const scaleX = Math.min(Math.max(offsetX / rect.width, 0), 1);
    const scaleY = Math.min(Math.max(offsetY / rect.height, 0), 1);
    showZoom.value = true;
    zoomPosition.value = {
      x: event.clientX + 20, // 调整为右侧显示
      y: event.clientY,
    };
    imageStyle.value = {
      transform: `scale(4) translate(-${scaleX * 100}%, -${scaleY * 100}%)`,
      transformOrigin: 'top left',
      position: 'absolute',
      top: '0',
      left: '0',
      width: '100%', // 保持宽高100%
      height: '100%',
      objectFit: 'cover', // 确保图片覆盖整个区域
    };
  }
};

const handleMouseLeave = () => {
  showZoom.value = false;
};

const handleScroll = () => {
  const videoElement = videoRef.value
  const rect = videoElement.getBoundingClientRect()
  // 检查视频是否完全在视口内
  if (rect.bottom < 0 || rect.top > window.innerHeight) {
    if (document.pictureInPictureElement !== videoElement) {
      videoElement.requestPictureInPicture().catch((error: any) => {
        console.error('Error entering Picture-in-Picture mode:', error)
      })
    }
  }
}

const downloadVideo = (fileId: string) => {
  // download(fileId)
  const event_download = new CustomEvent(Constants.EVENT_DOWNLOAD, {
    detail: {
      fileId: fileId
    }
  });
  window.dispatchEvent(event_download);
}

const calculateOffset = () => {
  const ele = document.getElementById('content-fixed')
  if (ele) {
    const rect = ele.getBoundingClientRect();
    offset.value = rect.bottom + window.scrollY // 计算 offset
  }
}

function getInfo() {
  infoProduct($route.params.productId as string).then((res) => {
    if (res.code === 200) {
      Object.assign(product, res.product)
      if (product.productIcon) {
        const _rotate = product.rotate ? product.rotate : [];

          swipper.value = [product.productIcon, ..._rotate].map(item => getImg(item))

      }
      if (product.video && product.video.length) {
        videos.value = product.video.map(item => ({
          key: item,
          value: getVideo(item)
        }))
      }
    }
  })
}

const toEdit = () => {
  $router.push(`/home/product/update/${$route.params.productId}`);
}

watch(() => product, (newValue, oldValue) => {
  if (newValue.specificity && newValue.specificity.trim().length) {
    anchors.value.push({
      title: '产品特点',
      href: 'view-content-specificity',
      key: 'specificity'
    })
  }
  if (newValue.scenario && newValue.scenario.trim().length) {
    anchors.value.push({
      title: '应用场景',
      href: 'view-content-scenario',
      key: 'scenario'
    })
  }
  if (newValue.parameters && newValue.parameters.trim().length) {
    anchors.value.push({
      title: '详细参数',
      href: 'view-content-parameters',
      key: 'parameters'
    })
  }
  if (newValue.other && newValue.other.trim().length) {
    anchors.value.push({
      title: '补充说明',
      href: 'view-content-other',
      key: 'other'
    })
  }
}, {
  immediate: true,
  deep: true
})

onMounted(() => {
  getInfo()
  window.addEventListener('resize', calculateOffset);
  const app = document.getElementById('container-video');

// 阻止浏览器默认的右键菜单
  app?.addEventListener('contextmenu', function (e) {
    e.preventDefault();
    ElMessageBox.confirm(
        '下载该视频',
        'Warning',
        {
          confirmButtonText: '确认',
          cancelButtonText: '取消',
          type: 'warning',
        }
    )
        .then(() => {
          console.log("============")
        })
  });
  calculateOffset()
})

onUnmounted(() => {
  window.removeEventListener('resize', calculateOffset);
})
</script>

<style lang="scss" scoped>

.container-product-detail {
  width: 100%;
  height: 100%;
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


  .content-product-detail {
    //padding: 10px;
    padding-top: 10px;
    padding-bottom: 10px;

    .container-video {
      width: 100%;
      height: 80vh;

      :deep(.el-card__body) {
        width: 100%;
        height: 100%;

      }

      :deep(.el-carousel__container) {
        width: 100%;
        height: 100%;
      }
    }

    .content-product-detail__ {
      padding-left: 10px;
      padding-right: 10px;

    }

    .product-display {
      display: flex;
      flex-direction: column;
      margin-bottom: 2rem;
      width: 50%;
      height: 100%;

      .image-container {
        width: 100%;
        height: 75%;
        position: relative;


        .el-image {
          width: 100%;
          height: 100%;
        }

        .image-indicator {
          position: absolute;
          bottom: 10px;
          right: 0;
          transform: translateX(-50%);
          background-color: rgba(0, 0, 0, 0.3);
          color: white;
          padding: 2px 10px;
          border-radius: 4px;
          font-size: 12px;
          height: 24px;
        }
      }

      .thumbnail-carousel-container {
        width: 100%;
        flex: 1;

        :deep(.thumbnail-carousel) {
          width: 100%;
          height: 100%;

          .el-carousel__container {
            height: 100%;
          }

          .thumbnail-image {
            width: 100%;
            height: 100%;
            border-radius: 20px;
            background-color: #ffffff
          }
        }
      }
    }

    .product-description {
      width: 0;
      flex: 1;
      margin-left: 40px;
      margin-bottom: 2rem;

      .product-info {
        margin-top: 1rem;

        h1 {
          font-size: 2rem;
          margin-bottom: 1rem;
        }

        .price {
          font-size: 1.5rem;
          color: #e60012;
          margin-bottom: 1rem;
        }

        .action-buttons {
          display: flex;
          gap: 1rem;

          button {
            flex: 1;
            padding: 1rem;
            border: none;
            border-radius: 8px;
            font-size: 1rem;
            cursor: pointer;

            &.buy-now {
              background-color: #28a745;
              color: white;

              &:hover {
                background-color: #218838;
              }
            }

            &.add-to-cart {
              background-color: #007bff;
              color: white;

              &:hover {
                background-color: #0056b3;
              }
            }
          }
        }
      }

      h2 {
        font-size: 1.5rem;
        margin-bottom: 1rem;
      }

      h3 {
        font-size: 1.2rem;
        margin-top: 1rem;
        margin-bottom: 0.5rem;
      }

      ul {
        list-style: none;
        padding: 0;

        li {
          margin-bottom: 0.5rem;
        }
      }
    }

    .view-content {
      margin-bottom: 2rem;

      h2 {
        font-size: 1.5rem;
        margin-bottom: 1rem;
      }

      .review {
        margin-bottom: 1rem;

        p {
          margin: 0;
        }

        .rating {
          color: #ff9800;
        }
      }
    }
  }

  footer {
    background-color: #f8f8f8;
    padding: 1rem;
    border-top: 1px solid #ddd;

    .footer-links {
      text-align: center;
      margin-bottom: 1rem;

      a {
        margin: 0 1rem;
        text-decoration: none;
        color: #007bff;

        &:hover {
          text-decoration: underline;
        }
      }
    }

    .footer-info {
      text-align: center;
    }
  }
}
</style>
