<%@ page contentType="text/html;charset=UTF-8" language="java" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="ko">
<head>
    <title>공정감시</title>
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
        #grid1 .active {
            background: #f5f9fd;
        }
        .toggle-button {
            padding: 10px 20px;
            background-color: lightblue;
            border: none;
            border-radius: 5px;
            cursor: pointer;
        }
    </style>
</head>
<body>
<div class="row">
    <div class="col d-flex flex-row justify-content-between align-items-center">
        <h3 class="font-bold p-t-5 p-b-5">공정감시</h3>
        <h6 id="standardTime"></h6>
    </div>
</div>
<div class="row">
    <div class="col">
        <ul class="nav nav-pills mb-3" id="pills-tab" role="tablist">
            <li class="nav-item m-r-10">
                <a class="nav-link active" id="TAG_SE" href="javascript:void(0);"  data-bs-toggle="pill">태그종류</a>
            </li>
            <li class="nav-item m-r-10">
                <a class="nav-link" id="GT_CODE" href="javascript:void(0);"  data-bs-toggle="pill">공정분류</a>
            </li>
            <!--<li class="nav-item">
                <a class="nav-link" id="BR_CODE" href="javascript:void(0);"  data-bs-toggle="pill">측정항목</a>
            </li>-->
        </ul>
        <%--<div class="frame">
            <ul class="slidee"></ul>
        </div>--%>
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
<!-- Apex Chart -->
<script src="resources/static/js/main/plugins/apexcharts.min.js"></script>
<script src="resources/static/js/prcs/prcsPage1.js?v=<%=System.currentTimeMillis()%>"></script>

</html>


