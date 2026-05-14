<%@ page contentType="text/html;charset=UTF-8" language="java" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="ko">
<head>
    <title>즐겨찾기</title>
    <style>
        th {
            background: #f8f9f9 !important;
            position: sticky;
            top: 0px;
        }
        #table1{
            font-size: 85%;
        }
        .table-responsive{
            max-height: 850px;
        }
        th,td{border-bottom: none;}
    </style>
</head>
<body>
<div class="row">
    <div class="col d-flex flex-row justify-content-between align-items-center">
        <h3 class="font-bold p-t-5 p-b-5">즐겨찾기</h3>
        <!--<span class="text-gray-500 f-12" id="delBtn" onclick="delToggle()">삭제</span>-->
        <%--<a href="favoriteDtl"><i class="ti ti-circle-plus f-20"></i></a>--%>
    </div>
</div>
<div class="row">
    <div class="col">
        <div class="table-border-style">
            <div class="table-responsive">
                <table id="table1" class="table table-hover"></table>
            </div>
        </div>
    </div>
</div>
<div class="modal fade" id="confirmModal" tabindex="-1"  data-bs-backdrop="static" data-bs-keyboard="false"  aria-labelledby="confirmModalTitle" style="display: none;" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content">
            <div class="modal-header" style="padding: 20px;">
                <h5 class="modal-title text-success" id="confirmModalTitle">즐겨찾기 목록 삭제</h5>
            </div>
            <div class="modal-body">
                <h4 class="font-bold">선택된 항목을 삭제하시겠습니까?</h4>
            </div>
            <div class="modal-footer d-flex flex-row justify-content-center ">
                <button type="button" class="btn btn-success" id="saveBtn" style="width: 45%">확인</button>
                <button type="button" class="btn btn-danger"  id="cancelBtn" style="width: 45%">취소</button>
            </div>
        </div>
    </div>
</div>
</body>
<script src="resources/static/js/favorite/favorite.js"></script>
</html>
