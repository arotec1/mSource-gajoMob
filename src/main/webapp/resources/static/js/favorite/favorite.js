$(function(){
    selectList();
});
/** 즐겨찾기 목록 조회 함수 **/
function selectList(){
    spiner();
    $.ajax({
        url: window.httplot + 'jnapi/api/?api=faclist&id=' + $("#user").val(),
        success: function (res) {
            let list = res;

            let tdList = '';
            tdList += '<thead>';
            tdList += '<tr>';
            tdList += '<th class="text-center">번호</th>';
            tdList += '<th class="text-center">TAG_ID</th>';
            tdList += '<th class="text-center">TAG설명</th>';
            tdList += '<th class="text-center setItemMove">삭제여부</th>';
            tdList += '</tr>';
            tdList += '</thead>';
            tdList += '<tbody>';
            for(let i=0;i<list.length;i++){
                tdList += '<tr style="border-bottom: 1px solid #eee; border-top: none;">';
                tdList += '<td onclick="javascript:location.href = \'trendPage1?TAGSN=' + list[i].tagsn + '&DATA_PRCS=' + list[i].DATA_PRCS + '&NAME=' + list[i].TAG_ALIAS + '\';" class="text-center">'+ (i + 1) +'</td>';
                tdList += '<td onclick="javascript:location.href = \'trendPage1?TAGSN=' + list[i].tagsn + '&DATA_PRCS=' + list[i].DATA_PRCS + '&NAME=' + list[i].TAG_ALIAS + '\';" class="text-center">'+list[i].TAG_ALIAS+'</td>';
                tdList += '<td onclick="javascript:location.href = \'trendPage1?TAGSN=' + list[i].tagsn + '&DATA_PRCS=' + list[i].DATA_PRCS + '&NAME=' + list[i].TAG_ALIAS + '\';" class="text-center">'+list[i].TAG_DESC+'</td>';
                tdList += '<td class="text-center setItemMove"><i id="toggleButton" style="cursor: pointer;" class="material-icons-two-tone text-warning" data="2" onclick="toggleText(\'' + list[i].tagsn + '\')">star</i></td>';
                tdList += '</tr>';
            }
            tdList += '</tbody>';
            $('#table1').append(tdList);
            //$(".setItemMove").hide();
        },
        error:function(request,status,error){
            alert("code:"+request.status+"\n"+"message:"+request.responseText+"\n"+"error:"+error);
        },
        complete : function() {
            close();
        }
    });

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

/** 화면에서 테이블 ROW삭제 하는 함수 **/
function remove_tr(rownum, tagsn) {
    $('#saveBtn').on('click',function (){

        $.ajax({
            url: window.httplot + 'jnapi/api/?api=dlfav&id=' + $("#user").val() + '&tagsn=' + tagsn,
            async: false,
            success: function (res) {
                if (res[0].chk == 't') {
                    rownum.closest('tr').remove();//삭제
                    $('#confirmModal').modal('hide');
                } else {
                    alert('작업을 실패했습니다. 관리자에게 문의해주세요.');
                }
            },
            error: function (a) {
                alert('작업을 실패했습니다. 관리자에게 문의해주세요.');
            }
        });
    });
    $('#cancelBtn').on('click',function (){
        $('#confirmModal').modal('hide');
        //location.reload();
    });
  /*
    $.ajax({
        url: 'getTag', //삭제 url로 변경
        data: rownum,
        success: function (res) {
            //삭제동작
        },
        error:function(request,status,error){
            alert("code:"+request.status+"\n"+"message:"+request.responseText+"\n"+"error:"+error);
        },
        complete : function() {
            close();
        }
    });*/
}

function goTrend(rownum){
    let tr = $(rownum);
    let td = tr.children();
    let no = td.eq(0).text();

    /*
    $('#table1 tr').on('click',' td:not(:last-child)',function(){
        location.href = 'trendPage1?TAGSN=' + row.TAGSN + '&DATA_PRCS=' + row.DATA_PRCS + '&NAME=' + row.TAG_ALIAS;
        location.href = 'trendPage1?SN='+no;
    })*/

    /*
      $.ajax({
          url: 'getTag', //url 변경
          data: no,
          success: function (res) {
              //트랜드 받아서 동작
          },
          error:function(request,status,error){
              alert("code:"+request.status+"\n"+"message:"+request.responseText+"\n"+"error:"+error);
          },
          complete : function() {
              close();
          }
      });*/
}

function delToggle(){
    let setItemMove = $(".setItemMove");
    setItemMove.toggle();
}

