import type BaseModel from "@/model/common/BaseModel";
import {ref} from "vue";


export function buildDeptTreeOptions(departments: any[], superId = null): any[] {
    return departments
        .filter((dept: any) => dept.superId === superId)  // 找到当前层级的节点
        .map((dept: any) => ({
            value: dept.deptId,
            label: `${dept.deptName}${dept.deptType != null ? ' - ' + (deptTypeOptions.value.find(item => item.code === dept.deptType)?.deptType || '') : ''}${dept.managerName ? ' - ' + dept.managerName : ''}`,
            children: buildDeptTreeOptions(departments, dept.deptId)  // 递归查找子节点
        }));
}

export function collectAllSubDeptIds(departments: any[], deptId: string): string[] {
    const result: string[] = [];

    // 递归查找函数
    function findChildren(id: string) {
        const children = departments.filter(dept => dept.superId === id);
        for (const child of children) {
            result.push(child.deptId);
            findChildren(child.deptId); // 递归查找下一级
        }
    }

    findChildren(deptId); // 从传入的 deptId 开始查找
    return result;
}

const deptTypeOptions = ref<
    {
        code: number, deptType: string
    }[]
>(
    [
        {code: 0, deptType: '主公司'},
        {code: 1, deptType: '公司'},
        {code: 3, deptType: '业务线'},
        {code: 10, deptType: '分组'},
        {code: -1, deptType: '其他'},
    ]
)