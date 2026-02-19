<template>

  <!-- 悬浮机器人 -->
  <div
      class="robot-button"
      :style="{ left: position.x + 'px', top: position.y + 'px' }"
      @mousedown="startDrag"
      @click="openChat"
  >
    <img src="@/assets/img/robot.png" class="robot-img" />
  </div>

  <!-- 聊天窗口 -->
  <div v-if="visible" class="chat-window">
    <div class="chat-header">
      <span>AI 项目分析助手</span>
      <span class="close-btn" @click="closeChat">✖</span>
    </div>

    <!-- 推荐问题 -->
    <div v-if="messages.length === 0" class="suggestions">
      <div
          v-for="(item,index) in suggestions"
          :key="index"
          class="suggestion-item"
          @click="handleSuggestion(item)"
      >
        {{ item }}
      </div>
    </div>

    <!-- 消息区域 -->
    <div
        class="chat-body"
        ref="chatBodyRef"
        @scroll="handleScroll"
    >
      <div
          v-for="(msg,index) in messages"
          :key="index"
          :class="['message', msg.role]"
      >
        <div class="bubble">
          {{ msg.content }}
        </div>
      </div>
    </div>

    <!-- 输入区域 -->
    <div class="chat-input">
      <el-input
          v-model="input"
          @keyup.enter="sendMessage"
          placeholder="请输入问题..."
          clearable
      />
      <el-button
          type="primary"
          @click="sendMessage"
          :loading="loading"
      >
        发送
      </el-button>
    </div>
  </div>

</template>

<script setup lang="ts">
import { ref, nextTick } from "vue"
import { chatWithAIStream } from "@/api/AiApi"


const props = defineProps<{
  projectId: string
}>()

interface Message {
  role: "user" | "assistant"
  content: string
}

const visible = ref(false)
const input = ref("")
const loading = ref(false)
const messages = ref<Message[]>([])
const chatBodyRef = ref<HTMLElement | null>(null)

const scrollPosition = ref(0)
const isUserAtBottom = ref(true)

/* 推荐问题 */
const suggestions = ref([
  "帮我分析一下当前项目的完成情况",
  "帮我分析当前项目的风险点",
  "在预计时间内能否完成？",
  "当前资源配置是否合理？",
  "给我一个项目健康度评估"
])

function handleSuggestion(text: string) {
  input.value = text
  sendMessage()
}

/* 拖拽 */
const position = ref({
  x: window.innerWidth - 90,
  y: window.innerHeight - 300
})

let dragging = false
let offsetX = 0
let offsetY = 0

function startDrag(e: MouseEvent) {
  dragging = true
  offsetX = e.clientX - position.value.x
  offsetY = e.clientY - position.value.y
  document.addEventListener("mousemove", onDrag)
  document.addEventListener("mouseup", stopDrag)
}

function onDrag(e: MouseEvent) {
  if (!dragging) return
  position.value.x = e.clientX - offsetX
  position.value.y = e.clientY - offsetY
}

function stopDrag() {
  dragging = false
  document.removeEventListener("mousemove", onDrag)
  document.removeEventListener("mouseup", stopDrag)
}

async function openChat() {
  visible.value = true
  await nextTick()

  if (chatBodyRef.value) {
    chatBodyRef.value.scrollTop = scrollPosition.value
  }
}

function closeChat() {
  if (chatBodyRef.value) {
    scrollPosition.value = chatBodyRef.value.scrollTop
  }
  visible.value = false
}

function handleScroll() {
  if (!chatBodyRef.value) return

  const el = chatBodyRef.value
  scrollPosition.value = el.scrollTop

  isUserAtBottom.value =
      el.scrollHeight - el.scrollTop - el.clientHeight < 20
}

function scrollToBottom() {
  nextTick(() => {
    if (chatBodyRef.value && isUserAtBottom.value) {
      chatBodyRef.value.scrollTop =
          chatBodyRef.value.scrollHeight
    }
  })
}

/* ✅ 修改：发送消息时传 projectId */
async function sendMessage() {
  if (!input.value.trim() || loading.value) return

  const userText = input.value
  input.value = ""

  messages.value.push({
    role: "user",
    content: userText
  })

  const aiMessage: Message = {
    role: "assistant",
    content: ""
  }

  messages.value.push(aiMessage)

  scrollToBottom()
  loading.value = true

  await chatWithAIStream(
      {
        projectId: props.projectId,
        question: userText
      },
      (chunk: string) => {
        aiMessage.content += chunk
        scrollToBottom()
      },
      () => loading.value = false,
      () => loading.value = false
  )
}
</script>

<style scoped>

/* 悬浮按钮 */
.robot-button {
  position: fixed;
  width: 60px;
  height: 60px;
  cursor: move;
  z-index: 9999;
}

.robot-img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
}

/* 聊天窗口 */
.chat-window {
  position: fixed;
  right: 30px;
  bottom: 120px;
  width: 420px;
  height: 550px;
  background: white;
  border-radius: 15px;
  display: flex;
  flex-direction: column;
  box-shadow: 0 8px 30px rgba(0,0,0,0.25);
  z-index: 9999;
}

/* 头部 */
.chat-header {
  height: 50px;
  background: #41b883;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 15px;
  font-weight: bold;
  border-radius: 15px 15px 0 0;
}

.close-btn {
  cursor: pointer;
}

/* 推荐问题 */
.suggestions {
  padding: 15px;
  background: #f9fafc;
  border-bottom: 1px solid #eee;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.suggestion-item {
  background: #ffffff;
  padding: 12px 16px;
  border-radius: 10px;
  cursor: pointer;
  border: 1px solid #e4e7ed;
  font-size: 14px;
  color: #333333;
  font-weight: 500;
  transition: all 0.2s ease;
}

.suggestion-item:hover {
  background: #ecf5ff;
  border-color: #409eff;
  color: #1f2d3d;
  transform: translateY(-1px);
}

/* 消息区 */
.chat-body {
  flex: 1;
  padding: 15px;
  overflow-y: auto;
  background: #f5f7fa;
}

/* 消息 */
.message {
  margin-bottom: 12px;
  display: flex;
}

.message.user {
  justify-content: flex-end;
}

.message.assistant {
  justify-content: flex-start;
}

.bubble {
  max-width: 70%;
  padding: 10px 15px;
  border-radius: 12px;
  word-break: break-word;
}

.user .bubble {
  background: #409eff;
  color: #ffffff;
}

.assistant .bubble {
  background: #e8f8f2;
  border: 1px solid #b7ebd5;
  color: #1f3a30;
}




/* 输入区 */
.chat-input {
  height: 70px;
  display: flex;
  gap: 10px;
  padding: 10px;
  border-top: 1px solid #eee;
}

</style>
