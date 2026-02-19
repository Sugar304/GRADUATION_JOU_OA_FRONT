import {createRouter, createWebHashHistory, createWebHistory} from 'vue-router'
import HomeView from '@/views/Home.vue'
import Clock from "@/views/attendance/Clock.vue";
import Login from "@/views/Login.vue";
import AttendanceList from "@/views/attendance/AttendanceList.vue";
import AttendanceDetail from "@/views/attendance/AttendanceDetail.vue";
import Project from "@/views/project/Project.vue";
import storage from "@/utils/Storage";
import Constants from "@/model/constants/Constants";
import ProjectAdd from "@/views/project/ProjectAdd.vue";
import {logout} from "@/api/UserApi";
import {ElMessage} from "element-plus";
import AttendanceOverView from "@/views/attendance/AttendanceOverView.vue";
import Performance from '@/views/user/Performance.vue';
import Authority from "@/views/authority/Authority.vue";
import AuthorityPermissionDetail from "@/views/authority/AuthorityPermissionDetail.vue";
import AuthorityRoleDetail from "@/views/authority/AuthorityRoleDetail.vue";
import Wiki from '@/views/wiki/Wiki.vue';
import Asset from '@/views/asset/Asset.vue';
import AssetDetail from '@/views/asset/AssetDetail.vue'
import AssetAdd from '@/views/asset/AssetAdd.vue'
import AssetTransfer from '@/views/asset/AssetTransfer.vue'
import Hardware from '@/views/hardware/Hardware.vue';
import Evaluation from '@/views/evaluation/Evaluation.vue';
import ProjectDetail from '@/views/project/ProjectDetail.vue';
import EvaluationTemplate from "@/views/evaluation/components/EvaluationTemplate.vue";
import Mine from "@/views/mine/Mine.vue";
import ClockReplace from "@/views/attendance/ClockReplace.vue";
import ClockList from "@/views/attendance/ClockList.vue";
import Product from "@/views/product/Product.vue";
import TechnicalAdd from "@/views/product/TechnicalAdd.vue";
import DeptDetail from "@/views/user/DeptDetail.vue";
import ProductAdd from "@/views/product/ProductAdd.vue";
import ProductDetail from "@/views/product/ProductDetail.vue";
import ProductEdit from "@/views/product/ProductEdit.vue";
import DeptManager from "@/views/user/DeptManager.vue";
import UserManager from "@/views/user/UserManager.vue";
import Transport from "@/views/transport/Transport.vue";
import TransportDetail from "@/views/transport/TransportDetail.vue";
import Setting from "@/views/settings/Setting.vue";
import TransportProject from "@/views/transport/TransportProject.vue";
import Business from "@/views/commercial/Business.vue";
import BusinessAdd from "@/views/commercial/BusinessOpportAdd.vue";
import BusinessDetail from "@/views/commercial/components/BusinessOpportInfo.vue";
import BusinessApproval from "@/views/commercial/BusinessApprove.vue";
import Customer from "@/views/commercial/Customer.vue";
import ExTmProject from "@/views/transport/ExTmProject.vue"
import ExTmProjectAdd from "@/views/transport/ExTmProjectAdd.vue";
import ProjectDocumentInfo from "@/views/project/components/ProjectDocumentInfo.vue";
import BusinessContractDetail from "@/views/commercial/BusinessContractDetail.vue";
import Storage from "@/utils/Storage";
import BusinessForecastSnap from "@/views/commercial/BussinessForecastSnap.vue"
import {showUnimplementedDialog} from "@/utils/AirDialog";
import ProjectOverview from "@/views/project/ProjectOverview.vue";
import BusinessContractAdd from "@/views/commercial/BusinessContractAdd.vue";
import UserOverview from "@/views/user/UserOverview.vue";
import FormCreator from "@/views/common/FormCreator.vue";
import Training from "@/views/personnel/Training.vue";
import TrainingMemberDetail from "@/views/personnel/TrainingMemberDetail.vue";
import TrainingDetail from "@/views/personnel/TrainingDetail.vue";
import TrainingMentorDetail from "@/views/personnel/TrainingMentorDetail.vue";
import TransferProjectDetail from "@/views/attendance/components/TransferProjectDetail.vue";
import HumanResource from "@/views/user/HumanResource.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'login',
            component: Login,
        },
        {
            path: '/home',
            name: 'home',
            component: HomeView,
            children: [
                {
                    path: 'project',
                    name: 'project',
                    // route level code-splitting
                    // this generates a separate chunk (About.[hash].js) for this route
                    // which is lazy-loaded when the route is visited.
                    component: Project,
                },
                {
                    path: 'project/overview',
                    name: 'project-overview',
                    // route level code-splitting
                    // this generates a separate chunk (About.[hash].js) for this route
                    // which is lazy-loaded when the route is visited.
                    component: ProjectOverview,
                },
                // {
                //     path: 'project/transfer',
                //     name: 'project-transfer',
                //     // route level code-splitting
                //     // this generates a separate chunk (About.[hash].js) for this route
                //     // which is lazy-loaded when the route is visited.
                //     component: ProjectTransfer,
                // },
                {
                    path: 'project/add',
                    name: 'project-add',
                    // route level code-splitting
                    // this generates a separate chunk (About.[hash].js) for this route
                    // which is lazy-loaded when the route is visited.
                    component: ProjectAdd,
                },
                {
                    path: 'project/detail/:projectId',
                    name: 'project-detail',
                    // route level code-splitting
                    // this generates a separate chunk (About.[hash].js) for this route
                    // which is lazy-loaded when the route is visited.
                    component: ProjectDetail,
                },
                {
                    path: 'attendance/transferdetail/:projectId',
                    name: 'attendance-transferdetail',
                    // route level code-splitting
                    // this generates a separate chunk (About.[hash].js) for this route
                    // which is lazy-loaded when the route is visited.
                    component: TransferProjectDetail,
                },
                {
                    path: 'projectDocumentInfo/:documentId',
                    name: 'project-document',
                    component: ProjectDocumentInfo,
                },
                {
                    path: 'userOverview',
                    name: 'userOverview',
                    component: UserOverview,
                },
                {
                    path: 'humanResource',
                    name: 'humanResource',
                    component: HumanResource,
                },
                {
                    path: 'user',
                    name: 'user',
                    component: UserManager,
                },
                {
                    path: 'performance',
                    name: 'performance',
                    component: Performance,
                },
                {
                    path: 'dept',
                    name: 'dept',
                    component: DeptManager,
                },
                {
                    path: 'dept/detail/:deptId',
                    name: 'dept-detail',
                    component: DeptDetail,
                },
                {
                    path: 'authority',
                    name: 'authority',
                    component: Authority,
                },
                {
                    path: 'authority/permissionDetail/:permissionId',
                    name: 'authority-permissionDetail',
                    component: AuthorityPermissionDetail,
                },
                {
                    path: 'authority/roleDetail/:roleId',
                    name: 'authority-roleDetail',
                    component: AuthorityRoleDetail,
                },
                {
                    path: 'wiki',
                    name: 'wiki',
                    component: Wiki,
                },{
                    path: 'wiki/:tag',
                    name: 'wiki-tag',
                    component: Wiki,
                },{
                    path: 'wiki/document/:docId',
                    name: 'wiki-document',
                    component: Wiki,
                    props: true
                }
                ,
                {
                    path: 'attendance',
                    name: 'attendance',
                    component: AttendanceList,
                },
                {
                    path: 'attendance/overview',
                    name: 'attendance-overview',
                    component: AttendanceOverView
                },
                {
                    path: 'attendance/detail/:attendanceId',
                    name: 'attendance-detail',
                    component: AttendanceDetail
                },
                {
                    path: 'transport',
                    name: 'transport',
                    component: Transport
                },
                {
                    path: 'transport/detail/mine/:userId',
                    name: 'transport-detail-mine',
                    component: TransportDetail
                },
                {
                    path: 'transport/detail/project/:projectId',
                    name: 'transport-detail-project',
                    component: TransportDetail
                },
                {
                    path: 'transport/ExTmProject/detail/:tmpId',
                    name: 'transport-ExTmProject-detail-project',
                    component: ExTmProject
                },
                {
                    path: 'transport/ExTmProject/add',
                    name: 'transport-ExTmProject-add',
                    component: ExTmProjectAdd
                },
                {
                    path: 'tmp',
                    name: 'tmp',
                    component: TransportProject
                },
                {
                    path: 'commercial/business',
                    name: 'commercial-business',
                    component: Business
                },
                {
                    path: 'commercial/businessApproval/:businessId',
                    name: 'commercial-businessApproval',
                    component: BusinessApproval
                },
                {
                    path: 'commercial/businessAdd',
                    name: 'commercial-businessAdd',
                    component: BusinessAdd
                },
                {
                    path: 'commercial/businessDetail/:businessId',
                    name: 'commercial-businessDetail',
                    component: BusinessDetail
                },
                {
                    path: 'commercial/business/contract/detail/:contractId',
                    name: 'commercial-business-contract-detail',
                    component: BusinessContractDetail
                },
                {
                    path: 'commercial/business/contract/add',
                    name: 'commercial-business-contract-add',
                    component: BusinessContractAdd
                },
                {
                    path: 'commercial/business/contract/forecastSnap/:contractId',
                    name: 'commercial-business-contract-forecastSnap',
                    component: BusinessForecastSnap
                },
                {
                    path: 'commercial/customer',
                    name: 'commercial-customer',
                    component: Customer
                },
                {
                    path: 'personnel/training',
                    name: 'personnel-training',
                    component: Training
                },
                {
                    path: 'personnel/training//detail/:trainingId',
                    name: 'personnel-training-detail',
                    component: TrainingDetail
                },
                {
                    path: 'personnel/training/member/detail/:trainingId',
                    name: 'personnel-training-member-detail',
                    component: TrainingMemberDetail
                },
                {
                    path: 'personnel/training/mentor/detail/:trainingId',
                    name: 'personnel-training-mentor-detail',
                    component: TrainingMentorDetail
                },
                {
                    path: 'asset',
                    name: 'asset',
                    component: Asset,
                },
                {
                    path: 'asset/detail/:assetsId',
                    name: 'asset-detail',
                    component: AssetDetail
                },
                {
                    path: 'asset/add',
                    name: 'asset-add',
                    component: AssetAdd
                },
                {
                    path: 'asset/transfer/:assetsId',
                    name: 'asset-transfer',
                    component: AssetTransfer
                },
                {
                    path: 'technical/add',
                    name: 'technical-add',
                    component: TechnicalAdd
                },
                {
                    path: 'hardware',
                    name: 'hardware',
                    component: Hardware,
                },
                {
                    path: 'evaluation',
                    name: 'evaluation',
                    component: Evaluation
                },
                {
                    path: 'evaluation/template',
                    name: 'evaluation-template',
                    component: EvaluationTemplate
                },
                {
                    path: 'product',
                    name: 'product',
                    component: Product
                },
                {
                    path: 'product/add',
                    name: 'product-add',
                    component: ProductAdd,
                },
                {
                    path: 'product/detail/:productId',
                    name: 'product-detail',
                    // route level code-splitting
                    // this generates a separate chunk (About.[hash].js) for this route
                    // which is lazy-loaded when the route is visited.
                    component: ProductDetail
                },
                {
                    path: 'product/update/:productId',
                    name: 'product-update',
                    // route level code-splitting
                    // this generates a separate chunk (About.[hash].js) for this route
                    // which is lazy-loaded when the route is visited.
                    component: ProductEdit
                },
                {
                    path: 'clock',
                    name: 'clock',
                    component: Clock,
                },
                {
                    path: 'clock/replace',
                    name: 'clock-replace',
                    component: ClockReplace
                },
                {
                    path: 'clock/list',
                    name: 'clock-list',
                    component: ClockList
                },
                {
                    path: 'mine/:request',
                    name: 'mine',
                    component: Mine
                },
                {
                    path: 'setting',
                    name: 'setting',
                    component: Setting
                }
            ]
        },
        {
            path: '/formCreator',
            name: 'form-creator',
            component: FormCreator
        }
    ]
})

router.beforeEach(async (to, from, next) => {
    try {
        let user = await storage.get(Constants.STORAGE_USER);
        if (to.path == "/" || (user && user.userId)) {
            let passwordLegal = Storage.get(Constants.STORAGE_ALLOW_ROUTER);
            // 如果 passwordLegal 为 false，阻止跳转到其他页面，提示用户去完成指定操作
            if (passwordLegal == false) {
                // 判断当前跳转目标路径是否是 '/home/Mine/changePassWord'
                // 如果是，则不做跳转阻止
                if (to.path != '/home/Mine/changePassWord' ) {
                    next({ path: "/home/Mine/changePassWord" }); // 跳转到修改密码页面
                } else {
                    next();
                }
            } else if (passwordLegal == "init" || passwordLegal == true || passwordLegal == null) {
                next(); // 如果密码合法，允许跳转
            }
        } else {
            const res: any = await logout()
            if (res.code === 200) {
                ElMessage.error({
                    message: '登录信息过期, 请重新登录'
                })
            }
            next('/'); // 没有用户信息，重定向到登录页
        }
    } catch (error) {
        next('/'); // 出错时重定向到登录页
    }
    try {
        // 判断是否访问“主页”路由
        if (to.path === "/home") {
            showUnimplementedDialog(); // 显示未开发提示框
            return; // 阻止跳转
        }

        let user = await storage.get(Constants.STORAGE_USER);
        if (to.path == "/" || (user && user.userId)) {
            let passwordLegal = Storage.get(Constants.STORAGE_ALLOW_ROUTER);

            if (passwordLegal == false) {
                if (to.path != "/home/Mine/changePassWord") {
                    next({ path: "/home/Mine/changePassWord" });
                } else {
                    next();
                }
            } else if (passwordLegal == "init" || passwordLegal == true || passwordLegal == null) {
                next();
            }
        } else {
            const res: any = await logout();
            if (res.code === 200) {
                ElMessage.error({
                    message: "登录信息过期, 请重新登录",
                });
            }
            next("/"); // 没有用户信息，重定向到登录页
        }
    } catch (error) {
        next("/"); // 出错时重定向到登录页
    }
});

export default router
