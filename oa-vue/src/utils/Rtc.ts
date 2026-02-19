import SocketUtil from "./Socket"
import storage from "./Storage"

export default class RtcUtil {
  private static instance: RtcUtil
  private peerConnection: RTCPeerConnection
  private localId: string = ''
  private remoteId: string | undefined
  private flag: boolean = false

  public static getInstance() {
    if (!this.instance) {
      this.instance = new RtcUtil()
    }
    return this.instance
  }

  private constructor() {
    // this.socket = new WebSocket(`ws://localhost:12000/air/mine/soc/subscribe?xll-session-key=${storage.get('token')}`);
    this.peerConnection = new RTCPeerConnection()
    
    if (storage.get('user')) {
      this.localId = (storage.get('user').userId)
    } else if (storage.get('member')) {
      this.localId = (storage.get('member').memberId)
    }
  }

  getConnection() {
    return this.peerConnection
  }

  call(remoteId: string) {
    this.remoteId = remoteId
    this.setLocalOffer(remoteId)
    this.setOnicecandidate(remoteId)
  }

  setOnicecandidate (remoteId: string) {
    this.peerConnection.onicecandidate = (event) => {
      if (event.candidate) {
        const iceCandidate = JSON.stringify({
          type: 'candidate',
          candidate: event.candidate,
          from: storage.get('user').userId,
          to: remoteId
        });
        SocketUtil.getInstance().send(iceCandidate)
      }
    };
  }

  setLocalOffer(remoteId: string) {
    this.peerConnection.createOffer()
    .then((offer) => {
      return this.peerConnection.setLocalDescription(offer);
    })
    .then(() => {
      const offerMsg = JSON.stringify({
        type: 'offer',
        offer: this.peerConnection.localDescription,
        from: this.localId,
        to: remoteId
      });
      SocketUtil.getInstance().send(offerMsg);
    })
    .catch(function (error) {
      console.error('Error creating offer: ' + error);
    });
  }

  async receive(data: any) {
    if (!this.remoteId) {
      this.remoteId = data.from
    } else if (this.remoteId != data.from) {
      return
    }
    this.setOnicecandidate(this.remoteId || '')
    if (data.type == 'candidate') {
      await this.peerConnection.addIceCandidate(data.candidate)
      return
    }
    if (data.type == 'offer') {
      try {
        await this.peerConnection.setRemoteDescription(data.offer)
        const answer = await this.peerConnection.createAnswer();
        await this.peerConnection.setLocalDescription(answer)
      } catch(error) {
        console.error('Error set desc: ' + error);
      };
      const answerMsg = JSON.stringify({
        type: 'answer',
        answer: this.peerConnection.localDescription,
        from: this.localId,
        to: this.remoteId || ''
      });
      SocketUtil.getInstance().send(answerMsg);
      return
    }
    if (data.type == 'answer') {
      try {
        await this.peerConnection.setRemoteDescription(data.answer)
      } catch(error) {
        console.error('Error set desc: ' + error);
      };
      return
    }
  }

  close() {
    this.remoteId = undefined
    this.peerConnection.close()
    this.peerConnection = new RTCPeerConnection()
  }

  getStatus() {
    return this.flag
  }

  setStatus(flag: boolean) {
    this.flag = flag
  }
}