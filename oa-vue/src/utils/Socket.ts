import { ElMessage, ElMessageBox } from "element-plus";
import storage from "./Storage";
import RtcUtil from "./Rtc";
import { useRoute } from "vue-router";

export default class SocketUtil {


  private static instance: SocketUtil
  private socket: any
  private pulse: NodeJS.Timeout | number | undefined
  private timeout: number | undefined
  private flag: boolean = false

  public static getInstance() {
    if (!this.instance) {
      this.instance = new SocketUtil
    }
    return this.instance
  }

  private constructor() {
    // this.socket = new WebSocket(`ws://localhost:12000/air/mine/soc/subscribe?xll-session-key=${storage.get('token')}`);
    if (!this.socket || this.socket.readyState !== 1) {
      if (storage.get('user')) {
        this.socket = new WebSocket(`ws://192.168.43.181:320/air/user/socket/${storage.get('user').userId}`);
      }  else if (storage.get('member')) {
        this.socket = new WebSocket(`ws://192.168.43.181:320/air/user/socket/${storage.get('member').memberId}`);
      }
    }
  }

  connect(callback?: (socket: WebSocket) => void) {
    this.socket.onopen = () => {
      this.register()
      this.pulse = setInterval(() => {
        if (storage.get('user')) {
          this.send(storage.get('user').userId)
        } else if (storage.get('member')) {
          this.send(storage.get('member').memberId)
        }
      }, 3000)
      callback && callback(this.socket)
    };

    this.socket.onclose = () => {
      if (this.pulse) {
        clearInterval(this.pulse);
        this.pulse = undefined
      }
    }
  }

  close() {
    this.socket.close()
  }

  register() {
    this.socket.onmessage = (event: MessageEvent) => {
      if (event.data && event.data != 'WebSocket') {
        let data = JSON.parse(event.data)
        switch (data.type) {
          // 公告发布
          case 3:
            ElMessageBox.confirm(
              data.data.icon ? `<div><img src="http://localhost:12000/air/common/common/download?fileName=${data.data.icon}" alt="加载中..." style="max-width: 300px; max-height: 300px;"></div><div><p>${data.data.content}</p></div>` : `<div><img src="http://localhost:12000/air/common/common/download?fileName=${data.data.icon}" alt="加载中..." style="max-width: 300px; max-height: 300px;"></div><div><p>${data.data.content}</p></div>`,
              `公告: ${data.data.title}`,
              {
                confirmButtonText: '确认',
                type: 'warning',
                center: true,
                dangerouslyUseHTMLString: true
              }
            )
            break;
          // 视频通话链接
          case 4:
            RtcUtil.getInstance().receive(data.data)
            if (data.data.type == 'alive') {
              const video_call = new CustomEvent('video_call');
              window.dispatchEvent(video_call);
            }
            if (this.flag || data.data.type != 'offer') {
              return
            }
            if (RtcUtil.getInstance().getStatus()) {
              return
            }
            this.flag = true
            ElMessageBox.confirm(
              `用户${data.data.from}发起视频通话请求`,
              `视频通话`,
              {
                confirmButtonText: '接收',
                cancelButtonText: '拒绝',
                type: 'warning',
                center: true
              }
            ).then(() => {
              const video_receive = new CustomEvent('video_receive', {
                detail: {
                  remoteId: data.data.from
                }
              });
              RtcUtil.getInstance().setStatus(true)
              window.dispatchEvent(video_receive);
              this.flag = false
            })
            .catch(() => {
              RtcUtil.getInstance().close()
              this.flag = false
            })
            break;

        }
      }
    };
  }

  send(data: any) {
    this.socket.send(data)
  }
}

