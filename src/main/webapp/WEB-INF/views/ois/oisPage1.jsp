<%@ page contentType="text/html;charset=UTF-8" language="java" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html lang="ko">
<head>
    <title>운영현황</title>
</head>
<body>
<style>
    .apexcharts-yaxis-title {
        opacity: 0;
    }
</style>
<div class="row">
    <div class="col">
        <h3 class="font-bold p-t-5 p-b-5">운영현황</h3>
    </div>
</div>
<div class="row">
    <div class="col">
        <div class="card">
            <div class="card-body">
                <div class="row m-b-10">
                    <div class="col">
                        <h4 class="font-bold">유입유량</h4>
                    </div>
                    <div class="col-auto d-flex flex-row justify-content-end align-items-center" id="input_flow">
                        <i class="ti ti-clock m-r-10 f-16"></i>
                        <h4 class="font-bold text-gray-600 m-r-10 mb-0" id="tm1">00:00</h4>
                        <span class="badge rounded-pill bg-success p-1">정상</span>
                    </div>
                </div>
                <div class="row">
                    <div class="col-xl-5 col-sm-12 d-flex flex-row justify-content-around align-items-baseline">
                        <div class="d-flex flex-row">
                            <h2 class="font-bold" id="flowVal1">0</h2>
                            <h3 class="font-bold">㎥/hr</h3>
                        </div>
                        <div class="d-flex flex-row align-items-baseline">
                            <div class="m-r-10 bg-light-success" style="border-radius: 50%; padding: 5px 8px;" id="flowrate1image">
                                <i class="ti ti-trending-up" id="flowrate1icon"></i>
                            </div>
                            <h5 class="m-r-10" id="flowrate1">0%</h5>
                        </div>
                        <h6 class="text-gray-600 m-t-20">지난주 평균 대비</h6>
                    </div>
                    <div class="col-xl-7 col-md-12">
                        <div id="chart1"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
<div class="row">
    <div class="col">
        <div class="card">
            <div class="card-body">
                <div class="row m-b-10">
                    <div class="col">
                        <h4 class="font-bold">방류유량</h4>
                    </div>
                    <div class="col-auto d-flex flex-row justify-content-end align-items-center" id="output_flow">
                        <i class="ti ti-clock m-r-10 f-16"></i>
                        <h4 class="font-bold text-gray-600 m-r-10 mb-0" id="tm2">00:00</h4>
                        <span class="badge rounded-pill bg-success p-1">정상</span>
                    </div>
                </div>
                <div class="row">
                    <div class="col-xl-5 col-sm-12 d-flex flex-row justify-content-around align-items-baseline">
                        <div class="d-flex flex-row">
                            <h2 class="font-bold" id="flowVal2">0</h2>
                            <h3 class="font-bold">㎥/hr</h3>
                        </div>
                        <div class="d-flex flex-row align-items-baseline">
                            <div class="m-r-10 bg-light-success" style="border-radius: 50%; padding: 5px 8px;" id="flowrate2image">
                                <i class="ti ti-trending-up" id="flowrate2icon"></i>
                            </div>
                            <h5 class="m-r-10" id="flowrate2">0%</h5>
                        </div>
                        <h6 class="text-gray-600 m-t-20">지난주 평균 대비</h6>
                    </div>
                    <div class="col-xl-7 col-md-12">
                        <div id="chart2"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
<div class="row">
    <div class="col">
        <div class="card">
            <div class="card-body">
                <div class="row m-b-10">
                    <div class="col">
                        <h4 class="font-bold">방류수질현황</h4>
                    </div>
                    <div class="col-auto d-flex flex-row justify-content-end align-items-center" id="tocVal">
                        <i class="ti ti-clock m-r-10 f-16"></i>
                        <h4 class="font-bold text-gray-600 m-r-10 mb-0" id="tm3">00:00</h4>
                        <span class="badge rounded-pill bg-success p-1">정상</span>
                    </div>
                </div>
                <div class="row">
                    <div class="col-md-12">
                        <div id="chart3"></div>
                    </div>
                      <div class="col-md-12">
                        <div id="chart4"></div>
                    </div>
                </div>
                <div class="row">
                      <div class="col-md-12">
                        <div id="chart5"></div>
                    </div>
                      <div class="col-md-12">
                        <div id="chart6"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
<!--<div class="row">
    <div class="col">
        <div class="card">
            <div class="card-body">
                <div class="row m-b-10">
                    <div class="col">
                        <h4 class="font-bold">SS</h4>
                    </div>
                    <div class="col d-flex flex-row justify-content-end align-items-center" id="ssVal">
                        <i class="ti ti-clock m-r-10 f-16"></i>
                        <h4 class="font-bold text-gray-600 m-r-10 mb-0" id="tm4">00:00</h4>
                        <span class="badge rounded-pill bg-success p-1">정상</span>
                    </div>
                </div>
                <div class="row">
                    <div class="col">
                        <div id="chart4"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
<div class="row">
    <div class="col">
        <div class="card">
            <div class="card-body">
                <div class="row m-b-10">
                    <div class="col">
                        <h4 class="font-bold">TN</h4>
                    </div>
                    <div class="col d-flex flex-row justify-content-end align-items-center" id="tnVal">
                        <i class="ti ti-clock m-r-10 f-16"></i>
                        <h4 class="font-bold text-gray-600 m-r-10 mb-0" id="tm5">00:00</h4>
                        <span class="badge rounded-pill bg-success p-1">정상</span>
                    </div>
                </div>
                <div class="row">
                    <div class="col">
                            <div id="chart5"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
<div class="row">
    <div class="col">
        <div class="card">
            <div class="card-body">
                <div class="row m-b-10">
                    <div class="col">
                        <h4 class="font-bold">TP</h4>
                    </div>
                    <div class="col d-flex flex-row justify-content-end align-items-center" id="tpVal">
                        <i class="ti ti-clock m-r-10 f-16"></i>
                        <h4 class="font-bold text-gray-600 m-r-10 mb-0" id="tm6">00:00</h4>
                        <span class="badge rounded-pill bg-success p-1">정상</span>
                    </div>
                </div>
                <div class="row">
                    <div class="col">
                        <div id="chart6"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>-->
</body>
<!-- Apex Chart -->
<script src="resources/static/js/main/plugins/apexcharts.min.js"></script>
<script src="resources/static/js/ois/oisPage1.js"></script>
</html>
