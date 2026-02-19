// @ts-ignore
import Vuex, { Store } from 'vuex';

import type { UserState } from './modules/user';
import userModule from './modules/user'; // 修改名称
import type  {WikiDocumentTagsState} from "@/store/modules/WikiDocumentTags";
import WikiDocumentTagsModule from "@/store/modules/WikiDocumentTags";


export interface RootState {
    user: UserState;
    WikiDocumentTags: WikiDocumentTagsState


}

const store = new Vuex.Store<RootState>({
    modules:{
        user: userModule,

        WikiDocumentTags: WikiDocumentTagsModule
    }
})
export default store

