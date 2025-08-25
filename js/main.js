window.onload = currentDate;

// 달력 기능 전체 변수
const now = new Date();

const nowYear = now.getFullYear();
const nowMonth = now.getMonth();
const nowDate = now.getDate();

let statusYear = nowYear;
let statusMonth = nowMonth;
let statusDate = nowDate;

// 현재 날짜를 구하는 함수
function currentDate() {
    calendar(nowYear, nowMonth, nowDate);
    todoDate(nowDate);
}

// 현재 선택 년도, 월 변경
function monthCalendar(year, month) {
    const currentCal = $("#current-date-text");

    let currentDate = "";

    switch (month) {
        case 0:
            currentDate = "January";
            break;
        case 1:
            currentDate = "February";
            break;
        case 2:
            currentDate = "March";
            break;
        case 3:
            currentDate = "April";
            break;
        case 4:
            currentDate = "May";
            break;
        case 5:
            currentDate = "June";
            break;
        case 6:
            currentDate = "July";
            break;
        case 7:
            currentDate = "August";
            break;
        case 8:
            currentDate = "September";
            break;
        case 9:
            currentDate = "October";
            break;
        case 10:
            currentDate = "November";
            break;
        case 11:
            currentDate = "December";
            break;
    }

    currentCal.text(currentDate + " " + year);
}

// 달력 날짜 추가
function calendar(year, month, date) {
    monthCalendar(year, month);

    let previousDate = new Date(year, month, 0).getDate();
    let minusDate = 0;

    let firstDate = new Date(year, month, 1);
    let lastDate = new Date(year, month + 1, 0);

    const firstDay = firstDate.getDay();

    firstDate = firstDate.getDate();
    lastDate = lastDate.getDate();

    if (firstDay != 0) {
        minusDate = previousDate - (firstDay - 1);
    }

    let num = 1;
    $(".calendar-num").each(function () {
        $(this).removeAttr("id")
        $(this).removeClass("calendar-num-gray");

        if ((minusDate != previousDate + 1) && minusDate != 0) {
            $(this).text(minusDate);
            $(this).addClass("calendar-num-gray");

            minusDate++;
        } else {
            if (firstDate != lastDate + 1) {
                $(this).text(firstDate);

                if (firstDate == date) {
                    $(this).attr("id", "calendar-check");
                }

                firstDate++;
            } else {
                $(this).text(num);
                $(this).addClass("calendar-num-gray");

                num++;
            }
        }

    })

}

// 날짜 이동
function calendarMove(year, month, date) {
    if (year == nowYear && month == nowMonth && date == -1) {
        date = nowDate;
    }
    calendar(year, month, date);
}

// 연도, 월 변경
function dateChange(change) {
    if (change == "down") {
        if (statusMonth != 0) {
            statusMonth--;
        } else {
            statusMonth = 12;
            statusMonth--;
            statusYear--;
        }
    } else {
        if (statusMonth != 11) {
            statusMonth++;
        } else {
            statusMonth = -1;
            statusMonth++;
            statusYear++;
        }
    }
}

// to do 날짜 변경
function todoDate(date) {
    const currentDate = $("#current-date-text").text().split(" ");
    $("#to-do-date-text").text("- " + currentDate[0] + " " + date + " " + currentDate[1] + " -");
}

// 날짜 화살표 선택 이벤트
$(".current-date-btn").on("click", function () {
    if ($(this).attr("id") == "current-date-left") {
        dateChange("down");
    } else {
        dateChange("up");
    }

    calendarMove(statusYear, statusMonth, -1);
})

// 날짜 클릭 시 해당 날짜 css 변경
$(".calendar-num").on("click", function () {
    let classList = $(this).attr("class").split(' ').length;
    if (classList == 1) {
        $(".calendar-num").removeAttr("id");
        $(this).attr("id", "calendar-check");
    } else {
        const parentNum = $(this).parent().attr("id").split('-')[2];
        if (parentNum <= 1) {
            dateChange("down");
        } else if (parentNum >= 4) {
            dateChange("up");
        }

        calendar(statusYear, statusMonth, $(this).text());
    }

    todoDate($(this).text());
})

// 버튼 클릭 시 달력 띄우는 이벤트
$("#calendar-open-btn").on("click", function () {
    const cal = $("#current-date-input")[0];
    if (cal.showPicker) {
        cal.showPicker();
    } else {
        cal.click();
    }
})

// 달력 클릭 시 이벤트
$("#current-date-input").on("change", function () {
    let dateString = $("#current-date-input").val().split('-');
    statusYear = dateString[0];
    statusMonth = dateString[1] - 1;
    statusDate = dateString[2];

    calendarMove(statusYear, statusMonth, statusDate);
})

// 항목 추가 버튼 클릭 시 이벤트
$("#to-do-plus").on("click", function () {
    const todoNode = $(".to-do-list");

    if (todoNode.attr("class").split(" ").length == 2) {
        todoNode.removeClass("none");
    } else {
        const copyNode = todoNode.eq(0).clone(true);
        copyNode.children("input:eq(1)").val("");

        $('#to-do-main-component').append(copyNode);
    }
})

// 빈 항목 제거 버튼 클릭 시 이벤트
$("#to-do-minus").on("click", function () {
    const todo = $(".to-do-list");
    const todoText = $(".to-do-text");

    for (let i = todo.length - 1; i >= 0; i--) {
        if (todoText.eq(i).val().trim() == "") {
            if (i != 0) {
                todo.eq(i).remove();
            } else {
                todo.eq(0).addClass("none");
            }
        }
    }
})

let menuIndex;

//to-do 항목 메뉴 클릭 이벤트
$(".to-do-move-btn").on("click", function () {
    const menu = $("#to-do-menu-list");
    menuIndex = $(this).parent().index();

    const offset = $(this).offset();
    const topOff = offset.top + ($(this).height() / 2) + "px";
    const leftOff = offset.left + ($(this).width() / 2) + "px";

    menu.css({
        top: topOff,
        left: leftOff
    });

    menu.removeAttr("class");
})

// 메뉴 나가면 꺼지는 이벤트
$("#to-do-menu-list").on("mouseleave", function () {
    $(this).attr("class", "none");
})

// 메뉴 클릭 시 삭제
$(".to-do-menu").on("click", function () {
    const index = $(this).index();
    const todo = $(".to-do-list");

    if (index == 0) {
        todo.eq(menuIndex).remove();
    }
})

