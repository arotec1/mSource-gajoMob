package arotec.gajoMob.controller;

import javax.servlet.*;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import java.io.IOException;

public class session implements Filter {
  public void init(FilterConfig filterConfig) throws ServletException {}
  
  public void doFilter(ServletRequest servletRequest, ServletResponse servletResponse, FilterChain filterChain) throws IOException, ServletException {
    HttpServletRequest request = (HttpServletRequest)servletRequest;
    HttpServletResponse response = (HttpServletResponse)servletResponse;
    String requestURI = request.getRequestURI();
    if (!hasExtension(requestURI)) {
      HttpSession httpSession = request.getSession(false);
      if (httpSession != null && httpSession.getAttribute("user") != null) {
        filterChain.doFilter((ServletRequest)request, (ServletResponse)response);
      } else {
        if (requestURI.equals("/mujuMob/") || requestURI.equals("/mujuMob/login")) {
          filterChain.doFilter((ServletRequest)request, (ServletResponse)response);
          return;
        } 
        response.sendRedirect(request.getContextPath() + "/");
      } 
    } else {
      filterChain.doFilter((ServletRequest)request, (ServletResponse)response);
    } 
  }
  
  private boolean hasExtension(String url) {
    System.out.println(url);
    int lastIndex = url.lastIndexOf('.');
    return (lastIndex != -1 && lastIndex > url.lastIndexOf('/'));
  }
  
  public void destroy() {}
}
