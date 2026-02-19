<template>

  <el-col>
    <el-row style="margin-top: 10px">
      <el-button @click="backToList()">返回</el-button>

      <el-date-picker
          v-model="selectedDate"
          type="dates"
          :disabled-date="disabledDate"
          placeholder="选择日期范围"
          @change="dateHandle"
          style="margin-left: 20px"
      ></el-date-picker>
    </el-row>
    <el-col>
      <el-scrollbar height="800px" style="margin-top: 20px">
        <el-timeline style="max-width: 95%">
          <el-timeline-item v-for="(item, index) in form"
                            :timestamp='CommonUtil.formatDate(CommonUtil.transferUTCDate(item.createdTime))'
                            placement="top"
                            hollow
          >
            <el-row style="display: flex; align-items: center">
              <el-card style="width: 12%; height: 200px">
                <h2>用户：{{ item.createdUser.realName }}</h2>
                <el-text style="margin-top: 50px">更新时间：</el-text>
                <br>
                <el-text style="margin-top: 50px">{{
                    CommonUtil.formatDate(CommonUtil.transferUTCDate(item.createdTime))
                  }}
                </el-text>
              </el-card>
              -----
              <el-card style="width: 85%">
                <el-descriptions :column="3" size="default" border>
                  <el-descriptions-item :span="3" label="商机名称">{{
                      item.shotContent.opportName
                    }}
                  </el-descriptions-item>
                  <el-descriptions-item :span="1" label="业务线">{{
                      item.shotContent.lob.lobName
                    }}
                  </el-descriptions-item>
                  <el-descriptions-item :span="1" label="产品类别">{{
                      item.shotContent.category.categoryName
                    }}
                  </el-descriptions-item>
                  <el-descriptions-item :span="1" label="产品/解决方案">{{
                      item.shotContent.program
                    }}
                  </el-descriptions-item>
                  <el-descriptions-item :span="1" label="销售负责人">{{
                      item.shotContent.manager.realName
                    }}
                  </el-descriptions-item>
                  <el-descriptions-item :span="1" label="业主方">{{
                      item.shotContent.supervisor
                    }}
                  </el-descriptions-item>
                  <el-descriptions-item :span="1" label="客户名称">{{
                      item.shotContent.customer.customerName
                    }}
                  </el-descriptions-item>
                  <el-descriptions-item :span="1" label="客户方联系人">
                    {{ item.shotContent.customer ? item.shotContent.customer.contacts : '' }}
                  </el-descriptions-item>
                  <el-descriptions-item :span="1" label="客户方联系人职位">
                    {{ item.shotContent.customer ? item.shotContent.customer.position : '' }}
                  </el-descriptions-item>
                  <el-descriptions-item :span="1" label="客户方联系方式">
                    {{ item.shotContent.customer ? item.shotContent.customer.contactInformation : '' }}
                  </el-descriptions-item>
                  <el-descriptions-item :span="1" label="合同金额(元)">{{ item.shotContent.preSigningAmount }}
                  </el-descriptions-item>
                  <el-descriptions-item :span="1" label="预计签约时间">
                    {{ CommonUtil.formatWithDateString(item.shotContent.preSigningDate) }}
                  </el-descriptions-item>
                  <el-descriptions-item :span="1" label="赢率">{{
                      convertToPercentage(item.shotContent.rate)
                    }}
                  </el-descriptions-item>
                  <el-descriptions-item :span="3" label="备注">{{ item.shotContent.brief }}</el-descriptions-item>

                  <el-descriptions-item :span="1" label="合同收入(元)">
                    {{ item.shotContent.income }}
                  </el-descriptions-item>
                  <el-descriptions-item :span="1" label="合同利润(元)">
                    {{ item.shotContent.profit }}
                  </el-descriptions-item>
                  <el-descriptions-item :span="1" label="合同附加值(元)">
                    {{ item.shotContent.addedValue }}
                  </el-descriptions-item>
                  <el-descriptions-item :span="1" label="年内可消化收入(元)">
                    {{ item.shotContent.availableIncomeAnnual }}
                  </el-descriptions-item>
                  <el-descriptions-item :span="1" label="年内可消化收入对应利润(元)">
                    {{ item.shotContent.availableProfitAnnual }}
                  </el-descriptions-item>
                  <el-descriptions-item :span="1" label="预计交付时间(起始时间)">
                    {{
                      CommonUtil.formatWithDateString(item.shotContent.preDeliverStartDate) + '~' + CommonUtil.formatWithDateString(item.shotContent.preDeliverEndDate)
                    }}
                  </el-descriptions-item>
                </el-descriptions>
              </el-card>
            </el-row>
          </el-timeline-item>
        </el-timeline>
      </el-scrollbar>

    </el-col>
  </el-col>

</template>

<script setup lang="ts">
import {reactive, ref, watch} from "vue";
import {getSampleAll} from "@/api/SnapshotApi";
import CommonUtil from "@/utils/CommonUtil";

const props = defineProps<{
  opportId: string;
}>()

const emit = defineEmits(['backToList'])

const loading = ref<boolean>(true)

const form = reactive<any[]>([]);

const selectedDate = ref<Date[]>([]);

const SnapDates = ref<any[]>([])

const submitForm = ref<{ extra: any[] }>({extra: []});

const count = ref<number>(1)

function backToList() {
  emit("backToList")
}

function convertToPercentage(num: number) {
  return num + '%';
}

function disabledDate(date: Date) {
  return !SnapDates.value.includes(CommonUtil.formatWithDate(date));
}

function dateHandle(value: any) {
  submitForm.value.extra = [];
  for (let valueElement of selectedDate.value) {
    let date = new Date(valueElement);
    const year = date.getFullYear();
    const month = date.getMonth();
    let dateArr: Date[] = [];
    dateArr[0] = new Date(year, month, date.getDate() , 0);
    dateArr[1] = new Date(year, month, date.getDate(), 23, 59, 59, 999);

    const index = submitForm.value.extra.findIndex(item => item.type === 'or');
    if (index == -1) {
      submitForm.value.extra.push({
        type: 'or',
        value:[{
          type: 'between',
          field: 'createdTime',
          value1: dateArr[0],
          value2: dateArr[1]
        }]
      },)
    } else {
      submitForm.value.extra[index].value.push({
        type: 'between',
        field: 'createdTime',
        value1: dateArr[0],
        value2: dateArr[1]
      })
    }
  }

  getData()
}

function getData() {
  submitForm.value.extra.push({
    type: 'equal',
    field: 'quoteId',
    value: props.opportId
  },)
  getSampleAll(submitForm.value).then(res => {
    if (res.code == 200) {
      form.splice(0)
      Object.assign(form, res.list)

      if (count.value == 1){
        let days = form.map(item => {
          // 使用 JavaScript 的 Date 对象来解析时间字符串并格式化
          //const date = new Date(item.createdTime);
          const date = CommonUtil.transferUTCDate(item.createdTime);
          // 获取日期的部分，按 "YYYY-MM-DD" 格式输出
          return date.toISOString().split('T')[0];
        });
        SnapDates.value = [...new Set(days)];
      }
      count.value++;
    }
  })
}

watch(() => props.opportId, () => {
  if (props.opportId != undefined) {
    getData()
  }
}, {
  immediate: true
})
</script>

<style scoped lang="scss">

</style>