$(function(){
   initGrid(1);
   chartData();
});

// 천단위 구분기호 넣기
function toCommas(value) {
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

Highcharts.setOptions({
    lang: {
        thousandsSep: ','
    },
});

// 그리드 초기화 함수
function initGrid(typ){
    $.ajax({
        url: (typ == 1 ? window.httplot + 'jnapi/api/?api=MinTrend&tag=' + getUrlParameter('TAGSN') + '&' + mingenerateText() :
              typ == 2 ? window.httplot + 'jnapi/api/?api=multiHrTrend&tag=' + getUrlParameter('TAGSN') + '&' + hourgenerateText() :
                         window.httplot + 'jnapi/api/?api=multiDdTrend&tag=' + getUrlParameter('TAGSN') + '&' + daygenerateText()),
        /* data: {
             TEXT: $("#text_box").val(),
             TAG_UNIT: $("#TAG_UNIT").val(),
             GT_CODE: $("#GT_CODE").val(),
             BR_CODE: $("#BR_CODE").val(),
             KN_CODE: $("#KN_CODE").val()
         },*/
        success: function (list) {
            //let list = res;
            var cdata = [[], []];
            for(let i=0;i<list.length;i++){

                if (typ != 1) {
                    if(getUrlParameter('DATA_PRCS') == 'M'){
                        list[i].VAL = truncateNumber(list[i].AVG_VAL);
                    }else{
                        list[i].VAL = list[i].DIF_VAL;
                    }
                    if (typ == 2)
                        list[i].LOG_TIME = formatDayHour(list[i].LOG_TIME);
                    else
                        list[i].LOG_TIME = formatDate(list[i].LOG_TIME);
                } else {
                    list[i].LOG_TIME = extractTime(list[i].LOG_TIME);
                    list[i].VAL = truncateNumber(list[i].VAL);
                }
                cdata[0].push(list[i].LOG_TIME);
                cdata[1].push(list[i].VAL);
                list[i].VAL = addCommasToNumberString(list[i].VAL + '');
                if(true){//list[i].status == 'ok'){
                    list[i].status = '<span class="badge rounded-pill bg-light-success p-2">정상</span>';
                }else{
                    list[i].status = '<span class="badge rounded-pill bg-light-danger p-2">이상</span>';
                }
            }

            initChart(cdata);

            $.jgrid.gridUnload("grid1");
            $("#grid1").jqGrid({
                datatype: "local",
                data : list.reverse(),
                styleUI : 'Bootstrap',
                async: false,
                colNames :['시간','값','기기상태'],
                colModel: [
                    {name: 'LOG_TIME', index: 'TAGSN', width:1, align: "center", editable: false},
                    {name: 'VAL', index: 'GB_CODE', width:1, align: "center", editable: false},
                    {name: 'status', index: 'KN_CODE', width:1, align: "center", editable: false},
                ],
                loadonce: true,
                //rowList:[10,20,30],
                //altRows: true, //격자
                //multiselect: true, // 체크박스
                gridview : true,
                rowNum: 180, // 보여줄 행의 개수 설정
                height: 450, // 그리드 높이 설정
                sortname: "TAGSN", // 처음 그리드를 불러올 때 정렬에 사용할 기준 컬럼
                sortorder: "asc", // 정렬방식(오름차순, 내림차순)
                viewrecords: false,
                autowidth: true,    // jQgrid width 자동100% 채움 , width와 동시 사용 불가
                shrinkToFit: true,  // width를 자동설정 해주는 기능
                loadtext : '로딩중..',
                emptyrecode: "작성된 글이 없습니다.", // 뿌려줄 데이터가 없을 경우 보여줄 문자열 지정
                rownumbers: false, // 각 row의 맨 앞줄에 각 행의 번호가 자동으로 부여 되도록 설정
                cellEdit: false,
                //pager: "#pager"
            });
        },
        error: function () {
        }
    });
}

function chartData() {
 /*   spiner();
    $.ajax({
        url: 'getTag',
        success : function (r) {
            //let list =  eval(r);
            let list = [20,25,35,40,70,72,80,85,75];
            initChart(list);
        },
        error:function(request,status,error){
            alert("code:"+request.status+"\n"+"message:"+request.responseText+"\n"+"error:"+error);
        },
        complete : function() {
            close();
        }
    });*/
}

function initChart(data){
    let yData = data;
  /*  let data1=[];
    $.each(yData, function (key, value) {
        data1.push(value.inflw)
    });*/

    if (window.ct)
        ct.destroy();
    window.ct = Highcharts.chart('chart1', {
        colors: ['#058DC7', '#50B432', '#ED561B', '#DDDF00', '#24CBE5', '#64E572', '#FF9655',
            '#FFF263', '#6AF9C4'],
        exporting: {
            enabled: false
        },
        chart: {
            zoomType: 'x'
        },
        credits: {enabled: false},//highchart 워터마크 숨김처리
        title: {
            text: getUrlParameter('NAME'), style: { fontWeight:'bold'}, align : 'left',
        },
        subtitle: { text: getUrlParameter('DATA_PRCS') == 'M' ? '평균' : '적산', align : 'left'},
        yAxis: {
            title: { text:'' }
        },
        xAxis: [{
            categories: yData[0],
            gridLineWidth: 1,
            gridLineDashStyle: 'Dash',
            crosshair:{
                width:'1',
                color:'green'
            },/*
            labels: {
                step: 15 // 간격 설정
            }*/
            minTickInterval: 10
        }],
        legend: {
            align: 'right',
            verticalAlign: 'top'
        },
        tooltip: {
            shared: true
        },
        series: [{
            name: getUrlParameter('NAME'),
            data: yData[1],
        }],
        /*
        responsive: {
            rules: [{
                condition: {
                    maxWidth: 500
                },
                chartOptions: {
                    legend: {
                        layout: 'horizontal',
                        align: 'center',
                        verticalAlign: 'bottom'
                    }
                }
            }]
        }*/

    });
}


function formatTime(date) {
    // 날짜를 'YYYYMMDDHHmm' 형식의 문자열로 변환하는 함수
    var year = date.getFullYear();
    var month = String(date.getMonth() + 1).padStart(2, '0');
    var day = String(date.getDate()).padStart(2, '0');
    var hours = String(date.getHours()).padStart(2, '0');
    var minutes = String(date.getMinutes()).padStart(2, '0');
    return year + month + day + hours + minutes;
}

function mingenerateText() {
    // 현재 시간
    var now = new Date();

    // 세 시간 전의 시간 계산
    var threeHoursAgo = new Date(now.getTime() - 3 * 60 * 60 * 1000);

    // 현재 시간과 세 시간 전의 시간을 'YYYYMMDDHHmm' 형식의 문자열로 변환
    var edate_time = formatTime(now);
    var sdate_time = formatTime(threeHoursAgo);

    // 텍스트 생성
    var text = 'sdate_time=' + sdate_time + '&edate_time=' + edate_time;
    return text;
}

function formatTime2(date) {
    // 날짜를 'YYYYMMDDHHmm' 형식의 문자열로 변환하는 함수
    var year = date.getFullYear();
    var month = String(date.getMonth() + 1).padStart(2, '0');
    var day = String(date.getDate()).padStart(2, '0');
    var hours = String(date.getHours()).padStart(2, '0');
    var minutes = String(date.getMinutes()).padStart(2, '0');
    return year + month + day + hours;
}

function hourgenerateText() {
    // 현재 시간
    var now = new Date();

    // 세 시간 전의 시간 계산
    var threeHoursAgo = new Date(now.getTime() - 72 * 60 * 60 * 1000);

    // 현재 시간과 세 시간 전의 시간을 'YYYYMMDDHHmm' 형식의 문자열로 변환
    var edate_time = formatTime2(now);
    var sdate_time = formatTime2(threeHoursAgo);

    // 텍스트 생성
    var text = 'sdate_time=' + sdate_time + '&edate_time=' + edate_time;
    return text;
}

function formatTime3(date) {
    // 날짜를 'YYYYMMDDHHmm' 형식의 문자열로 변환하는 함수
    var year = date.getFullYear();
    var month = String(date.getMonth() + 1).padStart(2, '0');
    var day = String(date.getDate()).padStart(2, '0');
    var hours = String(date.getHours()).padStart(2, '0');
    var minutes = String(date.getMinutes()).padStart(2, '0');
    return year + month + day;
}

function daygenerateText() {
    // 현재 시간
    var now = new Date();

    // 세 시간 전의 시간 계산
    var threeHoursAgo = new Date(now.getTime() - 720 * 60 * 60 * 1000);

    // 현재 시간과 세 시간 전의 시간을 'YYYYMMDDHHmm' 형식의 문자열로 변환
    var edate_time = formatTime3(now);
    var sdate_time = formatTime3(threeHoursAgo);

    // 텍스트 생성
    var text = 'sdate_time=' + sdate_time + '&edate_time=' + edate_time;
    return text;
}

function addCommasToNumberString(str) {
    // 입력값이 숫자 형식의 문자열인지 확인
    if (typeof str === 'string' && !isNaN(parseFloat(str)) && isFinite(str)) {
        // 숫자 형식의 문자열이면 콤마 추가
        var parts = str.split('.');
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        return parts.join('.');
    } else {
        // 숫자 형식의 문자열이 아니거나 이상한 입력값이면 -
        return '-';
    }
}

function extractTime(dateTimeString) {
    // 문자열에서 마지막 네 자리(시와 분) 추출
    var timeString = dateTimeString.slice(-4);
    // 시와 분 추출
    var hour = timeString.slice(0, 2);
    var minute = timeString.slice(2);
    // 00시 00분 형식으로 반환
    return hour + '시 ' + minute + '분';
}

function formatDayHour(dateTimeString) {
    // 문자열에서 마지막 네 자리(일과 시) 추출
    var dayHourString = dateTimeString.slice(-4);
    // 일과 시 추출
    var day = dayHourString.slice(0, 2);
    var hour = dayHourString.slice(2);
    // 00일 00시 형식으로 반환
    return day + '일 ' + hour + '시';
}

function formatDate(dateTimeString) {
    // 년, 월, 일 추출
    var year = dateTimeString.slice(0, 4);
    var month = dateTimeString.slice(4, 6);
    var day = dateTimeString.slice(6, 8);
    // 00월 00일 형식으로 반환
    return month + '월 ' + day + '일';
}


function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    var results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

function toggleText(TAGSN, TYP) {
    var button = document.getElementById("toggleButton");
    if (TYP == 1) {
        button.textContent = "제거";
    } else {
        button.textContent = "추가";
    }
}

function truncateNumber(num) {
    // 입력값이 숫자가 아니거나 널일 경우 0을 반환
    if (isNaN(num) || num === null || num === undefined) {
        return 0;
    }

    // 주어진 숫자가 0.1보다 작은지 확인
    if (num < 0.1) {
        // 소수점 셋째 자리까지 남기고 버림
        return Math.floor(num * 1000) / 1000;
    } else {
        // 소수점 둘째 자리까지 남기고 버림
        return Math.floor(num * 100) / 100;
    }
}