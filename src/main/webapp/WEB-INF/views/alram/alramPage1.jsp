<%@ page contentType="text/html;charset=UTF-8" language="java" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="ko">
<head>
    <title>알람조회</title>
    <style>
        .swiper {
            width: 100%;
        }
        .swiper-slide {
            max-width: max-content;

        }
        .swiper-slide button {
            font-size: 14px;
        }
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
            border: none;
        }
    </style>
</head>
<body>
<div class="row">
    <div class="col">
        <h3 class="font-bold p-t-5 p-b-5">알람조회</h3>
        <span id="alarmInfo"></span>
    </div>
</div>

<hr class="mb-2 mt-2">
<div class="row">
    <div class="col">
        <div class="table-border-style">
            <div class="table-responsive">
                <table id="grid1" class="table table-hover mb-0"></table>
            </div>
        </div>
    </div>
</div>
</body>
<script src="resources/static/js/alram/alramPage1.js"></script>
</html>
