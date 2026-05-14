$(function(){
    initGrid();
});
//버튼 슬라이드
var on = $('.slidee').find('.activetop').index();
console.log(on);
var options = {
    horizontal: 1,
    itemNav: 'centered', //basic , centered,
    speed: 300,
    smart: 1,
    activateOn: 'click',
    mouseDragging: 1,
    touchDragging: 1,
    activateMiddle: 1,
    releaseSwing: 1,
    activeClass: 'activetop',
    startAt: on
    // itemSelector:1
}

// 그리드 초기화 함수
function initGrid() {
    $.ajax({
        url: 'getTag',
        success: function (res) {
            let list = res;
            $("#grid1").jqGrid({
                datatype: "local",
                data : list,
                styleUI : 'Bootstrap',
                async: false,
                colNames :['태그번호','태그설명','값','측정상태','추가'],
                colModel: [
                    {name: 'TAGSN', index: 'TAGSN',  align: "center", editable: false},
                    {name: 'TAG_DESC', index: 'TAG_DESC',  align: "left", editable: false},
                    {name: 'GB_CODE', index: 'GB_CODE', align: "center", editable: false},
                    {name: 'KN_CODE', index: 'KN_CODE',  align: "center", editable: false},
                    {name: 'add', index: 'add',  align: "center", editable: false,formatter:formatOpt1},
                ],
                loadonce: true,
                //rowList:[10,20,30],
                //altRows: true, //격자
                //multiselect: true, // 체크박스
                gridview : true,
                //rowNum: 10, // 보여줄 행의 개수 설정
                height: 500, // 그리드 높이 설정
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
            function formatOpt1(){
                var str = "";
                str += "<a href='favorite' class='btn btn-sm btn-light-primary'><i class='ti ti-plus'></i></a>";
                return str;
            }
        },
        error: function () {
        }
    });
}
let arr1 = ['디지털','아날로그'];
let arr2 = ['유입','1차침전지','생물반응조','2차침전지','총인처리','방류','슬러지처리'];
let arr3 = ['슬러지처리','1차침전지','생물반응조','2차침전지','총인처리','방류','ss'];
function fn1(arr){
    $('.slidee').empty();
    $.grep(arr, function(e) {
        $('.slidee').append('<li><button class="btn btn-light-facebook">'+ e +'</button></li>');
    });
}

fn1(arr1);
$('#TAG_SE').click(function (){
    fn1(arr1);
    var sly = new Sly('.frame', options).init();
    sly.reload();
});
$('#a1').click(function (){
    fn1(arr2);
    var sly = new Sly('.frame', options).init();
    sly.reload();
});
$('#GT_CODE').click(function (){
    fn1(arr3);
    var sly = new Sly('.frame', options).init();
    sly.reload();
});


$(window).on('resize.jqGrid', function () {
    $("#grid1").jqGrid( 'setGridWidth', $(".card").width() );
});
