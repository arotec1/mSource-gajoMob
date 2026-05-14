<%@ page contentType="text/html;charset=UTF-8" language="java" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="ko">
<head>
    <title>설정</title>
    <style>

    </style>
</head>
<body>
<div class="row">
    <div class="col">
        <h3 class="font-bold p-t-5 p-b-5">설정</h3>
    </div>
</div>
<div class="row">
    <div class="col">
        <div class="form-check form-switch mb-2 d-flex flex-row justify-content-between p-l-0 pt-2 pb-2 border-bottom">
            <label class="form-check-label" for="nuwNotice">신규 공지사항 PUSH</label>
            <input type="checkbox" class="form-check-input input-success m-r-10" id="nuwNotice" checked>
        </div>
        <div class="form-check form-switch mb-2 d-flex flex-row justify-content-between p-l-0 pt-2 pb-2 border-bottom">
            <label class="form-check-label" for="newAlarm">신규 알람 PUSH</label>
            <input type="checkbox" class="form-check-input input-success m-r-10" id="newAlarm" checked>
        </div>
    </div>
</div>
</body>
<script src="resources/static/js/setting/setting.js"></script>
</html>
