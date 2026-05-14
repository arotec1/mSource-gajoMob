let list =[];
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
        url: window.httplot + 'gajoWeb/fmsMntncList?MNG_NO=' + getUrlParameter('MNG_NO'),
        success: function (res) {
            $("#table1").empty();
            console.log(res);
            list = res;
            console.log(list);
            // let list = res.list;
            let tdList = '';
            tdList += '<tr>';
            tdList += '<th>유지관리 날짜</th>';
            tdList += '<th>결함(점검)내용</th>';
            tdList += '<th>수리내용</th>';
            tdList += '<th>수리기간</th>';
            tdList += '<th>수리비용</th>';
            tdList += '<th>수리회사</th>';
            tdList += '</tr>';
            for (let i = 0; i < list.length; i++) {
                tdList += ` <tr class="mntnc-row" data-idx="${i}" data-bs-toggle="modal" data-bs-target="#writeModal"> <td>${list[i].MNTNC_YMD}</td> <td>${list[i].DFCT_CHCKCN}</td> <td>${list[i].RPR_CN}</td> <td>${list[i].RPR_PRD}</td> <td>${list[i].RPR_CST}</td> <td>${list[i].RPR_CO}</td> </tr> `;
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
    let RPR_CST = $('#RPR_CST').val();
    let DFCT_CHCKCN = $('#DFCT_CHCKCN').val();
    let RPR_CN = $('#RPR_CN').val();
    let RPR_CO = $('#RPR_CO').val();
    let MNTNC_YMD = $('#MNTNC_YMD').val();
    let RPR_PRD = $('#RPR_PRD').val();

    if(MNTNC_YMD.length > 10 || MNTNC_YMD.length == 0){
        document.getElementById('MNTNC_YMD').focus();
        $('#MNTNC_YMD').addClass('border-danger').css('box-shadow', '0 0 0 0.2rem rgba(220,53,69,.25)');
        $('#validationMsg').text("유지관리 날짜는 YYYY-MM-DD 형태로 입력 해주세요.");
        return false;
    } else if(RPR_PRD.length > 10 || RPR_PRD.length == 0) {
        document.getElementById('RPR_PRD').focus();
        $('#RPR_PRD').addClass('border-danger').css('box-shadow', '0 0 0 0.2rem rgba(220,53,69,.25)');
        $('#validationMsg').text("수리기간은 YYYY-MM-DD 형태로 입력 해주세요.");
        return false;
    } else if(DFCT_CHCKCN.length > 50) {
        document.getElementById('DFCT_CHCKCN').focus();
        $('#DFCT_CHCKCN').addClass('border-danger').css('box-shadow', '0 0 0 0.2rem rgba(220,53,69,.25)');
        $('#validationMsg').text("결함내용은 0~50자 사이로 입력 해주세요.");
        return false;
    } else if(RPR_CN.length > 50) {
        document.getElementById('RPR_CN').focus();
        $('#RPR_CN').addClass('border-danger').css('box-shadow', '0 0 0 0.2rem rgba(220,53,69,.25)');
        $('#validationMsg').text("수리내용은 0자~50자 사이로 입력 해주세요.");
        return false;
    } else if(Number(RPR_CST.replaceAll(",","")) > 2000000000 || Number(RPR_CST.replaceAll(",","")) < 0 || RPR_CST.length == 0) {
        document.getElementById('RPR_CST').focus();
        $('#RPR_CST').addClass('border-danger').css('box-shadow', '0 0 0 0.2rem rgba(220,53,69,.25)');
        $('#validationMsg').text("수리 비용은 0이상 20억 이하로 입력해주세요.");
        return false;
    } else if(RPR_CO.length > 20) {
        document.getElementById('RPR_CO').focus();
        $('#RPR_CO').addClass('border-danger').css('box-shadow', '0 0 0 0.2rem rgba(220,53,69,.25)');
        $('#validationMsg').text("수리회사는 0자~20자 사이로 입력 해주세요.");
        return false;
    }
    return true;
}
function save() {
    if(validation()){
        if (confirm('항목을 저장하시겠습니까?')) {
            if ($("#SN").val() == '')
                $.ajax({
                    url: window.httplot + 'gajoWeb/fmsMntncWrite',
                    type: 'POST',
                    contentType: 'application/json',
                    data: JSON.stringify({
                        MNG_NO: getUrlParameter('MNG_NO'),
                        ITM_NO: getUrlParameter('ITM_NO'),
                        MNTNC_YMD: $("#MNTNC_YMD").val(),
                        DFCT_CHCKCN: $("#DFCT_CHCKCN").val(),
                        RPR_CN: $("#RPR_CN").val(),
                        RPR_PRD: $("#RPR_PRD").val(),
                        RPR_CST: $("#RPR_CST").val(),
                        RPR_CO: $("#RPR_CO").val(),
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
                    url: window.httplot + 'gajoWeb/fmsMntncEdit',
                    type: 'POST',
                    contentType: 'application/json',
                    data: JSON.stringify({
                        SN: $("#SN").val(),
                        ITM_NO: getUrlParameter('ITM_NO'),
                        MNTNC_YMD: $("#MNTNC_YMD").val(),
                        DFCT_CHCKCN: $("#DFCT_CHCKCN").val(),
                        RPR_CN: $("#RPR_CN").val(),
                        RPR_PRD: $("#RPR_PRD").val(),
                        RPR_CST: $("#RPR_CST").val(),
                        RPR_CO: $("#RPR_CO").val()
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
            url: window.httplot + 'gajoWeb/fmsMntncDeleteIn',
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

function def(SN, MNTNC_YMD, DFCT_CHCKCN, RPR_CN, RPR_PRD, RPR_CST, RPR_CO) {
    unInvalid();
    $("#SN").val(SN);
    $("#MNTNC_YMD").val(MNTNC_YMD);
    $("#DFCT_CHCKCN").val(DFCT_CHCKCN);
    $("#RPR_CN").val(RPR_CN);
    $("#RPR_PRD").val(RPR_PRD);
    $("#RPR_CST").val(RPR_CST);
    $("#RPR_CO").val(RPR_CO);

    if (SN == ''){
        $("#dele").hide();
        $("#MNTNC_YMD").val(new Date().toISOString().slice(0,10));
        $("#RPR_PRD").val(new Date().toISOString().slice(0,10));
    }
    else {
        $("#dele").show();
    }
}

$('#writeBtn').on('click',function(){
    def('', '', '', '', '', 0, '');
});

$(document).on('click', '.mntnc-row', function () {
    const item = list[$(this).data('idx')];
    def(item.SN, item.MNTNC_YMD, item.DFCT_CHCKCN, item.RPR_CN, item.RPR_PRD, item.RPR_CST, item.RPR_CO);
});