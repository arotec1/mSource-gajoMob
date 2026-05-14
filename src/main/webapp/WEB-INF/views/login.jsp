<%--
  Created by IntelliJ IDEA.
  User: arotec
  Date: 2023-05-23
  Time: 오전 9:57
  To change this template use File | Settings | File Templates.
--%>
<%@ page contentType="text/html;charset=UTF-8" language="java" %>
<html>
<head>
    <title>loginPage</title>
    <link rel="icon" href="resources/static/images/favicon.svg" type="image/x-icon"/>
    <link rel="stylesheet" href="resources/static/fonts/tabler-icons.min.css"/>

    <link rel="stylesheet" href="resources/static/css/main/plugins/animate.min.css" type="text/css"/>
    <link rel="stylesheet" href="resources/static/css/main/style.css" id="main-style-link"/>
    <link rel="stylesheet" href="resources/static/css/main/style-preset.css" id="preset-style-link"/>
    <!-- [Material Icons] https://fonts.google.com/icons -->
    <link rel="stylesheet" href="resources/static/fonts/material.css"/>
    <link rel="stylesheet" href="resources/static/fonts/fontawesome.css"/>
    <!-- Font Family -->
    <link href='resources/static/fonts/roboto.css?family=Roboto:400,300,100,500,700' rel='stylesheet' type='text/css'
          id="main-font-link">
    <%--JQUERY--%>
    <script src="resources/static/js/main/jquery.min.js"></script>
    <style>
        .id {
            position: relative;
        }

        .pw {
            position: relative;
        }

        #id_t, #pw_t {
            position: absolute;
            font-size: 18px;
            font-weight: bold;
        }

        #id_t {
            top: 10px;
            left: -29px;
        }

        #pw_t {
            top: 10px;
            left: -96px;
        }

        .pw .eyes {
            position: absolute;
            top: 20px;
            bottom: 0;
            right: 15px;
            height: 30px;
            font-size: 15px !important;
            cursor: pointer;
            opacity: 0.4;
        }

        .fa-lg {
            font-size: 25px;
            line-height: 1.25em;
            vertical-align: -0.0667em;
        }

        .form-floating > .form-control, .form-floating > .form-control-plaintext, .form-floating > .form-select {
            height: calc(3.5rem + 2px);
        }

        .form-floating > label {
            padding: 1rem 0.75rem;
            top: -7px
        }

        input, input::placeholder {
            font-size: 20px;
        }

        .modal {
            transform: scale(0.8);
        }
    </style>
</head>
<body>
<div class="d-flex flex-column justify-content-center h-100 p-l-20 p-r-20">
    <div class="row">
        <div class="col-md-12">
            <div class="card mb-0">
                <div class="card-body p-0">
                    <div class="d-flex flex-row justify-content-between align-items-center mb-5">
                        <div>
                            <img src="resources/static/images/logos/logo_gajo.png" alt="logo" class="mr-4 mb-2"
                                 style="width: 130px;height: 55px;">
                        </div>
                        <div>
                            <img src="resources/static/images/logos/logo_ecoT.png" alt="에코티로고" class="m-r-10"
                                 style="height: 20px;">
                            <h6 class="text-dark f-w-600 mb-0">에코티 스마트 플랫폼</h6>
                        </div>
                    </div>
                    <div class="d-flex flex-column justify-content-center align-items-center">
                        <h1 class="text-bold mb-4">가조 공공하수처리시설</h1>
                        <h2 class="mb-0" style="color:#004797">스마트하수도 지능형관리</h2>
                        <h2 class="mb-2" style="color:#004797">모바일 시스템</h2>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="row">
        <div class="col-md-12">
            <div class="card">
                <div class="card-body">
                    <h4 class="text-center m-b-10">환영합니다. <span style="color:#00AB55">시스템에 로그인해 주세요</span></h4>
                    <div class="form-floating mb-4 id">
                        <input type="text" class="form-control" id="userId" onkeyup="enterbe()" placeholder="UserID"
                               style="font-size: 20px">
                        <label for="userId" style="font-size: 20px">User ID</label>
                        <span id="idchk"></span>
                    </div>
                    <div class="form-floating mb-3 pw">
                        <input type="password" class="form-control" id="psWd" onkeyup="enterkey()"
                               placeholder="Password" style="font-size: 20px">
                        <label for="psWd" style="font-size: 20px">Password</label>
                        <span id="pwchk"></span>
                        <div class="eyes">
                            <i class="fa fa-eye fa-lg"></i>
                        </div>
                    </div>
                    <div class="d-flex flex-row justify-content-between mb-2" style="width: 100%; align-items: center;">
                        <div class="d-flex flex-row justify-content-start pl-4" style="font-size: 30px;">
                            <div class="form-check form-switch mb-2" id="pwaa" style="display: none; font-size: 17px; color: red;">
                                아이디 또는 비밀번호를 확인하세요.
                            </div>
                        </div>
                        <div>
                            <a href="#" data-bs-toggle="modal" data-bs-target="#login_info" class="text-dark" style="font-size: 20px;">
                                비밀번호 찾기
                            </a>
                        </div>
                    </div>
                    <div class="font-bold mb-2" style="text-align: right;">
                        <a href="#" data-bs-toggle="modal" data-bs-target="#add_user" style="font-size: 20px;color:#00AB55">
                            계정 정보가 없으신가요?
                        </a>
                    </div>
                    <a href="#" onclick="javascript: login();" style="width: 100%; font-size: 25px;"
                       class="btn btn-dark rounded-4" id="loginBtn">로그인</a>
                </div>
            </div>
        </div>
    </div>
</div>

<!-- Modal -->
<div id="login_info" class="modal fade" tabindex="-1" aria-labelledby="exampleModalCenterTitle" aria-modal="true"
     role="dialog">
    <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h3 id="login_infoLabel" class="text-purple-800 font-bold">비밀번호 찾기</h3>
                <img src="resources/static/images/logos/logo_gajo.png" alt="logo" class="mr-4"
                     style="width: 111px; height: 43px">
            </div>
            <div class="modal-body">
                <p>시스템 관리자에게 연락하여 로그인 정보를 확인 하시기 바랍니다.</p>
                <p>- 시스템 관리자 : 에코시스텍 김구현</p>
                <p>- 관리자 연락처 : <span class="mr-3">Tel. 010-3220-7196</span></p>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-primary" data-bs-dismiss="modal" style="width: 100%;">확인</button>
            </div>
        </div>
    </div>
</div>
<div id="add_user" class="modal fade" tabindex="-1" aria-labelledby="exampleModalCenterTitle" aria-modal="true"
     role="dialog">
    <div class="modal-dialog modal-dialog-centered" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h3 id="add_userLabel" class="text-purple-800 font-bold">신규 계정 생성</h3>
                <img src="resources/static/images/logos/logo_gajo.png" alt="logo" class="mr-4"
                     style="width: 111px; height: 43px">
            </div>
            <div class="modal-body">
                <p>시스템 관리자에게 연락하여 새로운 사용자 계정 생성을 요청하시기 바랍니다.</p>
                <p>신규 계정 정보를 부여받은 후 시스템에 접속 하시기 바랍니다.</p>
                <p>- 시스템 관리자 : 에코시스텍 김구현</p>
                <p>- 관리자 연락처 : <span class="mr-3">Tel. 010-3220-7196</span></p>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-primary" data-bs-dismiss="modal" style="width: 100%;">확인</button>
            </div>
        </div>
    </div>
</div>

</body>
<script src="resources/static/js/main/plugins/popper.min.js"></script>
<script src="resources/static/js/main/plugins/simplebar.min.js"></script>
<script src="resources/static/js/main/plugins/bootstrap.min.js"></script>
<script src="resources/static/js/main/config.js"></script>
<script>
    $(function () {
        // 눈표시 클릭 시 패스워드 보이기
        $('.eyes').on('click', function () {
            $('.pw').toggleClass('active');
            if ($('.pw').hasClass('active') == true) {
                $(this).find('.fa-eye').attr('class', "fa fa-eye-slash fa-lg").parents('.pw').find('#psWd').attr('type', "text");
            } else {
                $(this).find('.fa-eye-slash').attr('class', "fa fa-eye fa-lg").parents('.pw').find('#psWd').attr('type', 'password');
            }
        });

        $("#id_box").keyup(function () {
            $("#idchk").empty();
        });

        $("#pw_box").keyup(function () {
            $("#pwchk").empty();
            if (e.which == 13 || e.keyCode == 13) {
                $("#loginBtn").trigger('click');
            }
        });
        /*
                $("#pw_box").bind("keydown", function(e){
                    if (e.which == 13 || e.keyCode == 13) {
                        $("#loginBtn").trigger('click');
                        return false; // 이벤트 전파 방지
                    }
                });*/

        // 로그인 정보 기억(id 쿠키처리)
        let idCookie = getCookie("id");
        if (idCookie !== undefined)
            $('#logchk').attr("checked", true);

        $('#id_box').val(idCookie);
        $('#logchk').on('click', function () {
            console.log($('#logchk:checked').val())
            if ($('#logchk:checked').val() == 'on') {
                rememberId();
            } else {
                forgetId();
            }
        })
    });

    function setCookie(name, value, exp) {
        let date = new Date();
        date.setTime(date.getTime() + exp * 24 * 60 * 60 * 1000);
        document.cookie = name + '=' + escape(value) + ';expires=' + date.toUTCString() + ';path=1';
    }

    function getCookie(name) {
        const value = `; ${document.cookie}`;
        const parts = value.split(`; ${name}=`);
        if (parts.length === 2) return unescape(parts.pop()).split(';').shift();
    }

    function rememberId() {
        id = $('#id_box').val().trim();
        setCookie("id", id, 30);
    }

    function forgetId() {
        setCookie("id", '', -1);
    }

    function enterbe() {
        if (window.event.keyCode == 13) {
            $("#psWd").focus();
        }
    }

    function enterkey() {
        if (window.event.keyCode == 13) {
            $("#loginBtn").trigger('click');
        }
    }

    function login() {
        if ($("#id_box").val() == "") {
            $("#idchk").text("아이디를 입력하세요.");
            $("#id_box").focus();
            $('#idchk').css("color", "red");
            return false;
        } else if ($("#pw_box").val() == "") {
            $("#pwchk").text("비밀번호를 입력하세요.");
            $("#pw_box").focus();
            $('#pwchk').css("color", "red");
            return false;
        } else {
            let log = $("input[id='logchk']").is(":checked"); // 로그인 사용 유지 체크 여부 true/false
            $.ajax({
                url: "login",
                type: "POST",
                data: {id: $("#userId").val(), pw: $("#psWd").val(), log: log},
                datatype: "json",
                success: function (data) {
                    if (data == 'f')
                        $("#pwaa").show();
                    else {
                        $.ajax({
                            url: 'http://112.185.134.95/gajoWeb/loginProcess',// "loginProcess",
                            type: "POST",
                            data: {login_id: $("#userId").val(), login_pw: $("#psWd").val(), log: log},
                            datatype: "json",
                            success: function (data) {
                                window.location.href = 'oisPage1';
                            },
                            error: function (request, status, error) {
                            }
                        });
                    }
                },
                error: function (request, status, error) {
                }
            });
        }
    }

</script>
</html>
