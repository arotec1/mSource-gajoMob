<%@ page contentType="text/html;charset=UTF-8" language="java" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="ko">
<head>
    <style>
        .animated-text{
            max-width: 400px;
            height: 43px;
            overflow: hidden;
            border: 1px solid #ccc;
            border-radius: 10px;
        }
        .line{
            text-align: left;
            font-size: 14px;
            line-height: 43px;
        }
        .modal-backdrop {
            z-index: 1026 !important;
        }

        .pw_new { position: relative; }
        .pw_new .eyes {
            position: absolute;
            top: 20px;
            bottom: 0;
            right: 15px;
            height: 30px;
            font-size: 15px !important;
            cursor: pointer;
            opacity: 0.4;
        }
        .fa-lg { font-size: 18px !important; }

        .form-floating > .form-control, .form-floating > .form-control-plaintext, .form-floating > .form-select{
            height: calc(3.5rem + 2px);
        }
        .pc-header .pc-mega-menu .pc-mega-dmenu{
            transform: none !important;
            left: auto !important;
            right: 20px !important;
            padding: 10px;
            border-radius: 10px;
        }
    </style>
</head>
<body>
<%
    String user = (String) session.getAttribute("user");
    String dept = (String) session.getAttribute("dept");
%>
<input type="hidden" id="user" value="<%=user%>">
<input type="hidden" id="dept" value="<%=dept%>">
<header class="pc-header">
    <div class="m-header justify-content-around">
        <div class="pc-h-item justify-content-center">
            <a href="#" class="pc-head-link head-link-secondary m-0" id="sidebar-hide" style="transform: scale(1.5);">
                <i class="ti ti-menu-2"></i>
            </a>
        </div>
    </div>
    <div class="header-wrapper flex-row align-items-center"> <!-- [Mobile Media Block] start -->
        <div class="pc-mob-drp">
            <ul class="list-unstyled">
                <li class="pc-h-item header-mobile-collapse">
                    <a href="#" class="pc-head-link head-link-secondary ms-0" id="mobile-collapse" style="transform: scale(1.5);">
                        <i class="ti ti-menu-2"></i>
                    </a>
                </li>
            </ul>
        </div>
        <a class="me-auto m-l-10" href="startPage" target="_self"><img src="resources/static/images/logos/stack.png" alt="ECOT_로고" style="height: 20px;"></a>
        <div class="pc-mob-drp">
            <ul class="list-unstyled">
                <li class="pc-h-item">
                    <a href="#" class="pc-head-link head-link-primary" onclick="javascript:Android.qron();" style="transform: scale(1.5);">
                        <i class="ti ti-qrcode"></i>
                    </a>
                </li>
            </ul>
        </div>
    </div>
    <!-- Modal -->
    <div id="pwChange" class="modal fade" tabindex="-1" aria-labelledby="exampleModalCenterTitle" aria-modal="true" role="dialog">
        <div class="modal-dialog modal-dialog-centered" role="document">
            <div class="modal-content">
                <div class="modal-header">
                    <div class="d-flex flex-column justify-content-start align-items-start">
                        <h3 id="pwChange_title" class="text-purple-800 font-bold">비밀번호 변경</h3>
                        <h5 class="text-gray-600">새로운 비밀번호를 입력해 주세요</h5>
                    </div>
                    <img src="resources/static/images/logos/logo_gajo.png" alt="logo" class="mr-4" style="width: 111px; height: 43px">
                    <i class="ti ti-x f-20"></i>
                </div>
                <div class="modal-body">
                    <div class="form-floating mb-3 pw_new">
                        <input type="password" class="form-control" id="newPw" placeholder="비밀번호">
                        <label for="newPw">비밀번호</label>
                        <span id="pwchk"></span>
                        <div class="eyes">
                            <i class="fa fa-eye fa-lg"></i>
                        </div>
                    </div>
                    <div class="form-floating pw_new">
                        <input type="password" class="form-control" id="newPwChk" placeholder="비밀번호 확인">
                        <label for="newPwChk">비밀번호 확인</label>
                        <span id="pwchk2"></span>
                    </div>
                </div>
                <div class="modal-footer d-flex flex-row">
                    <button type="button" class="btn btn-light-primary mr-10">비밀번호 변경</button>
                    <button type="button" class="btn btn-light-danger">취소</button>
                </div>
            </div>
        </div>
    </div>
</header>
</body>
<script>

    //window.httplot = 'http://arotec.asuscomm.com:9090/';
    //window.httplot = 'http://100.100.100.108/';
    window.httplot = 'http://112.185.134.95/'

    // 눈표시 클릭 시 패스워드 보이기
    $('.eyes').on('click',function(){
        $('.pw_new').toggleClass('active');
        if( $('.pw_new').hasClass('active') == true ){
            $(this).find('.fa-eye').attr('class',"fa fa-eye-slash fa-lg").parents('.pw_new').find('#newPw').attr('type',"text");
        }else{
            $(this).find('.fa-eye-slash').attr('class',"fa fa-eye fa-lg").parents('.pw_new').find('#newPw').attr('type','password');
        }
    });

    $("#search").keypress(function(e){
        if(e.keyCode == 13){
            e.preventDefault();
            location.href = "favoriteDtl";
        }
    });

</script>
</html>
