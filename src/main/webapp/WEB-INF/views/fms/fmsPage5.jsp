<%@ page contentType="text/html;charset=UTF-8" language="java" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="ko">
<head>
    <title>시설물 상세</title>
    <style>
        th {
            background: #f8f9f9 !important;
            position: sticky;
            top: 0px;
        }
        #table1{
            font-size: 90%;
        }
        .table-responsive{
            max-height: 590px;
        }
        th,td{border-bottom: none;}
    </style>
</head>
<body>
<div class="row">
    <div class="col">
        <h3 class="font-bold p-t-5 p-b-5">시설물 상세</h3>
    </div>
</div>
<div class="row">
    <div class="col">
        <ul class="nav mb-2" id="pills-tab" role="tablist" style="font-size: 90%; float: left;">
            <li class="nav-item m-r-5">
                <a class="nav-link" id="his_card" onclick="javascript: mov(2);" href="#">이력카드</a>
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
                <a class="nav-link active" id="result" onclick="javascript: mov(5);" href="#">점검결과</a>
            </li>
        </ul>
        <button class="btn btn-success" id="writeBtn" style="float: right; margin-bottom: 5px; border-radius: 8px;" data-bs-toggle="modal" data-bs-target="#writeModal">점검 관리</button>
        <div class="frame">
            <ul class="slidee"></ul>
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
                <input type="hidden" id="SN" />
                <div class="form-group d-flex flex-row align-items-center">
                    <label for="CHCK_DTS" class="wid-70 font-bold">점검 일시</label>
                    <input type="date" class="form-control wid-140 m-r-5" id="CHCK_DTS">
                    <input type="time" class="form-control wid-140" id="CHCK_DTS2">
                </div>
                <div class="form-group d-flex flex-row align-items-center">
                    <label for="CHCK_PIC" class="wid-70 font-bold">점검 담당자</label>
                    <input type="text" class="form-control wid-150" id="CHCK_PIC">&nbsp;&nbsp;
                </div>
                <div class="form-group" style="margin-bottom: 2rem">
                    <label class="wid-120 font-bold m-b-10">점검 결과</label>
                    <div class="d-flex flex-row">
                        <div class="form-check m-r-20">
                            <input class="form-check-input" type="radio" name="flexRadioDefault" id="Good" value="정상">
                            <label class="form-check-label" for="Good"><span class="badge rounded-pill bg-success f-12 wid-50 p-1">정상</span></label>
                        </div>
                        <div class="form-check m-r-20">
                            <input class="form-check-input" type="radio" name="flexRadioDefault" id="Warning" value="주의">
                            <label class="form-check-label" for="Warning"><span class="badge rounded-pill bg-warning f-12 wid-50 p-1">주의</span></label>
                        </div>
                        <div class="form-check">
                            <input class="form-check-input" type="radio" name="flexRadioDefault" id="Danger" value="경고">
                            <label class="form-check-label" for="Danger"><span class="badge rounded-pill bg-danger f-12 wid-50 p-1">경고</span></label>
                        </div>
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label font-bold" for="RM">특이사항</label>
                    <textarea class="form-control" id="RM" rows="3" style="resize: none;" placeholder="특이사항"></textarea>
                </div>
                <%-- 이부분은 권한에 따라서 보여지게 처리
                <div class="d-flex flex-row justify-content-center">
                    <button type="button" class="btn btn-outline-success m-r-20" data-bs-toggle="modal" data-bs-target="#confirmModal1"><i class="ti ti-qrcode m-r-5"></i>QR코드 등록</button>
                    <button type="button" class="btn btn-outline-danger" data-bs-toggle="modal" data-bs-target="#confirmModal2"><i class="ti ti-qrcode m-r-5"></i>QR코드 삭제</button>
                </div>--%>
                <%-- 여기까지 --%>
                <span class="text-danger" id="validationMsg" style="text-align: end;"></span>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-success" onclick="javascript:save();">저장</button>
                <button id="dele" type="button" class="btn btn-danger" onclick="javascript:del();">삭제</button>
                <button id="modalhide" type="button" class="btn btn-danger" data-bs-dismiss="modal">취소</button>
            </div>
        </div>
    </div>
</div>
<hr class="mb-2 mt-0">
<div class="row">
    <div class="col">
        <div class="table-border-style">
            <div class="table-responsive">
                <table id="table1" class="table table-hover mb-0"></table>
            </div>
        </div>
    </div>
</div>
</body>
<script src="resources/static/js/fms/fmsPage5.js?v=<%=System.currentTimeMillis()%>"></script>
</html>
