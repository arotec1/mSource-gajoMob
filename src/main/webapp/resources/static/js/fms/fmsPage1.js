$(function(){
    initGrid();
});

var swiper = new Swiper(".mySwiper", {
    slidesPerView : 1,
    spaceBetween : 5,
    loop:false
});

// 그리드 초기화 함수
function initGrid2() {
    $.ajax({
        url: window.httplot + 'jnapi/api/?api=bdlist&tpye=&value=',
        success: function (res) {
            let list = res;
            /*
            let list = [
                {GB_CODE:'생물반응조',FAT_NM:'수중형 Bio-Ractor D',MODEL:'AT-SSORK'},
                {GB_CODE:'생물반응조',FAT_NM:'수중형 Bio-Ractor D',MODEL:'AT-SSORK'},
                {GB_CODE:'생물반응조',FAT_NM:'수중형 Bio-Ractor D',MODEL:'AT-SSORK'},
                {GB_CODE:'생물반응조',FAT_NM:'수중형 Bio-Ractor D',MODEL:'AT-SSORK'},
                {GB_CODE:'생물반응조',FAT_NM:'수중형 Bio-Ractor D',MODEL:'AT-SSORK'},
                {GB_CODE:'생물반응조',FAT_NM:'수중형 Bio-Ractor D',MODEL:'AT-SSORK'},
                {GB_CODE:'생물반응조',FAT_NM:'수중형 Bio-Ractor D',MODEL:'AT-SSORK'},
                {GB_CODE:'생물반응조',FAT_NM:'수중형 Bio-Ractor D',MODEL:'AT-SSORK'},
                {GB_CODE:'생물반응조',FAT_NM:'수중형 Bio-Ractor D',MODEL:'AT-SSORK'},
                {GB_CODE:'생물반응조',FAT_NM:'수중형 Bio-Ractor D',MODEL:'AT-SSORK'},
            ];*/
            $("#grid1").jqGrid({
                datatype: "local",
                data : list,
                styleUI : 'Bootstrap',
                async: false,
                colNames :['공정','시설명칭','모델'],
                colModel: [
                    {name: 'GB_CODE', index: 'GB_CODE',  align: "center", editable: false},
                    {name: 'FAT_NM', index: 'FAT_NM', align: "left", editable: false},
                    {name: 'MODEL', index: 'MODEL', align: "center", editable: false},
                ],
                loadonce: true,
                //rowList:[10,20,30],
                //altRows: true, //격자
                //multiselect: true, // 체크박스
                gridview : true,
                //rowNum: 10, // 보여줄 행의 개수 설정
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
                onSelectRow: function (index, status) {
                    let row = $("#grid1").jqGrid('getRowData',index);
                    console.log(row.SN)
                    location.href = 'trendPage1?SN='+row.SN
                },
            });
        },
        error: function () {
        }
    });
}

// 그리드 초기화 함수
function initGrid() {
    mgrid('F_TYPE', 'FC001');
}

function mgrid(type, value) {
    $.ajax({
        url: window.httplot + 'jnapi/api/?api=fcllist&type=' + type + '&value=' + value,
        success: function (res) {
            let list = res;
            $.jgrid.gridUnload("grid1");
            $("#grid1").jqGrid({
                datatype: "local",
                data : list,
                styleUI : 'Bootstrap',
                async: false,
                colNames :['번호','공정','시설명칭','형식', ''],
                colModel: [
                    {name: 'MNG_NO', index: 'MNG_NO', width:1, align: "center", hidden:true},
                    {name: 'CODE_NM01', index: 'CODE_NM01', width:1, align: "center", editable: false},
                    {name: 'EQPMT_NM', index: 'EQPMT_NM', width:3, align: "center", editable: false},
                    {name: 'FRM', index: 'FRM', width:1, align: "center"/*, btn:unitFn()*/, editable: false},
                    {name: 'ITM_NO', index: 'ITM_NO', width:1, align: "center", hidden:true},
                ],
                //loadonce: true,
                //rowList:[10,20,30],
                //altRows: true, //격자
                //multiselect: true, // 체크박스
                //gridview : true,
                rowNum: 1000, // 보여줄 행의 개수 설정
                height: 950, // 그리드 높이 설정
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
                    location.href = 'fmsPage2?MNG_NO=' + row.MNG_NO + '&ITM_NO=' + row.ITM_NO;
                },
            });
        },
        error: function () {
        }
    });
}
let arr1 = [['전기설비', 'F_TYPE', 'FC001'], ['기계설비', 'F_TYPE', 'FC002'], ['계측기', 'F_TYPE', 'FC003']];
let arr2 = [['유입', 'GT_CODE', 'WA'],['1차침전지', 'GT_CODE', 'WB'],['생물반응조', 'GT_CODE', 'WC'],['2차침전지', 'GT_CODE', 'WD'],['총인처리', 'GT_CODE', 'WDG'],['방류', 'GT_CODE', 'WG'],['슬러지처리', 'GT_CODE', 'WE']];

function fn1(arr){
    $('.swiper-wrapper').empty();
    $.grep(arr, function(e) {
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
});


$(window).on('resize.jqGrid', function () {
    $("#grid1").jqGrid( 'setGridWidth', $(".card").width() );
});
