let list =[];
$(function(){
    selectList();
});

/** 목록 조회 함수 **/
function selectList() {
    spiner();
    $.ajax({
        url: window.httplot + 'gajoWeb/fmsAcseqpmtList?MNG_NO=' + getUrlParameter('MNG_NO'),
        success: function (res) {
            $("#table1").empty();
            list = res;
            // let list = res.list;
            let tdList = '';
            tdList += '<tr>';
            tdList += '<th style="width:20%">설비명</th>';
            tdList += '<th style="width:50%">품명</th>';
            tdList += '<th style="width:20%">규격</th>';
            tdList += '<th style="width:10%">형식</th>';
            // tdList += '<th>비고</th>';
            // tdList += '<th>기타</th>';
            tdList += '</tr>';
            for (let i = 0; i < list.length; i++) {
                // tdList += ` <tr class="mntnc-row" data-idx="${i}" data-bs-toggle="modal" data-bs-target="#writeModal"> <td>${list[i].EQPMT_NM}</td> <td>${list[i].ORGNL_FCLTYNO}</td> <td>${list[i].STD}</td> <td>${list[i].FRM}</td> <td>${list[i].RM}</td> <td>${list[i].ETC}</td> </tr> `;
                tdList += ` <tr class="mntnc-row" data-idx="${i}" data-bs-toggle="modal" data-bs-target="#writeModal"> <td>${list[i].EQPMT_NM}</td> <td>${list[i].ORGNL_FCLTYNO}</td> <td>${list[i].STD}</td> <td>${list[i].FRM}</td></tr> `;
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
    let EQPMT_NM = $('#EQPMT_NM').val();
    let ORGNL_FCLTYNO = $('#ORGNL_FCLTYNO').val();
    let STD = $('#STD').val();
    let FRM = $('#FRM').val();
    let RM = $('#RM').val();
    let ETC = $('#ETC').val();

    if(EQPMT_NM.length < 1 || EQPMT_NM.length > 30){
        document.getElementById('EQPMT_NM').focus();
        $('#EQPMT_NM').addClass('border-danger').css('box-shadow', '0 0 0 0.2rem rgba(220,53,69,.25)');
        $('#validationMsg').text("설비명은 1자~50자 사이로 입력 해주세요.");
        return false;
    } else if(ORGNL_FCLTYNO.length>30) {
        document.getElementById('ORGNL_FCLTYNO').focus();
        $('#ORGNL_FCLTYNO').addClass('border-danger').css('box-shadow', '0 0 0 0.2rem rgba(220,53,69,.25)');
        $('#validationMsg').text("품명은 0자~30자 사이로 입력 해주세요.");
        return false;
    } else if(STD.length > 100) {
        document.getElementById('STD').focus();
        $('#STD').addClass('border-danger').css('box-shadow', '0 0 0 0.2rem rgba(220,53,69,.25)');
        $('#validationMsg').text("규격은 0자~100자 사이로 입력 해주세요.");
        return false;
    } else if(FRM.length > 30) {
        document.getElementById('FRM').focus();
        $('#FRM').addClass('border-danger').css('box-shadow', '0 0 0 0.2rem rgba(220,53,69,.25)');
        $('#validationMsg').text("형식은 0자~30자 사이로 입력 해주세요.");
        return false;
    } else if(RM.length >1000) {
        document.getElementById('RM').focus();
        $('#RM').addClass('border-danger').css('box-shadow', '0 0 0 0.2rem rgba(220,53,69,.25)');
        $('#validationMsg').text("비고는 0자~1000자 사이로 입력 해주세요.");
        return false;
    } else if(ETC.length > 1000) {
        document.getElementById('ETC').focus();
        $('#ETC').addClass('border-danger').css('box-shadow', '0 0 0 0.2rem rgba(220,53,69,.25)');
        $('#validationMsg').text("기타는 0자~1000자 사이로 입력 해주세요.");
        return false;
    }
    return true;
}

function save() {
    if(validation()) {
        if (confirm('항목을 저장하시겠습니까?')) {
            if ($("#SN").val() == '')
                $.ajax({
                    url: window.httplot + 'gajoWeb/fmsAcseqpmtWrite',
                    type: 'POST',
                    contentType: 'application/json',
                    data: JSON.stringify({
                        MNG_NO: getUrlParameter('MNG_NO'),
                        ITM_NO: getUrlParameter('ITM_NO'),
                        EQPMT_NM: $('#EQPMT_NM').val(),
                        ORGNL_FCLTYNO: $('#ORGNL_FCLTYNO').val(),
                        STD: $('#STD').val(),
                        FRM: $('#FRM').val(),
                        RM: $('#RM').val(),
                        ETC: $('#ETC').val(),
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
                    url: window.httplot + 'gajoWeb/fmsAcseqpmtEdit',
                    type: 'POST',
                    contentType: 'application/json',
                    data: JSON.stringify({
                        SN: $('#SN').val(),
                        ITM_NO: getUrlParameter('ITM_NO'),
                        EQPMT_NM: $('#EQPMT_NM').val(),
                        ORGNL_FCLTYNO: $('#ORGNL_FCLTYNO').val(),
                        STD: $('#STD').val(),
                        FRM: $('#FRM').val(),
                        RM: $('#RM').val(),
                        ETC: $('#ETC').val(),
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
    if (confirm('항목을 삭제하시겠습니까?')){
        $.ajax({
            url: window.httplot + 'gajoWeb/fmsAcseqpmtDeleteIn',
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
}

function def(SN, EQPMT_NM, ORGNL_FCLTYNO, STD, FRM, RM, ETC) {
    unInvalid();
    $("#SN").val(SN);
    $("#EQPMT_NM").val(EQPMT_NM);
    $("#ORGNL_FCLTYNO").val(ORGNL_FCLTYNO);
    $("#STD").val(STD);
    $("#FRM").val(FRM);
    $("#RM").val(RM);
    $("#ETC").val(ETC);

    if (SN == ''){
        $("#dele").hide();
    }
    else {
        $("#dele").show();
    }
}

$('#writeBtn').on('click',function(){
    def('', '', '', '', '', '', '');
});

$(document).on('click', '.mntnc-row', function () {
    const item = list[$(this).data('idx')];
    def(item.SN, item.EQPMT_NM, item.ORGNL_FCLTYNO, item.STD, item.FRM, item.RM, item.ETC);
});