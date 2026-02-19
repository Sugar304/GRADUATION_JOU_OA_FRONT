<template>
  <div class="timeline-container">
    <div
        v-for="(item, index) in timelineItems"
        :key="index"
        class="timeline-item"
        @click="triggerAnimation(index)"
    >
      {{ item.label }}
    </div>
  </div>
  <Transition>
    <div v-if="showTable" class="table-container">
      <table>
        <tr>
          <th>标题1</th>
          <th>标题2</th>
        </tr>
        <tr>
          <td>内容1</td>
          <td>内容2</td>
        </tr>
      </table>
    </div>
  </Transition>
</template>

<script>
import gsap from "gsap";
export default {
  data() {
    return {
      timelineItems: [
        { label: "事件1" },
        { label: "事件2" },
        { label: "事件3" }
      ],
      showTable: false,
    };
  },
  methods: {
    triggerAnimation(index) {
      const item = document.querySelectorAll(".timeline-item")[index];
      gsap.to(item, {
        scale: 2,
        filter: "blur(5px)",
        opacity: 0,
        duration: 0.6,
        onComplete: () => {
          this.showTable = true;
        },
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.timeline-container {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 50px;
}

.timeline-item {
  padding: 10px 20px;
  background: #3498db;
  color: white;
  cursor: pointer;
  border-radius: 5px;
  transition: transform 0.3s;
}

.timeline-item:hover {
  transform: scale(1.1);
}

.table-container {
  margin-top: 20px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 10px;
}

th, td {
  border: 1px solid #ddd;
  padding: 8px;
  text-align: center;
}
</style>
