let display = document.querySelector("input[name='display']");
let errorMsg = document.getElementById("error");
let resetNext = false;
function appendValue(value) {
    if (resetNext) {
        display.value = "";
        resetNext = false;
    }

    let lastChar = display.value.slice(-1);
    let operators = ["+", "-", "*", "/"];

    // منع تكرار العمليات
    if (operators.includes(lastChar) && operators.includes(value)) {
        errorMsg.textContent = "❌ لا يمكن إدخال عمليتين متتاليتين";
        return;
    } else {
        errorMsg.textContent = "";
    }

    display.value += value;
}

function clearDisplay() {
    display.value = "";
    errorMsg.textContent = "";
}
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        if (display.value.includes("/0")) {
            display.value = "";
            errorMsg.textContent = "❌ خطأ: لا يمكن القسمة على صفر";
            resetNext = true;
            return;
        }
        display.value = eval(display.value);
        errorMsg.textContent = "";
        resetNext = true;
    } catch (e) {
        display.value = "";
        errorMsg.textContent = "❌ خطأ في العملية";
        resetNext = true;
    }
}

