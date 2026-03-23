var karel_name = "IPL_FANUC_SmplGrp_Cfg";

function setTextCallback(id, type, value) {
    var var_name = id.split(".");
    top.ihmi_setVar(karel_name, var_name[0], value);
}

function initTextElem(prog_name, var_name, type_code, valStr, valSig) {
    if (valSig == "1") {
        document.getElementById(var_name).refresh(valStr, "101", "112", false);
    }
    else {
        document.getElementById(var_name).refresh(valStr, "101", "112", true);
    }
    document.getElementById(var_name).setCallback(setTextCallback);
}
function setEnable(value) {
    if (value == "1") {
        var dispval = document.getElementById("OpenDo").getValue();
        document.getElementById("OpenDo").refresh(dispval, "101", "112", false);
        dispval = document.getElementById("ClosDo").getValue();
        document.getElementById("ClosDo").refresh(dispval, "101", "112", false);
        dispval = document.getElementById("StatDi").getValue();
        document.getElementById("StatDi").refresh(dispval, "101", "112", false);
    }
    else {
        var dispval = document.getElementById("OpenDo").getValue();
        document.getElementById("OpenDo").refresh(dispval, "101", "112", true);
        dispval = document.getElementById("ClosDo").getValue();
        document.getElementById("ClosDo").refresh(dispval, "101", "112", true);
        dispval = document.getElementById("StatDi").getValue();
        document.getElementById("StatDi").refresh(dispval, "101", "112", true);
    }
}
function setSelectCallback(id, type, value) {
    top.ihmi_setVar(karel_name, id, value);
    setEnable(value);
}
function initSelectElem(prog_name, var_name, type_code, valStr) {
    document.getElementById(var_name).refresh([], valStr, null, false);
    document.getElementById(var_name).setCallback(setSelectCallback);

    top.ihmi_getVar(karel_name, "OpenDo", initTextElem, valStr);
    top.ihmi_getVar(karel_name, "ClosDo", initTextElem, valStr);
    top.ihmi_getVar(karel_name, "StatDi", initTextElem, valStr);
}

function outputValue(prog_name, var_name, type_code, index, val) {
    top.ihmi_iovalset("2", index, val);
}
function gripperDO(id) {
    if (id == "openBtn") {
        top.ihmi_getVar(karel_name, "OpenDo", outputValue, "1");
        top.ihmi_getVar(karel_name, "ClosDo", outputValue, "0");
    }
    else if (id == "closeBtn") {
        top.ihmi_getVar(karel_name, "OpenDo", outputValue, "0");
        top.ihmi_getVar(karel_name, "ClosDo", outputValue, "1");
    }
}
function gripperRO(id) {
    if (id == "openBtn") {
        top.ihmi_iovalset("9", "1", "1");
        top.ihmi_iovalset("9", "2", "0");
    }
    else if (id == "closeBtn") {
        top.ihmi_iovalset("9", "1", "0");
        top.ihmi_iovalset("9", "2", "1");
    }
}
function callGripper(prog_name, var_name, type_code, value, gripperId) {
    if (value == "1") {
        gripperDO(gripperId);
    }
    else if (value == "2") {
        gripperRO(gripperId);
    }
}
function testGripper(gripperId, operation) {
    top.ihmi_getVar(karel_name, "SelSig", callGripper, gripperId);
}

window.onload = function () {
    top.ihmi_getVar(karel_name, "SelSig", initSelectElem);
    document.getElementById("openBtn").setCallback(testGripper);
    document.getElementById("closeBtn").setCallback(testGripper);
};

