package arotec.gajoMob.controller;


import arotec.gajoMob.service.testService;
import com.google.gson.Gson;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Controller
public class HomeController {
  @Autowired
  private testService tservice;
  
  @RequestMapping(value = {"/getTag"}, method = {RequestMethod.GET, RequestMethod.POST})
  public ResponseEntity<String> getTag(HttpServletRequest req, HttpServletResponse res) {
    List<Map<String, Object>> getTag = this.tservice.getTag();
    Gson gson = new Gson();
    String result = gson.toJson(getTag);
    HttpHeaders responseHeaders = new HttpHeaders();
    responseHeaders.add("Content-Type", "application/json; charset=utf-8");
    responseHeaders.add("Access-Control-Allow-Origin", "*");
    return new ResponseEntity(result, (MultiValueMap)responseHeaders, HttpStatus.CREATED);
  }

  @RequestMapping(value = {"/getAlarm"}, method = {RequestMethod.GET, RequestMethod.POST})
  public ResponseEntity<String> getAlarm(HttpServletRequest req, HttpServletResponse res) {
    Map<String, Object> map = new HashMap<>();
    map.put("alarmDate",req.getParameter("alarmDate"));
    List<Map<String, Object>> getAlarm = this.tservice.getAlarm(map);
    Gson gson = new Gson();
    String result = gson.toJson(getAlarm);
    HttpHeaders responseHeaders = new HttpHeaders();
    responseHeaders.add("Content-Type", "application/json; charset=utf-8");
    responseHeaders.add("Access-Control-Allow-Origin", "*");
    return new ResponseEntity(result, (MultiValueMap)responseHeaders, HttpStatus.CREATED);
  }
  
  @RequestMapping(value = {"/"}, method = {RequestMethod.GET, RequestMethod.POST})
  public String LoginPage(Model model, HttpServletRequest req, HttpSession session) {
    return "login";
  }
  
  @RequestMapping(value = {"/startPage"}, method = {RequestMethod.GET, RequestMethod.POST})
  public String startPage(Model model, HttpServletRequest req, HttpSession session) {
    model.addAttribute("section", "startPage.jsp");
    return "redirect:oisPage1";
  }
  
  @RequestMapping(value = {"/login"}, method = {RequestMethod.GET, RequestMethod.POST})
  @ResponseBody
  public String login(Model model, HttpServletRequest req, HttpSession session) {
    String chk = "f";
    try {
      Map<String, Object> mp = new HashMap<>();
      mp.put("id", req.getParameter("id"));
      mp.put("pw", req.getParameter("pw"));
      Map<String, Object> map = this.tservice.getSession(mp);
      if (map.get("USER_ID").equals(req.getParameter("id"))) {
        session.setAttribute("user", map.get("USER_ID"));
        session.setAttribute("dept", map.get("DEPT_NM"));
        chk = "t";
      } 
    } catch (Exception ex) {
      ex.printStackTrace();
    } 
    return chk;
  }
  
  @RequestMapping(value = {"/oisPage1"}, method = {RequestMethod.GET, RequestMethod.POST})
  public String oisPage1(Model model, HttpServletRequest req, HttpSession session) {
    model.addAttribute("section", "ois/oisPage1.jsp");
    return "index";
  }
  
  @RequestMapping(value = {"/prcsPage1"}, method = {RequestMethod.GET, RequestMethod.POST})
  public String dashboard2(Model model, HttpServletRequest req, HttpSession session) {
    model.addAttribute("section", "prcs/prcsPage1.jsp");
    return "index";
  }
  
  @RequestMapping(value = {"/trendPage1"}, method = {RequestMethod.GET, RequestMethod.POST})
  public String trendPage1(Model model, HttpServletRequest req, HttpSession session) {
    model.addAttribute("section", "trend/trendPage1.jsp");
    return "index";
  }
  
  @RequestMapping(value = {"/favorite"}, method = {RequestMethod.GET, RequestMethod.POST})
  public String favorite(Model model, HttpServletRequest req, HttpSession session) {
    model.addAttribute("section", "favorite/favorite.jsp");
    return "index";
  }
  
  @RequestMapping(value = {"/favoriteDtl"}, method = {RequestMethod.GET, RequestMethod.POST})
  public String favoriteDtl(Model model, HttpServletRequest req, HttpSession session) {
    model.addAttribute("section", "favorite/favoriteDtl.jsp");
    return "index";
  }
  
  @RequestMapping(value = {"/fmsPage1"}, method = {RequestMethod.GET, RequestMethod.POST})
  public String fmsPage1(Model model, HttpServletRequest req, HttpSession session) {
    model.addAttribute("section", "fms/fmsPage1.jsp");
    return "index";
  }
  
  @RequestMapping(value = {"/fmsPage2"}, method = {RequestMethod.GET, RequestMethod.POST})
  public String fmsPage2(Model model, HttpServletRequest req, HttpSession session) {
    model.addAttribute("section", "fms/fmsPage2.jsp");
    return "index";
  }
  
  @RequestMapping(value = {"/fmsPage3"}, method = {RequestMethod.GET, RequestMethod.POST})
  public String fmsPage3(Model model, HttpServletRequest req, HttpSession session) {
    model.addAttribute("section", "fms/fmsPage3.jsp");
    return "index";
  }
  
  @RequestMapping(value = {"/fmsPage4"}, method = {RequestMethod.GET, RequestMethod.POST})
  public String fmsPage4(Model model, HttpServletRequest req, HttpSession session) {
    model.addAttribute("section", "fms/fmsPage4.jsp");
    return "index";
  }
  
  @RequestMapping(value = {"/fmsPage5"}, method = {RequestMethod.GET, RequestMethod.POST})
  public String fmsPage5(Model model, HttpServletRequest req, HttpSession session) {
    model.addAttribute("section", "fms/fmsPage5.jsp");
    return "index";
  }
  
  @RequestMapping(value = {"/notice"}, method = {RequestMethod.GET, RequestMethod.POST})
  public String notice(Model model, HttpServletRequest req, HttpSession session) {
    model.addAttribute("section", "notice/notice.jsp");
    return "index";
  }
  
  @RequestMapping(value = {"/contact"}, method = {RequestMethod.GET, RequestMethod.POST})
  public String contact(Model model, HttpServletRequest req, HttpSession session) {
    model.addAttribute("section", "contact/contact.jsp");
    return "index";
  }
  
  @RequestMapping(value = {"/alramPage1"}, method = {RequestMethod.GET, RequestMethod.POST})
  public String alramPage1(Model model, HttpServletRequest req, HttpSession session) {
    model.addAttribute("section", "alram/alramPage1.jsp");
    return "index";
  }
  
  @RequestMapping(value = {"/setting"}, method = {RequestMethod.GET, RequestMethod.POST})
  public String setting(Model model, HttpServletRequest req, HttpSession session) {
    model.addAttribute("section", "setting/setting.jsp");
    return "index";
  }
}
