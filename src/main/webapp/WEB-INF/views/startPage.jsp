<%@ page contentType="text/html;charset=UTF-8" language="java" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="ko">
<head>
    <title>시작화면</title>
</head>
<body>
<div class="row">
    <div class="col-6">
        <div class="d-flex flex-column justify-content-center align-items-center" style="height: 200px">
            <a href="oisPage1">
                <img src="resources/static/images/start/ic_account.png" alt="운영현황">
            </a>
            운영현황
        </div>
    </div>
    <div class="col-6">
        <div class="d-flex flex-column justify-content-center align-items-center" style="height: 200px">
            <a href="prcsPage1">
                <img src="resources/static/images/start/ic_payment.png" alt="공정감시">
            </a>
            공정감시
        </div>
    </div>
</div>
<div class="row">
    <div class="col-6">
        <div class="d-flex flex-column justify-content-center align-items-center" style="height: 200px">
            <a href="favorite">
                <img src="resources/static/images/start/ic_delivery.png" alt="즐겨찾기">
            </a>
            즐겨찾기
        </div>
    </div>
    <div class="col-6">
        <div class="d-flex flex-column justify-content-center align-items-center" style="height: 200px">
            <a href="fmsPage2">
                <img src="resources/static/images/start/ic_package.png" alt="자산관리(QR코드)">
            </a>
            자산관리(QR코드)
        </div>
    </div>
</div>
<div class="row">
    <div class="col-6">
        <div class="d-flex flex-column justify-content-center align-items-center" style="height: 200px">
            <a href="notice">
                <img src="resources/static/images/start/ic_refund.png" alt="공지사항">
            </a>
            공지사항
        </div>
    </div>
    <div class="col-6">
        <div class="d-flex flex-column justify-content-center align-items-center" style="height: 220px">
            <a href="alramPage1">
                <img src="resources/static/images/start/ic_assurances.png" alt="알람조회">
            </a>
            알람조회
        </div>
    </div>
</div>
</body>
<script>
    $(function (){
        $('#QRBtn').css('display','none');
    })
</script>
</html>
