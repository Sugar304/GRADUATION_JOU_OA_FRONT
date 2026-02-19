import XLSX from 'xlsx-js-style';
import CommonUtil from "@/utils/CommonUtil";
import {exportAttendanceByExProject} from "@/api/AttendanceApi";

export interface TableRow {
    [key: string]: any;
}

export async function parseExcelFile(file: Blob) {
    const data = await file.arrayBuffer()
    const workbook = XLSX.read(new Uint8Array(data), {type: 'array', cellStyles: true})
    const res = [];
    for (let itemSheet of workbook.SheetNames) {
        const ref = workbook.Sheets[itemSheet]['!ref']
        if (!ref) {
            break;
        }
        const range = XLSX.utils.decode_range(ref as string)
        const cols: string[] = []
        const rows: any[] = []
        const cellStyles: { [key: string]: any } = {}
        const max_col = (range.e.c >= 100) ? 100 : range.e.c
        const max_row = (range.e.r >= 1000) ? 1000 : range.e.r
        for (let C = range.s.c; C <= max_col; C++) {
            cols.push(String.fromCharCode(C + 65))
        }
        for (let R = 0; R <= max_row; R++) {
            const row: any = {}
            for (let C = 0; C <= max_col; C++) {
                const cellAddress = XLSX.utils.encode_cell({r: R, c: C})
                const cell = workbook.Sheets[itemSheet][cellAddress]
                const cellValue = cell ? cell.v : ''
                const columnKey = String.fromCharCode(C + 65)
                if (cell && cell.s) {
                    const styles = getStyle(cell.s)
                    if (columnKey) {
                        cellStyles[`${R}-${C}`] = styles
                    }
                }
                row[columnKey] = cellValue
            }
            rows.push(row)
        }
        const cellMerges: {
            [p: string]: { rowspan: number; colspan: number }
        } = getMerge(workbook.Sheets[itemSheet]['!merges'] || [], rows)
        res.push({
            sheetName: itemSheet,
            cols: cols,
            data: rows,
            cellStyles,
            cellMerges
        })
    }
    return res;
}

export function parseToArray<T>(data: ArrayBuffer, objType: new () => T, offset?: number) {
    offset = offset ?? 0;
    const workbook = XLSX.read(new Uint8Array(data), {type: 'array', cellStyles: true});
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    const ref = worksheet['!ref'];
    if (!ref) {
        return;
    }
    // 修改这里以确保日期能够被正确解析
    const jsonData: any[] = XLSX.utils.sheet_to_json(worksheet, {header: 1, raw: false, dateNF: 'yyyy/mm/dd'});

    const objInstance = new objType();
    const objKeys = Object.keys(objInstance as Record<string, unknown>);
    // 根据类的属性顺序构建对象数组
    const objects: T[] = jsonData.slice(offset).map((row) => {
        const obj = new objType();
        objKeys.forEach((key, index) => {
            // 确保日期类型的数据被正确处理
            if (row[index] instanceof Date) {
                (obj as any)[key] = row[index].toISOString().substring(0, 10); // 将日期格式化为'YYYY-MM-DD'
            } else {
                (obj as any)[key] = row[index];
            }
        });
        return obj;
    });
    const list = objects.filter(obj => {
        return Object.values(obj as Record<string, unknown>).some(value => value !== undefined && value !== null && value !== '');
    });
    return list;
}

export function convertToSpecificDateTime(dateStr: string): string {
    // 解析'M/D/YY'格式的日期字符串

    const [year, month, day] = dateStr.split('-').map(Number);

    // 计算完整的年份
    const fullYear = year;

    // 创建日期对象
    const date = new Date(fullYear, month - 1, day);

    // 检查日期有效性（可选）
    if (date.getFullYear() !== fullYear || date.getMonth() + 1 !== month || date.getDate() !== day) {
        throw new Error(`Invalid date: ${dateStr}`);
    }

    // 返回格式化后的日期时间字符串
    const yearStr = date.getFullYear();
    const monthStr = String(date.getMonth() + 1).padStart(2, '0');
    const dayStr = String(date.getDate()).padStart(2, '0');
    // 固定时间为00:00:00

    return `${yearStr}-${monthStr}-${dayStr}T00:00:00`;
}


export function convertDateFormat(originalDateStr: string): string {
    // 首先替换掉年月日之间的反斜杠为短横线，并且确保月份和天数是两位数
    const [year, month, day] = originalDateStr.split('\\').map(str => parseInt(str, 10));
    const paddedMonth = month.toString().padStart(2, '0');
    const paddedDay = day.toString().padStart(2, '0');

    // 创建ISO格式的日期时间字符串，设定时间为UTC时间的08:00
    const isoString = `${year}-${paddedMonth}-${paddedDay}T08:00:00.000Z`;

    // 将字符串解析为Date对象然后再转换回想要的格式，确保时区正确处理
    const date = new Date(isoString);
    if (isNaN(date.getTime())) {
        throw new Error('Invalid date format');
    }
    // 返回调整后的时间
    return date.toISOString();
}

// 将样式对象转换为 CSS 样式字符串
const getStyle = (style: any) => {
    const styles: { [key: string]: any } = {};
    if (style.font) {
        style.font.sz && (styles['fontSize'] = `${style.font.sz}px`)
        style.font.color && (styles['color'] = `${style.font.color.rgb ? `#${style.font.color.rgb}` : '#000'}`);
        // styles.push(`font-weight: ${style.font.bold ? 'bold' : 'normal'};`);
        // styles.push(`font-style: ${style.font.italic ? 'italic' : 'normal'};`);
        // styles.push(`text-decoration: ${style.font.underline ? 'underline' : 'none'};`);
    }
    if (style.patternType === 'solid') {
        styles['backgroundColor'] = `${style.fgColor.rgb ? `#${style.fgColor.rgb}` : '#fff'}`;
    }
    if (style.alignment) {
        styles['textAlign'] = `${style.alignment.horizontal ? style.alignment.horizontal : 'left'}`;
    }
    return styles
};

function getMerge(merges: any[], rows: any[]) {
    const mergedCells: { [key: string]: { rowspan: number; colspan: number } } = {}

    merges.forEach((merge) => {
        const startRow = merge.s.r
        const endRow = merge.e.r
        const startCol = merge.s.c
        const endCol = merge.e.c

        for (let R = startRow; R <= endRow; R++) {
            for (let C = startCol; C <= endCol; C++) {
                const cellKey = `${R}-${C}`
                if (R === startRow && C === startCol) {
                    mergedCells[cellKey] = {
                        rowspan: endRow - startRow + 1,
                        colspan: endCol - startCol + 1,
                    }
                } else {
                    mergedCells[cellKey] = {
                        rowspan: 0,
                        colspan: 0,
                    }
                }
            }
        }
    })
    return mergedCells
}


export function exportExcel(filename: string, data: {
    sheet: string
    tableData: string[][]
    tableWidth?: any[]
    tableHeight?: any[]
    headerWidth?: number
    headerColor?: {
        color: string,
        scope: number[][]
    }[],
    merges?: any[],
    align?: any,
    unborder?: number[][][],
    operationLine?: {bg: string | undefined,  scope:any[] }
}[]) {
    //创建book
    const workbook = XLSX.utils.book_new();
    for (let datum of data) {
        const {
            tableData,
            tableWidth,
            tableHeight,
            headerWidth,
            headerColor,
            merges,
            align,
            unborder,
            operationLine,
            sheet
        } = datum
        //创建表格
        const worksheet = XLSX.utils.aoa_to_sheet(tableData);
        //合并表头单元格
        if (merges) {
            worksheet["!merges"] = merges
        }
        //设计表格样式
        // 获取数据范围
        const range = XLSX.utils.decode_range(worksheet["!ref"] as string);
        if (tableWidth) {
            worksheet["!cols"] = tableWidth
        }
        if (tableHeight) {
            worksheet["!rows"] = tableHeight
        }
        // 遍历所有单元格并设置样式
        for (let R = range.s.r; R <= range.e.r; ++R) {
            for (let C = range.s.c; C <= range.e.c; ++C) {
                const cell_address = {c: C, r: R};
                const cell_ref = XLSX.utils.encode_cell(cell_address);
                if (!worksheet[cell_ref]) continue; // 跳过空单元格
                let alignment = {
                    vertical: "center", // 垂直居中
                    horizontal: "center", // 水平居中
                    wrapText: true, // 允许换行
                }
                let border: any | null = {
                    top: {style: "thin", color: {rgb: "000000"}},
                    bottom: {style: "thin", color: {rgb: "000000"}},
                    left: {style: "thin", color: {rgb: "000000"}},
                    right: {style: "thin", color: {rgb: "000000"}},
                }
                // 设置单元格样式
                if (align) {
                    if (align.left) {
                        const scope: number[][][] = align.left as number[][][]
                        for (let s of scope) {
                            if (R >= s[0][0] && R <= s[1][0] && C >= s[0][1] && C <= s[1][1]) {
                                alignment = {
                                    vertical: "center", // 垂直居中
                                    horizontal: "left", // 水平居中
                                    wrapText: true, // 允许换行
                                }
                            }
                        }
                    }
                }
                if (unborder) {
                    for (let un of unborder) {
                        if (R >= un[0][0] && R <= un[1][0] && C >= un[0][1] && C <= un[1][1]) {
                            border = null
                        }
                    }
                }
                worksheet[cell_ref].s = {
                    alignment: alignment,
                    border: border,
                };

                // 如果是表头，设置背景色
                if (headerColor && headerWidth) {
                    headerColor.forEach(item => {
                        const scope = item.scope
                        if (R >= scope[0][0] && R <= scope[1][0] && C >= scope[0][1] && C <= scope[1][1]) {
                            worksheet[cell_ref].s.fill = {
                                fgColor: {rgb: item.color}, //背景颜色
                            };
                        }
                    })
                }

                //设置指定行背景颜色文字加粗
                if (operationLine) {
                    operationLine.scope.forEach((value) => {
                        if (R == value - 1) {
                            if (operationLine.bg) {
                                worksheet[cell_ref].s.fill = {
                                    fgColor: {rgb: operationLine.bg}, //背景颜色
                                };
                            }
                            worksheet[cell_ref].s.font = {
                                bold: true
                            }
                        }
                    })
                }
            }
        }

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            sheet
        );
    }
    // 生成二进制数据
    const excelBuffer = XLSX.write(workbook, {
        bookType: "xlsx",
        type: "buffer",
    });
    // 下载 Excel 文件
    downloadExcel(filename, excelBuffer);
}

function downloadExcel(filename: string, buffer: BlobPart) {
    const blob = new Blob([buffer], {type: "application/octet-stream"});
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${filename}.xlsx`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

export function buildTableFromArray<T extends Record<string, any>>(header: string[], data: T[]) {
    const tableData: string[][] = [];

    // 推入表头
    tableData.push([...header]); // 使用解构操作符避免引用问题

    // 推入每个对象的属性值
    data.forEach(obj => {
        tableData.push(Object.values(obj).map(String)); // 确保所有值转换为字符串
    });

    return tableData;
}

// 导出单次日报
export function buildTable_Attendance_single(header: string[][], data: any[]) {
    const tableData: string[][] = JSON.parse(JSON.stringify(header))
    const merges: any[] = [{s: {r: 0, c: 0}, e: {r: 2, c: 0}},
        {s: {r: 0, c: 1}, e: {r: 2, c: 1}}, {s: {r: 0, c: 2}, e: {r: 0, c: 8}},
        {s: {r: 1, c: 2}, e: {r: 1, c: 8}}];
    const tableWidth: any[] = [{}, {wpx: 100}, {wpx: 200}, {wpx: 200}]
    data.forEach((item, index) => {
        // 记录每个项目的开始行号
        let startRow = tableData.length;
        item.tasks.forEach((value: any, i: number) => {
            if (i == 0) {
                tableData.push([
                    item.projectName,
                    item.invest,
                    value.task,
                    value.tracker,
                    value.progress + "%",
                    value.startTime,
                    value.endTime,
                    value.status == 0 ? "已完成" : "进行中",
                    value.exposures,
                ]);
            } else {
                tableData.push([
                    "",
                    "",
                    value.task,
                    value.tracker,
                    value.progress + "%",
                    value.startTime,
                    value.endTime,
                    value.status == 0 ? "已完成" : "进行中",
                    value.exposures,
                ]);
            }
        });
        // 合并 A 列和 B 列的单元格
        merges.push({
            s: {r: startRow, c: 0},
            e: {r: tableData.length - 1, c: 0},
        });
        merges.push({
            s: {r: startRow, c: 1},
            e: {r: tableData.length - 1, c: 1},
        });
    });
    return {
        tableData: tableData,
        merges: merges,
        tableWidth: tableWidth
    }
}

// 批量导出日报
export function buildTable_Attendance_batch(header: string[][], data: any[]) {
    const tableData: string[][] = JSON.parse(JSON.stringify(header))
    const merges: any[] = [
        {s: {r: 0, c: 0}, e: {r: 2, c: 0}},
        {s: {r: 0, c: 1}, e: {r: 2, c: 1}},
        {s: {r: 0, c: 2}, e: {r: 2, c: 2}},
        {s: {r: 0, c: 3}, e: {r: 2, c: 3}},
        {s: {r: 0, c: 4}, e: {r: 0, c: 10}},
        {s: {r: 1, c: 4}, e: {r: 1, c: 10}}
    ];
    const tableWidth: any[] = [{}, {wpx: 80}, {wpx: 150}, {}, {wpx: 200}, {wpx: 200}, {}, {wpx: 80}, {wpx: 80}, {}, {wpx: 150}]
    data.forEach((item: any, index: number) => {
        let startRow = tableData.length;
        if (!item.projects || item.projects.length === 0) {
            // 没有项目，直接插入请假行
            tableData.push([
                item.user.realName,
                item.date,
               item.absence.projectDivisionName,
                "0",
                "无",
                "无",
                "无记录",
                item.absence.startTime,
                item.absence.endTime,
                "请假",
                ""
            ]);
        } else{
            item.projects.forEach((project: any) => {
                // 记录每个项目的开始行号
                let startRowTask = tableData.length;
                if (project.tasks) {
                    project.tasks.forEach((value: any, i: number) => {
                        if (i == 0) {
                            tableData.push([
                                item.user.realName,
                                `${item.date} ${item.time.slice(0, -7)}`,
                                project.projectDivisionName,
                                project.invest,
                                value.task,
                                value.tracker,
                                value.progress + "%",
                                value.startTime,
                                value.endTime,
                                value.status == 0 ? "已完成" : "进行中",
                                value.exposures,
                            ]);
                        } else {
                            tableData.push([
                                "",
                                "",
                                "",
                                "",
                                value.task,
                                value.tracker,
                                value.progress + "%",
                                value.startTime,
                                value.endTime,
                                value.status == 0 ? "已完成" : "进行中",
                                value.exposures,
                            ]);
                        }
                    })
                }
                // 合并 C 列和 D 列的单元格
                merges.push({
                    s: {r: startRowTask, c: 2},
                    e: {r: tableData.length - 1, c: 2},
                });
                merges.push({
                    s: {r: startRowTask, c: 3},
                    e: {r: tableData.length - 1, c: 3},
                });
            })
        }

        //合并 A 列和 B 列的单元格
        merges.push({
            s: {r: startRow, c: 0},
            e: {r: tableData.length - 1, c: 0},
        });
        merges.push({
            s: {r: startRow, c: 1},
            e: {r: tableData.length - 1, c: 1},
        });
    })
    return {
        tableData: tableData,
        merges: merges,
        tableWidth: tableWidth
    }
}


// TMP项目人力拆分底表
export async function buildTable_TMPManPower(header: string[][], chooseDate: Date) {
    let raw_sheet: any[][] = JSON.parse(JSON.stringify(header))
    let visual_sheet: any[][] = JSON.parse(JSON.stringify(header))
    const merges: any[] = [];
    const tableWidth: any[] = [{}, {}, {wpx: 100}, {wpx: 200}, {wpx: 200}, {wpx: 100}]
    let raw_operationLine: any[] = []
    let visual_operationLine: any[] = []
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const chooseYear = chooseDate.getFullYear();
    const currentMonth = currentDate.getMonth(); // 0 是一月，11 是十二月
    // 判断是否为本年度
    const isCurrentYear = chooseYear === currentYear;
    // 根据年份确定循环的范围
    const startYear = isCurrentYear ? currentYear : chooseYear;
    const endYear = isCurrentYear ? currentYear : chooseYear;
    const raw_tmp_temp: Map<string, number> = new Map()
    const raw_user_temp: Map<string, number> = new Map()
    const visual_tmp_temp: Map<string, number> = new Map()
    const visual_user_temp: Map<string, number> = new Map()
    // 处理每一年
    for (let year = startYear; year <= endYear; year++) {
        // 处理每个月
        for (let month = 0; month <= (isCurrentYear ? currentMonth : 11); month++) {
            // 获取该月的第一天
            const startDate = new Date(year, month, 1, 0, 0, 0);
            // 获取该月的最后一天
            const endDate = new Date(year, month + 1, 1, 0, 0, 0, -1);
            const data = await exportAttendanceByExProject([startDate, endDate])
            if (!data || !Array.isArray(data.raw)) {
                console.error('无效的数据格式:', data);
                throw new Error('无法构建表格：数据格式无效');
            }
            data.raw.forEach((project: any, index: number) => {
                let tmp_row = raw_tmp_temp.get(project.tmpId)
                // let project_row: number = project_temp.get(project.projectId)
                let totalInvest: number = 0
                tmp_row && (totalInvest = (raw_sheet[tmp_row + 1][month + 7]).isNaN ? 0 : Number(raw_sheet[tmp_row + 1][month + 7]))
                project.invests.forEach((item: any, i: number) => {
                    let value: number = item.invest
                    if (!tmp_row) {
                        raw_sheet.push([item.lobName ? item.lobName : '', project.lobName ? project.lobName : '', project.tmpSerial ? project.tmpSerial : '', project.tmpName == null ? '' : project.tmpName, `${project.projectDivisionName}（${month + 1}月）`, item.username, item.realName, '', '', '', '', '', '', '', '', '', '', '', ''])
                        tmp_row = raw_sheet.length - 1
                        raw_sheet[tmp_row][month + 7] = Number(value.toFixed(4))
                        raw_user_temp.set(`${project.tmpId}${item.username}`, tmp_row)
                        raw_tmp_temp.set(project.tmpId, tmp_row)
                        raw_sheet.push(['', project.lobName == null ? '' : project.lobName, project.tmpSerial == null ? '' : project.tmpSerial, project.tmpName == null ? '' : project.tmpName, '', '', '小计', '', '', '', '', '', '', '', '', '', '', '', ''])
                    } else {
                        let row = raw_user_temp.get(`${project.tmpId}${item.username}`)
                        if (row) {
                            const invest = raw_sheet[row][month + 7]
                            if (invest && !invest.isNaN) {
                                value = value + Number(invest)
                            }
                            raw_sheet[row][4] = `${raw_sheet[row][4]}, ${project.projectDivisionName}（${month + 1}月）`
                            raw_sheet[row][month + 7] = Number(value.toFixed(4))
                        } else {
                            tmp_row++
                            raw_sheet.splice(tmp_row, 0, [item.lobName == null ? '' : item.lobName, project.lobName == null ? '' : project.lobName, project.tmpSerial == null ? '' : project.tmpSerial, project.tmpName == null ? '' : project.tmpName, `${project.projectDivisionName}（${month + 1}月）`, item.username, item.realName, '', '', '', '', '', '', '', '', '', '', '', ''])
                            raw_sheet[tmp_row][month + 7] = Number(value.toFixed(4))
                            raw_user_temp.set(`${project.tmpId}${item.username}`, tmp_row)
                            let cur: number = tmp_row
                            // 遍历 Map 对象
                            raw_tmp_temp.forEach((val, key) => {
                                if (val >= cur - 1) {
                                    raw_tmp_temp.set(key, val + 1); // 更新每个值，加一
                                }
                            });
                            raw_user_temp.forEach((val, key) => {
                                if (val >= cur && key !== `${project.tmpId}${item.username}`) {
                                    raw_user_temp.set(key, val + 1); // 更新每个值，加一
                                }
                            });
                        }
                    }
                    totalInvest = totalInvest + Number(item.invest.toFixed(4))
                })
                tmp_row && (raw_sheet[tmp_row + 1][month + 7] = `${totalInvest.toFixed(4)}`)
            })
            data.visual.forEach((project: any, index: number) => {
                let tmp_row = visual_tmp_temp.get(project.tmpId)
                // let project_row: number = project_temp.get(project.projectId)
                let totalInvest: number = 0
                tmp_row && (totalInvest = (visual_sheet[tmp_row + 1][month + 7]).isNaN ? 0 : Number(visual_sheet[tmp_row + 1][month + 7]))
                project.invests.forEach((item: any, i: number) => {
                    let value: number = item.invest
                    if (!tmp_row) {
                        visual_sheet.push([item.lobName ? item.lobName : '', project.lobName ? project.lobName : '', project.tmpSerial ? project.tmpSerial : '', project.tmpName == null ? '' : project.tmpName, `${project.projectDivisionName}（${month + 1}月）`, item.username, item.realName, '', '', '', '', '', '', '', '', '', '', '', ''])
                        tmp_row = visual_sheet.length - 1
                        visual_sheet[tmp_row][month + 7] = Number(value.toFixed(4))
                        visual_user_temp.set(`${project.tmpId}${item.username}`, tmp_row)
                        visual_tmp_temp.set(project.tmpId, tmp_row)
                        visual_sheet.push(['', project.lobName == null ? '' : project.lobName, project.tmpSerial == null ? '' : project.tmpSerial, project.tmpName == null ? '' : project.tmpName, '', '', '小计', '', '', '', '', '', '', '', '', '', '', '', ''])
                    } else {
                        let row = visual_user_temp.get(`${project.tmpId}${item.username}`)
                        if (row) {
                            const invest = visual_sheet[row][month + 7]
                            if (invest && !invest.isNaN) {
                                value = value + Number(invest)
                            }
                            visual_sheet[row][4] = `${visual_sheet[row][4]}, ${project.projectDivisionName}（${month + 1}月）`
                            visual_sheet[row][month + 7] = Number(value.toFixed(4))
                        } else {
                            tmp_row++
                            visual_sheet.splice(tmp_row, 0, [item.lobName == null ? '' : item.lobName, project.lobName == null ? '' : project.lobName, project.tmpSerial == null ? '' : project.tmpSerial, project.tmpName == null ? '' : project.tmpName, `${project.projectDivisionName}（${month + 1}月）`, item.username, item.realName, '', '', '', '', '', '', '', '', '', '', '', ''])
                            visual_sheet[tmp_row][month + 7] = Number(value.toFixed(4))
                            visual_user_temp.set(`${project.tmpId}${item.username}`, tmp_row)
                            let cur: number = tmp_row
                            // 遍历 Map 对象
                            visual_tmp_temp.forEach((val, key) => {
                                if (val >= cur - 1) {
                                    visual_tmp_temp.set(key, val + 1); // 更新每个值，加一
                                }
                            });
                            visual_user_temp.forEach((val, key) => {
                                if (val >= cur && key !== `${project.tmpId}${item.username}`) {
                                    visual_user_temp.set(key, val + 1); // 更新每个值，加一
                                }
                            });
                        }
                    }
                    totalInvest = totalInvest + Number(item.invest.toFixed(4))
                })
                tmp_row && (visual_sheet[tmp_row + 1][month + 7] = `${totalInvest.toFixed(4)}`)
            })
        }
    }
    for (let [key, value] of raw_tmp_temp) {
        raw_operationLine.push(value + 2)
    }

    for (let [key, value] of visual_tmp_temp) {
        visual_operationLine.push(value + 2)
    }

    return [{
        tableData: raw_sheet,
        merges: merges,
        tableWidth: tableWidth,
        operationLine: raw_operationLine
    },
        {
            tableData: visual_sheet,
            merges: merges,
            tableWidth: tableWidth,
            operationLine: visual_operationLine
        }]
}


// OA项目人力拆分底表
export async function buildTable_OAManPower(header: string[][], chooseDate: Date) {
    let raw_sheet: any[][] = JSON.parse(JSON.stringify(header))
    let visual_sheet: any[][] = JSON.parse(JSON.stringify(header))
    const merges: any[] = [];
    const tableWidth: any[] = [{}, {}, {wpx: 100}, {wpx: 200}, {wpx: 200}, {wpx: 100}, {wpx: 100}]
    let raw_operationLine: any[] = []
    let visual_operationLine: any[] = []
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const chooseYear = chooseDate.getFullYear();
    const currentMonth = currentDate.getMonth(); // 0 是一月，11 是十二月
    // 判断是否为本年度
    const isCurrentYear = chooseYear === currentYear;
    // 根据年份确定循环的范围
    const startYear = isCurrentYear ? currentYear : chooseYear;
    const endYear = isCurrentYear ? currentYear : chooseYear;
    const raw_pro_temp: Map<string, number> = new Map()
    const raw_user_temp: Map<string, number> = new Map()
    const visual_pro_temp: Map<string, number> = new Map()
    const visual_user_temp: Map<string, number> = new Map()
    // 处理每一年
    for (let year = startYear; year <= endYear; year++) {
        // 处理每个月
        for (let month = 0; month <= (isCurrentYear ? currentMonth : 11); month++) {
            // 获取该月的第一天
            const startDate = new Date(year, month, 1, 0, 0, 0);
            // 获取该月的最后一天
            const endDate = new Date(year, month + 1, 1, 0, 0, 0, -1);
            const data = await exportAttendanceByExProject([startDate, endDate])
            console.log(data)
            data.raw.forEach((project: any, index: number) => {
                let pro_row = raw_pro_temp.get(project.projectId + project.tmpId)
                // let project_row: number = project_temp.get(project.projectId)
                let totalInvest: number = 0
                pro_row && (totalInvest = (raw_sheet[pro_row + 1][month + 9]).isNaN ? 0 : Number(raw_sheet[pro_row + 1][month + 9]))
                project.invests.forEach((item: any, i: number) => {
                    let value: number = item.invest
                    // let coefficient: number = item.coefficient
                    let deptName :string = item.deptName
                    let grade: string = item.grade
                    if (!pro_row) {
                        raw_sheet.push([item.lobName ? item.lobName : '', project.lobName ? project.lobName : '', project.tmpSerial ? project.tmpSerial : '', project.tmpName == null ? '' : project.tmpName, `${project.projectDivisionName}`, item.username, item.realName,deptName,grade, , '', '', '', '', '', '', '', '', '', '', '', ''])
                        pro_row = raw_sheet.length - 1
                        raw_sheet[pro_row][month + 9] = Number(value.toFixed(4))
                        raw_user_temp.set(`${project.projectId}${item.username}`, pro_row)
                        raw_pro_temp.set(project.projectId + project.tmpId, pro_row)
                        raw_sheet.push(['', project.lobName == null ? '' : project.lobName, project.tmpSerial == null ? '' : project.tmpSerial, project.tmpName == null ? '' : project.tmpName,'','','', '', '小计', '', '', '', '', '', '', '', '', '', '', '', ''])
                    } else {
                        let row = raw_user_temp.get(`${project.projectId}${item.username}`)
                        if (row) {
                            const invest = raw_sheet[row][month + 9]
                            if (invest && !invest.isNaN) {
                                value = value + Number(invest)
                            }
                            raw_sheet[row][month + 9] = Number(value.toFixed(4))
                        } else {
                            pro_row++
                            raw_sheet.splice(pro_row, 0, [item.lobName == null ? '' : item.lobName, project.lobName == null ? '' : project.lobName, project.tmpSerial == null ? '' : project.tmpSerial, project.tmpName == null ? '' : project.tmpName, `${project.projectDivisionName}`, item.username, item.realName,deptName, grade, '', '', '', '', '', '', '', '', '', '', '', ''])
                            raw_sheet[pro_row][month + 9] = Number(value.toFixed(4))
                            raw_user_temp.set(`${project.projectId}${item.username}`, pro_row)
                            let cur: number = pro_row
                            // 遍历 Map 对象
                            raw_pro_temp.forEach((val, key) => {
                                if (val >= cur - 1) {
                                    raw_pro_temp.set(key, val + 1); // 更新每个值，加一
                                }
                            });
                            raw_user_temp.forEach((val, key) => {
                                if (val >= cur && key !== `${project.projectId}${item.username}`) {
                                    raw_user_temp.set(key, val + 1); // 更新每个值，加一
                                }
                            });
                        }
                    }
                    totalInvest = totalInvest + Number(item.invest.toFixed(4))
                })
                pro_row && (raw_sheet[pro_row + 1][month + 9] = `${totalInvest.toFixed(4)}`)
            })
            data.visual.forEach((project: any, index: number) => {
                let tmp_row = visual_pro_temp.get(project.projectId + project.tmpId)
                // let project_row: number = project_temp.get(project.projectId)
                let totalInvest: number = 0
                tmp_row && (totalInvest = (visual_sheet[tmp_row + 1][month + 9]).isNaN ? 0 : Number(visual_sheet[tmp_row + 1][month + 9]))
                project.invests.forEach((item: any, i: number) => {
                    let value: number = item.invest
                    // let coefficient: number = item.coefficient
                    let deptName: string = item.deptName
                    let grade: string = item.grade
                    if (!tmp_row) {
                        visual_sheet.push([item.lobName ? item.lobName : '', project.lobName ? project.lobName : '', project.tmpSerial ? project.tmpSerial : '', project.tmpName == null ? '' : project.tmpName, `${project.projectDivisionName}`, item.username, item.realName, deptName,grade ,'', '', '', '', '', '', '', '', '', '', '', ''])
                        tmp_row = visual_sheet.length - 1
                        visual_sheet[tmp_row][month + 9] = Number(value.toFixed(4))
                        visual_user_temp.set(`${project.projectId}${item.username}`, tmp_row)
                        visual_pro_temp.set(project.projectId + project.tmpId, tmp_row)
                        visual_sheet.push(['', project.lobName == null ? '' : project.lobName, project.tmpSerial == null ? '' : project.tmpSerial, project.tmpName == null ? '' : project.tmpName, '','','', '', '小计', '', '', '', '', '', '', '', '', '', '', '', ''])
                    } else {
                        let row = visual_user_temp.get(`${project.projectId}${item.username}`)
                        if (row) {
                            const invest = visual_sheet[row][month + 9]
                            if (invest && !invest.isNaN) {
                                value = value + Number(invest)
                            }
                            visual_sheet[row][month + 9] = Number(value.toFixed(4))
                        } else {
                            tmp_row++
                            visual_sheet.splice(tmp_row, 0, [item.lobName == null ? '' : item.lobName, project.lobName == null ? '' : project.lobName, project.tmpSerial == null ? '' : project.tmpSerial, project.tmpName == null ? '' : project.tmpName, `${project.projectDivisionName}`, item.username, item.realName, deptName,grade,'', '', '', '', '', '', '', '', '', '', '', ''])
                            visual_sheet[tmp_row][month + 9] = Number(value.toFixed(4))
                            visual_user_temp.set(`${project.projectId}${item.username}`, tmp_row)
                            let cur: number = tmp_row
                            // 遍历 Map 对象
                            visual_pro_temp.forEach((val, key) => {
                                if (val >= cur - 1) {
                                    visual_pro_temp.set(key, val + 1); // 更新每个值，加一
                                }
                            });
                            visual_user_temp.forEach((val, key) => {
                                if (val >= cur && key !== `${project.projectId}${item.username}`) {
                                    visual_user_temp.set(key, val + 1); // 更新每个值，加一
                                }
                            });
                        }
                    }
                    totalInvest = totalInvest + Number(item.invest.toFixed(4))
                })
                tmp_row && (visual_sheet[tmp_row + 1][month + 9] = `${totalInvest.toFixed(4)}`)
            })
        }
    }
    for (let [key, value] of raw_pro_temp) {
        raw_operationLine.push(value + 2)
    }

    for (let [key, value] of visual_pro_temp) {
        visual_operationLine.push(value + 2)
    }

    return [{
        tableData: raw_sheet,
        merges: merges,
        tableWidth: tableWidth,
        operationLine: raw_operationLine
    },
        {
            tableData: visual_sheet,
            merges: merges,
            tableWidth: tableWidth,
            operationLine: visual_operationLine
        }]
}
// 项目评估表
export function buildTable_Evaluation(header: string[][], data: any[], headerData: any[]) {
    let tableData: any[][] = JSON.parse(JSON.stringify(header))
    let merges: any[] = [];
    let operationLine: any[] = []
    const tableWidth: any = [{wpx: 160}, {wpx: 120}, {wpx: 120}, {wpx: 120}, {wpx: 120}, {wpx: 120}, {wpx: 120}, {wpx: 120}, {wpx: 120}, {wpx: 120}, {wpx: 120}]
    data.forEach((item: any, index: number) => {
        let tempData: any[] = []
        if (item.title == '') {
            tempData.push(item.modular)
        } else {
            tempData.push(item.title)
            merges.push({s: {r: index + 1, c: 0}, e: {r: index + 1, c: 3}})
            operationLine.push(index + 2)
        }
        tempData.push(item.submodule)
        headerData.forEach((item2: any, index2: number) => {
            if (item[item2.prop]) {
                tempData.push(item[item2.prop])
            } else {
                tempData.push('')
            }
        })
        tableData.push(tempData)
    })
    return {
        tableData: tableData,
        merges: merges,
        tableWidth: tableWidth,
        operationLine: operationLine
    }
}

export function buildTable_Transport_Template(header: string[][]) {
    // 创建一个数组，长度为49，每个元素都是 {wpx: 80}，代表每一列的宽度都为80px。
    const tableWidth = Array.from({length: 49}, () => ({wpx: 80}));

    return {
        tableData: header,
        // 不需要合并单元格，因此这里为空数组。
        merges: [],
        tableWidth: tableWidth,
    }
}

export function buildTable_Performance_Template(header: string[][]) {
    const merges: any[] = [
        {s: {r: 0, c: 0}, e: {r: 4, c: 0}},
        {s: {r: 0, c: 8}, e: {r: 0, c: 22}},
        {s: {r: 1, c: 8}, e: {r: 1, c: 22}},
        {s: {r: 2, c: 8}, e: {r: 2, c: 22}},
        {s: {r: 3, c: 3}, e: {r: 3, c: 4}},
        {s: {r: 3, c: 5}, e: {r: 3, c: 6}},
        {s: {r: 3, c: 8}, e: {r: 3, c: 22}},
        {s: {r: 4, c: 8}, e: {r: 4, c: 22}},
        {s: {r: 5, c: 8}, e: {r: 5, c: 22}},
        {s: {r: 7, c: 0}, e: {r: 7, c: 7}},
        {s: {r: 7, c: 8}, e: {r: 7, c: 10}},
        {s: {r: 7, c: 11}, e: {r: 8, c: 11}},
        {s: {r: 7, c: 12}, e: {r: 7, c: 14}},
        {s: {r: 7, c: 15}, e: {r: 8, c: 15}},
        {s: {r: 7, c: 16}, e: {r: 8, c: 16}},
        {s: {r: 7, c: 17}, e: {r: 8, c: 17}},
        {s: {r: 7, c: 18}, e: {r: 8, c: 18}},
        {s: {r: 7, c: 19}, e: {r: 8, c: 19}},
        {s: {r: 7, c: 20}, e: {r: 8, c: 20}},
        {s: {r: 7, c: 21}, e: {r: 8, c: 21}},
        {s: {r: 7, c: 22}, e: {r: 8, c: 22}}
    ];
    const tableWidth: any[] = [{wpx: 80}, {wpx: 80}, {wpx: 80}, {wpx: 100}, {wpx: 100}, {wpx: 100}, {wpx: 100}, {wpx: 80}, {wpx: 60}, {wpx: 60}, {wpx: 60}, {wpx: 80}, {wpx: 60}, {wpx: 60}, {wpx: 60}, {wpx: 80}, {wpx: 60}, {wpx: 60}, {wpx: 60}, {wpx: 60}, {wpx: 60}, {wpx: 60}, {wpx: 400}]

    return {
        tableData: header,
        merges: merges,
        tableWidth: tableWidth,
    }
}

export function buildTable_Performance_Evaluation(header: string[][], data: any[]) {
    let tableData: any[][] = JSON.parse(JSON.stringify(header));
    const merges: any[] = [
        {s: {r: 1, c: 0}, e: {r: 5, c: 0}},
        {s: {r: 1, c: 9}, e: {r: 1, c: 22}},
        {s: {r: 1, c: 8}, e: {r: 1, c: 22}},
        {s: {r: 2, c: 8}, e: {r: 2, c: 22}},
        {s: {r: 3, c: 8}, e: {r: 3, c: 22}},
        {s: {r: 4, c: 3}, e: {r: 4, c: 4}},
        {s: {r: 4, c: 5}, e: {r: 4, c: 6}},
        {s: {r: 4, c: 8}, e: {r: 4, c: 22}},
        {s: {r: 5, c: 8}, e: {r: 5, c: 22}},
        {s: {r: 6, c: 11}, e: {r: 6, c: 14}},
        {s: {r: 7, c: 11}, e: {r: 7, c: 14}},
        {s: {r: 8, c: 0}, e: {r: 8, c: 7}},
        {s: {r: 8, c: 8}, e: {r: 8, c: 12}},
        {s: {r: 8, c: 13}, e: {r: 10, c: 13}},
        {s: {r: 8, c: 14}, e: {r: 8, c: 15}},
        {s: {r: 8, c: 16}, e: {r: 10, c: 16}},
        {s: {r: 8, c: 17}, e: {r: 10, c: 17}},
        {s: {r: 8, c: 18}, e: {r: 10, c: 18}},
        {s: {r: 8, c: 19}, e: {r: 10, c: 19}},
        {s: {r: 8, c: 20}, e: {r: 10, c: 20}},
        {s: {r: 8, c: 21}, e: {r: 10, c: 21}},
        {s: {r: 8, c: 22}, e: {r: 10, c: 22}},
        {s: {r: 8, c: 23}, e: {r: 10, c: 23}},
        {s: {r: 9, c: 0}, e: {r: 10, c: 0}},
        {s: {r: 9, c: 1}, e: {r: 10, c: 1}},
        {s: {r: 9, c: 2}, e: {r: 10, c: 2}},
        {s: {r: 9, c: 3}, e: {r: 10, c: 3}},
        {s: {r: 9, c: 4}, e: {r: 10, c: 4}},
        {s: {r: 9, c: 5}, e: {r: 10, c: 5}},
        {s: {r: 9, c: 6}, e: {r: 10, c: 6}},
        {s: {r: 9, c: 7}, e: {r: 10, c: 7}},
        {s: {r: 9, c: 8}, e: {r: 10, c: 8}},
        {s: {r: 9, c: 14}, e: {r: 10, c: 14}},
        {s: {r: 9, c: 15}, e: {r: 10, c: 15}},
    ];
    const tableWidth: any[] = [{wpx: 80}, {wpx: 80}, {wpx: 80}, {wpx: 100}, {wpx: 100}, {wpx: 100}, {wpx: 100}, {wpx: 100}, {wpx: 120}, {wpx: 120}, {wpx: 120}, {wpx: 120}, {wpx: 60}, {wpx: 60}, {wpx: 60}, {wpx: 80}, {wpx: 60}, {wpx: 60}, {wpx: 60}, {wpx: 60}, {wpx: 60}, {wpx: 60}, {wpx: 60}, {wpx: 400}]
    data.forEach((item: any, index: number) => {
        let tempData: any[] = [];

        let score: number = item.outcomes + item.attitude + item.technical + item.beliefs;
        let evaluate: string = ''
        if (score > 95) {
            evaluate = 'A';
        } else if (score >= 90) {
            evaluate = 'B';
        } else if (score >= 80) {
            evaluate = 'C';
        } else if (score >= 70) {
            evaluate = 'D';
        } else {
            evaluate = 'E';
        }
        let _temp: any = JSON.parse(item.user.extra)
        tempData.push(index + 1)
        tempData.push(item.user.username)
        tempData.push(item.user.realName)
        tempData.push(_temp == null ? '' : _temp.base || '')
        tempData.push(_temp == null ? '' : _temp.station || '')
        tempData.push(_temp == null ? '' : _temp.employmentDate || '')
        tempData.push(_temp == null ? '' : _temp.resignationDate || '')
        tempData.push(_temp == null ? '' : _temp.employeeStatus || '')
        tempData.push(item.overWork)
        tempData.push(item.outcomes)
        tempData.push(item.technical)
        tempData.push(item.attitude)
        tempData.push(item.beliefs)
        tempData.push(score || 0)
        tempData.push(evaluate || '')
        tempData.push(item.factor || 0)
        tempData.push(item.brief || '')
        tempData.push(item.outWork || '')
        tempData.push(item.leaveDay || '')
        tempData.push(item.sickLeave || '')
        tempData.push(item.annualLeave || '')
        tempData.push(item.compensatoryLeave || '')
        tempData.push(Number(item.leaveDay) + Number(item.sickLeave) + Number(item.annualLeave) + Number(item.compensatoryLeave))
        tempData.push(item.attendance || '')
        tableData.push(tempData)

    })
    return {
        tableData: tableData,
        merges: merges,
        tableWidth: tableWidth,
    }
}

export function buildTable_Technical(header: string[][], data: any[]) {
    let tableData: any[][] = JSON.parse(JSON.stringify(header));
    const merges: any[] = [];
    const tableWidth: any[] = [{wpx: 80}, {wpx: 100}, {wpx: 300}, {wpx: 80}, {wpx: 100}, {wpx: 80}, {wpx: 80}, {wpx: 150}, {wpx: 60}, {wpx: 200}, {wpx: 60}, {wpx: 400}]

    data.forEach((item: any, index: number) => {
        const start = tableData.length
        item.technicals.forEach((tec: any, index: number) => {
            let tempData: any[] = [];
            tempData.push(tec.componentType)
            tempData.push(tec.componentName)
            tempData.push(tec.features)
            tempData.push(tec.interface_comm)
            tempData.push(tec.divisions.map((entry: any) => entry.projectDivisionName).join('\n'))
            tempData.push(tec.hardware.hardware)
            tempData.push(tec.ohVersion)
            tempData.push(tec.kernelVersion)
            tempData.push(tec.status ? 'YES' : 'NO')
            tempData.push(tec.brief)
            tableData.push(tempData)
        })
        merges.push({
            s: {r: start, c: 0},
            e: {r: tableData.length - 1, c: 0},
        });
    })
    return {
        tableData: tableData,
        merges: merges,
        tableWidth: tableWidth,
    }
}

export function buildTable_Project(header: string[][], data: any[]) {
    let tableData: any[][] = JSON.parse(JSON.stringify(header));
    const merges: any[] = [];
    const tableWidth: any[] = [{wpx: 200}, {wpx: 150},{wpx: 250}, {wpx: 100}, {wpx: 100}, {wpx: 100}, {wpx: 80}, {wpx: 80}, {wpx: 150}, {wpx: 80}, {wpx: 80}, {wpx: 80}, {wpx: 80}, {wpx: 80}, {wpx: 400}, {wpx: 80},  {wpx: 150},{wpx: 200}]

    data.forEach((item: any, index: number) => {
        let tempData: any[] = [];
        tempData.push(item.projectName)
        tempData.push(item.lobName)
        tempData.push(`${item.tmpSerial}(${item.tmpName})`);
        tempData.push(item.divisionManager)
        tempData.push(item.customer)
        tempData.push(item.platform?.join(", "))
        tempData.push(item.contractStatus)
        tempData.push(item.divisionStatus)
        tempData.push(CommonUtil.formatUTCDateString(item.timeCycle[0])+','+CommonUtil.formatUTCDateString(item.timeCycle[1]))
        tempData.push(item.exposure)
        tempData.push(item.totalWorkLoad)
        tempData.push(item.delivery)
        tempData.push(item.lobCost)
        tempData.push(item.paymentProgress)
        tempData.push(item.summary)

        const contractTypeMap = {
            0: "未确认",
            1: "NRE",
            2: "License",
            3: "NRE+Li"
        };
        tempData.push(contractTypeMap[item.contractType] || "Unknown");

        tempData.push(item.weekInvest)
        tempData.push(item.weekInvestWithoutIntern)
        tableData.push(tempData)

    })
    return {
        tableData: tableData,
        merges: merges,
        tableWidth: tableWidth,
    }
}

export function buildTable_Transfer_Project(header: string[][], data: any[]) {
    let tableData: any[][] = JSON.parse(JSON.stringify(header));
    const merges: any[] = [];
    const tableWidth: any[] = [{wpx: 200}, {wpx: 150},{wpx: 250}, {wpx: 100},]

    data.forEach((item: any, index: number) => {
        let tempData: any[] = [];
        tempData.push(item.lobName)
        tempData.push(item.projectName)
        tempData.push(item.divisionManager)
        tempData.push(item.totalMember)
        tableData.push(tempData)
    })
    return {
        tableData: tableData,
        merges: merges,
        tableWidth: tableWidth,
    }
}
export function buildTable_Project_Cost_Ratio(header: string[][], data: any[]) {
    let tableData: any[][] = JSON.parse(JSON.stringify(header));
    const merges: any[] = [];
    const tableWidth: any[] = [{wpx: 120}, {wpx: 100}, {wpx: 100}, {wpx: 300}, {wpx: 100}, {wpx: 100}]
    let temp: string = ''
    data.forEach((item: any, index: number) => {
        const start = tableData.length
        let tempData: any[] = [];
        if (temp === item.username) {
            tempData.push('')
            tempData.push('')
            tempData.push('')
            merges.push({
                s: {r: start, c: 0},
                e: {r: tableData.length - 1, c: 0},
            });
            merges.push({
                s: {r: start, c: 1},
                e: {r: tableData.length - 1, c: 1},
            });
            merges.push({
                s: {r: start, c: 2},
                e: {r: tableData.length - 1, c: 2},
            });
            merges.push({
                s: {r: start, c: 5},
                e: {r: tableData.length - 1, c: 5},
            });
        } else {
            tempData.push(item.title)
            tempData.push(item.username)
            tempData.push(item.realName)
        }
        tempData.push(item.projectName)
        tempData.push(item.invest)
        tempData.push(item.totalInvest)
        temp = item.username
        tableData.push(tempData)
    })
    return {
        tableData: tableData,
        merges: merges,
        tableWidth: tableWidth,
    }
}

