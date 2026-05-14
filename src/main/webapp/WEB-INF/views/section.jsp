<%@ page contentType="text/html;charset=UTF-8" language="java" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="ko">
<%
    String user = (String) session.getAttribute("user");
    String dept = (String) session.getAttribute("dept");
%>
<head>
    <style>
        [data-pc-preset=preset-6] .nav-pills .nav-link.active, [data-pc-preset=preset-6] .nav-pills .show>.nav-link{
            background: none;
            padding: 3px;
            border-radius: 0;
            color:#000;
        }
        [data-pc-preset=preset-6] .nav-pills .nav-link.active:hover, [data-pc-preset=preset-6] .nav-pills .nav-link.active:focus, [data-pc-preset=preset-6] .nav-pills .show>.nav-link:hover, [data-pc-preset=preset-6] .nav-pills .show>.nav-link:focus{
            color:#000;
        }
        .nav-link{
            padding: 3px;
            border-radius: 0;
        }
        .nav-link.active{
            border-bottom: 1px solid #44a58d;
            color:#000;
        }
    </style>
</head>
<body>
<!-- [ Sidebar Menu ] start -->
<nav class="pc-sidebar">
    <div class="navbar-wrapper">
        <div class="m-header" style="padding: 16px 18px">
            <div class="d-flex flex-row justify-content-center align-items-center">
                <a href="startPage" class="b-brand d-flex flex-row justify-content-center align-items-end" target="_self">
                    <img src="resources/static/images/logos/logo_ecoT.png" alt="EcoT로고" class="logo logo-lg" style="height:25px;">
                    <h4 class="f-w-600 mb-0">에코티 스마트 플렛폼</h4>
                </a>
            </div>
        </div>
        <div class="d-flex flex-row justify-content-between align-items-baseline bg-gray-100 rounded-start p-3" style="margin-left: 16px;">
            <div class="d-flex flex-column justify-content-center align-items-center">
                <h4 class="font-bold"><%=user%></h4>
                <h5 class="font-bold text-gray-600 mb-0"><%=dept%></h5>
            </div>
            <div class="d-flex flex-column">
                <h5 style="text-align: right"><!--<i class="ti ti-clock m-r-10"></i>--><font id="ltime"></font></h5>
                <div class="d-flex flex-row justify-content-center align-items-center">
                    <a href="/mujuMob" class="mb-0 m-r-20">로그아웃</a>
                    <a href="setting"><i class="ti ti-settings f-20"></i></a>
                </div>
            </div>
        </div>
        <div class="navbar-content">
            <ul class="pc-navbar" id="mainMenu">
               <!-- <li class="pc-item">
                    <a href="startPage" class="pc-link" target="_self">
                        <span class="pc-micon"><i class="ti ti-dashboard"></i></span>
                        <span class="pc-mtext">시작화면</span>
                    </a>
                </li>-->
                <li class="pc-item">
                    <a href="oisPage1" class="pc-link" target="_self">
                        <span class="pc-micon"><i class="ti ti-template"></i></span>
                        <span class="pc-mtext">운영현황</span>
                    </a>
                </li>
                <li class="pc-item">
                    <a href="prcsPage1" class="pc-link" target="_self">
                        <span class="pc-micon"><i class="ti ti-inbox"></i></span>
                        <span class="pc-mtext">공정감시</span>
                    </a>
                </li>
                <li class="pc-item">
                    <a href="favorite" class="pc-link" target="_self">
                        <span class="pc-micon"><i class="ti ti-chart-bar"></i></span>
                        <span class="pc-mtext">즐겨찾기</span>
                    </a>
                </li>
                <li class="pc-item pc-hasmenu pc-trigger"> <%-- pc-trigger로 바로 보이게 block처리 --%>
                    <a href="javascript:void(0)" class="pc-link">
                        <span class="pc-micon"><i class="ti ti-device-analytics"></i></span>
                        <span class="pc-mtext">자산관리</span>
                        <span class="pc-arrow"><i class="ti ti-chevron-right"></i></span>
                    </a>
                    <ul class="pc-submenu">
                        <li class="pc-item"><a class="pc-link" target="_self" href="fmsPage1">자산정보</a></li>
                        <li class="pc-item"><a class="pc-link" target="_self" href="#" onclick="javascript:Android.qron();">QR검색</a></li>
                    </ul>
                </li>
                <li class="pc-item">
                    <a href="notice" class="pc-link" target="_self">
                        <span class="pc-micon"><i class="ti ti-ad-2"></i></span>
                        <span class="pc-mtext">공지사항</span>
                    </a>
                </li>
                <li class="pc-item">
                    <a href="contact" class="pc-link" target="_self">
                        <span class="pc-micon"><i class="ti ti-phone"></i></span>
                        <span class="pc-mtext">비상연락망</span>
                    </a>
                </li>
                <li class="pc-item">
                    <a href="alramPage1" class="pc-link" target="_self">
                        <span class="pc-micon"><i class="ti ti-bell-ringing"></i></span>
                        <span class="pc-mtext">알림조회</span>
                    </a>
                </li>
            </ul>
        </div>
    </div>
</nav>
<input type="hidden" id="p_dark_mode">
<input type="hidden" class="footer-wrapper">
<!-- [ Sidebar Menu ] end -->
<!-- [ Main Content ] start -->
<div class="pc-container" style="top:60px;">
    <div class="pc-content">
        <!-- [ Main Content ] start -->
        <jsp:include page="${section}"/>
        <!-- [ Main Content ] end -->
    </div>
</div>
<!-- [ Main Content ] end -->
</body>
<script>
    let path = document.location.pathname;
    let str = path.split("/")
    let urlNum = str.length-1;
    //$('.navbar-content').find('a[href="' + str[urlNum] + '"]').parents('li').addClass('active');
    let admin = ['userListM','authorM','groupM' ,'connect','comCodeM','standardTagM','designFacM','proM','tagLM','alramM'];
    for(let i=0;i<admin.length;i++){
        if(str[urlNum]==admin[i]){
            $('#mainMenu').css('display','none');
            $('#adminMenu').css('display','block');
        }
    }
</script>
</html>
