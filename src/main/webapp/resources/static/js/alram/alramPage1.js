let alarmDate = 2;//최근 알람 몇일 할지
$(function(){
    $('#alarmInfo').text('최근 '+(alarmDate+1)+'일간의 TMS 알람을 조회합니다.');
    initGrid();
});

// 그리드 초기화 함수
function initGrid() {
    $.ajax({
        url: 'getAlarm',
        data : {alarmDate : alarmDate},
        success: function (res) {
            let list = res;
            res.forEach(item=>{
                item.log_time = item.log_time.slice(0,4)+'/'+item.log_time.slice(4,6)+'/'+item.log_time.slice(6,8)+' '+item.log_time.slice(8,10)+':'+item.log_time.slice(10,12);
                if (isNaN(item.val) || isFinite(item.val) == false || item.val == undefined || item.val == null) {
                    item.val = '<span class="badge rounded-pill bg-light-danger">기기오류</span>';
                } else {
                    if (item.val == '0') {
                        item.val = '<span class="badge rounded-pill bg-light-primary">기기정상</span>';
                    } else if (item.val == '1') {
                        item.val = '<span class="badge rounded-pill bg-light-danger">통신단절</span>';
                    } else if (item.val == '2') {
                        item.val = '<span class="badge rounded-pill bg-light-danger">상태이상</span>';
                    } else if (item.val == '3') {
                        item.val = '<span class="badge rounded-pill bg-light-danger">센서불량</span>';
                    } else if (item.val == '4') {
                        item.val = '<span class="badge rounded-pill bg-light-danger">센서점검</span>';
                    } else {
                        item.val = '<span class="badge rounded-pill bg-light-danger">센서세척</span>';
                    }
                }
            })
            console.log(list);
            $("#grid1").jqGrid({
                datatype: "local",
                data : list,
                styleUI : 'Bootstrap',
                async: false,
                colNames :['발생시간','태그설명','태그ID','값'],
                colModel: [
                    {name: 'log_time', index: 'time', align: "center", editable: false},
                    {name: 'tag_desc', index: 'TAG_DESC',  align: "center", editable: false},
                    {name: 'tagsn', index: 'GB_CODE', align: "center", editable: false, hidden: true},
                    {name: 'val', index: 'VAL', align: "center", editable: false},
                ],
                loadonce: true,
                //rowList:[10,20,30],
                //altRows: true, //격자
                //multiselect: true, // 체크박스
                gridview : true,
                rowNum: list.length, // 보여줄 행의 개수 설정
                height: 850, // 그리드 높이 설정
                sortname: "time", // 처음 그리드를 불러올 때 정렬에 사용할 기준 컬럼
                sortorder: "desc", // 정렬방식(오름차순, 내림차순)
                viewrecords: false,
                autowidth: true,    // jQgrid width 자동100% 채움 , width와 동시 사용 불가
                shrinkToFit: true,  // width를 자동설정 해주는 기능
                loadtext : '로딩중..',
                emptyrecode: "최근 TMS 알람이 없습니다.", // 뿌려줄 데이터가 없을 경우 보여줄 문자열 지정
                rownumbers: false, // 각 row의 맨 앞줄에 각 행의 번호가 자동으로 부여 되도록 설정
                cellEdit: false,
                //pager: "#pager"
            });
        },
        error: function () {
        }
    });
}

$(window).on('resize.jqGrid', function () {
    $("#grid1").jqGrid( 'setGridWidth', $(".card").width() );
});
