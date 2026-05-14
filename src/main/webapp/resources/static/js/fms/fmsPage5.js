let list =[];
$(function(){
    selectList();
});

/** 목록 조회 함수 **/
function selectList() {
    spiner();
    $.ajax({
        url: window.httplot + 'gajoWeb/fmsChckList?MNG_NO=' + getUrlParameter('MNG_NO'),
        success: function (res) {
            //let list = res;
            $('#table1').empty();
            list = res;

            let tdList = '';
            tdList += '<tr>';
            tdList += '<th>점검일시</th>';
            tdList += '<th>결과</th>';
            tdList += '<th>점검 담당자</th>';
            tdList += '<th>특이사항</th>';
            tdList += '</tr>';
            for (let i = 0; i < list.length; i++) {
                list[i].CHCK_DTS = list[i].CHCK_DTS.substring(0, 4) + '-' + list[i].CHCK_DTS.substring(4, 6) + '-' + list[i].CHCK_DTS.substring(6, 8) + ' ' +  list[i].CHCK_DTS.substring(8, 10) + ':' + list[i].CHCK_DTS.substring(10, 12);
                if(list[i].CHCK_RSLT=='정상'){
                    list[i].CHCK_RSLT = '<span class="badge rounded-pill bg-success f-14 wid-50 p-1">정상</span>';
                } else if(list[i].CHCK_RSLT=='주의'){
                    list[i].CHCK_RSLT = '<span class="badge rounded-pill bg-warning f-14 wid-50 p-1">주의</span>';
                } else if(list[i].CHCK_RSLT=='경고'){
                    list[i].CHCK_RSLT = '<span class="badge rounded-pill bg-danger f-14 wid-50 p-1">경고</span>';
                }
                tdList += ` <tr class="mntnc-row" data-idx="${i}" data-bs-toggle="modal" data-bs-target="#writeModal"> <td>${list[i].CHCK_DTS}</td> <td>${list[i].CHCK_RSLT}</td> <td>${list[i].CHCK_PIC}</td> <td>${list[i].RM}</td></tr> `;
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

function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    var regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    var results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

function mov(typ) {
    if (typ == 2)
        location.href = 'fmsPage2?MNG_NO=' + getUrlParameter('MNG_NO') + '&ITM_NO=' + getUrlParameter('ITM_NO');
    if (typ == 3)
        location.href = 'fmsPage3?MNG_NO=' + getUrlParameter('MNG_NO') + '&ITM_NO=' + getUrlParameter('ITM_NO');
    if (typ == 4)
        location.href = 'fmsPage4?MNG_NO=' + getUrlParameter('MNG_NO') + '&ITM_NO=' + getUrlParameter('ITM_NO');
    if (typ == 5)
        location.href = 'fmsPage5?MNG_NO=' + getUrlParameter('MNG_NO') + '&ITM_NO=' + getUrlParameter('ITM_NO');
}

function unInvalid(){
    $('#validationMsg').text('');
    $('.border-danger').removeClass('border-danger').css('box-shadow', '');
}
function validation(){
    unInvalid();
    let CHCK_DTS = $('#CHCK_DTS').val();
    let CHCK_DTS2 = $('#CHCK_DTS2').val();
    let CHCK_PIC = $('#CHCK_PIC').val();
    let CHCK_RSLT = $("input[name='flexRadioDefault']:checked").closest('.form-check').find('.form-check-label').text();
    let RM = $('#RM').val();
    if(CHCK_DTS.length > 10 || CHCK_DTS.length == 0){
        document.getElementById('CHCK_DTS').focus();
        $('#CHCK_DTS').addClass('border-danger').css('box-shadow', '0 0 0 0.2rem rgba(220,53,69,.25)');
        $('#validationMsg').text("점검일시의 날짜는 YYYY-MM-DD 형태로 입력 해주세요.");
        return false;
    } else if(CHCK_DTS2.length > 5 || CHCK_DTS2.length == 0) {
        document.getElementById('CHCK_DTS2').focus();
        $('#CHCK_DTS2').addClass('border-danger').css('box-shadow', '0 0 0 0.2rem rgba(220,53,69,.25)');
        $('#validationMsg').text("점검일시의 시간은 HH:MM 형태로 입력 해주세요.");
        return false;
    } else if(CHCK_PIC.length<1 || CHCK_PIC.length>20) {
        document.getElementById('CHCK_PIC').focus();
        $('#CHCK_PIC').addClass('border-danger').css('box-shadow', '0 0 0 0.2rem rgba(220,53,69,.25)');
        $('#validationMsg').text("점검 담당자는 1~20자 사이로 입력 해주세요.");
        return false;
    } else if(CHCK_RSLT.length != 2) {
        document.getElementById('CHCK_RSLT').focus();
        $('#CHCK_RSLT').addClass('border-danger').css('box-shadow', '0 0 0 0.2rem rgba(220,53,69,.25)');
        $('#validationMsg').text("점검 결과는 하나를 선택해 주세요.");
        return false;
    } else if(RM.length > 20) {
        document.getElementById('RM').focus();
        $('#RM').addClass('border-danger').css('box-shadow', '0 0 0 0.2rem rgba(220,53,69,.25)');
        $('#validationMsg').text("특이사항은 0~1000자 사이로 입력 해주세요.");
        return false;
    }
    return true;
}

function save() {
    if(validation()) {
        if (confirm('항목을 저장하시겠습니까?')) {
            if ($("#SN").val() == '')
                $.ajax({
                    url: window.httplot + 'gajoWeb/fmsChckWrite',
                    type: 'POST',
                    contentType: 'application/json',
                    data: JSON.stringify({
                        MNG_NO: getUrlParameter('MNG_NO'),
                        ITM_NO: getUrlParameter('ITM_NO'),
                        CHCK_DTS: ($("#CHCK_DTS").val() + $("#CHCK_DTS2").val()).replace(/[-:]/g, ''),
                        CHCK_PIC: $("#CHCK_PIC").val(),
                        CHCK_RSLT: $("input[name='flexRadioDefault']:checked").closest('.form-check').find('.form-check-label').text(),
                        RM: $("#RM").val(),
                    }),
                    success: function (res) {
                    },
                    error: function (request, status, error) {
                        alert("code:" + request.status + "\n" + "message:" + request.responseText + "\n" + "error:" + error);
                    },
                    complete: function () {
                        alert('저장되었습니다.');
                        $("#modalhide").trigger('click');
                        selectList();
                    }
                });
            else {
                $.ajax({
                    url: window.httplot + 'gajoWeb/fmsChckEdit',
                    type: 'POST',
                    contentType: 'application/json',
                    data: JSON.stringify({
                        SN: $("#SN").val(),
                        ITM_NO: getUrlParameter('ITM_NO'),
                        CHCK_DTS: ($("#CHCK_DTS").val() + $("#CHCK_DTS2").val()).replace(/[-:]/g, ''),
                        CHCK_PIC: $("#CHCK_PIC").val(),
                        CHCK_RSLT: $("input[name='flexRadioDefault']:checked").closest('.form-check').find('.form-check-label').text(),
                        RM: $("#RM").val(),
                    }),
                    success: function (res) {
                    },
                    error: function (request, status, error) {
                        alert("code:" + request.status + "\n" + "message:" + request.responseText + "\n" + "error:" + error);
                    },
                    complete: function () {
                        alert('저장되었습니다.');
                        $("#modalhide").trigger('click');
                        selectList();
                    }
                });
            }
        }
    }
}

function del() {
    if(confirm('항목을 삭제하시겠습니까?'))
        $.ajax({
            url: window.httplot + 'gajoWeb/fmsChckDeleteIn',
            data: JSON.stringify([$("#SN").val()]),
            contentType:"application/json",
            type:"POST",
            success: function (res) {
            },
            error: function (request, status, error) {
                alert("code:" + request.status + "\n" + "message:" + request.responseText + "\n" + "error:" + error);
            },
            complete: function () {
                alert('삭제되었습니다.');
                $("#modalhide").trigger('click');
                selectList();
            }
        });
}

function def(SN, CHCK_DTS, CHCK_RSLT, CHCK_PIC, RM) {
    unInvalid();
    $("#SN").val(SN);
    $("#CHCK_DTS").val(CHCK_DTS.split(' ')[0]);
    $("#CHCK_DTS2").val(CHCK_DTS.split(' ')[1]);
    $("#CHCK_PIC").val(CHCK_PIC);
    $("#RM").val(RM);

    if (CHCK_RSLT == '주의') $('.form-check-label:contains("주의")').prev('.form-check-input').prop('checked', true);
    else if (CHCK_RSLT == '경고') $('.form-check-label:contains("경고")').prev('.form-check-input').prop('checked', true);
    else $('.form-check-label:contains("정상")').prev('.form-check-input').prop('checked', true);

    if (SN == ''){
        $("#dele").hide();
        $("#CHCK_DTS").val(new Date().toLocaleString('sv-SE', {timeZone: 'Asia/Seoul'}).slice(0,10));
        $("#CHCK_DTS2").val(new Date().toLocaleString('sv-SE', {timeZone: 'Asia/Seoul'}).slice(11,16));
    }
    else {
        $("#dele").show();
    }
}

$('#writeBtn').on('click',function(){
    def('', '', '', '', '');
});

$(document).on('click', '.mntnc-row', function () {
    const item = list[$(this).data('idx')];
    def(item.SN, item.CHCK_DTS, item.CHCK_RSLT, item.CHCK_PIC, item.RM);
});