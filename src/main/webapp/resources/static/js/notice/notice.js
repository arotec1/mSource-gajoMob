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
        url: window.httplot + 'jnapi/api/?api=bdlist',
        success: function (res) {
            let list = res;
            let tdList = '';
            tdList += '<tr>';
            tdList += '<th width="20%">번호</th>';
            tdList += '<th width="50%">제목</th>';
            tdList += '<th width="30%">등록일시</th>';
            tdList += '</tr>';
            for (let i = 0; i < list.length; i++) {
                tdList += '<tr style="border-bottom: 1px solid #eee; border-top: none;" onclick="fn1(' + i + ');">';
                tdList += '<td>' + list[i].SN + '</td>';
                tdList += '<td>' + list[i].TTL + '</td>';
                tdList += '<td>' + formatbddate(list[i].REG_DTS) + '</td>';
                tdList += '</tr>';
                tdList += '<tr class="d-none tr'+i+'">';
                tdList += '<td class="font-bold">' + list[i].WRTR_ID +'</td>';
                //tdList += '<td colspan="2" class="text-end p-r-5">' + formatbddate(list[i].REG_DTS) +'</td>';
                tdList += '</tr>';
                tdList += '<tr class="d-none tr'+i+'">';
                tdList += '<td colspan="3">' + list[i].CN +'</td>';
                tdList += '</tr>';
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

function formatbddate(inputDate) {
    // 입력된 날짜 형식 문자열을 날짜 객체로 파싱
    var date = new Date(inputDate.substr(0, 4),    // 년도
        parseInt(inputDate.substr(4, 2)) - 1, // 월 (0부터 시작하므로 1을 빼줌)
        inputDate.substr(6, 2),   // 일
        inputDate.substr(8, 2),   // 시간
        inputDate.substr(10, 2)); // 분

    // 원하는 형식으로 날짜와 시간을 포맷
    var formattedDate = date.getFullYear() + '.' +
        ('0' + (date.getMonth() + 1)).slice(-2) + '.' +
        ('0' + date.getDate()).slice(-2) + ' ' +
        ('0' + date.getHours()).slice(-2) + ':' +
        ('0' + date.getMinutes()).slice(-2);

    return formattedDate;
}
