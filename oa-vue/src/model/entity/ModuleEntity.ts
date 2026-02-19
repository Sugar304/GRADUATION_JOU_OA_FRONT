export default class ModuleEntity {
    moduleId: string;
    moduleName: string;
    moduleManager: any;
    brief: string

    constructor(moduleId: string, moduleName: string, moduleManager: any, brief: string) {
        this.moduleId = moduleId;
        this.moduleName = moduleName;
        this.moduleManager = moduleManager;
        this.brief = brief;
    }
}
