import { createVNode, render } from 'vue';
import { ElDialog, ElButton } from 'element-plus'; // 引入 Element Plus 的对话框和按钮组件

export function showUnimplementedDialog(): void {
    const container = document.createElement('div'); // 动态创建一个容器
    document.body.appendChild(container);

    const closeDialog = () => {
        render(null, container); // 销毁组件
        document.body.removeChild(container); // 移除 DOM
    };

    // 创建虚拟节点
    const vnode = createVNode(
        ElDialog,
        {
            modelValue: true,
            title: '提示',
            'onUpdate:modelValue': closeDialog,
        },
        {
            default: () => '该功能尚未开发，敬请期待！', // 弹窗内容
            footer: () =>
                createVNode(
                    ElButton,
                    { type: 'primary', onClick: closeDialog },
                    { default: () => '确定' }
                ), // 底部按钮
        }
    );

    // 渲染到容器中
    render(vnode, container);
}