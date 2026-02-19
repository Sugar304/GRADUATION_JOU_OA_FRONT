export default class Extra {
    type: string
    field: string
    value: any

    constructor(type: string, field: string, value: any) {
        this.type = type
        this.field = field
        this.value = value
    }
}