<%@ page contentType="text/html;charset=UTF-8" language="java" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=0, minimal-ui" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="author" content="CodedThemes" />

  <link rel="icon" href="resources/static/images/favicon.svg" type="image/x-icon" />
  <link rel="stylesheet" href="resources/static/fonts/tabler-icons.min.css" />
  <link rel="stylesheet" href="resources/static/css/main/swiper-bundle.min.css">

  <link rel="stylesheet" href="resources/static/css/main/plugins/animate.min.css" type="text/css" />
  <link rel="stylesheet" href="resources/static/css/main/style.css" id="main-style-link" />
  <link rel="stylesheet" href="resources/static/css/main/style-preset.css" id="preset-style-link" />
  <!-- [Material Icons] https://fonts.google.com/icons -->
  <link rel="stylesheet" href="resources/static/fonts/material.css" />
  <link rel="stylesheet" href="resources/static/fonts/fontawesome.css" />
  <!-- Font Family -->
  <link href='resources/static/fonts/roboto.css?family=Roboto:400,300,100,500,700' rel='stylesheet' type='text/css' id="main-font-link">

  <%--JQUERY--%>
  <script src="resources/static/js/main/jquery.min.js"></script>
  <script src="resources/static/js/main/jszip.min.js"></script>

  <%--JQgrid--%>
  <link rel="stylesheet" href="resources/static/css/main/ui.jqgrid-bootstrap.css">
  <script src="resources/static/js/main/jquery.jqGrid.min.js" type="text/javascript"></script>
  <script src="resources/static/js/main/grid.locale-kr.js" type="text/javascript"></script>

  <!-- HIGHCHART -->
  <script type="text/javascript" src="resources/static/high/highcharts.js"></script>
  <script type="text/javascript" src="resources/static/high/highcharts-more.js"></script>
  <script type="text/javascript" src="resources/static/high/accessibility.js"></script>
  <script type="text/javascript" src="resources/static/high/exporting.js"></script>
  <script type="text/javascript" src="resources/static/high/solid-gauge.js"></script>

  <script type="text/javascript" src="resources/static/js/main/sly.js"></script>
  <script src="resources/static/js/main/swiper-bundle.min.js"></script>


  <style>
    .di{background:black; opacity: 0.3; z-index: 9000; position: absolute; display: none;}
    [data-pc-preset=preset-6] .pc-container {background: none;}
    .card {box-shadow: 3px 3px 3px 3px #ededed;}
    .card-header { padding: 20px !important; }
    .card-body { padding: 20px !important; }
  </style>
</head>
<body class="landing-page" data-pc-preset="preset-6" style="width: 100%; height: 100%;">
<!-- [ Pre-loader ] start -->
  <div class="loader-bg" style="position: fixed; overflow: hidden">
    <div class="loader-track">
      <div class="loader-fill"></div>
    </div>
  </div>
<!-- [ Pre-loader ] End -->

<div class="di" style="height: 0">
  <div class="contents text-primary" style="width: 3rem; height: 3rem" role="status">
    <span class="sr-only">Loading...</span>
  </div>
</div>

<jsp:include page="header.jsp"/>
<jsp:include page="section.jsp"/>
<%--<jsp:include page="footer.jsp"/>--%>
</body>
<script>
  function spiner(){
    let fullHeight = $(document).height();
    let fullWidth  = window.document.body.clientWidth;
    if(!$('.contents').hasClass('spinner-border')){
      $('.contents').addClass('spinner-border');
      $('.di').css({'display':'flex','justify-content':'center','align-items':'center','width' : fullWidth ,'height': fullHeight});
    }
  }

  function close() {
    if($('.contents').hasClass('spinner-border')){
      $('.contents').removeClass('spinner-border');
      $('.di').css({'display':'none'});
    }
  }

  /** 대시보드 전체보기 클릭 **/
  $('#totalBtn').on('click',function(){
    $('.accordion-collapse').addClass('show');
  });

</script>
<script src="resources/static/js/main/plugins/popper.min.js"></script>
<script src="resources/static/js/main/plugins/simplebar.min.js"></script>
<script src="resources/static/js/main/plugins/bootstrap.min.js"></script>
<script src="resources/static/js/main/config.js"></script>
<script src="resources/static/js/main/pcoded.js"></script>
<script src="resources/static/js/main/layoutTheme.js"></script>

</html>
