$(function (){
	 inits();
	 setInterval(() => inits(), 60000);
});

let url = 'getTag';

Highcharts.setOptions({
    lang: {
        thousandsSep: ','
    }
});

function calculatePercentageDifferenceWithSign(a, b) {
    if (a === 0) {
        if (b === 0) {
            return "-"; // 두 값이 모두 0인 경우, 차이가 없음
        } else {
            return "-"; // a가 0이고 b가 0이 아닌 경우, b의 값을 반환
        }
    }

    // 절대값을 사용하여 두 값의 차이를 계산
    var absoluteDifference = Math.abs(b - a);

    // 백분율로 변환하고 소수점 한자리수까지 표시
    var percentageDifference = ((absoluteDifference / Math.abs(a)) * 100).toFixed(1);

    // A가 B보다 큰 경우 "+"를 붙이고 그렇지 않으면 "-"를 붙여 반환
    var result = a > b ? "+" + percentageDifference + "%" : "-" + percentageDifference + "%";

    return result;
}


function inits() {
		$.ajax({
        url : window.httplot + 'jnapi/api/?api=syncmob',
        success : function (res) {

            var currentDate = new Date();

            var year = currentDate.getFullYear();
            var month = ("0" + (currentDate.getMonth() + 1)).slice(-2);
            var day = ("0" + currentDate.getDate()).slice(-2);
            var hours = ("0" + currentDate.getHours()).slice(-2);
            var minutes = ("0" + currentDate.getMinutes()).slice(-2);

            var formattedTime = year + "." + month + "." + day + " " + hours + ":" + minutes;

			//var formattedTime = hours + ":" + minutes;
			$("#tm1").text(formattedTime);
			$("#tm2").text(formattedTime);
			$("#tm3").text(formattedTime);
			$("#tm4").text(formattedTime);
			$("#tm5").text(formattedTime);
			$("#tm6").text(formattedTime);
		
			
			var v = res[0];
			
			$("#flowVal1").text(v['F_I_VAL']);
			$("#flowVal2").text(v['F_O_VAL']);
			
			$("#flowrate1").text('-');
			$("#flowrate2").text('-');
			
			$("#flowrate1image").removeClass('bg-light-danger');
			$("#flowrate2image").removeClass('bg-light-danger');
			
			$("#flowrate1image").removeClass('bg-light-success');
			$("#flowrate2image").removeClass('bg-light-success');
			
			$("#flowrate1icon").removeClass('ti-trending-down');
			$("#flowrate2icon").removeClass('ti-trending-down');
			
			$("#flowrate1icon").removeClass('ti-trending-up');
			$("#flowrate2icon").removeClass('ti-trending-up');
			
			
			
			$("#flowrate1image").addClass('bg-light-success');
			$("#flowrate2image").addClass('bg-light-success');
			
			$("#flowrate1icon").addClass('ti-trending-up');
			$("#flowrate2icon").addClass('ti-trending-up');
			 
			  
			 
			try {
				$("#flowrate1").text(calculatePercentageDifferenceWithSign(v['F_I_VAL'], v['F_IA_VAL']) + '');
				
				if (v['F_I_VAL'] < v['F_IA_VAL']) {
					$("#flowrate1image").removeClass('bg-light-success');
					$("#flowrate1icon").removeClass('ti-trending-up');
					$("#flowrate1image").addClass('bg-light-danger');
					$("#flowrate1icon").addClass('ti-trending-down');
				}
					
				
			} catch (e) {}
			
			
			try {
				
				$("#flowrate2").text(calculatePercentageDifferenceWithSign(v['F_O_VAL'], v['F_OA_VAL']) + '');
				  
				if (v['F_O_VAL'] < v['F_OA_VAL']) {
					$("#flowrate2image").removeClass('bg-light-success');
					$("#flowrate2icon").removeClass('ti-trending-up');
					$("#flowrate2image").addClass('bg-light-danger');
					$("#flowrate2icon").addClass('ti-trending-down');
				}
			} catch (e) {}
			 
			/*
			$("#flowVal1").text(v['F_I_VAL']);
			$("#flowVal1").text(v['F_I_VAL']);
			$("#flowVal1").text(v['F_I_VAL']);
			$("#flowVal1").text(v['F_I_VAL']);
			$("#flowVal1").text(v['F_I_VAL']);
			$("#flowVal1").text(v['F_I_VAL']);
			*/
			/*
			let output_flow=$('#output_flow');
			let flowVal1=$('#flowVal1');
			let flowVal2=$('#flowVal2');
			let tocVal=$('#tocVal');
			let ssVal=$('#ssVal');
			let tnVal=$('#tnVal');
			let tpVal=$('#tpVal');*/
			
			floatchart(v);
			initChart(v);
        },
        error:function(request,status,error){ 
        }
    }); 
}	
 
/** ApexChart 호출 함수 **/
function floatchart(v) {
    (function () {
        var options = {
            chart: {
                type: 'line',
                height: 110,
                toolbar: {
                    show: false
                },
                width: '100%',
            },
            dataLabels: {
                enabled: true,
                style: {
                  fontSize: '15px'
                },
                background: {
                    enabled: true,
                    padding: 12,
                }
            },
            colors: ['#B39DDB'],
            stroke: {
                curve: 'straight',
                width: 2
            },
            series: [
                {
                    name: '유입하수량',
                    data: [v['F_I_3_VAL'], v['F_I_2_VAL'], v['F_I_1_VAL']]
                }
            ],
            grid: {show: false},
            xaxis: {
                labels: {
                    show: true,
                    style: {
                        colors: '#c0c0c0',
                        fontSize: '15px'
                    }
                },
                categories: [v['F_I_3_TIME'], v['F_I_2_TIME'], v['F_I_1_TIME']]
            },
            yaxis: {
                labels: {
                    show: true,
                    style: {
                        colors: '#c0c0c0',
                        fontSize: '15px',
                        cssClass: 'apexcharts-yaxis-title'
                    }
                },
            },
            tooltip: {
                theme: 'dark',
                style: {
                    fontSize: '15px' // 툴팁 안 텍스트의 크기 지정
                },
                fixed: {
                    enabled: false
                },
                x: {
                    show: false
                },
                y: {
                    title: {
                        formatter: function (seriesName) {
                            return '유입하수량 :';
                        }
                    }
                },
            }
        };
        var chart = new ApexCharts(document.querySelector('#chart1'), options);
        chart.render();
    })();

    (function () {
        var options = {
            chart: {
                type: 'line',
                height: 110,
                toolbar: {
                    show: false
                },
                width: '100%',
            },
            dataLabels: {
                enabled: true,
                style: {
                    fontSize: '15px'
                },
                background: {
                    enabled: true,
                    padding: 12,
                }
            },
            colors: ['#B39DDB'],
            stroke: {
                curve: 'straight',
                width: 2
            },
            series: [
                {
                    name: '방류하수량',
                    data: [v['F_O_3_VAL'], v['F_O_2_VAL'], v['F_O_1_VAL']]
                }
            ],
            grid: {show: false},
            xaxis: {
                labels: {
                    show: true,
                    style: {
                        colors: '#c0c0c0',
                        fontSize: '15px'
                    }
                },
                categories: [v['F_O_3_TIME'], v['F_O_2_TIME'], v['F_O_1_TIME']]
            },
            yaxis: {
                labels: {
                    show: true,
                    style: {
                        colors: '#c0c0c0',
                        fontSize: '15px',
                        cssClass: 'apexcharts-yaxis-title'
                    }
                },
            },
            tooltip: {
                theme: 'dark',
                style: {
                    fontSize: '15px' // 툴팁 안 텍스트의 크기 지정
                },
                fixed: {
                    enabled: false
                },
                x: {
                    show: false
                },
                y: {
                      title: {
                        formatter: function (seriesName) {
                            return '방류하수량 :';
                        }
                    }
                },
            }
        };
        var chart = new ApexCharts(document.querySelector('#chart2'), options);
        chart.render();
    })();
}

/** highChart 데이터 불러오는 함수 **/
function chartData(){

}

/** highChart 호출 함수 **/
function initChart(v){
    let guage1 = Highcharts.chart('chart3', {
        chart: {
            type: 'gauge',
            plotBackgroundColor: null,
            plotBackgroundImage: null,
            plotBorderWidth: 0,
            plotShadow: false,
            height: '60%',
        },
        exporting: {
            enabled: false
        },
        credits: {enabled: false},//highchart 워터마크 숨김처리
        title: {
            text: ''
        },
        pane: {
            startAngle: -90,
            endAngle: 89.9,
            background: null,
            center: ['50%', '75%'],
            size: '110%'
        },
        yAxis: {
            min: 0,
            max: 30,
            tickPixelInterval: 72,
            tickPosition: 'inside',
            tickColor: Highcharts.defaultOptions.chart.backgroundColor || '#FFFFFF',
            tickLength: 20,
            tickWidth: 2,
            minorTickInterval: null,
            labels: {
                distance: 20,
                style: {
                    fontSize: '14px'
                }
            },
            lineWidth: 0,
            plotBands: [{
                from: 0,
                to: 15,
                color: '#55BF3B', // green
                thickness: 20
            }, {
                from: 15,
                to: 25,
                color: '#DDDF0D', // yellow
                thickness: 20
            }, {
                from: 25,
                to: 30,
                color: '#DF5353', // red
                thickness: 20
            }]
        },
        series: [{
            name: 'TOC',
            data: [v['TOC_VAL']],
            tooltip: {
                valueSuffix: ' mg/L'
            },
            dataLabels: {
                format: 'TOC {y} mg/L',
                borderWidth: 0,
                color: (
                    Highcharts.defaultOptions.title &&
                    Highcharts.defaultOptions.title.style &&
                    Highcharts.defaultOptions.title.style.color
                ) || '#333333',
                style: {
                    fontSize: '16px'
                }
            },
            dial: {
                radius: '80%',
                backgroundColor: 'gray',
                baseWidth: 12,
                baseLength: '0%',
                rearLength: '0%'
            },
            pivot: {
                backgroundColor: 'gray',
                radius: 6
            }

        }]

    });

    let guage2 = Highcharts.chart('chart4', {
        chart: {
            type: 'gauge',
            plotBackgroundColor: null,
            plotBackgroundImage: null,
            plotBorderWidth: 0,
            plotShadow: false,
            height: '60%',
        },
        exporting: {
            enabled: false
        },
        credits: {enabled: false},//highchart 워터마크 숨김처리
        title: {
            text: ''
        },
        pane: {
            startAngle: -90,
            endAngle: 89.9,
            background: null,
            center: ['50%', '75%'],
            size: '110%'
        },
        yAxis: {
            min: 0,
            max: 15,
            tickPixelInterval: 90,
            tickPosition: 'inside',
            tickColor: Highcharts.defaultOptions.chart.backgroundColor || '#FFFFFF',
            tickLength: 20,
            tickWidth: 2,
            minorTickInterval: null,
            labels: {
                distance: 20,
                style: {
                    fontSize: '14px'
                }
            },
            lineWidth: 0,
            plotBands: [{
                from: 0,
                to: 7,
                color: '#55BF3B', // green
                thickness: 20
            }, {
                from: 7,
                to: 10,
                color: '#DDDF0D', // yellow
                thickness: 20
            }, {
                from: 10,
                to: 15,
                color: '#DF5353', // red
                thickness: 20
            }]
        },
        series: [{
            name: 'SS',
            data: [v['SS_VAL']],
            tooltip: {
                valueSuffix: ' mg/L'
            },
            dataLabels: {
                format: 'SS {y} mg/L',
                borderWidth: 0,
                color: (
                    Highcharts.defaultOptions.title &&
                    Highcharts.defaultOptions.title.style &&
                    Highcharts.defaultOptions.title.style.color
                ) || '#333333',
                style: {
                    fontSize: '16px'
                }
            },
            dial: {
                radius: '80%',
                backgroundColor: 'gray',
                baseWidth: 12,
                baseLength: '0%',
                rearLength: '0%'
            },
            pivot: {
                backgroundColor: 'gray',
                radius: 6
            }
        }]
    });

    let guage3 = Highcharts.chart('chart5', {
        chart: {
            type: 'gauge',
            plotBackgroundColor: null,
            plotBackgroundImage: null,
            plotBorderWidth: 0,
            plotShadow: false,
            height: '60%',
        },
        exporting: {
            enabled: false
        },
        credits: {enabled: false},//highchart 워터마크 숨김처리
        title: {
            text: ''
        },
        pane: {
            startAngle: -90,
            endAngle: 89.9,
            background: null,
            center: ['50%', '75%'],
            size: '110%'
        },
        yAxis: {
            min: 0,
            max: 30,
            tickPixelInterval: 90,
            tickPosition: 'inside',
            tickColor: Highcharts.defaultOptions.chart.backgroundColor || '#FFFFFF',
            tickLength: 20,
            tickWidth: 2,
            minorTickInterval: null,
            labels: {
                distance: 20,
                style: {
                    fontSize: '14px'
                }
            },
            lineWidth: 0,
            plotBands: [{
                from: 0,
                to: 15,
                color: '#55BF3B', // green
                thickness: 20
            }, {
                from: 15,
                to: 20,
                color: '#DDDF0D', // yellow
                thickness: 20
            }, {
                from: 20,
                to: 30,
                color: '#DF5353', // red
                thickness: 20
            }]
        },
        series: [{
            name: 'TN',
            data: [v['TN_VAL']],
            tooltip: {
                valueSuffix: ' mg/L'
            },
            dataLabels: {
                format: 'TN {y} mg/L',
                borderWidth: 0,
                color: (
                    Highcharts.defaultOptions.title &&
                    Highcharts.defaultOptions.title.style &&
                    Highcharts.defaultOptions.title.style.color
                ) || '#333333',
                style: {
                    fontSize: '16px'
                }
            },
            dial: {
                radius: '80%',
                backgroundColor: 'gray',
                baseWidth: 12,
                baseLength: '0%',
                rearLength: '0%'
            },
            pivot: {
                backgroundColor: 'gray',
                radius: 6
            }
        }]
    });

    let guage4 = Highcharts.chart('chart6', {
        chart: {
            type: 'gauge',
            plotBackgroundColor: null,
            plotBackgroundImage: null,
            plotBorderWidth: 0,
            plotShadow: false,
            height: '60%',
        },
        exporting: {
            enabled: false
        },
        credits: {enabled: false},//highchart 워터마크 숨김처리
        title: {
            text: ''
        },
        pane: {
            startAngle: -90,
            endAngle: 89.9,
            background: null,
            center: ['50%', '75%'],
            size: '110%'
        },
        yAxis: {
            min: 0,
            max: 1,
            tickPixelInterval: 100,
            tickPosition: 'inside',
            tickColor: Highcharts.defaultOptions.chart.backgroundColor || '#FFFFFF',
            tickLength: 20,
            tickWidth: 2,
            minorTickInterval: null,
            labels: {
                distance: 20,
                style: {
                    fontSize: '14px'
                }
            },
            lineWidth: 0,
            plotBands: [{
                from: 0,
                to: 0.5,
                color: '#55BF3B', // green
                thickness: 20
            }, {
                from: 0.5,
                to: 0.75,
                color: '#DDDF0D', // yellow
                thickness: 20
            }, {
                from: 0.75,
                to: 1,
                color: '#DF5353', // red
                thickness: 20
            }]
        },
        series: [{
            name: 'TP',
            data: [v['TP_VAL']],
            tooltip: {
                valueSuffix: ' mg/L'
            },
            dataLabels: {
                format: 'TP {y} mg/L',
                borderWidth: 0,
                color: (
                    Highcharts.defaultOptions.title &&
                    Highcharts.defaultOptions.title.style &&
                    Highcharts.defaultOptions.title.style.color
                ) || '#333333',
                style: {
                    fontSize: '16px'
                }
            },
            dial: {
                radius: '80%',
                backgroundColor: 'gray',
                baseWidth: 12,
                baseLength: '0%',
                rearLength: '0%'
            },
            pivot: {
                backgroundColor: 'gray',
                radius: 6
            }
        }]
    });

}
