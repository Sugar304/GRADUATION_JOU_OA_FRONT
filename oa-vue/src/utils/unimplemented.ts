import { showUnimplementedDialog } from './AirDialog';

const UNIMPLEMENTED_COMMANDS = ['settings', 'example']; // 集中管理未开发功能标识

/**
 * 处理未开发功能的统一逻辑
 * @param command - 被点击的功能命令
 * @returns 是否为未开发功能
 */
export function handleUnimplementedCommand(command: string): boolean {
    if (UNIMPLEMENTED_COMMANDS.includes(command)) {
        showUnimplementedDialog(); // 弹出未开发提示
        return true;
    }
    return false;
}
