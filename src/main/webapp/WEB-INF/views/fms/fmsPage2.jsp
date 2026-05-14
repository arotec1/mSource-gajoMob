<%@ page contentType="text/html;charset=UTF-8" language="java" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="ko">
<head>
    <title>자산관리</title>
    <style>
        table{
            margin-bottom: 0!important;
        }
        thead, tbody, tfoot, tr, td, th{
            /*border-style: none;*/
        }
        th{
            background: #d7ede86e !important;
            color: #637381;
        }
        .carousel-caption{
            text-align: left !important;
            left: 5%;
            padding-bottom: 0px;
        }
        .carousel-indicators [data-bs-target]{
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background-color: #44a599;
        }
        .carousel-indicators{
            left:174px;
        }
        th,td{border-bottom: none;}
    </style>
</head>
<body>
<div class="row">
    <div class="col">
        <h3 class="font-bold p-t-5 p-b-5">자산관리</h3>
    </div>
</div>
<div class="row">
    <div class="col">
        <ul class="nav mb-2" id="pills-tab" role="tablist" style="font-size: 90%">
            <li class="nav-item m-r-5">
                <a class="nav-link active" id="his_card" onclick="javascript: mov(2);" href="#">이력카드</a>
            </li>
            <li class="nav-item m-r-5">
                <a class="nav-link" id="repair" onclick="javascript: mov(3);" href="#">유지관리</a>
            </li>
            <li class="nav-item m-r-5">
                <a class="nav-link" id="other_fac" onclick="javascript: mov(4);" href="#">부속설비</a>
            </li>
            <%--<li class="nav-item m-r-10">
                <a class="nav-link" id="repair2" href="javascript:void(0);"  data-bs-toggle="pill">장비방</a>
            </li>--%>
            <li class="nav-item m-r-5">
                <a class="nav-link" id="result" onclick="javascript: mov(5);" href="#">점검결과</a>
            </li>
        </ul>
    </div>
</div>
<div class="row">
    <div class="col mb-3">
        <div class="form-group d-flex flex-row justify-content-between align-items-center">
            <%--<h4 class="font-bold mb-0 m-r-20" id="fms_title">유량조정조 A펌프</h4>--%>
            <input type="text" id="fmstitle" value="" class="form-control font-bold" readonly style="width: 65%">
            <!--<button class="btn btn-success" style="border-radius: 8px;" data-bs-toggle="modal" data-bs-target="#writeModal" onclick="javascript: document.getElementById('reg_date').value = new Date().toISOString().slice(11, 16);">점검 관리</button> -->
        </div>
        <div id="carouselExample_Indicators_caption" class="carousel slide" data-bs-ride="carousel">
            <ol class="carousel-indicators" id="imageheaderss">
                <li data-bs-target="#carouselExample_Indicators_caption" data-bs-slide-to="0" class="active" aria-current="true"></li>
                <!--<li data-bs-target="#carouselExample_Indicators_caption" data-bs-slide-to="1" class=""></li>-->
                <!--<li data-bs-target="#carouselExample_Indicators_caption" data-bs-slide-to="2" class=""></li>-->
            </ol>
            <div class="carousel-inner" id="imagess">
                <div class="carousel-item active">
                    <img class="img-fluid d-block w-100 rounded-3" src="resources/static/images/no_img.jpg" alt="First slide">
                    <div class="carousel-caption d-md-block">
                        <h6 class="text-white"></h6>
                        <h4 class="text-white mb-0"></h4>
                    </div>
                </div>
                <!--<div class="carousel-item">
                    <img class="img-fluid d-block w-100 rounded-3" src="resources/static/images/sample2.jpg" alt="Second slide">
                    <div class="carousel-caption d-md-block">
                        <h6 class="text-white"></h6>
                        <h4 class="text-white mb-0"></h4>
                    </div>
                </div>--><!--
                <div class="carousel-item">
                    <img class="img-fluid d-block w-100 rounded-3" src="https://berrydashboard.io/bootstrap/default/assets/images/slider/img-slide-3.jpg" alt="Third slide">
                    <div class="carousel-caption d-md-block">
                        <h6 class="text-white">301302003003</h6>
                        <h4 class="text-white mb-0">ITEM NO. MCC-125</h4>
                    </div>
                </div>-->
            </div>
           <%-- <a class="carousel-control-prev d-none" href="#carouselExample_Indicators_caption" role="button" data-bs-slide="prev"><span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="sr-only">Previous</span></a>
            <a class="carousel-control-next d-none" href="#carouselExample_Indicators_caption" role="button" data-bs-slide="next"><span class="carousel-control-next-icon" aria-hidden="true"></span><span class="sr-only">Next</span></a>--%>
        </div>
    </div>
</div>
<div class="row">
    <div class="col">
        <div class="table-border-style">
            <div class="table-responsive">
                <table id="table1" class="table table-hover mb-0"></table>
            </div>
        </div>
    </div>
</div>
<!-- Modal -->
<div class="modal fade" id="writeModal" tabindex="-1" role="dialog" data-bs-backdrop="static" data-bs-keyboard="false" aria-labelledby="writeModalTitle" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content">
            <%--<div class="modal-header">
                <h5 class="modal-title" id="writeModalTitle">시설물점검</h5>
            </div>--%>
            <div class="modal-body">
                <div class="form-group d-flex flex-row align-items-center">
                    <label for="reg_date" class="wid-120 font-bold">점검 일시</label>
                    <input type="date" class="form-control wid-150" id="reg_date2">&nbsp;&nbsp;
                    <input type="time" class="form-control wid-150" id="reg_date">
                    <script>
                        // 현재 시간 및 분 가져오기
                        var now = new Date();
                        var hours = now.getHours().toString().padStart(2, '0'); // 시간을 2자리로 표시하고 앞에 0을 채움
                        var minutes = now.getMinutes().toString().padStart(2, '0'); // 분을 2자리로 표시하고 앞에 0을 채움

                        // 현재 시간 및 분을 설정할 input 요소 가져오기
                        var timeInput = document.getElementById('reg_date');
                        var dateInput = document.getElementById('reg_date2');

                        // input 요소에 현재 시간 및 분 설정
                        document.getElementById('reg_date').value = new Date().toISOString().slice(11, 16);
                        dateInput.valueAsDate = new Date();
                    </script>
                </div>
                <div class="form-group" style="margin-bottom: 2rem">
                    <label class="wid-120 font-bold m-b-10">점검 결과</label>
                    <div class="d-flex flex-row">
                        <div class="form-check m-r-20">
                            <input class="form-check-input" type="radio" name="flexRadioDefault" id="Good" value="G">
                            <label class="form-check-label" for="Good"><span class="badge rounded-pill bg-success f-12 wid-50 p-1">정상</span></label>
                        </div>
                        <div class="form-check m-r-20">
                            <input class="form-check-input" type="radio" name="flexRadioDefault" id="Warning" value="W">
                            <label class="form-check-label" for="Warning"><span class="badge rounded-pill bg-warning f-12 wid-50 p-1">경고</span></label>
                        </div>
                        <div class="form-check">
                            <input class="form-check-input" type="radio" name="flexRadioDefault" id="Danger" value="D">
                            <label class="form-check-label" for="Danger"><span class="badge rounded-pill bg-danger f-12 wid-50 p-1">위험</span></label>
                        </div>
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label font-bold" for="rm">점검내용</label>
                    <textarea class="form-control" id="rm" rows="3" style="resize: none;" placeholder="내용 입력"></textarea>
                </div>
                <%-- 이부분은 권한에 따라서 보여지게 처리
                <div class="d-flex flex-row justify-content-center">
                    <button type="button" class="btn btn-outline-success m-r-20" data-bs-toggle="modal" data-bs-target="#confirmModal1"><i class="ti ti-qrcode m-r-5"></i>QR코드 등록</button>
                    <button type="button" class="btn btn-outline-danger" data-bs-toggle="modal" data-bs-target="#confirmModal2"><i class="ti ti-qrcode m-r-5"></i>QR코드 삭제</button>
                </div>--%>
                <%-- 여기까지 --%>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-success">저장</button>
                <button type="button" class="btn btn-danger" data-bs-dismiss="modal">취소</button>
            </div>
        </div>
    </div>
</div>
<div class="modal fade" id="confirmModal1" tabindex="-1"  data-bs-backdrop="static" data-bs-keyboard="false"  aria-labelledby="confirmModal1Title" style="display: none;" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content">
            <div class="modal-header" style="padding: 20px;">
                <h5 class="modal-title text-success" id="confirmModal1Title">QR코드 등록</h5>
            </div>
            <div class="modal-body">
                <h4 class="font-bold">[유량조정조 A펌프]를 선택한 코드로 신규 등록 하시겠습니까?</h4>
            </div>
            <div class="modal-footer d-flex flex-row justify-content-center ">
                <button type="button" class="btn btn-success" id="saveBtn1" style="width: 45%">확인</button>
                <button type="button" class="btn btn-danger" data-bs-dismiss="modal" id="cancelBtn1" style="width: 45%">취소</button>
            </div>
        </div>
    </div>
</div>
<div class="modal fade" id="confirmModal2" tabindex="-1"  data-bs-backdrop="static" data-bs-keyboard="false"  aria-labelledby="confirmModal2Title" style="display: none;" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content">
            <div class="modal-header" style="padding: 20px;">
                <h5 class="modal-title text-success" id="confirmModal2Title">QR코드 삭제</h5>
            </div>
            <div class="modal-body">
                <h4 class="font-bold">[유량조정조 A펌프]의 등록된 QR코드를 삭제 하시겠습니까?</h4>
            </div>
            <div class="modal-footer d-flex flex-row justify-content-center ">
                <button type="button" class="btn btn-success" id="saveBtn2" style="width: 45%">확인</button>
                <button type="button" class="btn btn-danger" data-bs-dismiss="modal" id="cancelBtn2" style="width: 45%">취소</button>
            </div>
        </div>
    </div>
</div>
</body>
<script src="resources/static/js/fms/fmsPage2.js?v=<%=System.currentTimeMillis()%>"></script>
</html>
