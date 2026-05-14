$(function(){
    selectList();
});

// 천단위 구분기호 넣기
function toCommas(value) {
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/** 목록 조회 함수 **/
function selectList() {
    spiner();
    $.ajax({
        url: 'getTag',
        success: function (res) {
            //let list = res;
            let list = [
                // {DEPT_NM:'시스템운영자',JBGD:'관리자',USER_NM:'신지후',TELNO1:'010-3310-8779',E_Mail:'shin.arotec@gmail.com'},
                /*{DEPT_NM:'운영관리팀',JBGD:'주무관',USER_NM:'홍길동',TELNO1:'062-123-1234',E_Mail:'hhh@horea.com'},
                {DEPT_NM:'운영관리팀',JBGD:'주무관',USER_NM:'홍길동',TELNO1:'062-123-1234',E_Mail:'hhh@horea.com'},
                {DEPT_NM:'운영관리팀',JBGD:'주무관',USER_NM:'홍길동',TELNO1:'062-123-1234',E_Mail:'hhh@horea.com'},
                {DEPT_NM:'운영관리팀',JBGD:'주무관',USER_NM:'홍길동',TELNO1:'062-123-1234',E_Mail:'hhh@horea.com'},
                {DEPT_NM:'운영관리팀',JBGD:'주무관',USER_NM:'홍길동',TELNO1:'062-123-1234',E_Mail:'hhh@horea.com'},
                {DEPT_NM:'운영관리팀',JBGD:'주무관',USER_NM:'홍길동',TELNO1:'062-123-1234',E_Mail:'hhh@horea.com'},
                {DEPT_NM:'운영관리팀',JBGD:'주무관',USER_NM:'홍길동',TELNO1:'062-123-1234',E_Mail:'hhh@horea.com'},*/
            ];
            let tdList = '';
            tdList += '<tr>';
            tdList += '<th>부서</th>';
            tdList += '<th>직급</th>';
            tdList += '<th>이름</th>';
            tdList += '<th>전화</th>';
            tdList += '</tr>';
            for (let i = 0; i < list.length; i++) {
                tdList += '<tr style="border-bottom: 1px solid #eee; border-top: none;" onclick="fn1(' + i + ');">';
                tdList += '<td>' + list[i].DEPT_NM + '</td>';
                tdList += '<td>' + list[i].JBGD + '</td>';
                tdList += '<td>' + list[i].USER_NM + '</td>';
                tdList += '<td onclick="javascript:Android.call(\'' + list[i].TELNO1 + '\');"><i class="ti ti-phone text-success f-18" ></i></td>';
                tdList += '</tr>';
                /*tdList += '<tr class="d-none tr'+i+'">';
                tdList += '<td colspan="2">' + list[i].USER_NM +'</td>';
                tdList += '<td rowspan="4" colspan="2"><i class="ti ti-phone-call text-success f-40" onclick="javascript:Android.call(\'' + list[i].TELNO1 + '\');"></i></td>';
                tdList += '</tr>';
                tdList += '<tr class="d-none tr'+i+'">';
                tdList += '<td colspan="2">' + list[i].JBGD +'</td>';
                tdList += '<td></td>';
                tdList += '</tr>';
                tdList += '<tr class="d-none tr'+i+'">';
                tdList += '<td colspan="2">' + list[i].TELNO1 + '</td>';
                tdList += '<td></td>';
                tdList += '</tr>';
                tdList += '<tr class="d-none tr'+i+'">';
                tdList += '<td colspan="2">' + list[i].E_Mail + '</td>';
                tdList += '<td></td>';
                tdList += '</tr>';*/
            }
            $('#table1').append(tdList);
        },
        error: function (request, status, error) {
            alert("code:" + request.status + "\n" + "message:" + request.responseText + "\n" + "error:" + error);
        },
        complete: function () {
            close();
        }
    });
}

function fn1(num){
    let trNum = $('.tr'+num);
    if(trNum.hasClass('d-none')){
        trNum.removeClass('d-none');
    }else{
        trNum.addClass('d-none');
    }
}
