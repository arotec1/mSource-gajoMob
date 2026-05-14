<%@ page contentType="text/html;charset=UTF-8" language="java" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="ko">
<head>
    <title>공정감시</title>
    <style>
        .ui-jqgrid .ui-jqgrid-htable thead th{
            background: #f8f9f9;
            padding-right: 0;
            text-align: center;
        }
        thead, tbody, tfoot, tr, td, th{
            border-style: none;
        }
        .ui-jqgrid .ui-th-column > .ui-th-div{
            padding-left: 0;
        }
        .ui-jqgrid .ui-jqgrid-htable .ui-th-div{
            margin-top: 0px;
        }
        .ui-jqgrid{
            font-size: 90%;
        }
    </style>
</head>
<body>
<div class="row">
    <div class="col">
        <h3 class="font-bold p-t-5 p-b-5">트랜드 조회</h3>
    </div>
</div>
<div class="row">
    <div class="col">
        <ul class="nav nav-pills mb-3" id="pills-tab" role="tablist">
            <li class="nav-item m-r-10">
                <a class="nav-link active" data-bs-toggle="pill" id="real" href="#" onclick="javascript:initGrid(1);">순시</a>
            </li>
            <li class="nav-item m-r-10">
                <a class="nav-link" id="hour" data-bs-toggle="pill" href="#" onclick="javascript:initGrid(2);">시간</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" id="day" data-bs-toggle="pill" href="#" onclick="javascript:initGrid(3);">일</a>
            </li>
        </ul>
    </div>
</div>
<hr class="mb-2 mt-2">
<div class="row">
    <div class="col">
        <div class="card">
            <table id="chart1"></table>
        </div>
    </div>
</div>
<div class="row">
    <div class="col">
        <div class="card">
            <table id="grid1"></table>
        </div>
    </div>
</div>
</body>
<!-- Apex Chart -->
<script src="resources/static/js/main/plugins/apexcharts.min.js"></script>
<script src="resources/static/js/trend/trendPage1.js"></script>
</html>
