import storage from "@/utils/Storage"
import Constants from "@/model/constants/Constants"

/**
 * AI 流式聊天接口
 */
export const chatWithAIStream = async (
    data: {
        projectId: string
        question: string
    },
    onMessage: (chunk: string) => void,
    onFinish?: () => void,
    onError?: (err: any) => void
) => {

    const token = storage.get(Constants.STORAGE_TOKEN)

    try {
        const response = await fetch("/hoperun/ai/projectChat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "xll-session-key": token || ""
            },
            body: JSON.stringify({
                projectId: data.projectId,
                question: data.question
            })
        })

        if (!response.ok) {
            throw new Error("AI接口异常")
        }

        if (!response.body) {
            throw new Error("未获取到流数据")
        }

        const reader = response.body.getReader()
        const decoder = new TextDecoder("utf-8")

        while (true) {
            const { done, value } = await reader.read()
            if (done) break

            const chunk = decoder.decode(value, { stream: true })
            if (chunk) {
                onMessage(chunk)
            }
        }

        onFinish && onFinish()

    } catch (err) {
        console.error("AI 请求失败:", err)
        onError && onError(err)
    }
}


/**
 * 通用 AI 流式聊天接口（不绑定项目ID，啥都能问）
 */
export const chatWithGeneralAIStream = async (
    data: {
        question: string
    },
    onMessage: (chunk: string) => void,
    onFinish?: () => void,
    onError?: (err: any) => void
) => {
    const token = storage.get(Constants.STORAGE_TOKEN)

    try {
        const response = await fetch("/hoperun/ai/chat", {  // ← 这里改成通用的后端路径
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "xll-session-key": token || ""
            },
            body: JSON.stringify({
                question: data.question
                // projectId 已移除
            })
        })

        if (!response.ok) {
            throw new Error(`AI 接口异常，状态码: ${response.status}`)
        }

        if (!response.body) {
            throw new Error("未获取到流数据")
        }

        const reader = response.body.getReader()
        const decoder = new TextDecoder("utf-8")

        while (true) {
            const { done, value } = await reader.read()
            if (done) break

            const chunk = decoder.decode(value, { stream: true })
            if (chunk) {
                onMessage(chunk)
            }
        }

        onFinish?.()

    } catch (err) {
        console.error("通用 AI 请求失败:", err)
        onError?.(err)
    }
}
