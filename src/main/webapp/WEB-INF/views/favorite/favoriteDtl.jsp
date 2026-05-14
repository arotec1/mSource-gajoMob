<%@ page contentType="text/html;charset=UTF-8" language="java" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="ko">
<head>
    <title>즐겨찾기 검색/추가</title>
    <style>
        .frame {
            overflow: hidden;
        }
        .frame ul {
            list-style: none;
            margin: 0;
            padding: 0;
        }
        .frame ul li {
            float: left;
            text-align: center;
            cursor: pointer;
            margin-right: 5px;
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
        }
        #searchInput{
            position: relative;
            padding-left: 35px;
        }
        #searchIcon{
            position: absolute;
            left:18px;
            font-size: 20px;
            color: #bbb;
        }
    </style>
</head>
<body>
<div class="row">
    <div class="col">
        <h3 class="font-bold p-t-5 p-b-5">즐겨찾기 검색/추가</h3>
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
            <li class="nav-item">
                <a class="nav-link" id="BR_CODE" href="javascript:void(0);"  data-bs-toggle="pill">측정항목</a>
            </li>
        </ul>
        <div class="frame">
            <ul class="slidee"></ul>
        </div>
    </div>
</div>
<div class="form-group d-flex align-items-center m-t-20">
    <input type="search" class="form-control shadow-none" id="searchInput" placeholder="검색해 주세요">
    <i class="ti ti-search" id="searchIcon"></i>
</div>
<hr class="mb-2 mt-2">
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
<script src="resources/static/js/favorite/favoriteDtl.js"></script>
</html>
