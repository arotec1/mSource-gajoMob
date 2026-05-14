package arotec.gajoMob.service;

import arotec.gajoMob.dao.testDao;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class testServiceImpl implements testService {
  @Autowired
  private testDao tdao;
  
  public List<Map<String, Object>> getTag() {
    List<Map<String, Object>> getTag = this.tdao.getTag();
    return getTag;
  }
  public Map<String, Object> getSession(Map<String, Object> map) {
    return this.tdao.getSession(map);
  }
  @Override
  public List<Map<String, Object>> getAlarm(Map<String, Object> map) {
    return this.tdao.getAlarm(map);
  }
}
