<template>
  <div class="container">
    <el-badge
        :value="data.length"
        :offset="[5, 5]"
        class="badge-msg"
        @click="() => (visible = true)"
    >
      <el-icon :size="26" color="#ffff">
        <Message/>
      </el-icon>
    </el-badge>

    <el-drawer
        title="消息通知"
        v-model="visible"
        size="25%"
        :append-to-body="true"
        :with-header="false"
    >
      <div class="content">
        <div style="display: flex; justify-content: space-between">
          <el-radio-group v-model="mode" style="margin-bottom: 30px" @change="changeTab">
            <el-radio-button v-for="item in type" :value="item">{{
                item
              }}
            </el-radio-button>
          </el-radio-group>

          <el-icon
              :color="isEdit ? '#000000' : '	#d3d3d3'"
              @click="editMessage"
              style="height: 30px"
          >
            <Fold/>
          </el-icon>
        </div>

        <div
            class="infinite-list"
            v-infinite-scroll="debouncedGetData"
            :infinite-scroll-disabled="disabled"
            v-infinite-scroll-distance="10"
        >
          <div v-if="data.length == 0" style="text-align: center; color: black">
            <el-empty description="暂时没有消息哦!"/>
          </div>
          <div
              class="msgItem"
              v-for="(messageItem, index) in data"
              :key="index"
              @click="toQuote(messageItem)"
          >
            <el-badge
                :offset="[10, 5]"
                :is-dot="messageItem.status === 0"
                :hidden="messageItem.status === 1"
            >
              <div class="message-title">
                {{ messageItem.title }}
              </div>
            </el-badge>
            <div class="text-container">
              {{ messageItem.content }}
            </div>
            <div class="message-time">
              {{ CommonUtil.formatDateString(`${messageItem.createdTime}`) }}
            </div>
          </div>
          <p v-if="loading">Loading...</p>
          <div v-if="noMore" class="bottom-remind">暂无更多信息</div>
        </div>
      </div>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import {computed, onMounted, reactive, ref} from "vue";
import {useRouter} from "vue-router";
import CommonUtil from "@/utils/CommonUtil";
import {getMessage, updateMessageRead} from "@/api/MessageApi";
import {AttendanceField} from "@/model/enum/AttendanceField";
import {infoTransfer} from "@/api/TransferApi";
// import debounce from "lodash/debounce";

interface MessageItem {
  messageId: string;
  title: string;
  content: string;
  messageType: string;
  userId: number;
  quoteId: string;
  createdTime: string;
  trigTime: string;
  status: number;
  level: string;
}

const $router = useRouter();
const type = ref(["待办", "考勤"]); //tab字段
const mode = ref("待办");
const visible = ref(false);
const data = ref<any[]>([]);
const loading = ref(false);
const noMore = ref(false);
let totalPage = ref(0);
const isEdit = ref(false);
const form = reactive<{
  page: number;
  limit: number;
  extra: any[];
}>({
  page: 0,
  limit: 10,
  extra: [{
    type: 'equal',
    field: 'level',
    value: 1
  }],
});

const disabled = computed(() => {
  return loading.value || noMore.value
});

// 防抖设置
// const debouncedGetData = debounce(async () => {
//   if (loading.value || noMore.value) return; // 防止重复请求
//   loading.value = true;
//
//   // 加载数据逻辑
//   await getData();
//
//   loading.value = false;
// }, 300); // 设置防抖时间为300ms

const toQuote = (messageItem: MessageItem) => {
  console.log("toQuote__" + JSON.stringify( messageItem ))
  if (messageItem.status == 0) {
    updateMessageRead(messageItem.messageId);
  }
  if (messageItem.level == "COMMON") {
    switch (messageItem.messageType) {
      case "DAILY":
      case"DAILY_COPY":
        visible.value = false;
        $router.push({
          path: `/home/attendance/detail/${messageItem.quoteId}`,
          query: {
            field: AttendanceField.MSG
          }
        });
        break;
    }
  }
  if (messageItem.level == "IMPORTANT") {
    switch (messageItem.messageType) {
      case "NOTIFICATION":
        visible.value = false;
        infoTransfer(messageItem.quoteId).then((res) => {
          if (res.code == 200) {
            $router.push({
              path: `/home/asset/detail/${res.transfer.assetId}`,
              query: {
                assetId: res.transfer.assetId
              }
            });
          }
        })
        break;
      case "BUSINESS":
        console.log('000')
        visible.value = false;
        $router.push(`/home/commercial/businessApproval/${messageItem.quoteId}`)
        break;
    }
  }
};

function changeTab(value: string) {
  form.page = 0
  form.limit = 20
  form.extra = []
  data.value = []
  totalPage.value = 0
  switch (value) {
    case '考勤':
      form.extra.push({
        type: 'or',
        value: [{
          field: 'messageType',
          type: 'equal',
          value: 0
        }, {
          field: 'messageType',
          type: 'equal',
          value: 1
        }],
      })
      break;
    case '待办':
      form.extra.push({
        type: 'equal',
        field: 'level',
        value: 1
      })
      break;
  }
  getData()
}

async function getData() {
  form.page++
  await getMessage(form).then((res) => {
    if (res.code == 200) {
      data.value = [...data.value, ...res.page.list]
      form.page = res.page.currPage
      totalPage.value = res.page.totalPage;
      noMore.value = form.page >= totalPage.value;
    }
  });
}

function editMessage() {
  isEdit.value = !isEdit.value;
}

onMounted(() => {
});
</script>

<style scoped lang="scss">
.container {
  width: 100px;
  height: 100%;
  display: flex;
  flex-direction: row;
  align-items: center;

  .badge-msg {
    height: auto;
    display: flex;
    flex-direction: row;
  }

  .el-drawer {
    z-index: 10000;

    .content {
      z-index: 10000;
    }
  }
}

.choiceItemView {
  border: none;
  width: 80px;
  height: 40px;
  text-align: center;
  border-radius: 5px;
  color: black;
}

.selected {
  background-color: #87ceeb;
  color: white;
}

.message-title {
  line-height: 20px;
  font-size: 15px;
  margin-bottom: 10px;
}

.message-time {
  margin-top: 10px;
  text-align: right;
  color: #d3d3d3;
  font-size: 13px;
}

.msgItem {
  width: 100%;
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  margin-bottom: 20px;
  color: black;
  border-bottom: 1px solid #a9a9a9;
}

.infinite-list {
  padding: 0;
  margin: 0;
  list-style: none;
}

.bottom-remind {
  text-align: center;
  font-size: 12px;
  color: gray;
}
</style>
