$(function(){
    selectList();
    $('#QRBtn').css('display','none');
});
$('#reg_date').val(new Date().toISOString().split("T")[0]);

$('#saveBtn1').on('click',function(){
    alert('QR코드가 등록되었습니다.');
    location.reload();
});
$('#saveBtn2').on('click',function(){
    alert('QR코드가 삭제되었습니다.');
    location.reload();
});

function selectList(){
    spiner();
    let MNG_NO = getUrlParameter('MNG_NO');
    $.ajax({
        url: window.httplot + 'jnapi/api/?api=fclinfo&mng_no=' + MNG_NO,
        success: function (res) {
            if(res.length == 0){
                alert('QR코드에 해당하는 시설물이 없습니다.');
                location.href = 'fmsPage1';
                return false;
            }
            res = res[0];
            let list = {
                name:res.PIC,name2:res.MNTNC_CMPYPIC+'' + res.MNTNC_TELNO + '',
                install_date:res.INSTL_YMD,place:res.INSTL_PLCE,
                model:res.MDL_NM,size:res.STD,purpose:res.INSTL_PRPS,
                durability:res.ETC_RGSTRCN, rm:res.RM,
            }

            $.ajax({
                url: window.httplot + "gajoWeb/fmsReadFiles",
                type: 'GET',
                data: {"Key": MNG_NO},
                dataType: 'JSON',
                success: function (data) {
                    console.log(data);

                    if(data.length!=0){
                        $("#imageheaderss").empty();
                        $("#imagess").empty();
                    }
                    for (let i = 0; i < data.length; i++) {

                        let activeClass = i === 0 ? 'active' : '';
                        let ariaCurrent = i === 0 ? 'aria-current="true"' : '';

                        $("#imageheaderss").append(
                            '<li data-bs-target="#carouselExample_Indicators_caption" ' +
                            'data-bs-slide-to="' + i + '" ' +
                            'class="' + activeClass + '" ' + ariaCurrent + '></li>'
                        );

                        $("#imagess").append(
                            '<div class="carousel-item ' + activeClass + '">' +
                            '<img class="img-fluid d-block w-100 rounded-3" ' +
                            'src="http://112.185.134.95/gajoWeb/fmsDisplayImage?Key=' + MNG_NO + '&fileName=' + data[i] + '" ' +
                            'alt="slide">' +
                            '<div class="carousel-caption d-md-block">' +
                            '<h6 class="text-white"></h6>' +
                            '<h4 class="text-white mb-0"></h4>' +
                            '</div>' +
                            '</div>'
                        );
                    }
                }
            });
            console.log(res);

            $("#fmstitle").val(res.EQPMT_NM);

            let tdList = '';
            tdList += '<tr>';
            tdList += '<th>담당자</th>';
            tdList += '<td>'+list.name+'</td>';
            tdList += '</tr>';
            tdList += '<tr>';
            tdList += '<th>업체 담당자</th>';
            tdList += '<td>'+list.name2+'</td>';
            tdList += '</tr>';
            tdList += '<th>설치 준공일</th>';
            tdList += '<td>'+list.install_date+'</td>';
            tdList += '<tr>';
            tdList += '<th>설치 장소</th>';
            tdList += '<td>'+list.place+'</td>';
            tdList += '</tr>';
            tdList += '<th>모델명</th>';
            tdList += '<td>'+list.model+'</td>';
            tdList += '<tr>';
            tdList += '<th>규격</th>';
            tdList += '<td>'+list.size+'</td>';
            tdList += '</tr>';
            tdList += '<th>설치용도</th>';
            tdList += '<td>'+list.purpose+'</td>';
            tdList += '<tr>';
            tdList += '<th>기록사항</th>';
            tdList += '<td>'+list.durability+'</td>';
            /*if(list.durability=='G'){
                tdList += '<td><span class="badge rounded-pill bg-success f-14 wid-50 p-2">정상</span></td>';
            }else if(list.durability=='W'){
                tdList += '<td><span class="badge rounded-pill bg-warning f-14 wid-50 p-2">경고</span></td>';
            }else if(list.durability=='D'){
                tdList += '<td><span class="badge rounded-pill bg-danger f-14 wid-50 p-2">위험</span></td>';
            }*/
            tdList += '</tr>';
            tdList += '<tr>';
            tdList += '<th>비고</th>';
            tdList += '<td>'+list.rm+'</td>';
            tdList += '</tr>';
            $('#table1').append(tdList);
        },
        error:function(request,status,error){
            alert("code:"+request.status+"\n"+"message:"+request.responseText+"\n"+"error:"+error);
        },
        complete : function() {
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

