 var karel_name = "IPL_FANUC_SmplGrp_Cfg";
    function dropAdvInstData(argStr) {
      if(argStr.length === 0) {
        return false;
      }
      top.ihmi_getVar(karel_name, "SelSig", initArgParam);
    }
    function initArgParam(prog_name, var_name, type_code, valStr) {
      parent.setInstructionParam("0,0.1,10," + valStr + ",'Interface is not selected'");
    }
    function dispAdvInstData(argStr) {
      if(argStr.length === 0) {
        return false;
      }
      var params = argStr.split(",");
      var argNum1 = params[0];
      var argNum2 = params[1];
      var argNum3 = params[2];
      var argNum4 = params[3];
      var argStr5 = params[4].replace(/'/g, "");
      document.getElementById("selectList").refresh(null, argNum1, false);
      document.getElementById("setParamReal").refresh(argNum2, "-10.0", "10.0", false);
      document.getElementById("setParamInt").refresh(argNum3, "-100", "100", false);
      document.getElementById("SelSig").refresh([], argNum4, null, false);
      document.getElementById("setParamStr").refresh(argStr5, "30", false);
      document.getElementById("selectList").setCallback(callbackInputNum1);
      document.getElementById("setParamReal").setCallback(callbackInputNum2);
      document.getElementById("setParamInt").setCallback(callbackInputNum3);
      document.getElementById("SelSig").setCallback(callbackInputNum4);
      document.getElementById("setParamStr").setCallback(callbackInputStr5);
      document.getElementById("openBtn").setCallback(testGripper);
      document.getElementById("closeBtn").setCallback(testGripper);
      return true;
    }
    function callbackInputNum1(id, operation, value) {
      var iptNum1 = value;
      var iptNum2 = document.getElementById("setParamReal").getValue();
      var iptNum3 = document.getElementById("setParamInt").getValue();
      var iptNum4 = document.getElementById("SelSig").getValue();
      var iptStr5 = document.getElementById("setParamStr").getValue();
      parent.setInstructionParam(iptNum1 + "," + iptNum2 + "," + iptNum3 + "," + iptNum4 + "," + "'" + iptStr5 + "'");
    }
    function callbackInputNum2(id, operation, value) {
      var iptNum1 = document.getElementById("selectList").getValue();
      var iptNum2 = value;
      var iptNum3 = document.getElementById("setParamInt").getValue();
      var iptNum4 = document.getElementById("SelSig").getValue();
      var iptStr5 = document.getElementById("setParamStr").getValue();
      parent.setInstructionParam(iptNum1 + "," + iptNum2 + "," + iptNum3 + "," + iptNum4 + "," + "'" + iptStr5 + "'");
    }
    function callbackInputNum3(id, type, value) {
      var iptNum1 = document.getElementById("selectList").getValue();
      var iptNum2 = document.getElementById("setParamReal").getValue();
      var iptNum3 = value;
      var iptNum4 = document.getElementById("SelSig").getValue();
      var iptStr5 = document.getElementById("setParamStr").getValue();
      parent.setInstructionParam(iptNum1 + "," + iptNum2 + "," + iptNum3 + "," + iptNum4 + "," + "'" + iptStr5 + "'");
    }
    function callbackInputNum4(id, type, value) {
      var iptNum1 = document.getElementById("selectList").getValue();
      var iptNum2 = document.getElementById("setParamReal").getValue();
      var iptNum3 = document.getElementById("setParamInt").getValue();
      var iptNum4 = value;
      var iptStr5 = document.getElementById("setParamStr").getValue();
      parent.setInstructionParam(iptNum1 + "," + iptNum2 + "," + iptNum3 + "," + iptNum4 + "," + "'" + iptStr5 + "'");
    }
    function callbackInputStr5(id, type, value) {
      var iptNum1 = document.getElementById("selectList").getValue();
      var iptNum2 = document.getElementById("setParamReal").getValue();
      var iptNum3 = document.getElementById("setParamInt").getValue();
      var iptNum4 = document.getElementById("SelSig").getValue();
      var iptStr5 = value;
      parent.setInstructionParam(iptNum1 + "," + iptNum2 + "," + iptNum3 + "," + iptNum4 + "," + "'" + iptStr5 + "'");
    }
    function outputValue (prog_name, var_name, type_code, index, val) {
      top.ihmi_iovalset ("2", index, val);
    }
    function gripperDO(id) {
      if(id == "openBtn") {
        top.ihmi_getVar(karel_name, "OpenDo", outputValue, "1");
        top.ihmi_getVar(karel_name, "ClosDo", outputValue, "0");
      }
      else if(id == "closeBtn") {
        top.ihmi_getVar(karel_name, "OpenDo", outputValue, "0");
        top.ihmi_getVar(karel_name, "ClosDo", outputValue, "1");
      }
    }
    function gripperRO(id) {
      if(id == "openBtn") {
        top.ihmi_iovalset ("9", "1", "1");
        top.ihmi_iovalset ("9", "2", "0");
      }
      else if(id == "closeBtn") {
        top.ihmi_iovalset ("9", "1", "0");
        top.ihmi_iovalset ("9", "2", "1");
      }
    }
    function callGripper(value, gripperId) {
      if(value == "1") {
        gripperDO(gripperId);
      }
      else if(value == "2") {
        gripperRO(gripperId);
      }
    }
    function testGripper(gripperId, operation) {
      var selsig_val = document.getElementById("SelSig").getValue();
      callGripper(selsig_val, gripperId);
    }