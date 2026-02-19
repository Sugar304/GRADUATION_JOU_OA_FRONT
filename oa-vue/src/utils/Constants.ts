export const EVENT_DOWNLOAD = "EVENT_DOWNLOAD"

export default class cityEntity {
    provName: string
    cityName: string

    constructor(provName: string, cityName: string) {
        this.provName = provName
        this.cityName = cityName
    }
}

export const address = [
    {
        value: '江苏省',
        label: '江苏省',
        children: [
            {
                value: '南京市',
                label: '南京市',
                children: [
                    {value: '玄武区', label: '玄武区'},
                    {value: '秦淮区', label: '秦淮区'},
                    {value: '建邺区', label: '建邺区'},
                    {value: '鼓楼区', label: '鼓楼区'},
                    {value: '浦口区', label: '浦口区'},
                    {value: '栖霞区', label: '栖霞区'},
                    {value: '雨花台区', label: '雨花台区'},
                    {value: '江宁区', label: '江宁区'},
                    {value: '六合区', label: '六合区'},
                    {value: '溧水区', label: '溧水区'},
                    {value: '高淳区', label: '高淳区'},
                ],
            },
            {
                value: '无锡市',
                label: '无锡市',
                children: [
                    {value: '梁溪区', label: '梁溪区'},
                    {value: '锡山区', label: '锡山区'},
                    {value: '惠山区', label: '惠山区'},
                    {value: '滨湖区', label: '滨湖区'},
                    {value: '梁溪区', label: '梁溪区'},
                    {value: '新吴区', label: '新吴区'},
                    {value: '江阴市', label: '江阴市'},
                    {value: '宜兴市', label: '宜兴市'},
                ],
            },
            {
                value: '徐州市',
                label: '徐州市',
                children: [
                    {value: '鼓楼区', label: '鼓楼区'},
                    {value: '云龙区', label: '云龙区'},
                    {value: '贾汪区', label: '贾汪区'},
                    {value: '泉山区', label: '泉山区'},
                    {value: '铜山区', label: '铜山区'},
                    {value: '丰县', label: '丰县'},
                    {value: '沛县', label: '沛县'},
                    {value: '睢宁县', label: '睢宁县'},
                    {value: '新沂市', label: '新沂市'},
                    {value: '邳州市', label: '邳州市'},
                ],
            },
            {
                value: '常州市',
                label: '常州市',
                children: [
                    {value: '天宁区', label: '天宁区'},
                    {value: '钟楼区', label: '钟楼区'},
                    {value: '新北区', label: '新北区'},
                    {value: '武进区', label: '武进区'},
                    {value: '金坛区', label: '金坛区'},
                    {value: '溧阳市', label: '溧阳市'},
                ],
            },
            {
                value: '苏州市',
                label: '苏州市',
                children: [
                    {value: '虎丘区', label: '虎丘区'},
                    {value: '吴中区', label: '吴中区'},
                    {value: '相城区', label: '相城区'},
                    {value: '姑苏区', label: '姑苏区'},
                    {value: '吴江区', label: '吴江区'},
                    {value: '常熟市', label: '常熟市'},
                    {value: '张家港市', label: '张家港市'},
                    {value: '昆山市', label: '昆山市'},
                    {value: '太仓市', label: '太仓市'},
                ],
            },
            {
                value: '南通市',
                label: '南通市',
                children: [
                    {value: '崇川区', label: '崇川区'},
                    {value: '港闸区', label: '港闸区'},
                    {value: '通州区', label: '通州区'},
                    {value: '海安县', label: '海安县'},
                    {value: '如东县', label: '如东县'},
                    {value: '启东市', label: '启东市'},
                    {value: '如皋市', label: '如皋市'},
                    {value: '海门市', label: '海门市'},
                ],
            },
            {
                value: '连云港市',
                label: '连云港市',
                children: [
                    {value: '连云区', label: '连云区'},
                    {value: '海州区', label: '海州区'},
                    {value: '赣榆区', label: '赣榆区'},
                    {value: '东海县', label: '东海县'},
                    {value: '灌云县', label: '灌云县'},
                    {value: '灌南县', label: '灌南县'},
                ],
            },
            {
                value: '淮安市',
                label: '淮安市',
                children: [
                    {value: '淮安区', label: '淮安区'},
                    {value: '淮阴区', label: '淮阴区'},
                    {value: '清江浦区', label: '清江浦区'},
                    {value: '洪泽区', label: '洪泽区'},
                    {value: '涟水县', label: '涟水县'},
                    {value: '盱眙县', label: '盱眙县'},
                    {value: '金湖县', label: '金湖县'},
                ],
            },
            {
                value: '盐城市',
                label: '盐城市',
                children: [
                    {value: '亭湖区', label: '亭湖区'},
                    {value: '盐都区', label: '盐都区'},
                    {value: '大丰区', label: '大丰区'},
                    {value: '东台市', label: '东台市'},
                    {value: '建湖县', label: '建湖县'},
                    {value: '响水县', label: '响水县'},
                    {value: '阜宁县', label: '阜宁县'},
                    {value: '滨海县', label: '滨海县'},
                ],
            },
            {
                value: '扬州市',
                label: '扬州市',
                children: [
                    {value: '广陵区', label: '广陵区'},
                    {value: '邗江区', label: '邗江区'},
                    {value: '江都区', label: '江都区'},
                    {value: '宝应县', label: '宝应县'},
                    {value: '仪征市', label: '仪征市'},
                    {value: '高邮市', label: '高邮市'},
                ],
            },
            {
                value: '镇江市',
                label: '镇江市',
                children: [
                    {value: '京口区', label: '京口区'},
                    {value: '润州区', label: '润州区'},
                    {value: '丹徒区', label: '丹徒区'},
                    {value: '丹阳市', label: '丹阳市'},
                    {value: '扬中市', label: '扬中市'},
                    {value: '句容市', label: '句容市'},
                ],
            },
            {
                value: '泰州市',
                label: '泰州市',
                children: [
                    {value: '海陵区', label: '海陵区'},
                    {value: '高港区', label: '高港区'},
                    {value: '姜堰区', label: '姜堰区'},
                    {value: '兴化市', label: '兴化市'},
                    {value: '靖江市', label: '靖江市'},
                    {value: '泰兴市', label: '泰兴市'},
                ],
            },
            {
                value: '宿迁市',
                label: '宿迁市',
                children: [
                    {value: '宿城区', label: '宿城区'},
                    {value: '宿豫区', label: '宿豫区'},
                    {value: '沭阳县', label: '沭阳县'},
                    {value: '泗阳县', label: '泗阳县'},
                    {value: '泗洪县', label: '泗洪县'},
                ],
            }
        ],
    },
    {
        value: '浙江省',
        label: '浙江省',
        children: [

            {
                value: '杭州市',
                label: '杭州市',
                children: [
                    {value: '西湖区', label: '西湖区'},
                    {value: '上城区', label: '上城区'},
                    {value: '下城区', label: '下城区'},
                    {value: '江干区', label: '江干区'},
                    {value: '拱墅区', label: '拱墅区'},
                    {value: '滨江区', label: '滨江区'},
                    {value: '萧山区', label: '萧山区'},
                    {value: '余杭区', label: '余杭区'},
                    {value: '富阳区', label: '富阳区'},
                    {value: '临安区', label: '临安区'},
                    {value: '建德市', label: '建德市'},
                    {value: '桐庐县', label: '桐庐县'},
                    {value: '淳安县', label: '淳安县'},
                ],
            },
            {
                value: '宁波市',
                label: '宁波市',
                children: [
                    {value: '海曙区', label: '海曙区'},
                    {value: '江东区', label: '江东区'},
                    {value: '江北区', label: '江北区'},
                    {value: '北仑区', label: '北仑区'},
                    {value: '镇海区', label: '镇海区'},
                    {value: '鄞州区', label: '鄞州区'},
                    {value: '余姚市', label: '余姚市'},
                    {value: '慈溪市', label: '慈溪市'},
                    {value: '奉化区', label: '奉化区'},
                    {value: '宁海县', label: '宁海县'},
                    {value: '象山县', label: '象山县'},
                ],
            },
            {
                value: '温州市',
                label: '温州市',
                children: [
                    {value: '鹿城区', label: '鹿城区'},
                    {value: '龙湾区', label: '龙湾区'},
                    {value: '瓯海区', label: '瓯海区'},
                    {value: '洞头区', label: '洞头区'},
                    {value: '瑞安市', label: '瑞安市'},
                    {value: '乐清市', label: '乐清市'},
                    {value: '永嘉县', label: '永嘉县'},
                    {value: '平阳县', label: '平阳县'},
                    {value: '苍南县', label: '苍南县'},
                    {value: '文成县', label: '文成县'},
                    {value: '泰顺县', label: '泰顺县'},
                ],

            },
            {
                value: '嘉兴市',
                label: '嘉兴市',
                children: [
                    {value: '南湖区', label: '南湖区'},
                    {value: '秀洲区', label: '秀洲区'},
                    {value: '海宁市', label: '海宁市'},
                    {value: '平湖市', label: '平湖市'},
                    {value: '桐乡市', label: '桐乡市'},
                    {value: '嘉善县', label: '嘉善县'},
                ],
            },
            {
                value: '湖州市',
                label: '湖州市',
                children: [
                    {value: '吴兴区', label: '吴兴区'},
                    {value: '南浔区', label: '南浔区'},
                    {value: '德清县', label: '德清县'},
                    {value: '长兴县', label: '长兴县'},
                    {value: '安吉县', label: '安吉县'},
                ],
            },
            {
                value: '绍兴市',
                label: '绍兴市',
                children: [
                    {value: '越城区', label: '越城区'},
                    {value: '柯桥区', label: '柯桥区'},
                    {value: '上虞区', label: '上虞区'},
                    {value: '诸暨市', label: '诸暨市'},
                    {value: '嵊州市', label: '嵊州市'},
                ],
            },
            {
                value: '金华市',
                label: '金华市',
                children: [
                    {value: '婺城区', label: '婺城区'},
                    {value: '金东区', label: '金东区'},
                    {value: '兰溪市', label: '兰溪市'},
                    {value: '义乌市', label: '义乌市'},
                    {value: '东阳市', label: '东阳市'},
                    {value: '永康市', label: '永康市'},
                    {value: '武义县', label: '武义县'},
                    {value: '浦江县', label: '浦江县'},
                    {value: '磐安县', label: '磐安县'},
                ],
            },
            {
                value: '衢州市',
                label: '衢州市',
                children: [
                    {value: '柯城区', label: '柯城区'},
                    {value: '衢江区', label: '衢江区'},
                    {value: '江山市', label: '江山市'},
                    {value: '常山县', label: '常山县'},
                    {value: '开化县', label: '开化县'},
                    {value: '龙游县', label: '龙游县'},
                ],
            },
            {
                value: '舟山市',
                label: '舟山市',
                children: [
                    {value: '定海区', label: '定海区'},
                    {value: '普陀区', label: '普陀区'},
                    {value: '岱山县', label: '岱山县'},
                    {value: '嵊泗县', label: '嵊泗县'},
                ],
            },
            {
                value: '台州市',
                label: '台州市',
                children: [
                    {value: '椒江区', label: '椒江区'},
                    {value: '黄岩区', label: '黄岩区'},
                    {value: '路桥区', label: '路桥区'},
                    {value: '临海市', label: '临海市'},
                    {value: '温岭市', label: '温岭市'},
                    {value: '玉环市', label: '玉环市'},
                    {value: '天台县', label: '天台县'},
                    {value: '仙居县', label: '仙居县'},
                ],
            },
            {
                value: '丽水市',
                label: '丽水市',
                children: [
                    {value: '莲都区', label: '莲都区'},
                    {value: '龙泉市', label: '龙泉市'},
                    {value: '缙云县', label: '缙云县'},
                    {value: '青田县', label: '青田县'},
                    {value: '云和县', label: '云和县'},
                    {value: '遂昌县', label: '遂昌县'},
                    {value: '松阳县', label: '松阳县'},
                    {value: '庆元县', label: '庆元县'},
                    {value: '景宁畲族自治县', label: '景宁畲族自治县'},
                ],
            },
        ]
    },
    {
        value: '广东省',
        label: '广东省',
        children: [
            {
                value: '广州市',
                label: '广州市',
                children: [
                    {value: '越秀区', label: '越秀区'},
                    {value: '荔湾区', label: '荔湾区'},
                    {value: '海珠区', label: '海珠区'},
                    {value: '天河区', label: '天河区'},
                    {value: '白云区', label: '白云区'},
                    {value: '黄埔区', label: '黄埔区'},
                    {value: '番禺区', label: '番禺区'},
                    {value: '花都区', label: '花都区'},
                    {value: '南沙区', label: '南沙区'},
                    {value: '从化区', label: '从化区'},
                    {value: '增城区', label: '增城区'},
                ],
            },
            {
                value: '深圳市',
                label: '深圳市',
                children: [
                    {value: '福田区', label: '福田区'},
                    {value: '罗湖区', label: '罗湖区'},
                    {value: '南山区', label: '南山区'},
                    {value: '宝安区', label: '宝安区'},
                    {value: '龙岗区', label: '龙岗区'},
                    {value: '盐田区', label: '盐田区'},
                    {value: '龙华区', label: '龙华区'},
                    {value: '坪山区', label: '坪山区'},
                    {value: '光明区', label: '光明区'},
                    {value: '大鹏新区', label: '大鹏新区'},
                ],
            },
            {
                value: '珠海市',
                label: '珠海市',
                children: [
                    {value: '香洲区', label: '香洲区'},
                    {value: '斗门区', label: '斗门区'},
                    {value: '金湾区', label: '金湾区'},
                ],
            },
            {
                value: '汕头市',
                label: '汕头市',
                children: [
                    {value: '金平区', label: '金平区'},
                    {value: '龙湖区', label: '龙湖区'},
                    {value: '濠江区', label: '濠江区'},
                    {value: '潮阳区', label: '潮阳区'},
                    {value: '潮南区', label: '潮南区'},
                    {value: '澄海区', label: '澄海区'},
                    {value: '南澳县', label: '南澳县'},
                ],
            },
            {
                value: '佛山市',
                label: '佛山市',
                children: [
                    {value: '禅城区', label: '禅城区'},
                    {value: '南海区', label: '南海区'},
                    {value: '顺德区', label: '顺德区'},
                    {value: '三水区', label: '三水区'},
                    {value: '高明区', label: '高明区'},
                ],
            },
            {
                value: '江门市',
                label: '江门市',
                children: [
                    {value: '蓬江区', label: '蓬江区'},
                    {value: '江海区', label: '江海区'},
                    {value: '新会区', label: '新会区'},
                    {value: '台山市', label: '台山市'},
                    {value: '开平市', label: '开平市'},
                    {value: '鹤山市', label: '鹤山市'},
                    {value: '恩平市', label: '恩平市'},
                ],
            },
            // 其他地级市和区县数据可以继续添加
            {
                value: '湛江市',
                label: '湛江市',
                children: [
                    {value: '赤坎区', label: '赤坎区'},
                    {value: '霞山区', label: '霞山区'},
                    {value: '坡头区', label: '坡头区'},
                    {value: '麻章区', label: '麻章区'},
                    {value: '吴川市', label: '吴川市'},
                    {value: '廉江市', label: '廉江市'},
                    {value: '雷州市', label: '雷州市'},
                    {value: '遂溪县', label: '遂溪县'},
                    {value: '徐闻县', label: '徐闻县'},
                ],
            },
            {
                value: '茂名市',
                label: '茂名市',
                children: [
                    {value: '茂南区', label: '茂南区'},
                    {value: '电白区', label: '电白区'},
                    {value: '高州市', label: '高州市'},
                    {value: '化州市', label: '化州市'},
                    {value: '信宜市', label: '信宜市'},
                ],
            },
            {
                value: '肇庆市',
                label: '肇庆市',
                children: [
                    {value: '端州区', label: '端州区'},
                    {value: '鼎湖区', label: '鼎湖区'},
                    {value: '高要区', label: '高要区'},
                    {value: '四会市', label: '四会市'},
                    {value: '广宁县', label: '广宁县'},
                    {value: '德庆县', label: '德庆县'},
                    {value: '封开县', label: '封开县'},
                    {value: '怀集县', label: '怀集县'},
                ],
            },
            {
                value: '惠州市',
                label: '惠州市',
                children: [
                    {value: '惠城区', label: '惠城区'},
                    {value: '惠阳区', label: '惠阳区'},
                    {value: '博罗县', label: '博罗县'},
                    {value: '惠东县', label: '惠东县'},
                    {value: '龙门县', label: '龙门县'},
                ],
            },
            {
                value: '梅州市',
                label: '梅州市',
                children: [
                    {value: '梅江区', label: '梅江区'},
                    {value: '梅县区', label: '梅县区'},
                    {value: '兴宁市', label: '兴宁市'},
                    {value: '大埔县', label: '大埔县'},
                    {value: '丰顺县', label: '丰顺县'},
                    {value: '五华县', label: '五华县'},
                    {value: '平远县', label: '平远县'},
                    {value: '蕉岭县', label: '蕉岭县'},
                ],
            },
            {
                value: '汕尾市',
                label: '汕尾市',
                children: [
                    {value: '城区', label: '城区'},
                    {value: '陆丰市', label: '陆丰市'},
                    {value: '海丰县', label: '海丰县'},
                    {value: '陆河县', label: '陆河县'},
                ],
            }, {
                value: '河源市',
                label: '河源市',
                children: [
                    {value: '源城区', label: '源城区'},
                    {value: '紫金县', label: '紫金县'},
                    {value: '龙川县', label: '龙川县'},
                    {value: '连平县', label: '连平县'},
                    {value: '和平县', label: '和平县'},
                    {value: '东源县', label: '东源县'},
                ],
            },
            {
                value: '阳江市',
                label: '阳江市',
                children: [
                    {value: '江城区', label: '江城区'},
                    {value: '阳东区', label: '阳东区'},
                    {value: '阳西县', label: '阳西县'},
                    {value: '阳春市', label: '阳春市'},
                ],
            },
            {
                value: '清远市',
                label: '清远市',
                children: [
                    {value: '清城区', label: '清城区'},
                    {value: '清新区', label: '清新区'},
                    {value: '佛冈县', label: '佛冈县'},
                    {value: '阳山县', label: '阳山县'},
                    {value: '连山壮族瑶族自治县', label: '连山壮族瑶族自治县'},
                    {value: '连南瑶族自治县', label: '连南瑶族自治县'},
                    {value: '英德市', label: '英德市'},
                    {value: '连州市', label: '连州市'},
                ],
            },
            // 其他地级市和区县数据可以继续添加
            {
                value: '东莞市',
                label: '东莞市',
                children: [
                    {value: '莞城区', label: '莞城区'},
                    {value: '南城区', label: '南城区'},
                    {value: '东城区', label: '东城区'},
                    {value: '万江区', label: '万江区'},
                    {value: '石碣镇', label: '石碣镇'},
                    {value: '石龙镇', label: '石龙镇'},
                    // 其他镇和区数据可以继续添加
                ],
            },
            {
                value: '中山市',
                label: '中山市',
                children: [
                    {value: '石岐区', label: '石岐区'},
                    {value: '东区', label: '东区'},
                    {value: '西区', label: '西区'},
                    {value: '南区', label: '南区'},
                    {value: '五桂山区', label: '五桂山区'},
                ],
            },
            {
                value: '潮州市',
                label: '潮州市',
                children: [
                    {value: '湘桥区', label: '湘桥区'},
                    {value: '潮安区', label: '潮安区'},
                    {value: '饶平县', label: '饶平县'},
                ],
            },
            {
                value: '韶关市',
                label: '韶关市',
                children: [
                    {value: '武江区', label: '武江区'},
                    {value: '浈江区', label: '浈江区'},
                    {value: '曲江区', label: '曲江区'},
                    {value: '乐昌市', label: '乐昌市'},
                    {value: '南雄市', label: '南雄市'},
                    {value: '始兴县', label: '始兴县'},
                    {value: '仁化县', label: '仁化县'},
                    {value: '翁源县', label: '翁源县'},
                    {value: '新丰县', label: '新丰县'},
                    {value: '乳源瑶族自治县', label: '乳源瑶族自治县'},
                ],
            },
            {
                value: '揭阳市',
                label: '揭阳市',
                children: [
                    {value: '榕城区', label: '榕城区'},
                    {value: '揭东区', label: '揭东区'},
                    {value: '揭西县', label: '揭西县'},
                    {value: '惠来县', label: '惠来县'},
                    {value: '普宁市', label: '普宁市'},
                ],
            },
            {
                value: '云浮市',
                label: '云浮市',
                children: [
                    {value: '云城区', label: '云城区'},
                    {value: '云安区', label: '云安区'},
                    {value: '新兴县', label: '新兴县'},
                    {value: '郁南县', label: '郁南县'},
                    {value: '罗定市', label: '罗定市'},
                ],
            },
            // 其他地级市和区县数据可以继续添加

        ],
    },

]

export const prov_city: cityEntity[] = [
    {
        provName: "北京市",
        cityName: "北京市"
    }, {
        provName: "天津市",
        cityName: "天津市"
    }, {
        provName: "河北省",
        cityName: "石家庄市"
    }, {
        provName: "河北省",
        cityName: "唐山市"
    }, {
        provName: "河北省",
        cityName: "秦皇岛市"
    }, {
        provName: "河北省",
        cityName: "邯郸市"
    }, {
        provName: "河北省",
        cityName: "邢台市"
    }, {
        provName: "河北省",
        cityName: "保定市"
    }, {
        provName: "河北省",
        cityName: "张家口市"
    }, {
        provName: "河北省",
        cityName: "承德市"
    }, {
        provName: "河北省",
        cityName: "沧州市"
    }, {
        provName: "河北省",
        cityName: "廊坊市"
    }, {
        provName: "河北省",
        cityName: "衡水市"
    }, {
        provName: "山西省",
        cityName: "太原市"
    }, {
        provName: "山西省",
        cityName: "大同市"
    }, {
        provName: "山西省",
        cityName: "阳泉市"
    }, {
        provName: "山西省",
        cityName: "长治市"
    }, {
        provName: "山西省",
        cityName: "晋城市"
    }, {
        provName: "山西省",
        cityName: "朔州市"
    }, {
        provName: "山西省",
        cityName: "晋中市"
    }, {
        provName: "山西省",
        cityName: "运城市"
    }, {
        provName: "山西省",
        cityName: "忻州市"
    }, {
        provName: "山西省",
        cityName: "临汾市"
    }, {
        provName: "山西省",
        cityName: "吕梁市"
    }, {
        provName: "内蒙古自治区",
        cityName: "呼和浩特市"
    }, {
        provName: "内蒙古自治区",
        cityName: "包头市"
    }, {
        provName: "内蒙古自治区",
        cityName: "乌海市"
    }, {
        provName: "内蒙古自治区",
        cityName: "赤峰市"
    }, {
        provName: "内蒙古自治区",
        cityName: "通辽市"
    }, {
        provName: "内蒙古自治区",
        cityName: "鄂尔多斯市"
    }, {
        provName: "内蒙古自治区",
        cityName: "呼伦贝尔市"
    }, {
        provName: "内蒙古自治区",
        cityName: "巴彦淖尔市"
    }, {
        provName: "内蒙古自治区",
        cityName: "乌兰察布市"
    }, {
        provName: "内蒙古自治区",
        cityName: "兴安盟"
    }, {
        provName: "内蒙古自治区",
        cityName: "锡林郭勒盟"
    }, {
        provName: "内蒙古自治区",
        cityName: "阿拉善盟"
    }, {
        provName: "辽宁省",
        cityName: "沈阳市"
    }, {
        provName: "辽宁省",
        cityName: "大连市"
    }, {
        provName: "辽宁省",
        cityName: "鞍山市"
    }, {
        provName: "辽宁省",
        cityName: "抚顺市"
    }, {
        provName: "辽宁省",
        cityName: "本溪市"
    }, {
        provName: "辽宁省",
        cityName: "丹东市"
    }, {
        provName: "辽宁省",
        cityName: "锦州市"
    }, {
        provName: "辽宁省",
        cityName: "营口市"
    }, {
        provName: "辽宁省",
        cityName: "阜新市"
    }, {
        provName: "辽宁省",
        cityName: "辽阳市"
    }, {
        provName: "辽宁省",
        cityName: "盘锦市"
    }, {
        provName: "辽宁省",
        cityName: "铁岭市"
    }, {
        provName: "辽宁省",
        cityName: "朝阳市"
    }, {
        provName: "辽宁省",
        cityName: "葫芦岛市"
    }, {
        provName: "吉林省",
        cityName: "长春市"
    }, {
        provName: "吉林省",
        cityName: "吉林市"
    }, {
        provName: "吉林省",
        cityName: "四平市"
    }, {
        provName: "吉林省",
        cityName: "辽源市"
    }, {
        provName: "吉林省",
        cityName: "通化市"
    }, {
        provName: "吉林省",
        cityName: "白山市"
    }, {
        provName: "吉林省",
        cityName: "松原市"
    }, {
        provName: "吉林省",
        cityName: "白城市"
    }, {
        provName: "吉林省",
        cityName: "延边朝鲜族自治州"
    }, {
        provName: "黑龙江省",
        cityName: "哈尔滨市"
    }, {
        provName: "黑龙江省",
        cityName: "齐齐哈尔市"
    }, {
        provName: "黑龙江省",
        cityName: "鸡西市"
    }, {
        provName: "黑龙江省",
        cityName: "鹤岗市"
    }, {
        provName: "黑龙江省",
        cityName: "双鸭山市"
    }, {
        provName: "黑龙江省",
        cityName: "大庆市"
    }, {
        provName: "黑龙江省",
        cityName: "伊春市"
    }, {
        provName: "黑龙江省",
        cityName: "佳木斯市"
    }, {
        provName: "黑龙江省",
        cityName: "七台河市"
    }, {
        provName: "黑龙江省",
        cityName: "牡丹江市"
    }, {
        provName: "黑龙江省",
        cityName: "黑河市"
    }, {
        provName: "黑龙江省",
        cityName: "绥化市"
    }, {
        provName: "黑龙江省",
        cityName: "大兴安岭地区"
    }, {
        provName: "上海市",
        cityName: "上海市"
    }, {
        provName: "江苏省",
        cityName: "南京市"
    }, {
        provName: "江苏省",
        cityName: "无锡市"
    }, {
        provName: "江苏省",
        cityName: "徐州市"
    }, {
        provName: "江苏省",
        cityName: "常州市"
    }, {
        provName: "江苏省",
        cityName: "苏州市"
    }, {
        provName: "江苏省",
        cityName: "南通市"
    }, {
        provName: "江苏省",
        cityName: "连云港市"
    }, {
        provName: "江苏省",
        cityName: "淮安市"
    }, {
        provName: "江苏省",
        cityName: "盐城市"
    }, {
        provName: "江苏省",
        cityName: "扬州市"
    }, {
        provName: "江苏省",
        cityName: "镇江市"
    }, {
        provName: "江苏省",
        cityName: "泰州市"
    }, {
        provName: "江苏省",
        cityName: "宿迁市"
    }, {
        provName: "浙江省",
        cityName: "杭州市"
    }, {
        provName: "浙江省",
        cityName: "宁波市"
    }, {
        provName: "浙江省",
        cityName: "温州市"
    }, {
        provName: "浙江省",
        cityName: "嘉兴市"
    }, {
        provName: "浙江省",
        cityName: "湖州市"
    }, {
        provName: "浙江省",
        cityName: "绍兴市"
    }, {
        provName: "浙江省",
        cityName: "金华市"
    }, {
        provName: "浙江省",
        cityName: "衢州市"
    }, {
        provName: "浙江省",
        cityName: "舟山市"
    }, {
        provName: "浙江省",
        cityName: "台州市"
    }, {
        provName: "浙江省",
        cityName: "丽水市"
    }, {
        provName: "安徽省",
        cityName: "合肥市"
    }, {
        provName: "安徽省",
        cityName: "芜湖市"
    }, {
        provName: "安徽省",
        cityName: "蚌埠市"
    }, {
        provName: "安徽省",
        cityName: "淮南市"
    }, {
        provName: "安徽省",
        cityName: "马鞍山市"
    }, {
        provName: "安徽省",
        cityName: "淮北市"
    }, {
        provName: "安徽省",
        cityName: "铜陵市"
    }, {
        provName: "安徽省",
        cityName: "安庆市"
    }, {
        provName: "安徽省",
        cityName: "黄山市"
    }, {
        provName: "安徽省",
        cityName: "滁州市"
    }, {
        provName: "安徽省",
        cityName: "阜阳市"
    }, {
        provName: "安徽省",
        cityName: "宿州市"
    }, {
        provName: "安徽省",
        cityName: "六安市"
    }, {
        provName: "安徽省",
        cityName: "亳州市"
    }, {
        provName: "安徽省",
        cityName: "池州市"
    }, {
        provName: "安徽省",
        cityName: "宣城市"
    }, {
        provName: "福建省",
        cityName: "福州市"
    }, {
        provName: "福建省",
        cityName: "厦门市"
    }, {
        provName: "福建省",
        cityName: "莆田市"
    }, {
        provName: "福建省",
        cityName: "三明市"
    }, {
        provName: "福建省",
        cityName: "泉州市"
    }, {
        provName: "福建省",
        cityName: "漳州市"
    }, {
        provName: "福建省",
        cityName: "南平市"
    }, {
        provName: "福建省",
        cityName: "龙岩市"
    }, {
        provName: "福建省",
        cityName: "宁德市"
    }, {
        provName: "江西省",
        cityName: "南昌市"
    }, {
        provName: "江西省",
        cityName: "景德镇市"
    }, {
        provName: "江西省",
        cityName: "萍乡市"
    }, {
        provName: "江西省",
        cityName: "九江市"
    }, {
        provName: "江西省",
        cityName: "新余市"
    }, {
        provName: "江西省",
        cityName: "鹰潭市"
    }, {
        provName: "江西省",
        cityName: "赣州市"
    }, {
        provName: "江西省",
        cityName: "吉安市"
    }, {
        provName: "江西省",
        cityName: "宜春市"
    }, {
        provName: "江西省",
        cityName: "抚州市"
    }, {
        provName: "江西省",
        cityName: "上饶市"
    }, {
        provName: "山东省",
        cityName: "济南市"
    }, {
        provName: "山东省",
        cityName: "青岛市"
    }, {
        provName: "山东省",
        cityName: "淄博市"
    }, {
        provName: "山东省",
        cityName: "枣庄市"
    }, {
        provName: "山东省",
        cityName: "东营市"
    }, {
        provName: "山东省",
        cityName: "烟台市"
    }, {
        provName: "山东省",
        cityName: "潍坊市"
    }, {
        provName: "山东省",
        cityName: "济宁市"
    }, {
        provName: "山东省",
        cityName: "泰安市"
    }, {
        provName: "山东省",
        cityName: "威海市"
    }, {
        provName: "山东省",
        cityName: "日照市"
    }, {
        provName: "山东省",
        cityName: "莱芜市"
    }, {
        provName: "山东省",
        cityName: "临沂市"
    }, {
        provName: "山东省",
        cityName: "德州市"
    }, {
        provName: "山东省",
        cityName: "聊城市"
    }, {
        provName: "山东省",
        cityName: "滨州市"
    }, {
        provName: "山东省",
        cityName: "菏泽市"
    }, {
        provName: "河南省",
        cityName: "郑州市"
    }, {
        provName: "河南省",
        cityName: "开封市"
    }, {
        provName: "河南省",
        cityName: "洛阳市"
    }, {
        provName: "河南省",
        cityName: "平顶山市"
    }, {
        provName: "河南省",
        cityName: "安阳市"
    }, {
        provName: "河南省",
        cityName: "鹤壁市"
    }, {
        provName: "河南省",
        cityName: "新乡市"
    }, {
        provName: "河南省",
        cityName: "焦作市"
    }, {
        provName: "河南省",
        cityName: "濮阳市"
    }, {
        provName: "河南省",
        cityName: "许昌市"
    }, {
        provName: "河南省",
        cityName: "漯河市"
    }, {
        provName: "河南省",
        cityName: "三门峡市"
    }, {
        provName: "河南省",
        cityName: "南阳市"
    }, {
        provName: "河南省",
        cityName: "商丘市"
    }, {
        provName: "河南省",
        cityName: "信阳市"
    }, {
        provName: "河南省",
        cityName: "周口市"
    }, {
        provName: "河南省",
        cityName: "驻马店市"
    }, {
        provName: "河南省",
        cityName: "省直辖县级行政区划"
    }, {
        provName: "湖北省",
        cityName: "武汉市"
    }, {
        provName: "湖北省",
        cityName: "黄石市"
    }, {
        provName: "湖北省",
        cityName: "十堰市"
    }, {
        provName: "湖北省",
        cityName: "宜昌市"
    }, {
        provName: "湖北省",
        cityName: "襄阳市"
    }, {
        provName: "湖北省",
        cityName: "鄂州市"
    }, {
        provName: "湖北省",
        cityName: "荆门市"
    }, {
        provName: "湖北省",
        cityName: "孝感市"
    }, {
        provName: "湖北省",
        cityName: "荆州市"
    }, {
        provName: "湖北省",
        cityName: "黄冈市"
    }, {
        provName: "湖北省",
        cityName: "咸宁市"
    }, {
        provName: "湖北省",
        cityName: "随州市"
    }, {
        provName: "湖北省",
        cityName: "恩施土家族苗族自治州"
    }, {
        provName: "湖北省",
        cityName: "省直辖县级行政区划"
    }, {
        provName: "湖北省",
        cityName: "仙桃市"
    }, {
        provName: "湖北省",
        cityName: "潜江市"
    }, {
        provName: "湖北省",
        cityName: "天门市"
    }, {
        provName: "湖北省",
        cityName: "神农架林区"
    }, {
        provName: "湖南省",
        cityName: "长沙市"
    }, {
        provName: "湖南省",
        cityName: "株洲市"
    }, {
        provName: "湖南省",
        cityName: "湘潭市"
    }, {
        provName: "湖南省",
        cityName: "衡阳市"
    }, {
        provName: "湖南省",
        cityName: "邵阳市"
    }, {
        provName: "湖南省",
        cityName: "岳阳市"
    }, {
        provName: "湖南省",
        cityName: "常德市"
    }, {
        provName: "湖南省",
        cityName: "张家界市"
    }, {
        provName: "湖南省",
        cityName: "益阳市"
    }, {
        provName: "湖南省",
        cityName: "郴州市"
    }, {
        provName: "湖南省",
        cityName: "永州市"
    }, {
        provName: "湖南省",
        cityName: "怀化市"
    }, {
        provName: "湖南省",
        cityName: "娄底市"
    }, {
        provName: "湖南省",
        cityName: "湘西土家族苗族自治州"
    }, {
        provName: "广东省",
        cityName: "广州市"
    }, {
        provName: "广东省",
        cityName: "韶关市"
    }, {
        provName: "广东省",
        cityName: "深圳市"
    }, {
        provName: "广东省",
        cityName: "珠海市"
    }, {
        provName: "广东省",
        cityName: "汕头市"
    }, {
        provName: "广东省",
        cityName: "佛山市"
    }, {
        provName: "广东省",
        cityName: "江门市"
    }, {
        provName: "广东省",
        cityName: "湛江市"
    }, {
        provName: "广东省",
        cityName: "茂名市"
    }, {
        provName: "广东省",
        cityName: "肇庆市"
    }, {
        provName: "广东省",
        cityName: "惠州市"
    }, {
        provName: "广东省",
        cityName: "梅州市"
    }, {
        provName: "广东省",
        cityName: "汕尾市"
    }, {
        provName: "广东省",
        cityName: "河源市"
    }, {
        provName: "广东省",
        cityName: "阳江市"
    }, {
        provName: "广东省",
        cityName: "清远市"
    }, {
        provName: "广东省",
        cityName: "东莞市"
    }, {
        provName: "广东省",
        cityName: "中山市"
    }, {
        provName: "广东省",
        cityName: "潮州市"
    }, {
        provName: "广东省",
        cityName: "揭阳市"
    }, {
        provName: "广东省",
        cityName: "云浮市"
    }, {
        provName: "广西壮族自治区",
        cityName: "南宁市"
    }, {
        provName: "广西壮族自治区",
        cityName: "柳州市"
    }, {
        provName: "广西壮族自治区",
        cityName: "桂林市"
    }, {
        provName: "广西壮族自治区",
        cityName: "梧州市"
    }, {
        provName: "广西壮族自治区",
        cityName: "北海市"
    }, {
        provName: "广西壮族自治区",
        cityName: "防城港市"
    }, {
        provName: "广西壮族自治区",
        cityName: "钦州市"
    }, {
        provName: "广西壮族自治区",
        cityName: "贵港市"
    }, {
        provName: "广西壮族自治区",
        cityName: "玉林市"
    }, {
        provName: "广西壮族自治区",
        cityName: "百色市"
    }, {
        provName: "广西壮族自治区",
        cityName: "贺州市"
    }, {
        provName: "广西壮族自治区",
        cityName: "河池市"
    }, {
        provName: "广西壮族自治区",
        cityName: "来宾市"
    }, {
        provName: "广西壮族自治区",
        cityName: "崇左市"
    }, {
        provName: "海南省",
        cityName: "海口市"
    }, {
        provName: "海南省",
        cityName: "三亚市"
    }, {
        provName: "海南省",
        cityName: "三沙市"
    }, {
        provName: "海南省",
        cityName: "省直辖县级行政区划"
    }, {
        provName: "海南省",
        cityName: "五指山市"
    }, {
        provName: "海南省",
        cityName: "琼海市"
    }, {
        provName: "海南省",
        cityName: "儋州市"
    }, {
        provName: "海南省",
        cityName: "文昌市"
    }, {
        provName: "海南省",
        cityName: "万宁市"
    }, {
        provName: "海南省",
        cityName: "东方市"
    }, {
        provName: "海南省",
        cityName: "定安县"
    }, {
        provName: "海南省",
        cityName: "屯昌县"
    }, {
        provName: "海南省",
        cityName: "澄迈县"
    }, {
        provName: "海南省",
        cityName: "临高县"
    }, {
        provName: "海南省",
        cityName: "白沙黎族自治县"
    }, {
        provName: "海南省",
        cityName: "昌江黎族自治县"
    }, {
        provName: "海南省",
        cityName: "乐东黎族自治县"
    }, {
        provName: "海南省",
        cityName: "陵水黎族自治县"
    }, {
        provName: "海南省",
        cityName: "保亭黎族苗族自治县"
    }, {
        provName: "海南省",
        cityName: "琼中黎族苗族自治县"
    }, {
        provName: "重庆市",
        cityName: "重庆市"
    }, {
        provName: "四川省",
        cityName: "成都市"
    }, {
        provName: "四川省",
        cityName: "自贡市"
    }, {
        provName: "四川省",
        cityName: "攀枝花市"
    }, {
        provName: "四川省",
        cityName: "泸州市"
    }, {
        provName: "四川省",
        cityName: "德阳市"
    }, {
        provName: "四川省",
        cityName: "绵阳市"
    }, {
        provName: "四川省",
        cityName: "广元市"
    }, {
        provName: "四川省",
        cityName: "遂宁市"
    }, {
        provName: "四川省",
        cityName: "内江市"
    }, {
        provName: "四川省",
        cityName: "乐山市"
    }, {
        provName: "四川省",
        cityName: "南充市"
    }, {
        provName: "四川省",
        cityName: "眉山市"
    }, {
        provName: "四川省",
        cityName: "宜宾市"
    }, {
        provName: "四川省",
        cityName: "广安市"
    }, {
        provName: "四川省",
        cityName: "达州市"
    }, {
        provName: "四川省",
        cityName: "雅安市"
    }, {
        provName: "四川省",
        cityName: "巴中市"
    }, {
        provName: "四川省",
        cityName: "资阳市"
    }, {
        provName: "四川省",
        cityName: "阿坝藏族羌族自治州"
    }, {
        provName: "四川省",
        cityName: "甘孜藏族自治州"
    }, {
        provName: "四川省",
        cityName: "凉山彝族自治州"
    }, {
        provName: "贵州省",
        cityName: "贵阳市"
    }, {
        provName: "贵州省",
        cityName: "六盘水市"
    }, {
        provName: "贵州省",
        cityName: "遵义市"
    }, {
        provName: "贵州省",
        cityName: "安顺市"
    }, {
        provName: "贵州省",
        cityName: "毕节市"
    }, {
        provName: "贵州省",
        cityName: "铜仁市"
    }, {
        provName: "贵州省",
        cityName: "黔西南布依族苗族自治州"
    }, {
        provName: "贵州省",
        cityName: "黔东南苗族侗族自治州"
    }, {
        provName: "贵州省",
        cityName: "黔南布依族苗族自治州"
    }, {
        provName: "云南省",
        cityName: "昆明市"
    }, {
        provName: "云南省",
        cityName: "曲靖市"
    }, {
        provName: "云南省",
        cityName: "玉溪市"
    }, {
        provName: "云南省",
        cityName: "保山市"
    }, {
        provName: "云南省",
        cityName: "昭通市"
    }, {
        provName: "云南省",
        cityName: "丽江市"
    }, {
        provName: "云南省",
        cityName: "普洱市"
    }, {
        provName: "云南省",
        cityName: "临沧市"
    }, {
        provName: "云南省",
        cityName: "楚雄彝族自治州"
    }, {
        provName: "云南省",
        cityName: "红河哈尼族彝族自治州"
    }, {
        provName: "云南省",
        cityName: "文山壮族苗族自治州"
    }, {
        provName: "云南省",
        cityName: "西双版纳傣族自治州"
    }, {
        provName: "云南省",
        cityName: "大理白族自治州"
    }, {
        provName: "云南省",
        cityName: "德宏傣族景颇族自治州"
    }, {
        provName: "云南省",
        cityName: "怒江傈僳族自治州"
    }, {
        provName: "云南省",
        cityName: "迪庆藏族自治州"
    }, {
        provName: "西藏自治区",
        cityName: "拉萨市"
    }, {
        provName: "西藏自治区",
        cityName: "昌都地区"
    }, {
        provName: "西藏自治区",
        cityName: "山南地区"
    }, {
        provName: "西藏自治区",
        cityName: "日喀则地区"
    }, {
        provName: "西藏自治区",
        cityName: "那曲地区"
    }, {
        provName: "西藏自治区",
        cityName: "阿里地区"
    }, {
        provName: "西藏自治区",
        cityName: "林芝地区"
    }, {
        provName: "陕西省",
        cityName: "西安市"
    }, {
        provName: "陕西省",
        cityName: "铜川市"
    }, {
        provName: "陕西省",
        cityName: "宝鸡市"
    }, {
        provName: "陕西省",
        cityName: "咸阳市"
    }, {
        provName: "陕西省",
        cityName: "渭南市"
    }, {
        provName: "陕西省",
        cityName: "延安市"
    }, {
        provName: "陕西省",
        cityName: "汉中市"
    }, {
        provName: "陕西省",
        cityName: "榆林市"
    }, {
        provName: "陕西省",
        cityName: "安康市"
    }, {
        provName: "陕西省",
        cityName: "商洛市"
    }, {
        provName: "甘肃省",
        cityName: "兰州市"
    }, {
        provName: "甘肃省",
        cityName: "嘉峪关市"
    }, {
        provName: "甘肃省",
        cityName: "金昌市"
    }, {
        provName: "甘肃省",
        cityName: "白银市"
    }, {
        provName: "甘肃省",
        cityName: "天水市"
    }, {
        provName: "甘肃省",
        cityName: "武威市"
    }, {
        provName: "甘肃省",
        cityName: "张掖市"
    }, {
        provName: "甘肃省",
        cityName: "平凉市"
    }, {
        provName: "甘肃省",
        cityName: "酒泉市"
    }, {
        provName: "甘肃省",
        cityName: "庆阳市"
    }, {
        provName: "甘肃省",
        cityName: "定西市"
    }, {
        provName: "甘肃省",
        cityName: "陇南市"
    }, {
        provName: "甘肃省",
        cityName: "临夏回族自治州"
    }, {
        provName: "甘肃省",
        cityName: "甘南藏族自治州"
    }, {
        provName: "青海省",
        cityName: "西宁市"
    }, {
        provName: "青海省",
        cityName: "海东市"
    }, {
        provName: "青海省",
        cityName: "海北藏族自治州"
    }, {
        provName: "青海省",
        cityName: "黄南藏族自治州"
    }, {
        provName: "青海省",
        cityName: "海南藏族自治州"
    }, {
        provName: "青海省",
        cityName: "果洛藏族自治州"
    }, {
        provName: "青海省",
        cityName: "玉树藏族自治州"
    }, {
        provName: "青海省",
        cityName: "海西蒙古族藏族自治州"
    }, {
        provName: "宁夏回族自治区",
        cityName: "银川市"
    }, {
        provName: "宁夏回族自治区",
        cityName: "石嘴山市"
    }, {
        provName: "宁夏回族自治区",
        cityName: "吴忠市"
    }, {
        provName: "宁夏回族自治区",
        cityName: "固原市"
    }, {
        provName: "宁夏回族自治区",
        cityName: "中卫市"
    }, {
        provName: "新疆维吾尔自治区",
        cityName: "乌鲁木齐市"
    }, {
        provName: "新疆维吾尔自治区",
        cityName: "克拉玛依市"
    }, {
        provName: "新疆维吾尔自治区",
        cityName: "吐鲁番地区"
    }, {
        provName: "新疆维吾尔自治区",
        cityName: "哈密地区"
    }, {
        provName: "新疆维吾尔自治区",
        cityName: "昌吉回族自治州"
    }, {
        provName: "新疆维吾尔自治区",
        cityName: "博尔塔拉蒙古自治州"
    }, {
        provName: "新疆维吾尔自治区",
        cityName: "巴音郭楞蒙古自治州"
    }, {
        provName: "新疆维吾尔自治区",
        cityName: "阿克苏地区"
    }, {
        provName: "新疆维吾尔自治区",
        cityName: "克孜勒苏柯尔克孜自治州"
    }, {
        provName: "新疆维吾尔自治区",
        cityName: "喀什地区"
    }, {
        provName: "新疆维吾尔自治区",
        cityName: "和田地区"
    }, {
        provName: "新疆维吾尔自治区",
        cityName: "伊犁哈萨克自治州"
    }, {
        provName: "新疆维吾尔自治区",
        cityName: "塔城地区"
    }, {
        provName: "新疆维吾尔自治区",
        cityName: "阿勒泰地区"
    }, {
        provName: "新疆维吾尔自治区",
        cityName: "自治区直辖县级行政区划"
    }, {
        provName: "新疆维吾尔自治区",
        cityName: "石河子市"
    }, {
        provName: "新疆维吾尔自治区",
        cityName: "阿拉尔市"
    }, {
        provName: "新疆维吾尔自治区",
        cityName: "图木舒克市"
    }, {
        provName: "新疆维吾尔自治区",
        cityName: "五家渠市"
    }, {
        provName: "台湾省",
        cityName: "台北市"
    }, {
        provName: "台湾省",
        cityName: "高雄市"
    }, {
        provName: "台湾省",
        cityName: "基隆市"
    }, {
        provName: "台湾省",
        cityName: "台中市"
    }, {
        provName: "台湾省",
        cityName: "台南市"
    }, {
        provName: "台湾省",
        cityName: "新竹市"
    }, {
        provName: "台湾省",
        cityName: "嘉义市"
    }, {
        provName: "台湾省",
        cityName: "省直辖"
    }, {
        provName: "香港特别行政区",
        cityName: "香港岛"
    }, {
        provName: "香港特别行政区",
        cityName: "九龙"
    }, {
        provName: "香港特别行政区",
        cityName: "新界"
    }, {
        provName: "澳门特别行政区",
        cityName: "澳门半岛"
    }, {
        provName: "澳门特别行政区",
        cityName: "澳门离岛"
    }, {
        provName: "澳门特别行政区",
        cityName: "无堂区划分区域"
    }]

export const provinceToCoordinateMap = [
    { provName: "新疆维吾尔自治区", cp: [87.617733,43.792818] },
    { provName: "西藏自治区", cp: [91.132212,29.660361] },
    { provName: "内蒙古自治区", cp: [111.670801,40.818311] },
    { provName: "青海省", cp: [101.778916,36.623178] },
    { provName: "四川省", cp: [104.065735,30.659462] },
    { provName: "黑龙江省", cp: [126.642464,45.756967] },
    { provName: "甘肃省", cp: [103.823557,36.058039] },
    { provName: "云南省", cp: [102.712251,25.040609] },
    { provName: "广西壮族自治区", cp: [108.320004,22.82402] },
    { provName: "湖南省", cp: [112.982279,28.19409] },
    { provName: "陕西省", cp: [108.948024,34.263161] },
    { provName: "广东省", cp: [113.280637,23.125178] },
    { provName: "吉林省", cp: [125.3245,43.886841] },
    { provName: "河北省", cp: [114.502461,38.045474] },
    { provName: "湖北省", cp: [112.2363, 31.1572] },
    { provName: "贵州省", cp: [106.6113, 26.9385] },
    { provName: "山东省", cp: [118.7402, 36.4307] },
    { provName: "江西省", cp: [116.0156, 27.29] },
    { provName: "河南省", cp: [113.4668, 33.8818] },
    { provName: "辽宁省", cp: [122.3438, 41.0889] },
    { provName: "山西省", cp: [112.4121, 37.6611] },
    { provName: "安徽省", cp: [117.2461, 32.0361] },
    { provName: "福建省", cp: [118.3008, 25.9277] },
    { provName: "浙江省", cp: [120.498, 29.0918] },
    { provName: "江苏省", cp: [118.767413,32.041544] },
    { provName: "重庆市", cp: [107.7539, 30.1904] },
    { provName: "宁夏回族自治区", cp: [105.9961, 37.3096] },
    { provName: "海南省", cp: [109.9512, 19.2041] },
    { provName: "台湾省", cp: [121.0254, 23.5986] },
    { provName: "北京市", cp: [116.4551, 40.2539] },
    { provName: "天津市", cp: [117.4219, 39.4189] },
    { provName: "上海市", cp: [121.4648, 31.2891] },
    { provName: "香港特别行政区", cp: [114.2578, 22.3242] },
    { provName: "澳门特别行政区", cp: [113.5547, 22.1484] }
];

export const assets: { [key: string]: string } = {
    'ic_menu_project': new URL(`@/assets/img/ic_menu_project.svg`, import.meta.url).href,
    'ic_menu_user': new URL(`@/assets/img/ic_menu_user.svg`, import.meta.url).href,
    'ic_menu_permission': new URL(`@/assets/img/ic_menu_permission.svg`, import.meta.url).href,
    'ic_menu_assets': new URL(`@/assets/img/ic_menu_assets.svg`, import.meta.url).href,
    'ic_menu_personnel': new URL(`@/assets/img/ic_menu_personnel.svg`, import.meta.url).href,
    'ic_menu_product': new URL(`@/assets/img/ic_menu_product.svg`, import.meta.url).href,
    'ic_menu_transport': new URL(`@/assets/img/ic_menu_transport.svg`, import.meta.url).href,
    'ic_menu_business': new URL(`@/assets/img/ic_menu_business.svg`, import.meta.url).href,
    'ic_menu_wiki': new URL(`@/assets/img/ic_menu_wiki.svg`, import.meta.url).href,
    'ic_menu_setting': new URL(`@/assets/img/ic_menu_setting.svg`, import.meta.url).href,
    'ic_submit': new URL('@/assets/img/ic_submit.svg', import.meta.url).href,
    'ic_cancel': new URL('@/assets/img/ic_cancel.svg', import.meta.url).href,
    'ic_business_opport': new URL('@/assets/img/ic_business_opport.svg', import.meta.url).href,
    'ic_business_tender': new URL('@/assets/img/ic_business_tender.svg', import.meta.url).href,
    'ic_business_contract': new URL('@/assets/img/ic_business_contract.svg', import.meta.url).href,
    'ic_approve': new URL('@/assets/img/ic_approve.svg', import.meta.url).href,
    'ic_infinitely': new URL('@/assets/img/ic_infinitely.svg', import.meta.url).href,
    'ic_unarchive': new URL('@/assets/img/ic_unarchive.svg', import.meta.url).href,
    'ic_archived': new URL('@/assets/img/ic_archived.svg', import.meta.url).href,
    'ic_import': new URL('@/assets/img/ic_import.svg', import.meta.url).href,
}