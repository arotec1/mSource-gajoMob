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
                <a class="nav-link active" id="repair" onclick="javascript: mov(3);" href="#">유지관리</a>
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
        <button class="btn btn-success" id="writeBtn" style="float: right; margin-bottom: 5px; border-radius: 8px;" data-bs-toggle="modal" data-bs-target="#writeModal">유지 관리</button>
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
                <div class="form-group">
                    <label for="MNTNC_YMD" class="font-bold" style="margin-left: 5px;">유지관리 날짜</label>
                    <input type="date" class="form-control" id="MNTNC_YMD">
                </div>
                <div class="form-group">
                    <label for="RPR_PRD" class="font-bold" style="text-align: center; margin-left: 5px; margin-right: 5px;">수리기간</label>
                    <input type="date" class="form-control" id="RPR_PRD">
                </div>
                <div class="form-group">
                    <label class="form-label font-bold" for="DFCT_CHCKCN">결함(점검)내용</label>
                    <textarea class="form-control" id="DFCT_CHCKCN" rows="2" style="resize: none;" placeholder="결함(점검)내용"></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label font-bold" for="RPR_CN">수리내용</label>
                    <textarea class="form-control" id="RPR_CN" rows="2" style="resize: none;" placeholder="수리내용"></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label font-bold" for="RPR_CST">수리비용</label>
                    <input type="number" class="form-control" id="RPR_CST" value="0">
                </div>
                <div class="form-group">
                    <label class="form-label font-bold" for="RPR_CO">수리회사</label>
                    <textarea class="form-control" id="RPR_CO" rows="2" style="resize: none;" placeholder="수리회사"></textarea>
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
<script src="resources/static/js/fms/fmsPage3.js?v=<%=System.currentTimeMillis()%>"></script>
</html>
