<%@ page contentType="text/html;charset=UTF-8" language="java" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="ko">
<head>
    <title>비상연락망</title>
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
            max-height: 582px;
        }
        th,td{border-bottom: none;}
    </style>
</head>
<body>
<div class="row">
    <div class="col">
        <h3 class="font-bold p-t-5 p-b-5">비상연락망</h3>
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
</body>
<script src="resources/static/js/contact/contact.js"></script>
</html>
