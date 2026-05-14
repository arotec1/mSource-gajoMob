const TIME_ZONE = 9 * 60 * 60 * 1000; // 9시간
const d = new Date();
const date = new Date(d.getTime() + TIME_ZONE).toISOString().split('T')[0];
const time = d.toTimeString().split(' ')[0];

$('#standardTime').text(date+' '+time); // 기준시간

var swiper = new Swiper(".mySwiper", {
    slidesPerView : 1,
    spaceBetween : 5,
    loop:false
});
function mgrid(type, value) {
    $.ajax({
        url: window.httplot + 'jnapi/api/?api=rldmob&type=' + type + '&value=' + value,
        success: function (res) {
            //let list = res;
            let list = res;
            for(let i=0;i<list.length;i++){
                list[i].VAL = addCommasToNumberString(list[i].VAL) + ' ' + (list[i].UNIT?list[i].UNIT: '');
                //list[i].VAL = list[i].VAL +" ㎥/hr";
                if(list[i].STATUS == 'ok'){
                    list[i].status = '<span class="badge rounded-pill bg-light-success p-2">정상</span>';
                }else{
                    list[i].status = '<span class="badge rounded-pill bg-light-danger p-2">이상</span>';
                }
            }

            for(let i=0;i<list.length;i++){
                //list[i].VAL = addCommasToNumberString(list[i].VAL) + ' ' + (list[i].UNIT?list[i].UNIT: '');
                //list[i].VAL = list[i].VAL +" ㎥/hr";
                if(list[i].FAC != 'ok'){
                    list[i].bt = '<i id="toggleButton" style="cursor: pointer;" class="material-icons-two-tone text-gray-400" data="1" onclick="toggleText(\'' + list[i].TAGSN + '\')">star_border</i>';
                }else{
                    list[i].bt = '<i id="toggleButton" style="cursor: pointer;" class="material-icons-two-tone text-warning" data="2" onclick="toggleText(\'' + list[i].TAGSN + '\')">star</i>';
                }
            }

            //if ($("#grid1").length > 0)
            $.jgrid.gridUnload("grid1");
            $("#grid1").jqGrid({
                datatype: "local",
                data : list,
                styleUI : 'Bootstrap',
                async: false,
                colNames :['번호','태그ID','태그설명','값','기기상태', '즐겨찾기',''],
                colModel: [
                    {name: 'TAGSN', index: 'TAGSN', width:1, align: "center", hidden:true},
                    {name: 'TAG_ALIAS', index: 'TAG_ALIAS', width:1, align: "center", editable: false},
                    {name: 'TAG_DESC', index: 'TAG_DESC', width:3, align: "center", editable: false},
                    {name: 'VAL', index: 'GB_CODE', width:1, align: "center"/*, btn:unitFn()*/, editable: false},
                    {name: 'status', index: 'status', width:1, align: "center", editable: false, hidden:true},
                    {name: 'bt', index: 'bt', width:1, align: "center", editable: false},
                    {name: 'DATA_PRCS', index: 'DATA_PRCS', width:1, align: "center", hidden: true, editable: false},
                ],
                //loadonce: true,
                //rowList:[10,20,30],
                //altRows: true, //격자
                //multiselect: true, // 체크박스
                //gridview : true,
                rowNum: 1000, // 보여줄 행의 개수 설정
                height: 850, // 그리드 높이 설정
                sortname: "TAGSN", // 처음 그리드를 불러올 때 정렬에 사용할 기준 컬럼
                sortorder: "asc", // 정렬방식(오름차순, 내림차순)
                viewrecords: true,
                autowidth: true,    // jQgrid width 자동100% 채움 , width와 동시 사용 불가
                shrinkToFit: true,  // width를 자동설정 해주는 기능
                loadtext : '로딩중..',
                emptyrecode: "작성된 글이 없습니다.", // 뿌려줄 데이터가 없을 경우 보여줄 문자열 지정
                rownumbers: false, // 각 row의 맨 앞줄에 각 행의 번호가 자동으로 부여 되도록 설정
                cellEdit: false,
                //pager: "#pager"
                onSelectRow: function (index, status, evt) {
                    let row = $("#grid1").jqGrid('getRowData',index);
                    if ('toggleButton' != $(evt.target)[0].id) {
                        if ($(evt.target)[0].firstChild.id != 'toggleButton')
                            location.href = 'trendPage1?TAGSN=' + row.TAGSN + '&DATA_PRCS=' + row.DATA_PRCS + '&NAME=' + row.TAG_ALIAS;
                    }
                },
            });
        },
        error: function () {
        }
    });
}
function unitFn(){
    return '<button>삭제</button>';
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

function toggleText(tagsn) {

    var r;

    $.ajax({
        url: ($(event.target).attr("data") == '1' ? window.httplot + 'jnapi/api/?api=upfav&id=' + $("#user").val() + '&tagsn=' + tagsn : window.httplot + 'jnapi/api/?api=dlfav&id=' + $("#user").val() + '&tagsn=' + tagsn),
        async: false,
        success: function (res) {
            r = res;
        },
        error: function (a) {
        }
    });

    if (r[0].chk == 't') {
        if ($(event.target).attr("data") == '1') {
            $(event.target).removeClass('text-warning');
            $(event.target).removeClass('text-gray-400');
            $(event.target).addClass('text-warning');
            $(event.target).text('star');
            $(event.target).attr('data', '2');
        } else {
            $(event.target).removeClass('text-warning');
            $(event.target).removeClass('text-gray-400');
            $(event.target).addClass('text-gray-400');
            $(event.target).text('star_border');
            $(event.target).attr('data', '1');
        }
        }
    else {
        alert('작업을 실패했습니다. 관리자에게 문의해주세요.');
    }
}


//mgrid
let arr1 = [['디지털', 'TAG_SE', 'D'], ['아날로그', 'TAG_SE', 'A']];
// let arr2 = [['유입', 'GT_CODE', 'WA'],['1차침전지', 'GT_CODE', 'WB'],['생물반응조', 'GT_CODE', 'WC'],['총인처리', 'GT_CODE', 'WDG'],['방류', 'GT_CODE', 'WG'],['슬러지처리', 'GT_CODE', 'WE']];
let arr2 = [['유입', 'GT_CODE', 'WA'],['1차침전지', 'GT_CODE', 'WB'],['생물반응조', 'GT_CODE', 'WC'],['2차침전지', 'GT_CODE', 'WD'],['총인처리', 'GT_CODE', 'WDG'],['방류', 'GT_CODE', 'WG'],['슬러지처리', 'GT_CODE', 'WE']];

function fn1(arr){
    $('.swiper-wrapper').empty();
    $.grep(arr, function(e,idx) {
        //$('.swiper-wrapper').append('<div class="swiper-slide m-r-5" role="group"><i class="material-icons-two-tone text-warning" onclick="javascript: mgrid(\''+ e[1] + '\', \'' + e[2] + '\')">'+ e[0] +'star</i></div>');
        $('.swiper-wrapper').append('<div class="swiper-slide m-r-5" role="group"><button class="btn btn-light-facebook" onclick="javascript: mgrid(\''+ e[1] + '\', \'' + e[2] + '\')">'+ e[0] +'</button></div>');
    });
    const btn = $('.swiper-wrapper .swiper-slide')
        .eq(0)
        .find('button')[0];

    btn.focus();
    btn.click();
}

fn1(arr1);

$('#TAG_SE').click(function (){
   fn1(arr1);
});
$('#GT_CODE').click(function (){
    fn1(arr2);
});/*
$('#BR_CODE').click(function (){
    fn1(arr3);
});*/


$(window).on('resize.jqGrid', function () {
    $("#grid1").jqGrid( 'setGridWidth', $(".card").width() );
});
