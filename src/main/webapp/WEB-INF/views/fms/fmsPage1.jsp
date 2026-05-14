<%@ page contentType="text/html;charset=UTF-8" language="java" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="ko">
<head>
    <title>자산관리</title>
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
        <h3 class="font-bold p-t-5 p-b-5">자산관리</h3>
    </div>
</div>
<div class="row">
    <div class="col">
        <ul class="nav nav-pills mb-3" id="pills-tab" role="tablist">
            <li class="nav-item m-r-10">
                <a class="nav-link active" id="TAG_SE" href="javascript:void(0);"  data-bs-toggle="pill">기기종류</a>
            </li>
            <li class="nav-item m-r-10">
                <a class="nav-link" id="GT_CODE" href="javascript:void(0);"  data-bs-toggle="pill">공정분류</a>
            </li>
        </ul>
        <div class="swiper mySwiper swiper-initialized swiper-horizontal swiper-backface-hidden">
            <div class="swiper-wrapper" id="swiper-wrapper" aria-live="polite">
            </div>
        </div>
    </div>
</div>
<hr class="mb-2 mt-2">
<div class="row">
    <div class="col">
        <table id="grid1"></table>
    </div>
</div>
</body>
<script src="resources/static/js/fms/fmsPage1.js?v=<%=System.currentTimeMillis()%>"></script>
</html>
